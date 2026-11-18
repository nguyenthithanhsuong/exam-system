import { BadRequestException, ForbiddenException, Injectable, Logger, NotFoundException, OnModuleDestroy, OnModuleInit, UnauthorizedException, ServiceUnavailableException } from '@nestjs/common';
import { PrismaService } from './prisma.service';
import * as argon2 from 'argon2';
import * as jwt from 'jsonwebtoken';
import { createHash, createHmac, randomUUID } from 'node:crypto';
import { mkdir, readFile, unlink, writeFile } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { parseQuestionDocx } from './docx-import';
import { parseStudentXlsx } from './student-sheet';
import { allocateQuestions, resolveTypeCounts, storedTypeCounts } from './rule-type-quota.js';
import { allocateSharedQuestions, resolveSubjectShares, parseStoredShares, secureShuffle } from './rule-shared-allocation.js';
import { orderQuestionsForAttempt, shuffleForAttempt } from './attempt-question-order.js';
import { BAREM_LEVELS, BAREM_TYPES, apportionBarem, validateBaremDraft, validateBaremPercentages } from './barem-library.js';
import { isSupportedQuestionType } from './question-type-registry.js';

const TERMINAL = ['SUBMITTED', 'AUTO_SUBMITTED', 'EXPELLED'];
@Injectable()
export class PrototypeService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(PrototypeService.name);
  private expiryTimer: ReturnType<typeof setInterval> | undefined;
  private expiryBusy = false;
  constructor(private readonly db: PrismaService) {}

  onModuleInit() {
    // Server-owned finalization: works even when students close the browser or never sign in.
    if (process.env.NODE_ENV === 'test') return;
    void this.sweepExpiredExams();
    this.expiryTimer = setInterval(() => { void this.sweepExpiredExams(); }, 5_000);
    this.expiryTimer.unref?.();
  }
  onModuleDestroy() {
    if (this.expiryTimer) clearInterval(this.expiryTimer);
  }
  private async sweepExpiredExams() {
    if (this.expiryBusy) return;
    this.expiryBusy = true;
    try {
      const now = new Date();
      const running = await this.db.examAttempts.findMany({
        where: { deadline_at: { lte: now }, status: { in: ['WAITING', 'IN_PROGRESS', 'PAUSED'] } },
        select: { id: true }, take: 100,
      });
      for (const a of running) {
        try { await this.finalizeAttempt(a.id, true); }
        catch (e) { this.logger.error(`Không thể tự nộp attempt ${a.id}`, e instanceof Error ? e.stack : String(e)); }
      }
      // Record students who never entered the exam. Results must not depend on browser activity.
      const absent = await this.db.examRegistrations.findMany({
        where: { status: 'REGISTERED', exam_attempts_registration_id_rel: { is: null },
          session_room_id_relation: { session_subject_id_relation: { end_time: { lte: now } } } },
        select: { id: true, session_room_id_relation: { select: {
          session_subject_id_relation: { select: { paper_id: true, campaign_subject_id: true, end_time: true } },
        } } }, take: 100,
      });
      for (const reg of absent) {
        try {
          const ss = reg.session_room_id_relation.session_subject_id_relation;
          const legacyPaper = !ss.paper_id && ss.campaign_subject_id ? await this.paperForSubject(ss.campaign_subject_id) : null;
          const paperId = ss.paper_id ?? (legacyPaper?.status === 'LOCKED' ? legacyPaper.id : undefined);
          if (!paperId) { this.logger.warn(`Không tìm thấy đề đã khóa cho registration ${reg.id}; chưa thể ghi kết quả vắng thi`); continue; }
          await this.db.$transaction(async tx => {
            // Unique registration_id guarantees idempotency across API replicas/worker ticks.
            const attempt = await tx.examAttempts.create({ data: {
              registration_id: reg.id, paper_id: paperId, shuffle_seed: 'NO_SHOW',
              deadline_at: ss.end_time, submitted_at: now, submit_type: 'NO_SHOW', status: 'AUTO_SUBMITTED',
            } });
            await tx.examResults.create({ data: {
              attempt_id: attempt.id, mcq_score: '0', essay_score: '0', final_score: '0', status: 'ABSENT',
            } });
            await tx.examRegistrations.update({ where: { id: reg.id }, data: { status: 'ABSENT', attendance: 'ABSENT' } });
          });
        } catch (e) {
          // Another worker may have created the attempt while we were sweeping.
          if ((e as {code?: string})?.code !== 'P2002')
            this.logger.error(`Không thể ghi nhận vắng thi ${reg.id}`, e instanceof Error ? e.stack : String(e));
        }
      }
      await this.closeExpiredRooms(now);
    } catch (e) {
      this.logger.error('Lỗi quét tự nộp / kết quả vắng thi', e instanceof Error ? e.stack : String(e));
    } finally { this.expiryBusy = false; }
  }
  private async finalizeAttempt(id: string, auto: boolean) {
    await this.db.$transaction(async tx => {
      const updated = await tx.examAttempts.updateMany({
        where: { id, status: { in: ['WAITING', 'IN_PROGRESS', 'PAUSED'] } },
        data: { status: auto ? 'AUTO_SUBMITTED' : 'SUBMITTED', submit_type: auto ? 'AUTO' : 'MANUAL', submitted_at: new Date() },
      });
      if (!updated.count) return;
      const qs = await tx.attemptQuestions.findMany({ where: { attempt_id: id }, include: {
        paper_question_id_relation: { include: { question_version_id_relation: true } },
        attempt_answers_attempt_question_id_rel: { include: { attempt_answer_options_answer_id_rel: true } },
      } });
      let mcq = 0;
      let essayAnswered = false;
      let anyAnswered = false;
      for (const q of qs) {
        const pq = q.paper_question_id_relation;
        const ans = q.attempt_answers_attempt_question_id_rel;
        if (pq.section === 'ESSAY') {
          if (ans?.essay_text?.trim()) { essayAnswered = true; anyAnswered = true; }
          continue;
        }
        const options = pq.question_version_id_relation.options_snapshot as any;
        const correct = Array.isArray(options) ? options.filter((o: any) => o.correct).map((o: any) => o.key).sort() : [];
        const selected = (ans?.attempt_answer_options_answer_id_rel || []).map(o => o.option_key).sort();
        if (selected.length) anyAnswered = true;
        if (correct.length && JSON.stringify(correct) === JSON.stringify(selected)) mcq += Number(pq.score);
      }
      // An entirely empty script is a valid persisted zero-result, not an ungraded essay.
      const status = !anyAnswered ? 'NO_ANSWER' : essayAnswered ? 'PENDING_ESSAY' : 'MCQ_GRADED';
      await tx.examResults.upsert({ where: { attempt_id: id }, create: {
        attempt_id: id, mcq_score: String(mcq), essay_score: essayAnswered ? null : '0',
        final_score: essayAnswered ? null : String(mcq), status,
      }, update: {} });
    });
  }
  async health() { await this.db.$queryRaw`SELECT 1`; return { status: 'ok', database: 'connected' }; }
  private token() { return process.env.JWT_SECRET || 'local-prototype-only-change-this-secret'; }
  async login(body: any) {
    const email = String(body?.email || '').trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !body?.password) throw new BadRequestException('Cần email hợp lệ và mật khẩu');
    const user = await this.db.users.findFirst({ where: { email: { equals: email, mode: 'insensitive' } }, include: { user_roles_user_id_rel: { include: { role_id_relation: true } } } });
    if (!user || user.status !== 'ACTIVE' || !(await argon2.verify(user.password_hash, String(body.password)))) throw new UnauthorizedException('Invalid credentials');
    const roles = user.user_roles_user_id_rel.map(r => r.role_id_relation.code);
    const token = jwt.sign({ sub: user.id, roles }, this.token(), { expiresIn: '8h' });
    return { token, user: { id: user.id, username: user.username, email: user.email, full_name: user.full_name, roles } };
  }
  private async user(auth?: string, allowed?: string[]) {
    if (!auth?.startsWith('Bearer ')) throw new UnauthorizedException();
    let payload: any;
    try { payload = jwt.verify(auth.substring(7), this.token()); } catch { throw new UnauthorizedException('Expired or invalid token'); }
    const user = await this.db.users.findUnique({ where: { id: payload.sub }, include: { user_roles_user_id_rel: { include: { role_id_relation: true } } } });
    if (!user || user.status !== 'ACTIVE') throw new UnauthorizedException();
    const roles = user.user_roles_user_id_rel.map(r => r.role_id_relation.code);
    if (allowed && !allowed.some(r => roles.includes(r))) throw new ForbiddenException('Insufficient role');
    return { id: user.id, username: user.username, email: user.email, full_name: user.full_name, roles };
  }
  async me(auth: string) { return this.user(auth); }
  async overview(auth: string) {
    await this.user(auth, ['KT']);
    const [questions, campaigns, rooms, attempts, students, proctors, graders, pendingEssays, byType,
      campaignRows, papersByStatus, sessions, recentEvents, resultsByStatus] = await Promise.all([
      this.db.questions.count({ where: { status: 'ACTIVE' } }), this.db.examCampaigns.count(),
      this.db.sessionRooms.count(), this.db.examAttempts.count(), this.db.students.count(),
      this.db.lecturers.count({ where: { user_id_relation: { user_roles_user_id_rel: { some: { role_id_relation: { code: 'GT' } } } } } }),
      this.db.lecturers.count({ where: { user_id_relation: { user_roles_user_id_rel: { some: { role_id_relation: { code: 'GV' } } } } } }),
      this.db.examResults.count({ where: { status: 'PENDING_ESSAY' } }),
      this.db.questions.groupBy({ by: ['type'], where: { status: 'ACTIVE' }, _count: { id: true } }),
      this.db.examCampaigns.findMany({ select: { id: true, name: true, status: true,
        exam_sessions_campaign_id_rel: { select: { start_time: true, session_subjects_session_id_rel: { select: { end_time: true } } } } } }),
      this.db.examPapers.groupBy({ by: ['status'], _count: { id: true } }),
      this.db.examSessions.findMany({ select: { start_time: true }, orderBy: { start_time: 'desc' }, take: 3000 }),
      this.db.roomEvents.findMany({ where: { type: { in: ['INCIDENT','CHEATING','EXPEL'] } },
        select: { id: true, type: true, detail: true, created_at: true,
          session_room_id_relation: { select: { room_id_relation: { select: { code: true } } } } },
        orderBy: { created_at: 'desc' }, take: 200 }),
      this.db.examResults.groupBy({ by: ['status'], _count: { id: true } }),
    ]);
    const timestamp = Date.now();
    const campaignPhases = { upcoming: 0, live: 0, ended: 0, unscheduled: 0 };
    const upcomingCampaigns: Array<{ id: string; name: string; start: string }> = [];
    for (const campaign of campaignRows) {
      const windows = campaign.exam_sessions_campaign_id_rel.flatMap(session =>
        session.session_subjects_session_id_rel.map(subject => ({ start: +session.start_time, end: +subject.end_time })));
      if (!windows.length) { campaignPhases.unscheduled++; continue; }
      if (campaign.status !== 'CLOSED' && windows.some(win => win.start <= timestamp && timestamp < win.end))
        campaignPhases.live++;
      else if (campaign.status !== 'CLOSED' && windows.some(win => win.start > timestamp)) {
        campaignPhases.upcoming++;
        upcomingCampaigns.push({ id: campaign.id, name: campaign.name,
          start: new Date(Math.min(...windows.filter(win => win.start > timestamp).map(win => win.start))).toISOString() });
      } else campaignPhases.ended++;
    }
    const incidents = recentEvents.map(e => {
      const detail = e.detail && typeof e.detail === 'object' && !Array.isArray(e.detail)
        ? e.detail as Record<string, unknown> : {};
      return { id: e.id, type: e.type, roomCode: e.session_room_id_relation.room_id_relation.code,
        status: ['NEW','REVIEWING','RESOLVED'].includes(String(detail.officeStatus)) ? String(detail.officeStatus) : 'NEW',
        createdAt: e.created_at.toISOString() };
    });
    const dayKey = (date: Date) => {
      const fmt = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Ho_Chi_Minh', year:'numeric',month:'2-digit',day:'2-digit' });
      const parts = Object.fromEntries(fmt.formatToParts(date).map(p=>[p.type,p.value]));
      return `${parts.year}-${parts.month}-${parts.day}`;
    };
    const today = dayKey(new Date());
    const days = Array.from({length:14}, (_,i) => dayKey(new Date(timestamp + (i-7)*86_400_000)));
    const sessionDays = new Map(days.map(day => [day,0]));
    for (const session of sessions) {
      const day = dayKey(session.start_time);
      if (sessionDays.has(day)) sessionDays.set(day, sessionDays.get(day)!+1);
    }
    return { questions, campaigns, rooms, attempts, students, proctors, graders, pendingEssays,
      activeCampaigns: campaignPhases.live, campaignPhases, today,
      upcomingCampaigns: upcomingCampaigns.sort((a,b)=>a.start.localeCompare(b.start)).slice(0,6),
      papersByStatus: papersByStatus.map(p=>({status:p.status,count:p._count.id})),
      resultsByStatus: resultsByStatus.map(p=>({status:p.status,count:p._count.id})),
      sessionTimeline: [...sessionDays].map(([date,count])=>({date,count})),
      incidentCounts: { recent: incidents.length, unresolved: incidents.filter(e=>e.status!=='RESOLVED').length },
      urgentIncidents: incidents.filter(e=>e.status!=='RESOLVED').slice(0,8),
      byType: byType.map(x => ({ type: x.type, count: x._count.id })) };
  }
  private normalizeQuestionText(value: unknown): string {
    return String(value ?? '').normalize('NFKC').trim().replace(/\s+/g, ' ').toLocaleLowerCase('vi');
  }

 
private questionSignature(item: any): string {
  const content = this.normalizeQuestionText(item.content);

  const rawOptions = Array.isArray(item.options)
    ? item.options
    : Array.isArray(item.options_snapshot)
      ? item.options_snapshot
      : [];

  const options = rawOptions
    .map((o: any) => ({
      text: this.normalizeQuestionText(o.text),
      correct: o.correct === true,
    }))
    .sort(
      (a: any, b: any) =>
        a.text.localeCompare(b.text) ||
        Number(a.correct) - Number(b.correct),
    );

  return JSON.stringify({ content, options });
}


  private validateImportedItem(item: any): string[] {
    const issues: string[] = [];
    if (!this.normalizeQuestionText(item?.content)) issues.push('Thiếu nội dung câu hỏi');
    if (!isSupportedQuestionType(item?.type)) issues.push('Loại câu hỏi không hợp lệ');
    if (!Number.isInteger(Number(item?.difficulty ?? 1)) || Number(item?.difficulty ?? 1) < 1 || Number(item?.difficulty ?? 1) > 5) issues.push('Độ khó cần từ 1 đến 5');
    if (!Number.isFinite(Number(item?.score ?? 1)) || Number(item?.score ?? 1) <= 0) issues.push('Điểm phải lớn hơn 0');
    if (item?.type === 'ESSAY') return issues;
    const opts = item?.options;
    if (!Array.isArray(opts) || opts.length < 2) issues.push('Phải có ít nhất hai đáp án');
    else {
      if (opts.some((o: any) => !String(o?.key || '').trim() || !this.normalizeQuestionText(o?.text))) issues.push('Thiếu nhãn hoặc nội dung đáp án');
      if (new Set(opts.map((o: any) => o.key)).size !== opts.length) issues.push('Trùng nhãn đáp án');
      const correct = opts.filter((o: any) => o.correct === true).length;
      if (!correct || (item.type === 'MCQ_SINGLE' && correct !== 1)) issues.push('Đáp án đúng thiếu hoặc không phù hợp với loại câu hỏi');
    }
    return issues;
  }

  async importPreview(auth: string, b: any) {
    await this.user(auth, ['KT']);
    if (!b?.subjectId || !Array.isArray(b.items) || !b.items.length || b.items.length > 100) throw new BadRequestException('Cần chọn học phần và cung cấp 1–100 câu hỏi');
    const pool = await this.db.questionPools.findFirst({ where: { subject_id: String(b.subjectId) } });
    if (!pool) throw new NotFoundException('Học phần chưa có ngân hàng câu hỏi');
    const existing = await this.db.questions.findMany({
      where: {}, // Dedupe across the full bank, including archived questions and other subjects.
      include: { question_versions_question_id_rel: { orderBy: { version: 'desc' }, take: 1 } },
    });
    const known = new Set(existing.map(q => this.questionSignature(q.question_versions_question_id_rel[0] || {})));
    const seen = new Set<string>();
    const rows = b.items.map((item: any, index: number) => {
      const issues = this.validateImportedItem(item);
      if (!issues.length) {
        const signature = this.questionSignature(item);
        if (known.has(signature)) issues.push('Trùng câu hỏi đã có trong toàn ngân hàng');
        if (seen.has(signature)) issues.push('Trùng câu hỏi trong cùng lần import');
        seen.add(signature);
      }
      return { row: index + 1, item, issues, valid: issues.length === 0 };
    });
    return { rows, validCount: rows.filter((r: any) => r.valid).length, errorCount: rows.filter((r: any) => !r.valid).length };
  }

  async createSubject(auth: string, body: any) {
    await this.user(auth, ['KT']);
    const code = String(body?.code || '').trim().toUpperCase();
    const name = String(body?.name || '').trim();
    if (!/^[A-Z0-9_-]{2,30}$/.test(code) || name.length < 2 || name.length > 200) throw new BadRequestException('Mã học phần 2–30 ký tự A-Z/0-9/_/-; tên 2–200 ký tự');
    if (await this.db.subjects.findUnique({ where: { code } })) throw new BadRequestException('Mã học phần đã tồn tại');
    return this.db.$transaction(async tx => {
      const subject = await tx.subjects.create({ data: { code, name, status: 'ACTIVE' } });
      await tx.questionPools.create({ data: { subject_id: subject.id, name: `Ngân hàng ${name}`, status: 'ACTIVE' } });
      return subject;
    });
  }

  async updateSubject(auth: string, id: string, body: any) {
    await this.user(auth, ['KT']);
    if (!/^[0-9a-f-]{36}$/i.test(id)) throw new BadRequestException('Invalid subject ID');
    const code = String(body?.code || '').trim().toUpperCase();
    const name = String(body?.name || '').trim();
    if (!/^[A-Z0-9_-]{2,30}$/.test(code) || name.length < 2 || name.length > 200) throw new BadRequestException('Code must be 2–30 letters, digits, _ or -; name must be 2–200 characters');
    const subject = await this.db.subjects.findUnique({ where: { id } });
    if (!subject) throw new NotFoundException('Subject not found');
    const duplicate = await this.db.subjects.findUnique({ where: { code } });
    if (duplicate && duplicate.id !== id) throw new BadRequestException('Subject code already exists');
    return this.db.subjects.update({ where: { id }, data: { code, name } });
  }

  async deleteSubject(auth: string, id: string) {
    await this.user(auth, ['KT']);
    if (!/^[0-9a-f-]{36}$/i.test(id)) throw new BadRequestException('Invalid subject ID');
    const subject = await this.db.subjects.findUnique({ where: { id } });
    if (!subject) throw new NotFoundException('Subject not found');
    const pools = await this.db.questionPools.findMany({ where: { subject_id: id }, select: { id: true } });
    const poolIds = pools.map((pool: any) => pool.id);
    const [knowledgeUnits, questions, selectionRules, campaignSubjects, poolRuleItems] = await Promise.all([
      this.db.knowledgeUnits.count({ where: { subject_id: id } }),
      poolIds.length ? this.db.questions.count({ where: { pool_id: { in: poolIds } } }) : 0,
      this.db.selectionRules.count({ where: { subject_id: id } }),
      this.db.campaignSubjects.count({ where: { subject_id: id } }),
      poolIds.length ? this.db.selectionRuleItems.count({ where: { pool_id: { in: poolIds } } }) : 0,
    ]);
    if (knowledgeUnits || questions || selectionRules || campaignSubjects || poolRuleItems) {
      throw new BadRequestException('Cannot delete this subject because it is used by question banks, questions, knowledge units, selection rules, or exam campaigns');
    }
    await this.db.$transaction(async tx => {
      if (poolIds.length) await tx.questionPools.deleteMany({ where: { id: { in: poolIds } } });
      await tx.subjects.delete({ where: { id } });
    });
    return { deleted: true, id };
  }
  async batchQuestions(auth: string, body: any) {
    await this.user(auth, ['KT']);
    const ids = Array.isArray(body?.ids) ? [...new Set<string>(body.ids.map((x: unknown) => String(x)))] : [];
    if (!ids.length || ids.length > 100 || ids.some(id => !/^[0-9a-f-]{36}$/i.test(id))) throw new BadRequestException('Chọn 1–100 câu hỏi hợp lệ');
    if (!['archive', 'restore'].includes(body?.action)) throw new BadRequestException('Action phải là archive hoặc restore');
    const found = await this.db.questions.count({ where: { id: { in: ids } } });
    if (found !== ids.length) throw new BadRequestException('Có câu hỏi không tồn tại');
    const changed = await this.db.questions.updateMany({ where: { id: { in: ids } }, data: { status: body.action === 'archive' ? 'ARCHIVED' : 'ACTIVE' } });
    if (changed.count !== ids.length) throw new BadRequestException('Có câu hỏi không tồn tại; yêu cầu chọn lại');
    return { updated: changed.count };
  }

  async subjects(auth: string) { await this.user(auth, ['KT']); return this.db.subjects.findMany({ orderBy: { code: 'asc' } }); }
  async questions(auth: string, subjectId?: string) {
    await this.user(auth, ['KT']);
    return this.db.questions.findMany({ where: subjectId ? { pool_id_relation: { subject_id: subjectId } } : {}, include: { question_versions_question_id_rel: { orderBy: { version: 'desc' }, take: 1 }, pool_id_relation: true }, orderBy: { created_at: 'desc' } });
  }
  async createQuestion(auth: string, b: any) {
    const user = await this.user(auth, ['KT']);
    if (!b?.subjectId || !b?.content || !isSupportedQuestionType(b.type)) throw new BadRequestException('Invalid question');
    const type = b.type as 'MCQ_SINGLE' | 'MCQ_MULTI' | 'ESSAY';
    const options = type === 'ESSAY' ? null : b.options;
    if (!Number.isInteger(Number(b.difficulty ?? 1)) || Number(b.difficulty ?? 1) < 1 || Number(b.difficulty ?? 1) > 5 || !Number.isFinite(Number(b.score ?? 1)) || Number(b.score ?? 1) <= 0) throw new BadRequestException('Độ khó 1–5 và điểm dương là bắt buộc');
    if (type !== 'ESSAY' && (!Array.isArray(options) || options.length < 2 || options.some((o: any) => !o.key || !String(o.text || '').trim()) || options.filter((o: any) => o.correct === true).length !== (type === 'MCQ_SINGLE' ? 1 : options.filter((o: any) => o.correct === true).length) || !options.some((o: any) => o.correct === true) || new Set(options.map((o: any) => o.key)).size !== options.length)) throw new BadRequestException('Single choice requires exactly one correct option; multi choice requires at least one. Option keys must be unique.');
    const pool = await this.db.questionPools.findFirst({ where: { subject_id: b.subjectId } });
    if (!pool) throw new NotFoundException('Question pool missing');
    if (type === 'ESSAY') {
      const preview = await this.importPreview(auth, { subjectId: b.subjectId, items: [{ ...b, type, options: [] }] });
      if (!preview.rows[0].valid) throw new BadRequestException(preview.rows[0].issues.join('; '));
    } else {
      const preview = await this.importPreview(auth, { subjectId: b.subjectId, items: [{ ...b, options }] });
      if (!preview.rows[0].valid) throw new BadRequestException(preview.rows[0].issues.join('; '));
    }
    return this.db.questions.create({ data: { pool_id: pool.id, type, difficulty_level: Number(b.difficulty || 1), default_score: String(b.score ?? 1), current_version: 1, status: 'ACTIVE', created_by: user.id, question_versions_question_id_rel: { create: { version: 1, content: String(b.content), options_snapshot: options ?? undefined, rubric_snapshot: type === 'ESSAY' ? (b.rubric || { description: 'Manual grading' }) : undefined } } }, include: { question_versions_question_id_rel: true } });
  }
  async updateQuestionDifficulty(auth: string, id: string, difficulty: number) {
    await this.user(auth, ['KT']);
    if (!Number.isInteger(difficulty) || difficulty < 1 || difficulty > 5) {
      throw new BadRequestException('Độ khó phải là số nguyên từ 1 đến 5');
    }
    const existing = await this.db.questions.findUnique({ where: { id } });
    if (!existing || existing.status !== 'ACTIVE') throw new NotFoundException('Không tìm thấy câu hỏi đang hoạt động');
    // Difficulty is bank metadata. Do not alter the locked question-version snapshot.
    return this.db.questions.update({ where: { id }, data: { difficulty_level: difficulty } });
  }

  async editQuestion(auth: string, id: string, b: any) {
    await this.user(auth, ['KT']);
    const q = await this.db.questions.findUnique({ where: { id }, include: { question_versions_question_id_rel: { orderBy: { version: 'desc' }, take: 1 } } });
    if (!q) throw new NotFoundException('Question missing');
    const content = String(b.content || '').trim();
    const options = b.options;
    if (!content || (q.type !== 'ESSAY' && (!Array.isArray(options) || options.length < 2 || options.some((o:any) => !o.key || !String(o.text || '').trim())))) throw new BadRequestException('Invalid content/options');
    const correctCount = Array.isArray(options) ? options.filter((o:any) => o.correct === true).length : 0;
    if (q.type !== 'ESSAY' && (!correctCount || (q.type === 'MCQ_SINGLE' && correctCount !== 1) || new Set(options.map((o:any)=>o.key)).size !== options.length)) throw new BadRequestException('Invalid correct options');
    const next = (q.question_versions_question_id_rel[0]?.version || 0) + 1;
    return this.db.$transaction(async tx => {
      await tx.questionVersions.create({ data: { question_id: id, version: next, content, options_snapshot: q.type === 'ESSAY' ? undefined : options, rubric_snapshot: q.type === 'ESSAY' ? (b.rubric || { description: 'Manual grading' }) : undefined } });
      return tx.questions.update({ where: { id }, data: { current_version: next, difficulty_level: Number(b.difficulty || q.difficulty_level), default_score: String(b.score ?? q.default_score) } });
    });
  }
  async archiveQuestion(auth: string, id: string) {
    await this.user(auth, ['KT']);
    const q = await this.db.questions.findUnique({ where: { id } });
    if (!q) throw new NotFoundException('Question not found');
    // Do not destroy historical versions referenced by exam papers.
    return this.db.questions.update({ where: { id }, data: { status: 'ARCHIVED' } });
  }
  async restoreQuestion(auth: string, id: string) {
    await this.user(auth, ['KT']);
    const q = await this.db.questions.findUnique({ where: { id } });
    if (!q) throw new NotFoundException('Question not found');
    return this.db.questions.update({ where: { id }, data: { status: 'ACTIVE' } });
  }
  async permanentlyDeleteArchivedQuestions(auth: string, body: any) {
    await this.user(auth, ['KT']);
    const ids: string[] = Array.isArray(body?.ids) ? [...new Set<string>(body.ids.map((x: unknown) => String(x)))] : [];
    if (!ids.length || ids.length > 100 || ids.some(id => !/^[0-9a-f-]{36}$/i.test(id))) throw new BadRequestException('Chọn 1–100 câu hỏi đã lưu trữ');
    return this.db.$transaction(async tx => {
      const found = await tx.questions.count({ where: { id: { in: ids }, status: 'ARCHIVED' } });
      if (found !== ids.length) throw new BadRequestException('Chỉ xóa được câu hỏi đã lưu trữ');
      const references = await tx.paperQuestions.count({ where: { question_version_id_relation: { question_id: { in: ids } } } });
      if (references) throw new BadRequestException('Không xóa cứng câu hỏi đã dùng trong đề thi; phải bảo toàn hồ sơ và đáp án phục vụ phúc khảo (BR20)');
      await tx.questionImportSources.deleteMany({ where: { question_id: { in: ids } } });
      await tx.questionVersions.deleteMany({ where: { question_id: { in: ids } } });
      await tx.questions.deleteMany({ where: { id: { in: ids } } });
      return { deleted: ids.length };
    });
  }
  async previewDocx(auth: string, body: { base64?: string }) {
    await this.user(auth, ['KT']);
    return parseQuestionDocx(String(body?.base64 || ''));
  }
  async students(auth: string) {
    await this.user(auth, ['KT']);
    return this.db.students.findMany({ include: { user_id_relation: { select: { full_name: true, username: true, email: true, phone: true } } }, orderBy: { student_code: 'asc' } });
  }
  async proctors(auth: string) {
    await this.user(auth, ['KT']);
    // Match the same eligibility rules used at assignment time. A GT role without
    // a lecturer record cannot be assigned to a room.
    return this.db.lecturers.findMany({
      where: { user_id_relation: {
        status: 'ACTIVE',
        user_roles_user_id_rel: { some: { role_id_relation: { code: 'GT' } } },
      } },
      include: { user_id_relation: { select: { full_name: true, username: true, email: true } } },
      orderBy: { lecturer_code: 'asc' },
    });
  }
  async paperPreview(auth: string, campaignId: string, campaignSubjectId?: string) {
    await this.user(auth, ['KT']);
    const cs = await this.db.campaignSubjects.findFirst({ where: { campaign_id: campaignId, ...(campaignSubjectId?{id:campaignSubjectId}:{}) } });
    if (!cs) throw new NotFoundException('Không tìm thấy môn thuộc đợt');
    const paper = await this.paperForSubject(cs.id);
    if (!paper) return null;
    return this.db.examPapers.findUnique({where:{id:paper.id},include:{
      exam_paper_subjects_paper_id_rel:{include:{campaign_subject_id_relation:{include:{subject_id_relation:true}}}},
      paper_questions_paper_id_rel:{orderBy:{original_sort_no:'asc'},include:{question_version_id_relation:{include:{
        question_id_relation:{include:{pool_id_relation:{include:{subject_id_relation:true}}}}
      }}}}
    }});
  }
  async importQuestions(auth: string, b: any) {
    const actor = await this.user(auth, ['KT']);
    const preview = await this.importPreview(auth, b);
    if (preview.errorCount) throw new BadRequestException({ message: 'Import bị chặn: có câu hỏi lỗi hoặc trùng', rows: preview.rows.filter((r: any) => !r.valid) });
    // All-or-nothing batch; do not partially import before a later row fails.
    return this.db.$transaction(async tx => {
      const pool = await tx.questionPools.findFirst({ where: { subject_id: String(b.subjectId) } });
      if (!pool) throw new NotFoundException('Ngân hàng học phần không tồn tại');
      const existing = await tx.questions.findMany({ include: { question_versions_question_id_rel: { orderBy: { version: 'desc' }, take: 1 } } });
      const signatures = new Set(existing.map(q => this.questionSignature(q.question_versions_question_id_rel[0] || {})));
      const results: any[] = [];
      for (const [i, item] of b.items.entries()) {
        const key = this.questionSignature(item);
        if (signatures.has(key)) throw new BadRequestException(`Câu ${i + 1} trùng toàn ngân hàng (không ghi một phần lô)`);
        signatures.add(key);
        const question = await tx.questions.create({ data: { pool_id: pool.id, type: item.type, difficulty_level: Number(item.difficulty ?? 1), default_score: String(item.score ?? 1), status: 'ACTIVE', created_by: actor.id,
          question_versions_question_id_rel: { create: { version: 1, content: String(item.content).trim(), options_snapshot: item.type === 'ESSAY' ? undefined : item.options, rubric_snapshot: item.type === 'ESSAY' ? (item.rubric || { description: 'Manual grading' }) : undefined } } } });
        results.push({ row: i + 1, success: true, question });
      }
      return results;
    }, { isolationLevel: 'Serializable' });
  }

  async campaigns(auth: string) {
    await this.user(auth, ['KT']);
    return this.db.examCampaigns.findMany({
      include: {
        campaign_subjects_campaign_id_rel: { include: {
          subject_id_relation: true,
          exam_paper_subjects_campaign_subject_id_rel: { include: {
            paper_id_relation: { include: { paper_questions_paper_id_rel: true } },
          } },
        } },
        exam_sessions_campaign_id_rel: { include: {
          session_subjects_session_id_rel: { include: {
            session_rooms_session_subject_id_rel: { include: { room_id_relation: true } },
          } },
        } },
      },
      orderBy: { created_at: 'desc' },
    });
  }
  async createCampaign(auth: string, b: any) {
    const user = await this.user(auth, ['KT']);
    const name = String(b?.name || '').trim();
    const ids: string[] = Array.isArray(b?.subjectIds) ? [...new Set<string>(b.subjectIds.map((v: unknown) => String(v)))] : b?.subjectId ? [String(b.subjectId)] : [];
    if (!name || !ids.length || ids.length > 20) throw new BadRequestException('Cần tên đợt thi và 1–20 học phần');
    const found = await this.db.subjects.count({ where: { id: { in: ids }, status: 'ACTIVE' } });
    if (found !== ids.length) throw new BadRequestException('Có học phần không tồn tại hoặc không hoạt động');
    return this.db.examCampaigns.create({ data: {
      code: `DEMO-${Date.now()}-${randomUUID().slice(0, 6)}`, name, status: 'DRAFT', created_by: user.id,
      campaign_subjects_campaign_id_rel: { create: ids.map(subject_id => ({ subject_id, has_essay: false, pass_score: '5', status: 'DRAFT' })) },
    } });
  }
  async updateCampaign(auth: string, id: string, b: any) {
    await this.user(auth, ['KT']);
    const campaign = await this.db.examCampaigns.findUnique({ where: { id }, include: { campaign_subjects_campaign_id_rel: { include: { exam_paper_subjects_campaign_subject_id_rel: true, session_subjects_campaign_subject_id_rel: true } } } });
    if (!campaign) throw new NotFoundException('Campaign not found');
    const name = String(b?.name ?? campaign.name).trim();
    if (!name) throw new BadRequestException('Campaign name is required');
    const subjects = campaign.campaign_subjects_campaign_id_rel;
    const hasSessions = await this.db.examSessions.count({ where: { campaign_id: id } }) > 0;
    if (b?.subjectId && subjects[0]?.subject_id !== b.subjectId && (hasSessions || subjects.some((cs: any) => cs.exam_paper_subjects_campaign_subject_id_rel.length || cs.session_subjects_campaign_subject_id_rel.length) || subjects.length !== 1)) {
      throw new BadRequestException('Cannot change subject after a paper or exam session has been created');
    }
    return this.db.$transaction(async tx => {
      if (b?.subjectId && subjects[0]?.subject_id !== b.subjectId) {
        await tx.campaignSubjects.update({ where: { id: subjects[0].id }, data: { subject_id: b.subjectId } });
      }
      return tx.examCampaigns.update({ where: { id }, data: { name } });
    });
  }
  async deleteCampaign(auth: string, id: string) {
    const actor = await this.user(auth, ['KT']);
    // Delete only an UNUSED campaign. Legacy selection rules are campaign-owned,
    // unlike reusable Barem templates, and must be removed with their rule items.
    try {
      return await this.db.$transaction(async tx => {
        const campaign = await tx.examCampaigns.findUnique({ where: { id } });
        if (!campaign) throw new NotFoundException('Không tìm thấy kỳ thi');
        const [paperCount, sessionCount] = await Promise.all([
          tx.examPapers.count({ where: { campaign_id: id } }),
          tx.examSessions.count({ where: { campaign_id: id } }),
        ]);
        if (paperCount || sessionCount) throw new BadRequestException(
          `Không thể xóa kỳ thi đã có ${paperCount} đề hoặc ${sessionCount} phiên thi. Xóa đề nháp trước hoặc đóng kỳ thi để lưu hồ sơ.`,
        );
        const rules = await tx.selectionRules.findMany({ where: { OR: [
          { campaign_id: id },
          { campaign_subject_id_relation: { campaign_id: id } },
        ] }, select: { id: true } });
        const ruleIds = rules.map(rule => rule.id);
        if (ruleIds.length) {
          const otherPaperUses = await tx.examPapers.count({ where: { rule_id: { in: ruleIds } } });
          if (otherPaperUses) throw new BadRequestException('Không thể xóa: quy tắc chọn câu còn được đề thi sử dụng');
          await tx.selectionRuleItems.deleteMany({ where: { rule_id: { in: ruleIds } } });
          await tx.selectionRules.deleteMany({ where: { id: { in: ruleIds } } });
        }
        await tx.examCampaigns.delete({ where: { id } });
        await tx.auditLogs.create({ data: { actor_user_id: actor.id,
          action: 'CAMPAIGN_DELETED', entity_type: 'exam_campaigns', entity_id: id,
          after_data: { campaignCode: campaign.code, removedLegacyRules: ruleIds.length },
          created_at: new Date() } });
        return { success: true, removedLegacyRules: ruleIds.length };
      }, { isolationLevel: 'Serializable' });
    } catch (error: unknown) {
      if (error && typeof error === 'object' && 'code' in error && error.code === 'P2003') {
        throw new BadRequestException('Kỳ thi vẫn có dữ liệu liên quan; làm mới và kiểm tra trước khi xóa.');
      }
      throw error;
    }
  }
  // Supervisor CR: một đề gốc có thể bao gồm câu hỏi từ nhiều học phần trong cùng đợt.
  // exam_paper_subjects links multiple campaign_subject rows to the SAME immutable paper.
  private async paperForSubject(campaignSubjectId: string) {
    const link = await this.db.examPaperSubjects.findUnique({ where: { campaign_subject_id: campaignSubjectId },
      include: { paper_id_relation: { include: { paper_questions_paper_id_rel: { include: { question_version_id_relation: { include: { question_id_relation: { select: { type: true } } } } } } } } } });
    if (link) return link.paper_id_relation;
    return null;
  }

  /** Fail with an actionable API error when the checked-in Prisma Client is stale. */
  private baremClient(client: Pick<PrismaService, "baremTemplates"> = this.db) {
    const model = client.baremTemplates;
    if (!model) throw new ServiceUnavailableException(
      'Prisma Client chưa có BaremTemplates. Chạy npm run db:generate tại thư mục gốc rồi khởi động lại API.',
    );
    return model;
  }
  /** The library has no campaign/subject association. Published templates are immutable. */
  async barems(auth: string) {
    await this.user(auth, ['KT']);
    return this.baremClient().findMany({ orderBy: [{ created_at: 'desc' }, { name: 'asc' }] });
  }
  async createBarem(auth: string, body: unknown) {
    const actor = await this.user(auth, ['KT']);
    let input: ReturnType<typeof validateBaremDraft>;
    try { input = validateBaremDraft(body); }
    catch (error) { throw new BadRequestException(error instanceof Error ? error.message : String(error)); }
    return this.baremClient().create({ data: {
      name: input.name, difficulty_percentages: input.difficultyPercentages,
      type_percentages: input.typePercentages, status: 'DRAFT', created_by: actor.id,
    } });
  }
  async updateBarem(auth: string, id: string, body: unknown) {
    await this.user(auth, ['KT']);
    let input: ReturnType<typeof validateBaremDraft>;
    try { input = validateBaremDraft(body); }
    catch (error) { throw new BadRequestException(error instanceof Error ? error.message : String(error)); }
    return this.db.$transaction(async tx => {
      const changed = await this.baremClient(tx).updateMany({ where: { id, status: 'DRAFT' },
        data: { name: input.name, difficulty_percentages: input.difficultyPercentages, type_percentages: input.typePercentages } });
      if (changed.count !== 1) throw new BadRequestException('Chỉ có thể sửa Barem chưa ban hành');
      return this.baremClient(tx).findUnique({ where: { id } });
    });
  }
  async publishBarem(auth: string, id: string) {
    const actor = await this.user(auth, ['KT']);
    return this.db.$transaction(async tx => {
      const row = await this.baremClient(tx).findUnique({ where: { id } });
      if (!row || row.status !== 'DRAFT') throw new BadRequestException('Barem không còn ở trạng thái chưa ban hành');
      try {
        validateBaremPercentages(row.difficulty_percentages, BAREM_LEVELS, 'Độ khó');
        validateBaremPercentages(row.type_percentages, BAREM_TYPES, 'Loại câu');
      } catch (error) { throw new BadRequestException(error instanceof Error ? error.message : String(error)); }
      const changed = await this.baremClient(tx).updateMany({ where: { id, status: 'DRAFT' },
        data: { status: 'PUBLISHED', published_by: actor.id, published_at: new Date() } });
      if (changed.count !== 1) throw new BadRequestException('Barem vừa được chỉnh sửa/ban hành ở nơi khác');
      return this.baremClient(tx).findUnique({ where: { id } });
    });
  }
  async deleteBarem(auth: string, id: string) {
    await this.user(auth, ['KT']);
    return this.db.$transaction(async tx => {
      const changed = await this.baremClient(tx).deleteMany({ where: { id, status: 'DRAFT' } });
      if (changed.count !== 1) throw new BadRequestException('Chỉ được xóa Barem chưa ban hành');
      return { deleted: true };
    });
  }

  async buildPaper(auth: string, campaignId: string, b: any) {
    const u = await this.user(auth, ['KT']);
    const campaign = await this.db.examCampaigns.findUnique({ where: { id: campaignId } });
    if (!campaign || campaign.status === 'CLOSED')
      throw new BadRequestException('Kỳ thi không tồn tại hoặc đã đóng; không thể tạo đề.');
    if (await this.db.examSessions.count({ where: { campaign_id: campaignId, start_time: { lte: new Date() } } }))
      throw new BadRequestException('Kỳ thi đã bắt đầu hoặc đã diễn ra; không thể sửa/tạo đề.');
    const draftPaperId = b?.draftPaperId ? String(b.draftPaperId) : '';
    if (draftPaperId) {
      if (b?.confirmLock === true) throw new BadRequestException('Cập nhật nháp và khóa đề là hai thao tác riêng');
      const draft = await this.db.examPapers.findFirst({ where: { id: draftPaperId, status: 'DRAFT', campaign_id: campaignId } });
      if (!draft) throw new BadRequestException('Không tìm thấy đề nháp thuộc đợt hoặc đề đã khóa');
    }
    const selectedIds: string[] = Array.isArray(b?.campaignSubjectIds) && b.campaignSubjectIds.length
      ? [...new Set<string>(b.campaignSubjectIds.map((id: unknown) => String(id)))]
      : [String(b?.campaignSubjectId || '')];
    if (!selectedIds.length || selectedIds.length > 20 || selectedIds.some(id => !id)) throw new BadRequestException('Chọn 1–20 môn thuộc đợt');
    const subjects = await this.db.campaignSubjects.findMany({ where: { id: { in: selectedIds }, campaign_id: campaignId }, include: {
      exam_paper_subjects_campaign_subject_id_rel: true,
      subject_id_relation: { select: { name: true } } } });
    if (subjects.length !== selectedIds.length) throw new BadRequestException('Môn được chọn không thuộc cùng đợt');
    const occupied = subjects.filter(cs =>
      cs.exam_paper_subjects_campaign_subject_id_rel.some(link => link.paper_id !== draftPaperId));
    if (occupied.length) {
      const names = occupied.map(cs => cs.subject_id_relation.name).join(', ');
      throw new BadRequestException(`Môn ${names} đã có đề trong đợt này. Mỗi môn chỉ liên kết một đề đang lưu. Nếu đề chưa khóa, hãy xóa đề chưa khóa trong danh sách đợt thi rồi tạo lại; đề đã khóa không thể thay thế.`);
    }
    // One exam paper per campaign; subject links list every included subject without a representative.
    const existingCampaignPapers = await this.db.examPapers.findMany({ where: { campaign_id: campaignId }, select: { id: true } });
    if (existingCampaignPapers.some(p => p.id !== draftPaperId))
      throw new BadRequestException('Kỳ thi đã có đề. Hãy tiếp tục đề nháp hiện có.');
    const campaignSubjectCount = await this.db.campaignSubjects.count({ where: { campaign_id: campaignId } });
    const rulesBySubject = b?.ruleIdsBySubject && typeof b.ruleIdsBySubject === 'object' ? b.ruleIdsBySubject : {};
    const manualIds: string[] = Array.isArray(b?.questionIds) ? [...new Set<string>(b.questionIds.map((v: unknown) => String(v)))] : [];
    const plansInput: any[] | null = Array.isArray(b?.baremPlans) && b.baremPlans.length ? b.baremPlans : null;
    if (campaignSubjectCount > 1 && selectedIds.length !== campaignSubjectCount)
      throw new BadRequestException('Đợt nhiều môn phải soạn một đề tổng hợp bao gồm tất cả các môn, không chọn môn đại diện');
    if (!plansInput && !manualIds.length && !b?.sharedRuleId && subjects.some(cs => !rulesBySubject[cs.id] && !(subjects.length === 1 && b?.ruleId))) throw new BadRequestException('Chọn câu thủ công hoặc barem đã ban hành cho từng môn');
    const poolIds = subjects.map(cs => cs.subject_id);
    const available = await this.db.questions.findMany({ where: { status: 'ACTIVE', pool_id_relation: { subject_id: { in: poolIds } } },
      include: { pool_id_relation: true, question_versions_question_id_rel: { orderBy: { version: 'desc' }, take: 1 } }, take: 10000 });
    const selected: typeof available = [];
    const scoreById = new Map<string, number>();
    const ruleNames: string[] = [];
    const sharedRuleId = String(b?.sharedRuleId || '');
    // A new reusable Barem only receives a question count here, per subject and per draft.
    // Legacy campaign-bound selection rules remain readable for historical compatibility.
    const baremSnapshot: Array<{ campaignSubjectId: string; subjectId: string; questionCount: number;
      baremId: string; name: string; difficultyPercentages: Record<string,number>; typePercentages: Record<string,number> }> = [];
    if (plansInput) {
      if (plansInput.length !== subjects.length ||
          new Set(plansInput.map((p:any)=>String(p?.campaignSubjectId))).size !== subjects.length)
        throw new BadRequestException('Phải chọn số câu và Barem cho đúng từng môn trong đề');
      const plans = [];
      for (const cs of subjects) {
        const plan = plansInput.find((p:any)=>String(p?.campaignSubjectId)===cs.id);
        const count = plan?.questionCount;
        if (!plan || !Number.isInteger(count) || count < 1 || count > 200)
          throw new BadRequestException(`Môn ${cs.subject_id_relation.name}: số câu phải là số nguyên 1–200`);
        const barem = await this.baremClient().findFirst({
          where: { id: String(plan.baremId || ''), status: 'PUBLISHED' },
        });
        if (!barem) throw new BadRequestException(`Môn ${cs.subject_id_relation.name}: Barem chưa ban hành hoặc không tồn tại`);
        let difficulty: Record<string, number>, types: Record<string, number>;
        try {
          difficulty = validateBaremPercentages(barem.difficulty_percentages, BAREM_LEVELS, 'Độ khó');
          types = validateBaremPercentages(barem.type_percentages, BAREM_TYPES, 'Loại câu');
        } catch (error) { throw new BadRequestException(error instanceof Error ? error.message : String(error)); }
        plans.push({ cs, count, barem, difficulty, types });
        baremSnapshot.push({ campaignSubjectId: cs.id, subjectId: cs.subject_id, questionCount: count,
          baremId: barem.id, name: barem.name, difficultyPercentages: difficulty, typePercentages: types });
      }
      const totalCount = plans.reduce((sum, p) => sum + p.count, 0);
      if (totalCount > 200) throw new BadRequestException('Tổng số câu của đề tối đa 200');
      if (b?.sharedRuleId || b?.ruleId || Object.values(rulesBySubject).some(Boolean))
        throw new BadRequestException('Không trộn Barem thư viện với quy tắc cũ của đợt');
      if (manualIds.length) {
        if (b?.allowManualDeviation !== true) throw new BadRequestException('Cần xác nhận độ lệch Barem trong giỏ trước khi khóa đề');
        selected.push(...available.filter(q => manualIds.includes(q.id)));
      } else {
        for (const plan of plans) {
          const pool = available.filter(q => q.pool_id_relation.subject_id === plan.cs.subject_id);
          const requiredByLevel = apportionBarem(plan.difficulty, BAREM_LEVELS, plan.count);
          const requiredByType = apportionBarem(plan.types, BAREM_TYPES, plan.count);
          const rows = BAREM_LEVELS.filter(level => requiredByLevel[level] > 0).map(level => ({
            difficulty_level: level, quantity: requiredByLevel[level], question_type: null, pool_id: null, score_each: null,
          }));
          try {
            const generated = allocateQuestions(secureShuffle(pool), rows,
              requiredByType as { MCQ_SINGLE: number; MCQ_MULTI: number; ESSAY: number });
            selected.push(...generated.questions);
          } catch (error) {
            throw new BadRequestException(`Môn ${plan.cs.subject_id_relation.name} — Barem ${plan.barem.name}: ${error instanceof Error ? error.message : String(error)}`);
          }
        }
      }
      ruleNames.push(...plans.map(p => p.barem.name));
    } else if (manualIds.length > 0 && b?.allowManualDeviation === true) {
      if (sharedRuleId) {
        const rule = await this.db.selectionRules.findFirst({where: {
          id: sharedRuleId, campaign_id: campaignId, campaign_subject_id: null, status: 'PUBLISHED'
        }});
        if (!rule?.subject_allocations || subjects.length < 2)
          throw new BadRequestException('Barem chung không hợp lệ cho các môn đã chọn');
        const allowedIds = new Set((rule.subject_allocations as Array<{campaignSubjectId:string}>).map(x=>x.campaignSubjectId));
        if (subjects.length !== allowedIds.size || subjects.some(cs=>!allowedIds.has(cs.id)))
          throw new BadRequestException('Giỏ phải thuộc đúng các môn trong Barem chung');
        ruleNames.push(rule.name);
      } else {
        for (const cs of subjects) {
          const ruleId = rulesBySubject[cs.id] || (subjects.length === 1 ? b?.ruleId : null);
          if (!ruleId) continue;
          const rule = await this.db.selectionRules.findFirst({where: {
            id: String(ruleId), campaign_id: campaignId, subject_id: cs.subject_id,
            campaign_subject_id: campaignSubjectCount > 1 ? cs.id : null,
            status: 'PUBLISHED'
          }});
          if (!rule) throw new BadRequestException(`Barem không hợp lệ cho môn ${cs.subject_id_relation.name}`);
          ruleNames.push(rule.name);
        }
      }
      selected.push(...available.filter(q=>manualIds.includes(q.id)));
    } else if(sharedRuleId){
      if(subjects.length<2)throw new BadRequestException('Barem chung chỉ áp dụng cho đề nhiều môn');
      if(Object.keys(rulesBySubject).some(id=>rulesBySubject[id])||b?.ruleId)
        throw new BadRequestException('Chọn barem chung HOẶC barem riêng từng môn, không sử dụng đồng thời');
      const shared=await this.db.selectionRules.findFirst({where:{id:sharedRuleId,campaign_id:campaignId,
        campaign_subject_id:null,status:'PUBLISHED'},include:{selection_rule_items_rule_id_rel:true}});
      if(!shared?.subject_allocations)throw new BadRequestException('Barem chung không tồn tại hoặc chưa ban hành');
      const needed=shared.selection_rule_items_rule_id_rel.reduce((sum,r)=>sum+r.quantity,0);
      const allCs=await this.db.campaignSubjects.findMany({where:{campaign_id:campaignId}});
      const shares=parseStoredShares(shared.subject_allocations,allCs,needed);
      if(shares.length!==subjects.length||shares.some(a=>!subjects.some(cs=>cs.id===a.campaignSubjectId)))
        throw new BadRequestException('Đề phải bao gồm tất cả các môn được chia trong barem chung');
      const quotas=storedTypeCounts(shared.question_type_counts,needed);
      if(!quotas)throw new BadRequestException('Barem chung chưa có phân bổ loại câu');
      const subjectShares=shares.map(s=>({subjectId:subjects.find(cs=>cs.id===s.campaignSubjectId)!.subject_id,count:s.count}));
      try {
        const allocation=allocateSharedQuestions(manualIds.length?available.filter(q=>manualIds.includes(q.id)):available,
          subjectShares,shared.selection_rule_items_rule_id_rel,quotas,manualIds.length>0);
        selected.push(...allocation);
      } catch (err) { throw new BadRequestException(`Barem chung ${shared.name}: ${err instanceof Error?err.message:String(err)}`); }
      ruleNames.push(shared.name);
    } else for (const cs of subjects) {
      const pool = available.filter(q => q.pool_id_relation.subject_id === cs.subject_id);
      const ruleId = rulesBySubject[cs.id] || (subjects.length === 1 ? b?.ruleId : null);
      const rule = ruleId ? await this.db.selectionRules.findFirst({ where: {
        id: String(ruleId), subject_id: cs.subject_id, campaign_id: campaignId,
        campaign_subject_id: campaignSubjectCount > 1 ? cs.id : null, status: 'PUBLISHED',
      }, include: { selection_rule_items_rule_id_rel: true } }) : null;
      if (ruleId && !rule) throw new BadRequestException(`Barem không hợp lệ cho môn ${cs.subject_id_relation.name}`);
      const manuallyPicked = manualIds.length ? pool.filter(q => manualIds.includes(q.id)) : [];
      let picked = manuallyPicked;
      if (rule) {
        const rows = rule.selection_rule_items_rule_id_rel;
        const required = rows.reduce((sum, row) => sum + row.quantity, 0);
        let quota;
        try { quota = storedTypeCounts(rule.question_type_counts, required); }
        catch (err) { throw new BadRequestException(`Cấu trúc đề ${rule.name}: ${err instanceof Error ? err.message : String(err)}`); }
        try {
          const allocation = allocateQuestions(
            manualIds.length ? manuallyPicked : secureShuffle(pool),
            rows, quota, manualIds.length > 0,
          );
          picked = allocation.questions;
          for (const [id, score] of allocation.scoreById) scoreById.set(id, score);
        } catch (err) {
          throw new BadRequestException(`Môn ${cs.subject_id_relation.name}: ${err instanceof Error ? err.message : String(err)}`);
        }
        ruleNames.push(rule.name);
      }
      if (!picked.length) throw new BadRequestException(`Môn ${cs.subject_id_relation.name} chưa có câu hỏi`);
      selected.push(...picked);
    }
    if (manualIds.length && (selected.length !== manualIds.length || new Set(selected.map(q=>q.id)).size !== manualIds.length)) throw new BadRequestException('Có câu không nằm trong các môn được chọn');
    if (plansInput && subjects.some(cs => !selected.some(q => q.pool_id_relation.subject_id === cs.subject_id)))
      throw new BadRequestException('Đề tổng hợp phải có ít nhất một câu hỏi cho từng môn; không thể lưu đề thiếu môn.');
    if (!selected.length || selected.length > 200) throw new BadRequestException('Đề phải có 1–200 câu');
    if (selected.some(q => !q.question_versions_question_id_rel[0])) throw new BadRequestException('Có câu thiếu phiên bản nội dung');
    const firstSubject = subjects[0];
    // Suggestion never persists an exam paper or reserves campaign subjects.
    // Selecting/editing/removing questions in the browser must be possible before confirmation.
    if (b?.suggestOnly === true) return {
      questionIds: selected.map(q=>q.id), total: selected.length,
      subjects: subjects.map(cs=>({ id:cs.id, name:cs.subject_id_relation.name })),
      message: 'Đã chọn câu vào giỏ. Có thể thay đổi câu hỏi trước khi xác nhận khóa đề.'
    };
    const confirmLock = b?.confirmLock === true;
    if (confirmLock && (!manualIds.length || b?.allowManualDeviation !== true))
      throw new BadRequestException('Phải kiểm tra giỏ câu hỏi và xác nhận khóa đề.');
    return this.db.$transaction(async tx => {
      for (const cs of subjects) {
        const link = await tx.examPaperSubjects.findUnique({ where: { campaign_subject_id: cs.id } });
        if (link && link.paper_id !== draftPaperId) throw new BadRequestException('Môn vừa được đưa vào đề khác');
      }
      if (draftPaperId) {
        const existing = await tx.examPapers.findFirst({ where: { id: draftPaperId, status: 'DRAFT', campaign_id: campaignId }, include: { exam_paper_subjects_paper_id_rel: true } });
        if (!existing) throw new BadRequestException('Đề đã thay đổi trạng thái, không thể cập nhật');
        const existingSubjectIds = new Set(existing.exam_paper_subjects_paper_id_rel.map(link => link.campaign_subject_id));
        if (existingSubjectIds.size !== subjects.length || subjects.some(cs => !existingSubjectIds.has(cs.id)))
          throw new BadRequestException('Không thay đổi danh sách môn của đề đã lưu. Hãy xóa nháp và tạo lại nếu cần.');
        await tx.paperQuestions.deleteMany({ where: { paper_id: draftPaperId } });
        await tx.paperQuestions.createMany({ data: selected.map((q, i) => ({
          paper_id: draftPaperId, question_version_id: q.question_versions_question_id_rel[0].id,
          section: q.type === 'ESSAY' ? 'ESSAY' : 'MCQ', original_sort_no: i + 1,
          score: String(scoreById.get(q.id) ?? Number(q.default_score)),
        })) });
        const updated = await tx.examPapers.update({ where: { id: draftPaperId }, data: {
          total_score: String(selected.reduce((sum,q)=>sum+(scoreById.get(q.id) ?? Number(q.default_score)),0)),
          create_mode: ruleNames.length ? 'RULE_ASSISTED' : 'MANUAL',
          shuffle_questions: b?.shuffleQuestions !== false, shuffle_options: b?.shuffleOptions !== false,
        }, include: { paper_questions_paper_id_rel: true } });
        await tx.$executeRaw`UPDATE "exam_papers" SET "barem_snapshot" = ${JSON.stringify(baremSnapshot)}::jsonb WHERE "id" = ${draftPaperId}::uuid`;
        for (const cs of subjects) await tx.campaignSubjects.update({where:{id:cs.id},data:{has_essay: selected.some(q=>q.type==='ESSAY' && q.pool_id_relation.subject_id===cs.subject_id)}});
        await tx.auditLogs.create({ data: { actor_user_id: u.id, action: 'PAPER_DRAFT_UPDATED', entity_type: 'exam_papers', entity_id: draftPaperId,
          after_data: { campaignId, questionCount: selected.length }, created_at: new Date() } });
        return { ...updated, includedSubjects: subjects.map(cs=>({id:cs.id,name:cs.subject_id_relation.name})) };
      }
      const paper = await tx.examPapers.create({ data: {
        campaign_id: campaignId, title: subjects.length > 1 ? `Đề tổng hợp ${subjects.map(cs=>cs.subject_id_relation.name).join(' + ')}` : `Đề ${firstSubject.subject_id_relation.name}`,
        create_mode: ruleNames.length ? 'RULE_ASSISTED' : 'MANUAL',
        rule_id: sharedRuleId || (subjects.length===1?String(b?.ruleId||''):null)||null, shuffle_questions: b?.shuffleQuestions !== false, shuffle_options: b?.shuffleOptions !== false,
        total_score: String(selected.reduce((sum,q)=>sum+(scoreById.get(q.id) ?? Number(q.default_score)),0)), status: confirmLock?'LOCKED':'DRAFT', created_by: u.id,
        locked_by: confirmLock?u.id:null, locked_at: confirmLock?new Date():null,
        paper_questions_paper_id_rel: { create: selected.map((q,i)=>({question_version_id:q.question_versions_question_id_rel[0].id,
          section: q.type === 'ESSAY' ? 'ESSAY' : 'MCQ', original_sort_no:i+1, score:String(scoreById.get(q.id) ?? Number(q.default_score))})) }
      }, include: {paper_questions_paper_id_rel:true} });
      // Persist the exact template version selected for each subject. A published Barem cannot be edited.
      if (baremSnapshot.length) {
        await tx.$executeRaw`UPDATE "exam_papers" SET "barem_snapshot" = ${JSON.stringify(baremSnapshot)}::jsonb WHERE "id" = ${paper.id}::uuid`;
      }
      await tx.examPaperSubjects.createMany({ data: subjects.map(cs=>({paper_id:paper.id,campaign_subject_id:cs.id})) });
      for (const cs of subjects) await tx.campaignSubjects.update({where:{id:cs.id},data:{has_essay: selected.some(q=>q.type==='ESSAY' && q.pool_id_relation.subject_id===cs.subject_id)}});
      if (confirmLock) await tx.auditLogs.create({data:{actor_user_id:u.id,action:'PAPER_LOCKED',
        entity_type:'exam_papers',entity_id:paper.id,after_data:{paperId:paper.id,questionCount:selected.length,
          manualDeviationAccepted:true},created_at:new Date()}});
      return { ...paper, includedSubjects: subjects.map(cs=>({id:cs.id,name:cs.subject_id_relation.name})) };
    }, {isolationLevel:'Serializable'});
  }

  async deleteUnconfirmedPaper(auth: string, campaignId: string, paperId: string) {
    const actor = await this.user(auth, ['KT']);
    return this.db.$transaction(async tx => {
      const paper = await tx.examPapers.findFirst({where:{id:paperId,
        campaign_id: campaignId}});
      if (!paper) throw new NotFoundException('Không tìm thấy đề thi trong đợt');
      if (paper.status !== 'DRAFT') throw new BadRequestException('Đề đã khóa không thể xóa; phải bảo toàn hồ sơ thi');
      if (await tx.examAttempts.count({where:{paper_id:paperId}}))
        throw new BadRequestException('Đề đã có lượt thi, không được xóa');
      await tx.examPaperSubjects.deleteMany({where:{paper_id:paperId}});
      await tx.paperQuestions.deleteMany({where:{paper_id:paperId}});
      await tx.examPapers.delete({where:{id:paperId}});
      await tx.auditLogs.create({data:{actor_user_id:actor.id,action:'PAPER_UNCONFIRMED_DELETED',
        entity_type:'exam_papers',entity_id:paperId,after_data:{campaignId},created_at:new Date()}});
      return {deleted:true};
    }, {isolationLevel:'Serializable'});
  }

  async lockPaper(auth: string, campaignId: string, paperId: string) {
    const u = await this.user(auth, ['KT']);
    const paper = await this.db.examPapers.findFirst({ where: { id: paperId,
      campaign_id: campaignId }, include: { paper_questions_paper_id_rel:true } });
    if (!paper || paper.status !== 'DRAFT' || !paper.paper_questions_paper_id_rel.length) throw new BadRequestException('Chỉ khóa đề DRAFT đã có câu hỏi');
    return this.db.$transaction(async tx => {
      const updated = await tx.examPapers.updateMany({where:{id:paperId,status:'DRAFT'},data:{status:'LOCKED',locked_by:u.id,locked_at:new Date()}});
      if (!updated.count) throw new BadRequestException('Đề đã đổi trạng thái');
      await tx.auditLogs.create({data:{actor_user_id:u.id,action:'PAPER_LOCKED',entity_type:'exam_papers',entity_id:paperId,
        after_data:{paperId,questionCount:paper.paper_questions_paper_id_rel.length},created_at:new Date()}});
      return tx.examPapers.findUnique({where:{id:paperId}});
    });
  }

  /** Scheduling is campaign/paper scoped. A selected representative subject is never needed. */
  private async lockedPaperForCampaign(campaignId: string) {
    const campaign = await this.db.examCampaigns.findUnique({ where: { id: campaignId },
      include: { campaign_subjects_campaign_id_rel: { select: { id: true } } } });
    if (!campaign) throw new NotFoundException('Đợt thi không tồn tại');
    const papers = await this.db.examPapers.findMany({ where: {
      status: 'LOCKED', campaign_id: campaignId,
    }, include: { exam_paper_subjects_paper_id_rel: { select: { campaign_subject_id: true } },
      paper_questions_paper_id_rel: { include: { question_version_id_relation: true } } } });
    if (!papers.length) throw new BadRequestException('Đợt thi chưa có đề đã khóa');
    if (papers.length !== 1) throw new BadRequestException('Đợt thi có nhiều đề đã khóa độc lập. Cần thống nhất một đề trước khi phân phòng, không chọn môn đại diện.');
    const paper = papers[0];
    const linked = new Set(paper.exam_paper_subjects_paper_id_rel.map(x => x.campaign_subject_id));
    const required = campaign.campaign_subjects_campaign_id_rel.map(x => x.id);
    if (!required.every(id => linked.has(id))) {
      throw new BadRequestException('Đề đã khóa chưa bao gồm đầy đủ các môn của đợt thi; hãy hoàn thiện đề tổng hợp trước khi phân phòng.');
    }
    return paper;
  }

  /** A campaign with any started exam session is historical: do not add new rooms/sessions. */
  private async ensureCampaignNotStarted(campaignId: string) {
    const started = await this.db.examSessions.count({ where: {
      campaign_id: campaignId, start_time: { lte: new Date() },
    } });
    if (started) throw new BadRequestException('Kỳ thi đã bắt đầu hoặc đã diễn ra; không thể tạo thêm phân phòng.');
  }

  private timeWindow(start: Date, end: Date) { return { start, end }; }
  private async ensureNoConflict(tx: any, start: Date, end: Date, roomId: string, lecturerId?: string, studentIds: string[] = []) {
    const existing = await tx.sessionRooms.findMany({
      where: { session_subject_id_relation: { session_id_relation: { start_time: { lt: end } }, end_time: { gt: start } } },
      include: { session_subject_id_relation: { include: { session_id_relation: true } }, room_proctors_session_room_id_rel: true, exam_registrations_session_room_id_rel: true }
    });
    const active = existing.filter((r: any) => r.status !== 'CLOSED');
    if (active.some((r: any) => r.room_id === roomId)) throw new BadRequestException('Phòng máy đã có phiên thi trùng giờ');
    if (lecturerId && active.some((r: any) => r.room_proctors_session_room_id_rel.some((p: any) => p.lecturer_id === lecturerId && p.status === 'ACTIVE'))) throw new BadRequestException('Giám thị đã được phân công phiên thi trùng giờ');
    const conflicting = active.flatMap((r: any) => r.exam_registrations_session_room_id_rel).filter((reg: any) => studentIds.includes(reg.student_id));
    if (conflicting.length) throw new BadRequestException(`Có ${new Set(conflicting.map((r:any)=>r.student_id)).size} sinh viên bị trùng lịch thi`);
  }
  async schedule(auth: string, id: string, b: any) {
    const user = await this.user(auth, ['KT']);
    const paperForSession = await this.lockedPaperForCampaign(id);
    await this.ensureCampaignNotStarted(id);
    const room = b.roomId ? await this.db.examRooms.findUnique({ where: { id: String(b.roomId) } }) : await this.db.examRooms.findFirst({where:{status:'ACTIVE'}});
    if (!room || room.status !== 'ACTIVE') throw new BadRequestException('Phòng thi không tồn tại hoặc không hoạt động');
    if (typeof b.startTime !== 'string' || !/([zZ]|[+-]\d{2}:\d{2})$/.test(b.startTime)) throw new BadRequestException('Giờ bắt đầu phải có múi giờ UTC/GMT+7 rõ ràng');
    const start = new Date(b.startTime);
    const minutes = Number(b.minutes);
    if (!b.startTime || !Number.isFinite(start.getTime()) || start.getTime() <= Date.now()) throw new BadRequestException('Chọn giờ bắt đầu hợp lệ trong tương lai');
    if (!Number.isInteger(minutes) || minutes < 5 || minutes > 180) throw new BadRequestException('Thời lượng phải từ 5 đến 180 phút');
    const end = new Date(start.getTime() + minutes * 60000);
    const selectedIds: string[] = Array.isArray(b.studentIds) ? [...new Set<string>(b.studentIds.map((x: unknown) => String(x)))] : [];
    if (!selectedIds.length) throw new BadRequestException('Phải chọn ít nhất một sinh viên trước khi phân phòng.');
    return this.db.$transaction(async tx => {
      const students = await tx.students.findMany({ where: { id: { in: selectedIds } } });
      if (students.length !== selectedIds.length) throw new BadRequestException('Danh sách sinh viên không hợp lệ');
      if (room.capacity && students.length > room.capacity) throw new BadRequestException(`Phòng chỉ có ${room.capacity} chỗ`);
      const lecturer = b.proctorId ? await tx.lecturers.findUnique({ where: { id: String(b.proctorId) } }) : null;
      if (b.proctorId && !lecturer) throw new BadRequestException('Giám thị không hợp lệ');
      await this.ensureNoConflict(tx, start, end, room.id, lecturer?.id, selectedIds);
      const session = await tx.examSessions.create({ data: { campaign_id: id, code: `S${Date.now()}`, name: 'Phiên thi', start_time: start, status: 'READY', session_subjects_session_id_rel: { create: { paper_id: paperForSession.id, end_time: end, status: 'READY', session_rooms_session_subject_id_rel: { create: { room_id: room.id, status: 'READY', opened_at: start, released_at: start } } } } }, include: { session_subjects_session_id_rel: { include: { session_rooms_session_subject_id_rel: true } } } });
      const sessionRoomId = session.session_subjects_session_id_rel[0].session_rooms_session_subject_id_rel[0].id;
      if (selectedIds.length) await tx.examRegistrations.createMany({ data: selectedIds.map(student_id => ({ student_id, session_room_id: sessionRoomId, attendance: 'UNKNOWN', status: 'REGISTERED' })) });
      if (lecturer) await tx.roomProctors.create({ data: { lecturer_id: lecturer.id, session_room_id: sessionRoomId, assigned_by: user.id, status: 'ACTIVE' } });
      await tx.examCampaigns.update({ where: { id }, data: { status: 'READY' } });
      return { sessionId: session.id, roomId: sessionRoomId, registered: selectedIds.length, startTime: start, endTime: end };
    }, { isolationLevel: 'Serializable' });
  }
  async assignStudents(auth: string, roomId: string, b: any) {
    await this.user(auth, ['KT']);
    const ids: string[] = Array.isArray(b?.studentIds) ? [...new Set<string>(b.studentIds.map((x: unknown) => String(x)))] : [];
    if (!ids.length) throw new BadRequestException('Chọn ít nhất một sinh viên');
    return this.db.$transaction(async tx => {
      const room = await tx.sessionRooms.findUnique({ where: { id: roomId }, include: { room_id_relation: true, session_subject_id_relation: { include: { session_id_relation: true } }, exam_registrations_session_room_id_rel: true } });
      if (!room) throw new NotFoundException('Không tìm thấy phiên/phòng thi');
      if ((room.opened_at && room.opened_at <= new Date()) || (room.released_at && room.released_at <= new Date()) || room.status === 'CLOSED') throw new BadRequestException('Không thể thay danh sách sau khi mở phòng');
      const students = await tx.students.findMany({ where: { id: { in: ids } } });
      if (students.length !== ids.length) throw new BadRequestException('Danh sách sinh viên không hợp lệ');
      if (room.room_id_relation.capacity && ids.length > room.room_id_relation.capacity) throw new BadRequestException('Vượt sức chứa phòng');
      const start = room.session_subject_id_relation.session_id_relation.start_time;
      const end = room.session_subject_id_relation.end_time;
      const others = await tx.sessionRooms.findMany({ where: { id: { not: roomId }, session_subject_id_relation: { session_id_relation: { start_time: { lt: end } }, end_time: { gt: start } } }, include: { exam_registrations_session_room_id_rel: true } });
      if (others.some((other: any) => other.status !== 'CLOSED' && other.exam_registrations_session_room_id_rel.some((reg: any) => ids.includes(reg.student_id)))) throw new BadRequestException('Có sinh viên trùng lịch với phiên khác');
      // No attempts can exist before room opens in normal workflow.
      await tx.examRegistrations.deleteMany({ where: { session_room_id: roomId } });
      await tx.examRegistrations.createMany({ data: ids.map(student_id => ({ session_room_id: roomId, student_id, attendance: 'UNKNOWN', status: 'REGISTERED' })) });
      return { registered: ids.length };
    }, { isolationLevel: 'Serializable' });
  }
  private async proctor(auth: string, roomId: string) {
    const u = await this.user(auth, ['GT']);
    const l = await this.db.lecturers.findUnique({ where: { user_id: u.id } });
    if (!l || !(await this.db.roomProctors.findFirst({ where: { lecturer_id: l.id, session_room_id: roomId, status: 'ACTIVE' } }))) throw new ForbiddenException('Not assigned to this room');
    return u;
  }
  // Read-only access to historical rooms survives a later proctor rotation.
  // Current proctor actions still use proctor(), which requires ACTIVE assignment.
  private async assignedProctor(auth: string, roomId: string) {
    const actor = await this.user(auth, ['GT']);
    const lecturer = await this.db.lecturers.findUnique({ where: { user_id: actor.id }, select: { id: true } });
    if (!lecturer || !(await this.db.roomProctors.findFirst({ where: { lecturer_id: lecturer.id, session_room_id: roomId } })))
      throw new ForbiddenException('Không được xem phòng không được phân công');
    return actor;
  }

  async examRooms(auth: string) {
    await this.user(auth, ['KT']);
    return this.db.examRooms.findMany({
      orderBy: { code: 'asc' },
      include: { session_rooms_room_id_rel: {
        select: { id: true, status: true, session_subject_id_relation: {
          select: { session_id_relation: {
            select: { start_time: true, code: true, campaign_id_relation: { select: { id: true, name: true } } },
          } },
        } },
      } },
    });
  }
  async createExamRoom(auth: string, b: any) {
    await this.user(auth, ['KT']);
    const code = String(b?.code ?? '').trim();
    const name = String(b?.name ?? '').trim();
    const capacity = b?.capacity === '' || b?.capacity == null ? null : Number(b.capacity);
    const roomType = String(b?.roomType || 'COMPUTER').trim().toUpperCase();
    if (!['COMPUTER', 'CLASSROOM', 'OTHER'].includes(roomType)) throw new BadRequestException('Loại phòng không hợp lệ');
    if (!code || !name) throw new BadRequestException('Room code and name are required');
    if (capacity !== null && (!Number.isInteger(capacity) || capacity < 1)) throw new BadRequestException('Capacity must be a positive whole number');
    return this.db.examRooms.create({ data: { code, name, location: String(b?.location ?? '').trim() || null, capacity, room_type: roomType, status: 'ACTIVE' } });
  }
  async updateExamRoom(auth: string, id: string, b: any) {
    await this.user(auth, ['KT']);
    const current = await this.db.examRooms.findUnique({ where: { id } });
    if (!current) throw new NotFoundException('Room not found');
    const code = String(b?.code ?? current.code).trim();
    const name = String(b?.name ?? current.name).trim();
    const capacity = b?.capacity === undefined ? current.capacity : b.capacity === '' || b.capacity === null ? null : Number(b.capacity);
    if (!code || !name) throw new BadRequestException('Room code and name are required');
    if (capacity !== null && (!Number.isInteger(capacity) || capacity < 1)) throw new BadRequestException('Capacity must be a positive whole number');
    return this.db.examRooms.update({ where: { id }, data: { code, name, location: b?.location === undefined ? current.location : String(b.location).trim() || null, capacity, room_type: b?.roomType === undefined ? current.room_type : String(b.roomType).toUpperCase(), status: b?.status === undefined ? current.status : b.status === 'INACTIVE' ? 'INACTIVE' : 'ACTIVE' } });
  }
  async deleteExamRoom(auth: string, id: string) {
    await this.user(auth, ['KT']);
    const room = await this.db.examRooms.findUnique({ where: { id }, include: { session_rooms_room_id_rel: { select: { id: true } } } });
    if (!room) throw new NotFoundException('Room not found');
    if (room.session_rooms_room_id_rel.length) throw new BadRequestException('Cannot delete a room assigned to an exam session');
    await this.db.examRooms.delete({ where: { id } });
    return { success: true };
  }
  // Close expired sessions when queried, even if a proctor never clicked “end”.
  // Do not delete attempts or results; historical retrieval remains available to KT.
  private async closeExpiredRooms(now = new Date()) {
    await this.db.sessionRooms.updateMany({
      where: {
        closed_at: null,
        status: { not: 'CLOSED' },
        session_subject_id_relation: { end_time: { lte: now } },
      },
      data: { status: 'CLOSED', closed_at: now },
    });
  }
  async rooms(auth: string) {
    const u = await this.user(auth, ['KT', 'GT']);
    await this.closeExpiredRooms();
    const isOffice = u.roles.includes('KT');
    const lecturer = isOffice ? null : await this.db.lecturers.findUnique({ where: { user_id: u.id } });
    const assignedRooms = await this.db.sessionRooms.findMany({
      where: isOffice ? {} : {
        // Assigned rooms remain visible before the start and after the end.
        // Mutating proctor actions are still guarded by requireLiveRoom().
        room_proctors_session_room_id_rel: { some: { lecturer_id: lecturer?.id || '' } },
      },
      include: {
        room_id_relation: true,
        session_subject_id_relation: {
          include: {
            session_id_relation: { include: { campaign_id_relation: true } },
            campaign_subject_id_relation: { include: { subject_id_relation: true } },
            paper_id_relation: { select: { id: true, title: true, status: true,
              exam_paper_subjects_paper_id_rel: { select: { campaign_subject_id_relation: { select: {
                subject_id_relation: { select: { id: true, name: true, code: true } },
              } } } },
            } },
          },
        },
        exam_registrations_session_room_id_rel: true,
        room_proctors_session_room_id_rel: { include: { lecturer_id_relation: { include: { user_id_relation: { select: { full_name: true } } } } } },
      },
      orderBy: { session_subject_id: 'desc' },
    });
    return assignedRooms.map(room => ({ ...room, canManage: isOffice || room.room_proctors_session_room_id_rel.some(p => p.lecturer_id === lecturer?.id && p.status === 'ACTIVE') }));
  }
  private async requireLiveRoom(id: string) {
    const now = new Date();
    const room = await this.db.sessionRooms.findUnique({
      where: { id },
      include: {
        session_subject_id_relation: {
          include: { session_id_relation: { include: { campaign_id_relation: true } },
            campaign_subject_id_relation: true, paper_id_relation: true },
        },
      },
    });
    if (!room) throw new NotFoundException('Không tìm thấy phòng thi');
    const subject = room.session_subject_id_relation;
    const session = subject.session_id_relation;
    if (room.closed_at || room.status === 'CLOSED' || subject.status === 'CLOSED' ||
        session.status === 'CLOSED' || session.campaign_id_relation.status === 'CLOSED' ||
        subject.campaign_subject_id_relation?.status === 'CLOSED' ||
        (subject.paper_id !== null && subject.paper_id_relation?.status !== 'LOCKED') ||
        session.start_time > now || subject.end_time <= now ||
        !room.opened_at || room.opened_at > now || !room.released_at || room.released_at > now) {
      throw new BadRequestException('Phòng thi chưa bắt đầu hoặc đã kết thúc; không thể giám sát hay xử lý sự cố');
    }
    return room;
  }
  async openRoom(auth: string, id: string) { await this.proctor(auth, id); throw new BadRequestException('Phòng và đề mở tự động đúng giờ theo lịch; không hỗ trợ mở thủ công.'); }
  async releaseRoom(auth: string, id: string) { await this.proctor(auth, id); throw new BadRequestException('Đề tự mở theo lịch, không hỗ trợ phát thủ công.'); }
  async monitor(auth: string, id: string) {
    const u = await this.user(auth, ['KT', 'GT']);
    if (!u.roles.includes('KT')) await this.assignedProctor(auth, id);
    // KT can view only progress/connection-like status, never answers or scores.
    // Monitoring exposes only attendance/progress. Allow it for assigned upcoming rooms
    // so the proctor sees the roster before the session begins.
    if (!(await this.db.sessionRooms.findUnique({ where: { id }, select: { id: true } })))
      throw new NotFoundException('Không tìm thấy phòng được phân công');
    const registrations = await this.db.examRegistrations.findMany({ where: { session_room_id: id }, include: { student_id_relation: { include: { user_id_relation: { select: { full_name: true } } } }, exam_attempts_registration_id_rel: { include: { attempt_questions_attempt_id_rel: { include: { attempt_answers_attempt_question_id_rel: { select: { updated_at: true, id: true, attempt_answer_options_answer_id_rel: { select: { option_key: true } }, essay_text: true } } } } } } } });
    // Return ONLY status / count / last save. Never expose score, answer keys or selected options.
    return registrations.map(r => { const a = r.exam_attempts_registration_id_rel; const qs = a?.attempt_questions_attempt_id_rel || [];
      const saved = qs.map(q => q.attempt_answers_attempt_question_id_rel).filter(x => !!x);
      const answered = saved.filter(x => (x!.attempt_answer_options_answer_id_rel.length > 0) || !!x!.essay_text?.trim());
      const lastSave = saved.length ? new Date(Math.max(...saved.map(x => new Date(x!.updated_at).getTime()))) : null;
      return { registrationId:r.id, name:r.student_id_relation.user_id_relation.full_name, studentCode:r.student_id_relation.student_code, attendance:r.attendance, status:a?.status || 'NOT_JOINED', progress:answered.length, total:qs.length, lastSave };
    });
  }
  private async student(auth: string) { const u = await this.user(auth, ['SV']); const s = await this.db.students.findUnique({ where: { user_id: u.id } }); if (!s) throw new ForbiddenException('Student profile absent'); return s; }
  async studentExams(auth: string) {
    const s = await this.student(auth);
    return this.db.examRegistrations.findMany({
      // The student may see their assignment before the start (or after end),
      // but enter()/attempt()/save() enforce timing on the server.
      where: { student_id: s.id },
      include: {
        session_room_id_relation: { include: {
          room_id_relation: true,
          session_subject_id_relation: { include: {
            session_id_relation: { include: { campaign_id_relation: { select: { name: true, code: true } } } },
            campaign_subject_id_relation: { include: { subject_id_relation: true } },
            paper_id_relation: { select: { id: true, title: true, status: true } }
          } }
        } },
        exam_attempts_registration_id_rel: { select: { id: true, status: true } }
      }
    });
  }
  async enter(auth: string, registrationId: string) {
    const s = await this.student(auth);
    const registration = await this.db.examRegistrations.findUnique({
      where: { id: registrationId },
      include: { session_room_id_relation: { include: {
        session_subject_id_relation: { include: {
          campaign_subject_id_relation: true
        } }
      } } }
    });
    if (!registration || registration.student_id !== s.id) throw new ForbiddenException();
    const room = registration.session_room_id_relation;
    const sessionSubject = await this.db.sessionSubjects.findUnique({ where: { id: room.session_subject_id }, include: { session_id_relation: true } });
    if (!sessionSubject || sessionSubject.end_time <= new Date() || room.closed_at || room.status === 'CLOSED') throw new BadRequestException('Phiên thi đã kết thúc, không thể nhận đề');
    const paper = sessionSubject.paper_id
      ? await this.db.examPapers.findUnique({ where: { id: sessionSubject.paper_id },
          include: { paper_questions_paper_id_rel: { include: { question_version_id_relation: { include: { question_id_relation: { select: { type: true } } } } } } } })
      : sessionSubject.campaign_subject_id
        ? await this.paperForSubject(sessionSubject.campaign_subject_id) : null;
    if (new Date() < (await this.db.sessionSubjects.findUnique({ where: { id: room.session_subject_id }, include: { session_id_relation: true } }))!.session_id_relation.start_time) throw new BadRequestException('Chưa đến giờ bắt đầu');
    if (!room.opened_at || room.opened_at > new Date() || !paper || paper.status !== 'LOCKED') throw new BadRequestException('Room is not open or paper not locked');
    let existing = await this.db.examAttempts.findUnique({ where: { registration_id: registrationId } });
    if (existing) return { attemptId: existing.id, status: existing.status };
    const seed = randomUUID();
    try {
      existing = await this.db.$transaction(async tx => tx.examAttempts.create({ data: { registration_id: registrationId, paper_id: paper.id, shuffle_seed: seed, deadline_at: room.session_subject_id_relation.end_time, status: 'WAITING', attempt_questions_attempt_id_rel: { create: orderQuestionsForAttempt(paper.paper_questions_paper_id_rel, paper.shuffle_questions, seed).map((pq, i) => ({ paper_question_id: pq.id, display_sort_no: i + 1, option_order: (() => { const opts = pq.question_version_id_relation.options_snapshot as any; const keys = Array.isArray(opts) ? opts.map((o:any)=>o.key) : []; return paper.shuffle_options ? shuffleForAttempt(keys, `${seed}:options:${pq.id}`) : keys; })() })) } } }));
    } catch (e) { existing = await this.db.examAttempts.findUnique({ where: { registration_id: registrationId } }); if (!existing) throw e; }
    return { attemptId: existing.id, status: existing.status };
  }
  private async ownedAttempt(auth: string, attemptId: string) {
    const s = await this.student(auth);
    const attempt = await this.db.examAttempts.findUnique({ where: { id: attemptId }, include: { registration_id_relation: { include: { session_room_id_relation: true } }, paper_id_relation: true } });
    if (!attempt || attempt.registration_id_relation.student_id !== s.id) throw new ForbiddenException();
    return attempt;
  }
  async attempt(auth: string, id: string): Promise<unknown> {
    const a = await this.ownedAttempt(auth, id);
    const room = a.registration_id_relation.session_room_id_relation;
    if (room.released_at && room.released_at <= new Date() && new Date() >= a.deadline_at && !TERMINAL.includes(a.status)) return this.submit(auth, id);
    if (a.status === 'WAITING' && room.released_at && room.released_at <= new Date()) await this.db.examAttempts.update({ where: { id }, data: { status: 'IN_PROGRESS', started_at: new Date() } });
    const active = room.released_at !== null && room.released_at <= new Date() && !TERMINAL.includes(a.status) && new Date() < a.deadline_at;
    const qs = await this.db.attemptQuestions.findMany({ where: { attempt_id: id }, orderBy: { display_sort_no: 'asc' }, include: { paper_question_id_relation: { include: { question_version_id_relation: { include: { question_id_relation: { select: { type: true } } } } } }, attempt_answers_attempt_question_id_rel: { include: { attempt_answer_options_answer_id_rel: true } } } });
    // Deliberately strip correct-answer flags from all student-facing snapshots.
    const questions = active ? qs.map(q => { const pv = q.paper_question_id_relation.question_version_id_relation; const opts: any[] = Array.isArray(pv.options_snapshot) ? pv.options_snapshot as any[] : []; const order = Array.isArray(q.option_order) ? q.option_order as string[] : opts.map(o => o.key); return { id: q.id, type: pv.question_id_relation.type, content: pv.content, score: Number(q.paper_question_id_relation.score), options: order.map(key => { const o = opts.find(x => x.key === key); return { key, text: o?.text || '' }; }), selected: q.attempt_answers_attempt_question_id_rel?.attempt_answer_options_answer_id_rel.map(o => o.option_key) || [], essay: q.attempt_answers_attempt_question_id_rel?.essay_text || '', flagged: !!q.attempt_answers_attempt_question_id_rel?.is_flagged, version: q.attempt_answers_attempt_question_id_rel?.client_seq || 0 }; }) : [];
    const result = TERMINAL.includes(a.status) ? await this.db.examResults.findUnique({ where: { attempt_id: id } }) : null;
    const mcqTotal = qs.filter(q => q.paper_question_id_relation.section === 'MCQ').reduce((sum, q) => sum + Number(q.paper_question_id_relation.score), 0);
    const hasEssay = result?.status === 'PENDING_ESSAY';
    return { id, status: a.status === 'WAITING' && room.released_at && room.released_at <= new Date() ? 'IN_PROGRESS' : a.status, active, deadline: a.deadline_at, serverTime: new Date(), questions,
      result: result ? { mcqScore: hasEssay ? null : result.mcq_score === null ? null : Number(result.mcq_score), mcqTotal: hasEssay?null:mcqTotal,
        finalScore: hasEssay ? null : result.final_score === null ? null : Number(result.final_score), hasEssay } : null };
  }
  async save(auth: string, attemptId: string, questionId: string, b: any) {
    const a = await this.ownedAttempt(auth, attemptId);
    if (TERMINAL.includes(a.status) || (!a.registration_id_relation.session_room_id_relation.released_at || a.registration_id_relation.session_room_id_relation.released_at > new Date()) || new Date() >= a.deadline_at) throw new ForbiddenException('Exam not active');
    const q = await this.db.attemptQuestions.findFirst({ where: { id: questionId, attempt_id: attemptId }, include: { paper_question_id_relation: { include: { question_version_id_relation: { include: { question_id_relation: { select: { type: true } } } } } }, attempt_answers_attempt_question_id_rel: true } });
    if (!q) throw new NotFoundException('Question not on this attempt');
    const seq = Number(b.seq);
    if (!Number.isSafeInteger(seq) || seq < 1) throw new BadRequestException('seq must be positive integer');
    if (seq <= (q.attempt_answers_attempt_question_id_rel?.client_seq || 0)) return { saved: false, stale: true, seq: q.attempt_answers_attempt_question_id_rel?.client_seq || 0 };
    const opt = q.paper_question_id_relation.question_version_id_relation.options_snapshot as any;
    const valid = Array.isArray(opt) ? opt.map((x:any)=>x.key) : [];
    const selected: string[] = Array.isArray(b.selected)
      ? [...new Set<string>(b.selected.map((value: unknown) => String(value)))]
      : [];
    if (q.paper_question_id_relation.question_version_id_relation && selected.length > 1 && valid.length && (await this.db.questions.findUnique({where: {id: q.paper_question_id_relation.question_version_id_relation.question_id}}))?.type === 'MCQ_SINGLE') throw new BadRequestException('Only one option allowed');
    if (selected.some((x: any) => !valid.includes(x))) throw new BadRequestException('Invalid option');
    const result = await this.db.$transaction(async tx => {
      const existing = await tx.attemptAnswers.findUnique({ where: { attempt_question_id: questionId } });
      if (existing && seq <= existing.client_seq) return { saved: false, stale: true, seq: existing.client_seq };
      const answer = await tx.attemptAnswers.upsert({ where: { attempt_question_id: questionId }, create: { attempt_question_id: questionId, client_seq: seq, is_flagged: !!b.flagged, essay_text: b.essay ? String(b.essay) : null }, update: { client_seq: seq, answer_version: { increment: 1 }, is_flagged: !!b.flagged, essay_text: b.essay ? String(b.essay) : null } });
      await tx.attemptAnswerOptions.deleteMany({ where: { answer_id: answer.id } });
      if (selected.length) await tx.attemptAnswerOptions.createMany({ data: selected.map((option_key: string) => ({ answer_id: answer.id, option_key })) });
      return { saved: true, seq, at: new Date() };
    });
    return result;
  }
  async submit(auth: string, id: string): Promise<unknown> {
    const a = await this.ownedAttempt(auth, id);
    if (TERMINAL.includes(a.status)) return this.attempt(auth, id);
    if (!a.registration_id_relation.session_room_id_relation.released_at) throw new ForbiddenException('Not released');
    const auto = new Date() >= a.deadline_at;
    await this.finalizeAttempt(id, auto);
    return this.attempt(auth, id);
  }
  async results(auth: string) {
    await this.user(auth, ['KT']);
    return this.db.examResults.findMany({
      include: {
        attempt_id_relation: {
          include: {
            paper_id_relation: { select: { total_score: true, title: true,
              exam_paper_subjects_paper_id_rel: { select: {
                campaign_subject_id_relation: { select: { subject_id: true } },
              } },
            } },
            registration_id_relation: {
              include: {
                student_id_relation: { include: { user_id_relation: { select: { full_name: true, username: true } } } },
                session_room_id_relation: {
                  include: {
                    room_id_relation: true,
                    session_subject_id_relation: {
                      include: {
                        session_id_relation: { include: { campaign_id_relation: true } },
                        campaign_subject_id_relation: { include: { subject_id_relation: true } },
                        paper_id_relation: { select: { id: true, title: true, status: true } },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
      orderBy: { attempt_id: 'desc' },
    });
  }

  private async gradingAuditForOffice(attemptId: string) {
    const [attempt, assignments, reviews] = await Promise.all([
      this.db.examAttempts.findUnique({ where: { id: attemptId }, select: {
        id: true,
        attempt_questions_attempt_id_rel: {
          where: { paper_question_id_relation: { section: 'ESSAY' } },
          orderBy: { display_sort_no: 'asc' },
          select: { display_sort_no: true,
            paper_question_id_relation: { select: { score: true, question_version_id_relation: { select: { content: true } } } },
            attempt_answers_attempt_question_id_rel: { select: { id: true, essay_text: true } },
          },
        },
      } }),
      this.db.gradingAssignments.findMany({ where: { attempt_id: attemptId },
        orderBy: [{ round: 'asc' }, { slot: 'asc' }],
        include: {
          grader_id_relation: { select: { user_id_relation: { select: { full_name: true, email: true } } } },
          essay_grades_assignment_id_rel: { select: { answer_id: true, score: true, comment: true, graded_at: true } },
        },
      }),
      this.db.gradingReviews.findMany({ where: { attempt_id: attemptId }, orderBy: { round: 'asc' } }),
    ]);
    if (!attempt) throw new NotFoundException('Không tìm thấy bài thi');
    const questions = attempt.attempt_questions_attempt_id_rel.map(q => ({
      answerId: q.attempt_answers_attempt_question_id_rel?.id || null,
      order: q.display_sort_no,
      content: q.paper_question_id_relation.question_version_id_relation.content,
      response: q.attempt_answers_attempt_question_id_rel?.essay_text || '',
      maxScore: Number(q.paper_question_id_relation.score),
    }));
    return {
      attemptId,
      questions,
      assignments: assignments.map(a => ({
        id: a.id, round: a.round, slot: a.slot, status: a.status,
        graderName: a.grader_id_relation.user_id_relation.full_name,
        graderEmail: a.grader_id_relation.user_id_relation.email,
        assignedAt: a.assigned_at, doneAt: a.done_at,
        grades: a.essay_grades_assignment_id_rel.map(g => ({
          answerId: g.answer_id, score: Number(g.score), comment: g.comment || '', gradedAt: g.graded_at,
        })),
      })),
      reviews: reviews.map(r => ({
        round: r.round, status: r.status, grader1Total: Number(r.grader1_total),
        grader2Total: Number(r.grader2_total), scoreGap: Number(r.score_gap),
        average: r.average_score === null ? null : Number(r.average_score),
        evaluatedAt: r.evaluated_at,
      })),
    };
  }

  async gradingAttemptDetail(auth: string, attemptId: string) {
    await this.user(auth, ['KT']);
    return this.gradingAuditForOffice(attemptId);
  }

  /** UC53 – audit-friendly KT inspection of the persisted personal question/option shuffle and last accepted answers. */
  async resultDetail(auth: string, resultId: string) {
    await this.user(auth, ['KT']);
    const result = await this.db.examResults.findUnique({ where: { id: resultId },
      include: { result_versions_result_id_rel: { orderBy: { version: 'asc' }, select: { version: true, reason: true, final_score: true, created_at: true } } } });
    if (!result) throw new NotFoundException('Không tìm thấy kết quả thi');
    const attempt = await this.db.examAttempts.findUnique({ where: { id: result.attempt_id }, include: {
      paper_id_relation: { select: { id: true, title: true, total_score: true, shuffle_questions: true, shuffle_options: true } },
      registration_id_relation: { include: {
        student_id_relation: { include: { user_id_relation: { select: { full_name: true, email: true } } } },
        session_room_id_relation: { include: { room_id_relation: { select: { code: true, name: true, location: true } },
          session_subject_id_relation: { include: { session_id_relation: { include: { campaign_id_relation: { select: { name: true } } } },
            campaign_subject_id_relation: { include: { subject_id_relation: { select: { name: true, code: true } } } },
            paper_id_relation: { select: { id: true, title: true } } } } } },
      } },
      attempt_questions_attempt_id_rel: { orderBy: { display_sort_no: 'asc' }, include: {
        paper_question_id_relation: { include: { question_version_id_relation: { include: { question_id_relation: { select: { type: true } } } } } },
        attempt_answers_attempt_question_id_rel: { include: { attempt_answer_options_answer_id_rel: true } },
      } },
      attempt_events_attempt_id_rel: { orderBy: { created_at: 'asc' } },
    } });
    if (!attempt) throw new NotFoundException('Không tìm thấy bài làm của sinh viên');
    const registration = attempt.registration_id_relation;
    const room = registration.session_room_id_relation;
    const events = [
      { type: 'CREATED', at: attempt.generated_at, detail: 'Đã tạo bài thi cá nhân' },
      ...(attempt.started_at ? [{ type: 'STARTED', at: attempt.started_at, detail: 'Bắt đầu làm bài' }] : []),
      ...attempt.attempt_questions_attempt_id_rel.flatMap(q => q.attempt_answers_attempt_question_id_rel
        ? [{ type: 'LAST_SAVE', at: q.attempt_answers_attempt_question_id_rel.updated_at, question: q.display_sort_no,
            detail: 'Lần lưu mới nhất; không phải lịch sử mọi lần sửa đáp án' }] : []),
      ...attempt.attempt_events_attempt_id_rel.map(e => ({ type: e.event_type, at: e.created_at, detail: e.data })),
      ...(attempt.submitted_at ? [{ type: 'SUBMITTED', at: attempt.submitted_at, detail: attempt.submit_type || attempt.status }] : []),
      ...(result.finalized_at ? [{ type: 'FINALIZED', at: result.finalized_at, detail: 'Khảo thí đã chốt điểm' }] : []),
    ].sort((a,b) => +new Date(a.at) - +new Date(b.at));
    return {
      resultId: result.id, status: result.status, finalizedAt: result.finalized_at,
      scores: { mcq: result.mcq_score, essay: result.essay_score, final: result.final_score, total: attempt.paper_id_relation.total_score },
      student: { code: registration.student_id_relation.student_code, name: registration.student_id_relation.user_id_relation.full_name,
        email: registration.student_id_relation.user_id_relation.email },
      campaign: room.session_subject_id_relation.session_id_relation.campaign_id_relation.name,
      subject: room.session_subject_id_relation.paper_id_relation?.title ||
        room.session_subject_id_relation.campaign_subject_id_relation?.subject_id_relation.name || 'Đợt thi',
      room: room.room_id_relation, paper: attempt.paper_id_relation,
      attempt: { id: attempt.id, status: attempt.status, generatedAt: attempt.generated_at,
        startedAt: attempt.started_at, deadlineAt: attempt.deadline_at, submittedAt: attempt.submitted_at, submitType: attempt.submit_type,
        shuffleSeed: attempt.shuffle_seed },
      questions: attempt.attempt_questions_attempt_id_rel.map(q => {
        const pq = q.paper_question_id_relation;
        const version = pq.question_version_id_relation;
        const raw = Array.isArray(version.options_snapshot) ? version.options_snapshot as Array<{key:string;text:string;correct?:boolean}> : [];
        const order = Array.isArray(q.option_order) ? q.option_order.filter((v):v is string=>typeof v === 'string') : raw.map(o=>o.key);
        const answer = q.attempt_answers_attempt_question_id_rel;
        return { order: q.display_sort_no, originalOrder: pq.original_sort_no, type: version.question_id_relation.type,
          content: version.content, score: pq.score, options: order.map((key,i)=>({displayOrder:i+1,key,text:raw.find(o=>o.key===key)?.text||'',
            correct:!!raw.find(o=>o.key===key)?.correct})), selected: answer?.attempt_answer_options_answer_id_rel.map(o=>o.option_key)||[],
          essay: answer?.essay_text||'', flagged:answer?.is_flagged||false, lastSavedAt:answer?.updated_at||null,
          clientSeq:answer?.client_seq||0, answerVersion:answer?.answer_version||0 };
      }),
      grading: await this.gradingAuditForOffice(attempt.id),
      timeline: events, versions: result.result_versions_result_id_rel,
      limitations: ['Chỉ có mốc lưu cuối của mỗi câu; phiên bản trước của câu trả lời không được lưu.',
        'Các sự kiện chỉ hiển thị khi đã được hệ thống ghi vào attempt_events.']
    };
  }

  // UC11–12: Barem theo từng môn; sum(quantity) is the required N.
  async selectionRules(auth: string, subjectId?: string) {
    await this.user(auth, ['KT']);
    return this.db.selectionRules.findMany({ where: subjectId ? { subject_id: subjectId } : {},
      include: { selection_rule_items_rule_id_rel: true, subject_id_relation: { select: { name: true, code: true } } } });
  }
  private async selectionRuleDraftInput(b: any) {
    const campaignId = String(b?.campaignId || '');
    const campaignSubjectId = String(b?.campaignSubjectId || '');
    const campaign = await this.db.examCampaigns.findUnique({ where: { id: campaignId }, include: { campaign_subjects_campaign_id_rel: true } });
    if (!campaign) throw new BadRequestException('Bắt buộc chọn đợt thi đã tạo để thiết lập cấu trúc đề');
    const isMulti = campaign.campaign_subjects_campaign_id_rel.length > 1;
    const shared = b?.shared === true;
    if(shared&&!isMulti) throw new BadRequestException('Chỉ đợt có nhiều môn mới dùng Barem chung');
    if (isMulti && !shared && !campaignSubjectId) throw new BadRequestException('Đợt nhiều môn phải chọn đúng môn trong đợt để lập cấu trúc đề');
    const campaignSubject = isMulti && !shared
      ? campaign.campaign_subjects_campaign_id_rel.find(x => x.id === campaignSubjectId)
      : campaign.campaign_subjects_campaign_id_rel[0];
    if (!campaignSubject || (!isMulti && campaignSubjectId && campaignSubjectId !== campaignSubject.id))
      throw new BadRequestException('Môn không thuộc đợt thi đã chọn');
    const subjectId = campaignSubject.subject_id;
    const name = String(b?.name || '').trim();
    const items: any[] = Array.isArray(b?.items) ? b.items : [];
    if (!name || name.length > 160 || !subjectId || !items.length || items.length > 5)
      throw new BadRequestException('Cần tên cấu trúc đề (tối đa 160 ký tự) và số câu của các mức độ khó');
    const normalized = items.map(x => ({
      difficulty_level: Number(x.difficulty), quantity: Number(x.quantity),
      // Do not override the point value of individual questions. Existing published rules are unchanged.
      score_each: x.score === undefined || x.score === null ? null : String(x.score),
      question_type: null,
    }));
    if (normalized.some(x => !Number.isInteger(x.difficulty_level) || x.difficulty_level < 1 || x.difficulty_level > 5
      || !Number.isInteger(x.quantity) || x.quantity < 1
      || (x.score_each !== null && (!Number.isFinite(Number(x.score_each)) || Number(x.score_each) <= 0))))
      throw new BadRequestException('Độ khó phải từ 1–5, số câu là số nguyên dương');
    if (new Set(normalized.map(x => x.difficulty_level)).size !== normalized.length)
      throw new BadRequestException('Không được lặp lại cùng một mức độ khó');
    const total = normalized.reduce((sum, x) => sum + x.quantity, 0);
    if (total > 100) throw new BadRequestException('Cấu trúc đề tối đa 100 câu');
    if (b?.expectedTotal !== undefined && Number(b.expectedTotal) !== total)
      throw new BadRequestException(`Tổng số câu dự kiến (${b.expectedTotal}) không khớp tổng số câu theo độ khó (${total})`);
    let questionTypeCounts;
    try { questionTypeCounts = resolveTypeCounts(b?.typeDistribution, total); }
    catch (err) { throw new BadRequestException(err instanceof Error ? err.message : String(err)); }
    const shares = shared ? resolveSubjectShares(b?.subjectDistribution,campaign.campaign_subjects_campaign_id_rel,total) : null;
    return { name, campaignId, campaignSubjectId: isMulti && !shared ? campaignSubject.id : null,
      subjectId, normalized, questionTypeCounts, shares };
  }
  async createSelectionRule(auth: string, b: any) {
    const actor = await this.user(auth, ['KT']);
    const draft = await this.selectionRuleDraftInput(b);
    return this.db.selectionRules.create({ data: {
      name: draft.name, subject_id: draft.subjectId, campaign_id: draft.campaignId,
      campaign_subject_id: draft.campaignSubjectId, question_type_counts: draft.questionTypeCounts,
      subject_allocations: draft.shares ?? undefined,
      proposed_by: actor.id, status: 'DRAFT',
      selection_rule_items_rule_id_rel: { create: draft.normalized },
    }, include: { selection_rule_items_rule_id_rel: true } });
  }
  async updateSelectionRule(auth: string, id: string, b: any) {
    await this.user(auth, ['KT']);
    const draft = await this.selectionRuleDraftInput(b);
    return this.db.$transaction(async tx => {
      // Conditional UPDATE locks the DRAFT row so publish/edit/delete cannot race each other.
      const locked = await tx.selectionRules.updateMany({ where: { id, status: 'DRAFT' }, data: { name: draft.name } });
      if (locked.count !== 1) throw new BadRequestException('Chỉ được chỉnh sửa cấu trúc đề DRAFT chưa ban hành');
      const current = await tx.selectionRules.findUnique({where:{id},select:{subject_allocations:true,campaign_id:true}});
      if(Boolean(current?.subject_allocations)!==Boolean(draft.shares))
        throw new BadRequestException('Không thể đổi barem riêng sang barem chung khi đang chỉnh sửa; hãy tạo DRAFT mới');
      if (await tx.examPapers.count({ where: { rule_id: id } }))
        throw new BadRequestException('Cấu trúc này đã được sử dụng trong một đề; không thể chỉnh sửa');
      await tx.selectionRuleItems.deleteMany({ where: { rule_id: id } });
      return tx.selectionRules.update({ where: { id }, data: {
        name: draft.name, subject_id: draft.subjectId, campaign_id: draft.campaignId,
        campaign_subject_id: draft.campaignSubjectId, question_type_counts: draft.questionTypeCounts,
        subject_allocations: draft.shares ?? undefined,
        selection_rule_items_rule_id_rel: { create: draft.normalized },
      }, include: { selection_rule_items_rule_id_rel: true } });
    });
  }
  async deleteSelectionRule(auth: string, id: string) {
    await this.user(auth, ['KT']);
    return this.db.$transaction(async tx => {
      const original = await tx.selectionRules.findUnique({ where: { id }, select: { name: true } });
      if (!original) throw new NotFoundException('Không tìm thấy cấu trúc đề');
      const locked = await tx.selectionRules.updateMany({ where: { id, status: 'DRAFT' }, data: { name: original.name } });
      if (locked.count !== 1) throw new BadRequestException('Chỉ được xóa cấu trúc đề DRAFT chưa ban hành');
      if (await tx.examPapers.count({ where: { rule_id: id } }))
        throw new BadRequestException('Cấu trúc đã được sử dụng trong đề thi; không được xóa');
      await tx.selectionRuleItems.deleteMany({ where: { rule_id: id } });
      await tx.selectionRules.delete({ where: { id } });
      return { deleted: true, id };
    });
  }
  /** Clone the source structure to missing subjects in the same campaign. Clones are always independent DRAFTs. */
  async applySelectionRuleToRemaining(auth:string,id:string){
    const actor=await this.user(auth,['KT']);
    return this.db.$transaction(async tx=>{
      const source=await tx.selectionRules.findUnique({where:{id},include:{selection_rule_items_rule_id_rel:true}});
      if(!source?.campaign_id||!source.campaign_subject_id||source.subject_allocations)
        throw new BadRequestException('Chỉ có thể áp dụng barem riêng của một môn sang các môn còn lại');
      if(!source.selection_rule_items_rule_id_rel.length)throw new BadRequestException('Barem nguồn chưa có tiêu chí');
      if(source.selection_rule_items_rule_id_rel.some(row=>row.pool_id||row.knowledge_unit_id))
        throw new BadRequestException('Barem nguồn có điều kiện kho/chương riêng của môn; không thể sao chép sang môn khác');
      const campaign=await tx.examCampaigns.findUnique({where:{id:source.campaign_id}});
      const all=await tx.campaignSubjects.findMany({where:{campaign_id:source.campaign_id},include:{subject_id_relation:true}});
      if(all.length<2)throw new BadRequestException('Đợt thi chỉ có một môn');
      const existing=await tx.selectionRules.findMany({where:{campaign_id:source.campaign_id}});
      const occupied=new Set(existing.map(x=>x.campaign_subject_id).filter(Boolean));
      const remaining=all.filter(cs=>!occupied.has(cs.id));
      if(!remaining.length)throw new BadRequestException('Các môn trong đợt đều đã có barem; không có môn còn trống để áp dụng');
      const created=[];
      for(const cs of remaining){
        const newRule=await tx.selectionRules.create({data:{
          subject_id:cs.subject_id,campaign_id:source.campaign_id,campaign_subject_id:cs.id,
          name:`${campaign?.name||'Đợt thi'} / ${cs.subject_id_relation.name}`,
          status:'DRAFT',proposed_by:actor.id,question_type_counts:source.question_type_counts??undefined,
          selection_rule_items_rule_id_rel:{create:source.selection_rule_items_rule_id_rel.map(row=>({
            pool_id:null,knowledge_unit_id:null,difficulty_level:row.difficulty_level,
            question_type:row.question_type,quantity:row.quantity,score_each:row.score_each,
          }))},
        }});
        created.push({id:newRule.id,subject:cs.subject_id_relation.name});
      }
      return {created,skipped:all.length-remaining.length,notice:`Đã tạo ${created.length} cấu trúc DRAFT mới. Hãy kiểm tra và ban hành riêng từng môn.`};
    },{isolationLevel:'Serializable'});
  }
  async publishSelectionRule(auth: string, id: string) {
    const actor = await this.user(auth, ['KT']);
    return this.db.$transaction(async tx => {
      const rule = await tx.selectionRules.findUnique({ where: { id }, include: { selection_rule_items_rule_id_rel: true } });
      if (!rule || !rule.campaign_id || rule.status !== 'DRAFT' || !rule.selection_rule_items_rule_id_rel.length)
        throw new BadRequestException('Chỉ ban hành cấu trúc đề DRAFT đã gắn với đợt thi');
      // Lock the row while validating inventory: an edit/delete cannot change the same rule mid-publish.
      const locked = await tx.selectionRules.updateMany({ where: { id, status: 'DRAFT' }, data: { name: rule.name } });
      if (locked.count !== 1) throw new BadRequestException('Cấu trúc đề vừa thay đổi trạng thái; hãy tải lại danh sách');
      const campaignSubjects=await tx.campaignSubjects.findMany({where:{campaign_id:rule.campaign_id}});
      const shared=Boolean(rule.subject_allocations);
      const relevantSubjects=shared?campaignSubjects.map(cs=>cs.subject_id):[rule.subject_id];
      const available = await tx.questions.findMany({ where: { status: 'ACTIVE', pool_id_relation: { subject_id: { in: relevantSubjects } } },
        include: {pool_id_relation: {select:{subject_id:true}}} });
      try {
        const rows = rule.selection_rule_items_rule_id_rel;
        const needed = rows.reduce((sum, row) => sum + row.quantity, 0);
        const quotas = storedTypeCounts(rule.question_type_counts, needed);
        if(shared){
          if(!quotas) throw Error('Barem chung cần phân bổ loại câu');
          const shares=parseStoredShares(rule.subject_allocations,campaignSubjects,needed);
          allocateSharedQuestions(available,shares.map(x=>({subjectId:campaignSubjects.find(cs=>cs.id===x.campaignSubjectId)!.subject_id,count:x.count})),rows,quotas);
        } else allocateQuestions(available, rows, quotas);
      } catch (err) {
        throw new BadRequestException(`Không thể ban hành cấu trúc đề: ${err instanceof Error ? err.message : String(err)}`);
      }
      return tx.selectionRules.update({ where: { id }, data: { status: 'PUBLISHED', published_by: actor.id } });
    });
  }
  private quarterStep(value: number) {
    return Math.abs(value * 4 - Math.round(value * 4)) <= 1e-8;
  }

  private essayMaximumFromPaper(paper: { paper_questions_paper_id_rel?: Array<{ section?: string; score?: unknown }> } | null | undefined) {
    return (paper?.paper_questions_paper_id_rel || []).reduce((sum, row) =>
      row.section === 'ESSAY' ? sum + Number(row.score || 0) : sum, 0);
  }

  async incidentCategories(auth: string) {
    await this.user(auth, ['KT', 'GT', 'GV']);
    return this.db.$queryRaw<Array<Record<string, unknown>>>`
      SELECT id, code, name, severity, requires_minutes_approval, default_note, status, created_at, updated_at
      FROM incident_categories
      ORDER BY CASE WHEN status = 'ACTIVE' THEN 0 ELSE 1 END, name ASC, code ASC
    `;
  }

  async createIncidentCategory(auth: string, body: any) {
    const actor = await this.user(auth, ['KT']);
    const id = randomUUID();
    const code = String(body?.code ?? '').trim().toUpperCase();
    const name = String(body?.name ?? '').trim();
    const severity = String(body?.severity ?? 'MEDIUM').trim().toUpperCase();
    const status = String(body?.status ?? 'ACTIVE').trim().toUpperCase();
    const requires = Boolean(body?.requiresMinutesApproval);
    const defaultNote = String(body?.defaultNote ?? '').trim();
    if (!/^[A-Z0-9_-]{3,40}$/.test(code)) throw new BadRequestException('Mã loại sự cố chỉ gồm chữ in hoa, số, _ hoặc -, dài 3–40 ký tự');
    if (!name || name.length > 160) throw new BadRequestException('Tên loại sự cố cần từ 1 đến 160 ký tự');
    if (!['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'].includes(severity)) throw new BadRequestException('Mức độ sự cố không hợp lệ');
    if (!['ACTIVE', 'INACTIVE'].includes(status)) throw new BadRequestException('Trạng thái không hợp lệ');
    const duplicate = await this.db.$queryRaw<Array<{ id: string }>>`SELECT id FROM incident_categories WHERE code = ${code} LIMIT 1`;
    if (duplicate.length) throw new BadRequestException('Mã loại sự cố đã tồn tại');
    await this.db.$executeRaw`
      INSERT INTO incident_categories (id, code, name, severity, requires_minutes_approval, default_note, status, created_at, updated_at)
      VALUES (${id}::uuid, ${code}, ${name}, ${severity}, ${requires}, ${defaultNote || null}, ${status}, NOW(), NOW())
    `;
    await this.db.auditLogs.create({ data: {
      actor_user_id: actor.id, action: 'INCIDENT_CATEGORY_CREATED', entity_type: 'incident_categories', entity_id: id,
      after_data: { code, name, severity, status, requiresMinutesApproval: requires }, created_at: new Date(),
    } });
    return { id, code, name, severity, status };
  }

  async updateIncidentCategory(auth: string, id: string, body: any) {
    const actor = await this.user(auth, ['KT']);
    const current = await this.db.$queryRaw<Array<Record<string, unknown>>>`
      SELECT id, code, name, severity, requires_minutes_approval, default_note, status
      FROM incident_categories WHERE id = ${id}::uuid LIMIT 1
    `;
    if (!current.length) throw new NotFoundException('Không tìm thấy loại sự cố');
    const row = current[0];
    const code = body && Object.prototype.hasOwnProperty.call(body, 'code') ? String(body?.code ?? '').trim().toUpperCase() : String(row.code || '');
    const name = body && Object.prototype.hasOwnProperty.call(body, 'name') ? String(body?.name ?? '').trim() : String(row.name || '');
    const severity = body && Object.prototype.hasOwnProperty.call(body, 'severity') ? String(body?.severity ?? '').trim().toUpperCase() : String(row.severity || 'MEDIUM');
    const status = body && Object.prototype.hasOwnProperty.call(body, 'status') ? String(body?.status ?? '').trim().toUpperCase() : String(row.status || 'ACTIVE');
    const requires = body && Object.prototype.hasOwnProperty.call(body, 'requiresMinutesApproval') ? Boolean(body?.requiresMinutesApproval) : Boolean(row.requires_minutes_approval);
    const defaultNote = body && Object.prototype.hasOwnProperty.call(body, 'defaultNote') ? String(body?.defaultNote ?? '').trim() : String(row.default_note || '');
    if (!/^[A-Z0-9_-]{3,40}$/.test(code)) throw new BadRequestException('Mã loại sự cố không hợp lệ');
    if (!name || name.length > 160) throw new BadRequestException('Tên loại sự cố cần từ 1 đến 160 ký tự');
    if (!['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'].includes(severity)) throw new BadRequestException('Mức độ sự cố không hợp lệ');
    if (!['ACTIVE', 'INACTIVE'].includes(status)) throw new BadRequestException('Trạng thái không hợp lệ');
    const duplicate = await this.db.$queryRaw<Array<{ id: string }>>`SELECT id FROM incident_categories WHERE code = ${code} AND id <> ${id}::uuid LIMIT 1`;
    if (duplicate.length) throw new BadRequestException('Mã loại sự cố đã tồn tại');
    await this.db.$executeRaw`
      UPDATE incident_categories
      SET code = ${code}, name = ${name}, severity = ${severity}, requires_minutes_approval = ${requires}, default_note = ${defaultNote || null}, status = ${status}, updated_at = NOW()
      WHERE id = ${id}::uuid
    `;
    await this.db.auditLogs.create({ data: {
      actor_user_id: actor.id, action: 'INCIDENT_CATEGORY_UPDATED', entity_type: 'incident_categories', entity_id: id,
      before_data: {
        code: String(row.code ?? ''),
        name: String(row.name ?? ''),
        severity: String(row.severity ?? ''),
        requiresMinutesApproval: Boolean(row.requires_minutes_approval),
        defaultNote: row.default_note == null ? null : String(row.default_note),
        status: String(row.status ?? ''),
      }, after_data: { code, name, severity, status, requiresMinutesApproval: requires, defaultNote: defaultNote || null }, created_at: new Date(),
    } });
    return { id, code, name, severity, status };
  }

  async regradingCases(auth: string) {
    await this.user(auth, ['KT']);
    return this.db.$queryRaw<Array<Record<string, unknown>>>`
      SELECT rc.id, rc.result_id, rc.request_note, rc.requested_essay_score::text, rc.requested_final_score::text,
        rc.status, rc.resolution_note, rc.resolved_essay_score::text, rc.resolved_final_score::text,
        rc.created_at, rc.updated_at, rc.resolved_at,
        u.full_name AS student_name, s.student_code,
        ec.name AS campaign_name,
        COALESCE(ep.title, subj.name) AS subject_name
      FROM regrading_cases rc
      JOIN exam_results er ON er.id = rc.result_id
      JOIN exam_attempts ea ON ea.id = er.attempt_id
      JOIN exam_registrations reg ON reg.id = ea.registration_id
      JOIN students s ON s.id = reg.student_id
      JOIN users u ON u.id = s.user_id
      JOIN session_rooms sr ON sr.id = reg.session_room_id
      JOIN session_subjects ss ON ss.id = sr.session_subject_id
      LEFT JOIN exam_sessions es ON es.id = ss.session_id
      LEFT JOIN exam_campaigns ec ON ec.id = es.campaign_id
      LEFT JOIN exam_papers ep ON ep.id = ea.paper_id
      LEFT JOIN campaign_subjects cs ON cs.id = ss.campaign_subject_id
      LEFT JOIN subjects subj ON subj.id = cs.subject_id
      ORDER BY rc.created_at DESC
    `;
  }

  async createRegradingCase(auth: string, body: any) {
    const actor = await this.user(auth, ['KT']);
    const resultId = String(body?.resultId ?? '').trim();
    const requestNote = String(body?.requestNote ?? '').trim();
    const requestedEssayRaw = body?.requestedEssayScore;
    if (!resultId) throw new BadRequestException('Cần chọn kết quả để mở hồ sơ phúc khảo');
    if (requestNote.length < 5 || requestNote.length > 2000) throw new BadRequestException('Ghi chú tiếp nhận cần từ 5 đến 2000 ký tự');
    const duplicate = await this.db.$queryRaw<Array<{ id: string }>>`SELECT id FROM regrading_cases WHERE result_id = ${resultId}::uuid LIMIT 1`;
    if (duplicate.length) throw new BadRequestException('Kết quả này đã có hồ sơ phúc khảo');
    const result = await this.db.examResults.findUnique({ where: { id: resultId }, include: { attempt_id_relation: { include: { paper_id_relation: { include: { paper_questions_paper_id_rel: true } } } } } });
    if (!result) throw new NotFoundException('Không tìm thấy kết quả thi');
    if (!result.finalized_at || result.status !== 'FINALIZED') throw new BadRequestException('Chỉ mở phúc khảo cho kết quả đã được chốt');
    const essayMax = this.essayMaximumFromPaper(result.attempt_id_relation.paper_id_relation);
    const requestedEssay = requestedEssayRaw === undefined || requestedEssayRaw === null || String(requestedEssayRaw).trim() === '' ? null : Number(requestedEssayRaw);
    if (requestedEssay !== null) {
      if (!Number.isFinite(requestedEssay) || requestedEssay < 0 || requestedEssay > essayMax || !this.quarterStep(requestedEssay))
        throw new BadRequestException(`Điểm tự luận đề nghị phải từ 0 đến ${essayMax} và theo bước 0,25`);
    }
    const id = randomUUID();
    const requestedFinal = requestedEssay === null ? null : Math.round((Number(result.mcq_score || 0) + requestedEssay) * 4) / 4;
    await this.db.$executeRaw`
      INSERT INTO regrading_cases (id, result_id, request_note, requested_essay_score, requested_final_score, status, created_by, created_at, updated_at)
      VALUES (${id}::uuid, ${resultId}::uuid, ${requestNote}, ${requestedEssay === null ? null : String(requestedEssay)}, ${requestedFinal === null ? null : String(requestedFinal)}, 'OPEN', ${actor.id}::uuid, NOW(), NOW())
    `;
    await this.db.auditLogs.create({ data: {
      actor_user_id: actor.id, action: 'REGRADING_CASE_CREATED', entity_type: 'regrading_cases', entity_id: id,
      after_data: { resultId, requestNote, requestedEssayScore: requestedEssay, requestedFinalScore: requestedFinal }, created_at: new Date(),
    } });
    return { id, resultId, status: 'OPEN' };
  }

  async resolveRegradingCase(auth: string, id: string, body: any) {
    const actor = await this.user(auth, ['KT']);
    const nextStatus = String(body?.status ?? '').trim().toUpperCase();
    const resolutionNote = String(body?.resolutionNote ?? '').trim();
    if (!['COMPLETED', 'REJECTED'].includes(nextStatus)) throw new BadRequestException('Trạng thái xử lý phúc khảo không hợp lệ');
    if (resolutionNote.length < 3 || resolutionNote.length > 2000) throw new BadRequestException('Ghi chú xử lý cần từ 3 đến 2000 ký tự');
    const rows = await this.db.$queryRaw<Array<Record<string, unknown>>>`SELECT * FROM regrading_cases WHERE id = ${id}::uuid LIMIT 1`;
    if (!rows.length) throw new NotFoundException('Không tìm thấy hồ sơ phúc khảo');
    const row = rows[0];
    if (String(row.status) !== 'OPEN') throw new BadRequestException('Hồ sơ phúc khảo đã được xử lý');
    const result = await this.db.examResults.findUnique({ where: { id: String(row.result_id) }, include: {
      attempt_id_relation: { include: { paper_id_relation: { include: { paper_questions_paper_id_rel: true } } } },
      result_versions_result_id_rel: { orderBy: { version: 'desc' }, take: 1 },
    } });
    if (!result) throw new NotFoundException('Không tìm thấy kết quả thi');
    const essayMax = this.essayMaximumFromPaper(result.attempt_id_relation.paper_id_relation);
    const resolvedEssay = nextStatus === 'COMPLETED'
      ? Number(body?.resolvedEssayScore)
      : Number(result.essay_score || 0);
    if (nextStatus === 'COMPLETED') {
      if (!Number.isFinite(resolvedEssay) || resolvedEssay < 0 || resolvedEssay > essayMax || !this.quarterStep(resolvedEssay))
        throw new BadRequestException(`Điểm tự luận sau phúc khảo phải từ 0 đến ${essayMax} và theo bước 0,25`);
    }
    const resolvedFinal = Math.round((Number(result.mcq_score || 0) + resolvedEssay) * 4) / 4;
    return this.db.$transaction(async tx => {
      if (nextStatus === 'COMPLETED') {
        await tx.examResults.update({ where: { id: result.id }, data: {
          essay_score: String(resolvedEssay), final_score: String(resolvedFinal), status: 'FINALIZED', finalized_by: actor.id,
        } });
        const previous = result.result_versions_result_id_rel[0] || null;
        await tx.resultVersions.create({ data: {
          result_id: result.id,
          version: previous ? previous.version + 1 : 1,
          reason: 'APPEAL',
          mcq_score: String(result.mcq_score || 0),
          essay_score: String(resolvedEssay),
          final_score: String(resolvedFinal),
          previous_version_id: previous?.id,
          created_by: actor.id,
          reason_note: resolutionNote,
        } });
      }
      await tx.$executeRaw`
        UPDATE regrading_cases
        SET status = ${nextStatus}, resolution_note = ${resolutionNote},
            resolved_essay_score = ${nextStatus === 'COMPLETED' ? String(resolvedEssay) : null},
            resolved_final_score = ${nextStatus === 'COMPLETED' ? String(resolvedFinal) : null},
            updated_at = NOW(), resolved_by = ${actor.id}::uuid, resolved_at = NOW()
        WHERE id = ${id}::uuid
      `;
      await tx.auditLogs.create({ data: {
        actor_user_id: actor.id, action: 'REGRADING_CASE_RESOLVED', entity_type: 'regrading_cases', entity_id: id,
        before_data: { status: String(row.status ?? ''), resultId: String(row.result_id ?? '') },
        after_data: { status: nextStatus, resolutionNote, resolvedEssayScore: nextStatus === 'COMPLETED' ? resolvedEssay : null, resolvedFinalScore: nextStatus === 'COMPLETED' ? resolvedFinal : null },
        created_at: new Date(),
      } });
      return { id, status: nextStatus, resolvedEssayScore: nextStatus === 'COMPLETED' ? resolvedEssay : null, resolvedFinalScore: nextStatus === 'COMPLETED' ? resolvedFinal : null };
    });
  }

  // Account management belongs to ADM; KT has no account-management sidebar or API access.
  async accounts(auth: string) {
    await this.user(auth, ['ADM']);
    return this.db.users.findMany({ select: { id: true, full_name: true, username: true, email: true, phone: true, status: true,
      user_roles_user_id_rel: { select: { role_id_relation: { select: { code: true, name: true } } } } }, orderBy: { username: 'asc' } });
  }
  // Chỉ dùng dữ liệu demo. Tài khoản mới nhận mật khẩu mặc định 'password', lưu dưới dạng Argon2 hash.
  async createDemoAccount(auth: string, body: any) {
    const actor = await this.user(auth, ['ADM']);
    if (process.env.NODE_ENV === 'production') throw new ForbiddenException('Tạo tài khoản demo bị tắt trong môi trường production');
    const email = String(body?.email ?? '').trim().toLowerCase();
    const fullName = String(body?.fullName ?? '').normalize('NFKC').trim();
    const roleCode = String(body?.role ?? 'SV').toUpperCase().trim();
    const phone = String(body?.phone ?? '').trim();
    const studentCode = String(body?.studentCode ?? '').trim().toUpperCase();
    const className = String(body?.className ?? '').trim();
    const allowed = ['SV', 'GT', 'GV', 'KT', 'ADM'];
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) throw new BadRequestException('Email không hợp lệ');
    if (fullName.length < 2 || fullName.length > 160) throw new BadRequestException('Họ và tên cần từ 2 đến 160 ký tự');
    if (!allowed.includes(roleCode)) throw new BadRequestException('Vai trò không hợp lệ');
    if (!actor.roles.includes('ADM') && ['KT','ADM'].includes(roleCode)) throw new ForbiddenException('Chỉ Admin được tạo tài khoản KT/ADM');
    if (phone && !/^[+0-9().\s-]{7,24}$/.test(phone)) throw new BadRequestException('Số điện thoại không hợp lệ');
    if (roleCode === 'SV' && (studentCode && !/^[A-Z0-9_-]{3,30}$/.test(studentCode))) throw new BadRequestException('MSSV không hợp lệ');
    if (roleCode === 'SV' && className && className.length > 60) throw new BadRequestException('Tên lớp quá dài');
    const existing = await this.db.users.findFirst({ where: { email: { equals: email, mode: 'insensitive' } }, select: { id: true } });
    if (existing) throw new BadRequestException('Email đã tồn tại; hãy dùng chức năng phân quyền cho tài khoản hiện có');
    const passwordHash = await argon2.hash('password');
    return this.db.$transaction(async tx => {
      const role = await tx.roles.findUnique({ where: { code: roleCode } });
      if (!role) throw new BadRequestException('Vai trò chưa được khởi tạo trong database');
      const duplicate = await tx.users.findFirst({ where: { email: { equals: email, mode: 'insensitive' } }, select: { id: true } });
      if (duplicate) throw new BadRequestException('Email đã tồn tại');
      const user = await tx.users.create({ data: {
        username: email, email, full_name: fullName, phone: phone || null, password_hash: passwordHash, status: 'ACTIVE',
      } });
      await tx.userRoles.create({ data: { user_id: user.id, role_id: role.id } });
      let studentInfo: { studentCode: string; className: string } | undefined;
      let lecturerCode: string | undefined;
      if (roleCode === 'SV') {
        const finalCode = studentCode || `DEMO${randomUUID().replace(/-/g, '').slice(0, 12).toUpperCase()}`;
        const finalClass = className || 'DEMO01';
        const faculty = await tx.faculties.upsert({ where: { code: 'DEMO' }, update: {}, create: { code: 'DEMO', name: 'Khoa demo' } });
        const classroom = await tx.classes.upsert({ where: { code: finalClass }, update: {}, create: { code: finalClass, name: finalClass, faculty_id: faculty.id } });
        await tx.students.create({ data: { user_id: user.id, student_code: finalCode, class_id: classroom.id } });
        studentInfo = { studentCode: finalCode, className: finalClass };
      }
      if (roleCode === 'GT' || roleCode === 'GV') {
        const faculty = await tx.faculties.upsert({ where: { code: 'DEMO' }, update: {}, create: { code: 'DEMO', name: 'Khoa demo' } });
        lecturerCode = `DEMO${randomUUID().replace(/-/g, '').slice(0, 12).toUpperCase()}`;
        await tx.lecturers.create({ data: { user_id: user.id, lecturer_code: lecturerCode, faculty_id: faculty.id } });
      }
      await tx.auditLogs.create({ data: {
        actor_user_id: actor.id, action: 'DEMO_ACCOUNT_CREATED', entity_type: 'users', entity_id: user.id,
        after_data: { email, role: roleCode, demo: true, studentCode: studentInfo?.studentCode ?? null, lecturerCode: lecturerCode ?? null },
      } });
      return { id: user.id, email, fullName, role: roleCode, ...studentInfo, lecturerCode,
        notice: `Đã tạo tài khoản demo ${email} (${roleCode}). Mật khẩu mặc định: password.`,
      };
    });
  }

  // Role changes are reserved for ADM; KT manages exam workflows, not accounts.
  async setAccountRoles(auth: string, targetId: string, b: any) {
    const actor = await this.user(auth, ['ADM']);
    const requested: string[] = Array.isArray(b?.roles) ? [...new Set<string>(b.roles.map((r: unknown)=>String(r).toUpperCase()))] : [];
    // QLD/TK are retired. Preserve them only if already held by the target;
    // callers (including direct API calls) cannot grant them to a new user.
    const permitted = ['SV','GT','GV','KT','ADM'];
    const legacy = ['QLD','TK'];
    if (!requested.length || requested.some(r=>!permitted.includes(r) && !legacy.includes(r)))
      throw new BadRequestException('Cần danh sách vai trò hợp lệ');
    if (!actor.roles.includes('ADM') && requested.some(r=>r==='KT'||r==='ADM')) throw new ForbiddenException('Chỉ Admin được cấp vai trò KT hoặc ADM');
    const target = await this.db.users.findUnique({where:{id:targetId},include:{user_roles_user_id_rel:{include:{role_id_relation:true}}}});
    if (!target) throw new NotFoundException('Tài khoản không tồn tại');
    const oldRoles = target.user_roles_user_id_rel.map(x=>x.role_id_relation.code);
    if (requested.some(r=>legacy.includes(r) && !oldRoles.includes(r)))
      throw new BadRequestException('Không thể cấp mới vai trò Quản lý đề / Trưởng khoa đã ngừng sử dụng');
    if (!actor.roles.includes('ADM') && oldRoles.some(r=>r==='KT'||r==='ADM')) throw new ForbiddenException('Khảo thí không được chỉnh vai trò tài khoản Admin/Khảo thí');
    if (actor.id===targetId && oldRoles.includes('ADM') && !requested.includes('ADM')) throw new ForbiddenException('Không thể tự tước quyền Admin');
    if (oldRoles.includes('ADM') && !requested.includes('ADM') && await this.db.userRoles.count({where:{role_id_relation:{code:'ADM'}}})<=1)
      throw new ForbiddenException('Phải giữ ít nhất một Admin trong hệ thống');
    if (requested.includes('SV') && !(await this.db.students.findUnique({where:{user_id:targetId}}))) throw new BadRequestException('Tài khoản chưa có hồ sơ Sinh viên');
    if (requested.some(r=>['GT','GV'].includes(r)) && !(await this.db.lecturers.findUnique({where:{user_id:targetId}}))) throw new BadRequestException('Tài khoản chưa có hồ sơ Giảng viên');
    return this.db.$transaction(async tx=>{
      const roles = await tx.roles.findMany({where:{code:{in:requested}}});
      if (roles.length!==requested.length) throw new BadRequestException('Chưa khởi tạo đầy đủ vai trò trong DB');
      await tx.userRoles.deleteMany({where:{user_id:targetId}});
      await tx.userRoles.createMany({data:roles.map(r=>({user_id:targetId,role_id:r.id}))});
      await tx.auditLogs.create({data:{actor_user_id:actor.id,action:'ACCOUNT_ROLES_CHANGED',entity_type:'users',entity_id:targetId,
        before_data:{roles:oldRoles},after_data:{roles:requested},created_at:new Date()}});
      return {id:targetId,roles:requested};
    });
  }

  async updateAccount(auth: string, targetId: string, b: any) {
    const actor = await this.user(auth, ['ADM']);
    const target = await this.db.users.findUnique({ where: { id: targetId }, include: {
      user_roles_user_id_rel: { include: { role_id_relation: true } }
    } });
    if (!target) throw new NotFoundException('Không tìm thấy tài khoản');
    const protectedAccount = target.user_roles_user_id_rel.some(x => ['KT', 'ADM'].includes(x.role_id_relation.code));
    if (protectedAccount && !actor.roles.includes('ADM')) throw new ForbiddenException('Khảo thí không được sửa tài khoản KT/ADM');
    if (actor.id === targetId && b?.status === 'LOCKED') throw new ForbiddenException('Không được tự khóa chính mình');
    const email = String(b?.email ?? target.email ?? '').trim().toLowerCase();
    const fullName = String(b?.fullName ?? target.full_name).trim();
    const phone = String(b?.phone ?? target.phone ?? '').trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !fullName || fullName.length > 160) throw new BadRequestException('Email/họ tên không hợp lệ');
    if (phone && !/^[+0-9().\s-]{7,24}$/.test(phone)) throw new BadRequestException('Số điện thoại không hợp lệ');
    const duplicate = await this.db.users.findFirst({ where: { email: { equals: email, mode: 'insensitive' }, NOT: { id: targetId } } });
    if (duplicate) throw new BadRequestException('Email đã được sử dụng');
    const data = { email, username: email, full_name: fullName, phone: phone || null };
    return this.db.$transaction(async tx => {
      const saved = await tx.users.update({ where: { id: targetId }, data });
      await tx.auditLogs.create({ data: { actor_user_id: actor.id, action: 'ACCOUNT_UPDATED', entity_type: 'users', entity_id: targetId,
        before_data: { email: target.email, full_name: target.full_name, phone: target.phone }, after_data: data } });
      return { id: saved.id, email: saved.email, fullName: saved.full_name };
    });
  }
  // Deliberately deactivate, not physical DELETE: past exam attempts and audit records must survive.
  async disableAccount(auth: string, targetId: string) {
    const actor = await this.user(auth, ['ADM']);
    if (actor.id === targetId) throw new ForbiddenException('Không được khóa tài khoản đang sử dụng');
    const target = await this.db.users.findUnique({ where: { id: targetId }, include: {
      user_roles_user_id_rel: { include: { role_id_relation: true } }
    } });
    if (!target) throw new NotFoundException('Không tìm thấy tài khoản');
    if (!actor.roles.includes('ADM') && target.user_roles_user_id_rel.some(x => ['KT','ADM'].includes(x.role_id_relation.code)))
      throw new ForbiddenException('Khảo thí không được xóa/khóa tài khoản KT/ADM');
    return this.db.$transaction(async tx => {
      await tx.users.update({ where: { id: targetId }, data: { status: 'LOCKED' } });
      await tx.auditLogs.create({ data: { actor_user_id: actor.id, action: 'ACCOUNT_DISABLED', entity_type: 'users', entity_id: targetId,
        before_data: { status: target.status }, after_data: { status: 'LOCKED' } } });
      return { id: targetId, disabled: true, notice: 'Tài khoản đã bị khóa; hồ sơ lịch sử vẫn được giữ.' };
    });
  }
  async enableAccount(auth: string, targetId: string) {
    const actor = await this.user(auth, ['ADM']);
    const target = await this.db.users.findUnique({ where: { id: targetId }, include: { user_roles_user_id_rel: { include: { role_id_relation: true } } } });
    if (!target) throw new NotFoundException('Không tìm thấy tài khoản');
    if (!actor.roles.includes('ADM') && target.user_roles_user_id_rel.some(x => ['KT','ADM'].includes(x.role_id_relation.code)))
      throw new ForbiddenException('Khảo thí không được mở khóa tài khoản KT/ADM');
    return this.db.$transaction(async tx => {
      await tx.users.update({ where: { id: targetId }, data: { status: 'ACTIVE' } });
      await tx.auditLogs.create({ data: { actor_user_id: actor.id, action: 'ACCOUNT_ENABLED', entity_type: 'users', entity_id: targetId,
        before_data: { status: target.status }, after_data: { status: 'ACTIVE' } } });
      return { id: targetId, enabled: true };
    });
  }

  async roomEvents(auth: string, roomId?: string) {
    const u = await this.user(auth, ['KT', 'GT']);
    if (u.roles.includes('GT') && !u.roles.includes('KT')) {
      if (!roomId) throw new BadRequestException('Giám thị phải chọn phòng');
      await this.assignedProctor(auth, roomId);
    }
    const events = await this.db.roomEvents.findMany({
      where: roomId ? { session_room_id: roomId } : {},
      include: {
        session_room_id_relation: { include: { room_id_relation: { select: { code: true, name: true } } } },
        registration_id_relation: { include: { student_id_relation: {
          select: { student_code: true, user_id_relation: { select: { full_name: true } } },
        } } },
        proctor_id_relation: { include: { user_id_relation: { select: { full_name: true } } } },
      },
      orderBy: { created_at: 'desc' }, take: 200,
    });
    // Proctors may review events from their assigned room, but must not see
    // separate confidential essay-grading queries submitted by a lecturer.
    return u.roles.includes('KT') ? events : events.filter(event =>
      !(event.detail && typeof event.detail === 'object' && !Array.isArray(event.detail) && (event.detail as Record<string, unknown>).source === 'GRADING'));
  }

  async proctorIncidents(auth: string) {
    const actor = await this.user(auth, ['GT']);
    const lecturer = await this.db.lecturers.findUnique({ where: { user_id: actor.id }, select: { id: true } });
    if (!lecturer) throw new ForbiddenException('Không có hồ sơ giám thị');
    return this.db.roomEvents.findMany({
      where: { proctor_id: lecturer.id }, orderBy: { created_at: 'desc' }, take: 500,
      include: {
        session_room_id_relation: { include: { room_id_relation: { select: { code: true, name: true } },
          session_subject_id_relation: { select: { session_id_relation: { select: { code: true, campaign_id_relation: { select: { name: true } } } } } } } },
        registration_id_relation: { select: { student_id_relation: { select: { student_code: true, user_id_relation: { select: { full_name: true } } } } } },
      },
    });
  }

  // All processing actions append to an immutable timeline within event.detail;
  // the proctor report and older officeNotes remain readable for history.
  async reviewRoomEvent(auth: string, id: string, b: any) {
    const actor = await this.user(auth, ['KT']);
    const note = String(b?.note ?? '').trim();
    if (note.length > 2000) throw new BadRequestException('Ghi chú xử lý tối đa 2000 ký tự');
    const hasStatus = b != null && Object.prototype.hasOwnProperty.call(b, 'status');
    const requestedStatus = hasStatus ? String(b.status) : null;
    if (hasStatus && !['NEW', 'REVIEWING', 'RESOLVED'].includes(requestedStatus!))
      throw new BadRequestException('Trạng thái xử lý sự cố không hợp lệ');
    if (!note && !hasStatus) throw new BadRequestException('Cần ghi chú xử lý hoặc cập nhật trạng thái');
    return this.db.$transaction(async tx => {
      const existing = await tx.roomEvents.findUnique({ where: { id } });
      if (!existing) throw new NotFoundException('Không tìm thấy sự cố');
      const original = (existing.detail && typeof existing.detail === 'object' && !Array.isArray(existing.detail))
        ? existing.detail as Record<string, unknown> : {};
      const fromStatus = ['NEW', 'REVIEWING', 'RESOLVED'].includes(String(original.officeStatus)) ? String(original.officeStatus) : 'NEW';
      const toStatus = requestedStatus ?? fromStatus;
      if (!note && fromStatus === toStatus) throw new BadRequestException('Không có nội dung hoặc thay đổi trạng thái để lưu');
      const at = new Date().toISOString();
      const notes = Array.isArray(original.officeNotes) ? original.officeNotes : [];
      const history = Array.isArray(original.officeHistory) ? original.officeHistory : [];
      const updated = {
        ...original,
        officeStatus: toStatus,
        officeNotes: note ? [...notes, { note, actorId: actor.id, actorName: actor.full_name, at }] : notes,
        officeHistory: [...history, { fromStatus, toStatus, note: note || null, actorId: actor.id, actorName: actor.full_name, at }],
      };
      const event = await tx.roomEvents.update({ where: { id }, data: { detail: JSON.parse(JSON.stringify(updated)) } });
      await tx.auditLogs.create({ data: {
        actor_user_id: actor.id, action: 'ROOM_EVENT_REVIEWED', entity_type: 'room_events', entity_id: id,
        before_data: { officeStatus: fromStatus },
        after_data: { officeStatus: toStatus, noteAdded: !!note, statusChanged: fromStatus !== toStatus },
      } });
      return event;
    }, { isolationLevel: 'Serializable' });
  }

  async addRoomEvent(auth: string, roomId: string, b: any) {
    const u = await this.proctor(auth, roomId);
    await this.requireLiveRoom(roomId);
    const type = String(b?.type || 'NOTE');
    const note = String(b?.note || '').trim();
    const registrationId = String(b?.registrationId || '');
    if (!['NOTE', 'INCIDENT', 'CHEATING', 'EXPEL'].includes(type) || !note || note.length > 2000) throw new BadRequestException('Loại sự kiện hoặc nội dung không hợp lệ');
    const reg = await this.db.examRegistrations.findFirst({ where: { id: registrationId, session_room_id: roomId }, include: { exam_attempts_registration_id_rel: true } });
    if (!reg) throw new NotFoundException('Sinh viên không thuộc phòng');
    const categoryId = String(b?.categoryId || '').trim();
    let category: { id: string; code: string; name: string; severity: string } | null = null;
    if (categoryId && type !== 'INCIDENT') throw new BadRequestException('Chỉ báo sự cố được chọn danh mục');
    if (categoryId) {
      if (!/^[a-f0-9-]{36}$/i.test(categoryId)) throw new BadRequestException('Mã danh mục không hợp lệ');
      const found = await this.db.$queryRaw<Array<{ id: string; code: string; name: string; severity: string }>>`
        SELECT id::text, code, name, severity FROM incident_categories
        WHERE id = ${categoryId}::uuid AND status = 'ACTIVE' LIMIT 1
      `;
      if (!found.length) throw new BadRequestException('Danh mục sự cố không tồn tại hoặc đã ngừng dùng');
      category = found[0];
    }
    const lecturer = await this.db.lecturers.findUnique({ where: { user_id: u.id } });
    if (!lecturer) throw new ForbiddenException('Không có hồ sơ giám thị');
    if (type === 'EXPEL' && !reg.exam_attempts_registration_id_rel) throw new BadRequestException('Sinh viên chưa có bài để đình chỉ');
    const attachment = this.decodeGradingAttachment(b?.attachment);
    const fileId = attachment ? randomUUID() : null;
    if (attachment && fileId) {
      await mkdir(this.proctorEvidenceDirectory(), { recursive: true, mode: 0o700 });
      await writeFile(join(this.proctorEvidenceDirectory(), fileId), attachment.buffer, { flag: 'wx', mode: 0o600 });
    }
    try {
      return await this.db.$transaction(async tx => {
      if (type === 'EXPEL') {
        const attempt = reg.exam_attempts_registration_id_rel!;
        if (TERMINAL.includes(attempt.status)) throw new BadRequestException('Bài đã kết thúc');
        await tx.examAttempts.update({ where: { id: attempt.id }, data: { status: 'EXPELLED', submitted_at: new Date(), submit_type: 'EXPELLED' } });
      }
      if (attachment && fileId) await tx.files.create({ data: {
        id: fileId, file_type: 'PROCTOR_INCIDENT', storage_key: `proctor-incidents/${fileId}`,
        filename: attachment.filename, mime_type: attachment.mimeType, size_bytes: attachment.buffer.length,
        checksum: attachment.checksum, uploaded_by: u.id, retention_status: 'ACTIVE',
      } });
      return tx.roomEvents.create({ data: { session_room_id: roomId, registration_id: reg.id, proctor_id: lecturer.id,
        type, detail: { note, actor: u.id, timestamp: new Date().toISOString(), officeStatus: 'NEW',
          ...(category ? { category } : {}),
          ...(attachment && fileId ? { attachment: { fileId, filename: attachment.filename,
            mimeType: attachment.mimeType, sizeBytes: attachment.buffer.length } } : {}),
        } } });
      });
    } catch (error) {
      if (fileId) await unlink(join(this.proctorEvidenceDirectory(), fileId)).catch(() => {});
      throw error;
    }
  }
  // UC40–47: one submitted essay attempt receives exactly two independent graders per round.
  // Only one selected campaign may be processed at a time. The relation is
  // registration -> room -> session subject -> session -> campaign; papers can be multi-subject.
  async gradingCandidates(auth: string, campaignId?: string) {
    await this.user(auth, ['KT']);
    const campaigns = await this.db.examCampaigns.findMany({
      select: { id: true, name: true, code: true, status: true },
      orderBy: { created_at: 'desc' },
    });
    if (!campaignId) return { campaigns, selectedCampaignId: null, attempts: [], graders: [] };
    if (!campaigns.some(c => c.id === campaignId)) throw new NotFoundException('Không tìm thấy đợt thi đã chọn');

    const scope = { registration_id_relation: {
      session_room_id_relation: { session_subject_id_relation: {
        session_id_relation: { campaign_id: campaignId },
      } },
    } };
    const [attempts, graders, allAssignments, reviews] = await Promise.all([
      this.db.examAttempts.findMany({
        where: { ...scope, status: { in: ['SUBMITTED', 'AUTO_SUBMITTED'] }, paper_id_relation: {
          paper_questions_paper_id_rel: { some: { section: 'ESSAY' } },
        } },
        include: {
          registration_id_relation: { include: { student_id_relation: { include: {
            user_id_relation: { select: { full_name: true } },
          } } } },
          exam_results_attempt_id_rel: { select: { status: true } },
          grading_assignments_attempt_id_rel: true,
        },
      }),
      this.db.lecturers.findMany({ where: { user_id_relation: {
        status: 'ACTIVE', user_roles_user_id_rel: { some: { role_id_relation: { code: 'GV' } } },
      } }, include: { user_id_relation: { select: { full_name: true, email: true } }, lecturer_classes_lecturer_id_rel: true } }),
      this.db.gradingAssignments.findMany({ where: { attempt_id_relation: scope },
        select: { grader_id: true, status: true, attempt_id_relation: { select: {
          submit_type: true, registration_id_relation: { select: { status: true, attendance: true } },
          exam_results_attempt_id_rel: { select: { status: true } },
        } } } }),
      this.db.gradingReviews.findMany({ where: { attempt_id_relation: scope }, orderBy: { round: 'desc' } }),
    ]);
    const counts = new Map<string, number>();
    const pending = new Map<string, number>();
    for (const a of allAssignments) {
      const candidate = a.attempt_id_relation;
      if (candidate.submit_type === 'NO_SHOW' || candidate.registration_id_relation.attendance === 'ABSENT'
        || candidate.registration_id_relation.status === 'ABSENT' || candidate.exam_results_attempt_id_rel?.status === 'ABSENT') continue;
      counts.set(a.grader_id, (counts.get(a.grader_id) || 0) + 1);
      if (a.status !== 'LOCKED') pending.set(a.grader_id, (pending.get(a.grader_id) || 0) + 1);
    }
    const lastReview = new Map<string, typeof reviews[number]>();
    for (const r of reviews) if (!lastReview.has(r.attempt_id)) lastReview.set(r.attempt_id, r);
    // A missing exam and a no-show can have a synthetic AUTO_SUBMITTED attempt.
    // Exclude both historical and current absent statuses, even if records disagree.
    const eligibleAttempts = attempts.filter(a => a.submit_type !== 'NO_SHOW'
      && a.registration_id_relation.attendance !== 'ABSENT'
      && a.registration_id_relation.status !== 'ABSENT'
      && a.exam_results_attempt_id_rel?.status !== 'ABSENT');
    return {
      campaigns, selectedCampaignId: campaignId,
      attempts: eligibleAttempts.map(a => ({
        id: a.id,
        student: a.registration_id_relation.student_id_relation.user_id_relation.full_name,
        studentCode: a.registration_id_relation.student_id_relation.student_code,
        classId: a.registration_id_relation.student_id_relation.class_id,
        assigned: a.grading_assignments_attempt_id_rel.length > 0,
        assignments: a.grading_assignments_attempt_id_rel.map(g => ({ graderId: g.grader_id, status: g.status, round: g.round })),
        review: lastReview.get(a.id) ? {
          status: lastReview.get(a.id)!.status,
          round: lastReview.get(a.id)!.round,
          gap: Number(lastReview.get(a.id)!.score_gap),
        } : null,
      })),
      graders: graders.map(g => ({ id: g.id, user_id_relation: g.user_id_relation,
        classIds: g.lecturer_classes_lecturer_id_rel.map(c => c.class_id),
        assignedCount: counts.get(g.id) || 0, pendingCount: pending.get(g.id) || 0 })),
    };
  }

  private async allocateGradingPairs(tx: any, attemptId: string, graderIds: string[], actorId: string, campaignId: string) {
    if (graderIds.length !== 2 || new Set(graderIds).size !== 2) throw new BadRequestException('Mỗi bài cần đúng 2 GV khác nhau');
    const attempt = await tx.examAttempts.findUnique({ where: { id: attemptId }, include: {
      registration_id_relation: { include: { student_id_relation: true,
        session_room_id_relation: { include: { session_subject_id_relation: {
          include: { session_id_relation: { select: { campaign_id: true } } },
        } } },
      } },
      exam_results_attempt_id_rel: { select: { status: true } },
      grading_assignments_attempt_id_rel: true,
      attempt_questions_attempt_id_rel: { include: { paper_question_id_relation: true } },
    } });
    if (!attempt || !['SUBMITTED', 'AUTO_SUBMITTED'].includes(attempt.status)) throw new BadRequestException('Bài tự luận phải được nộp trước khi phân chấm');
    if (attempt.registration_id_relation.session_room_id_relation.session_subject_id_relation.session_id_relation.campaign_id !== campaignId)
      throw new BadRequestException('Bài không thuộc đợt thi đã chọn');
    if (attempt.submit_type === 'NO_SHOW' || attempt.registration_id_relation.attendance === 'ABSENT'
      || attempt.registration_id_relation.status === 'ABSENT' || attempt.exam_results_attempt_id_rel?.status === 'ABSENT')
      throw new BadRequestException('Sinh viên vắng thi không được phân chấm tự luận');
    if (attempt.grading_assignments_attempt_id_rel.length) throw new BadRequestException('Bài đã được phân chấm');
    const essayQuestions = attempt.attempt_questions_attempt_id_rel.filter((q: any) => q.paper_question_id_relation.section === 'ESSAY');
    if (!essayQuestions.length) throw new BadRequestException('Bài không có câu tự luận');
    const graders = await tx.lecturers.findMany({ where: { id: { in: graderIds }, user_id_relation: {
      status: 'ACTIVE', user_roles_user_id_rel: { some: { role_id_relation: { code: 'GV' } } },
    } } });
    if (graders.length !== 2) throw new BadRequestException('Hai tài khoản phải đang hoạt động và có vai trò GV');
    const ownClass = await tx.lecturerClasses.count({ where: { lecturer_id: { in: graderIds }, class_id: attempt.registration_id_relation.student_id_relation.class_id } });
    if (ownClass) throw new BadRequestException('Giảng viên không được chấm lớp mình');
    // ON CONFLICT DO NOTHING prevents concurrent insert of the same answer; never rewrite the student's response.
    await tx.attemptAnswers.createMany({
      data: essayQuestions.map((q: any) => ({ attempt_question_id: q.id })), skipDuplicates: true,
    });
    await tx.gradingAssignments.createMany({ data: graderIds.map((grader_id, i) => ({
      attempt_id: attemptId, grader_id, slot: i + 1, round: 1, assigned_by: actorId, status: 'ASSIGNED' as const,
    })) });
  }

  async assignGrading(auth: string, attemptId: string, b: any) {
    const u = await this.user(auth, ['KT']);
    const campaignId = String(b?.campaignId || '');
    if (!campaignId) throw new BadRequestException('Phải chọn đợt thi trước khi phân chấm');
    const ids: string[] = Array.isArray(b?.graderIds) ? [...new Set<string>(b.graderIds.map((v: unknown) => String(v)))] : [];
    if (ids.length !== 2) throw new BadRequestException('Cần đúng hai giảng viên khác nhau');
    return this.db.$transaction(async tx => {
      await this.allocateGradingPairs(tx, attemptId, ids, u.id, campaignId);
      return { assigned: true, attemptId, graderIds: ids };
    });
  }

  async autoAssignGrading(auth: string, b: any) {
    const u = await this.user(auth, ['KT']);
    const campaignId = String(b?.campaignId || '');
    if (!campaignId) throw new BadRequestException('Phải chọn một đợt thi trước khi tự phân chấm');
    if (!(await this.db.examCampaigns.findUnique({ where: { id: campaignId }, select: { id: true } })))
      throw new NotFoundException('Đợt thi không tồn tại');
    const maximum = Number(b?.maxPerGrader || 0);
    if (!Number.isInteger(maximum) || maximum < 0 || maximum > 10000) throw new BadRequestException('Giới hạn mỗi GV phải là số nguyên từ 0 đến 10000 (0 là không giới hạn)');
    return this.db.$transaction(async tx => {
      const scope = { registration_id_relation: {
        session_room_id_relation: { session_subject_id_relation: {
          session_id_relation: { campaign_id: campaignId },
        } },
      } };
      const attempts = await tx.examAttempts.findMany({
        where: { ...scope, status: { in: ['SUBMITTED', 'AUTO_SUBMITTED'] },
          paper_id_relation: { paper_questions_paper_id_rel: { some: { section: 'ESSAY' } } },
          grading_assignments_attempt_id_rel: { none: {} } },
        include: { registration_id_relation: { include: { student_id_relation: true } },
          exam_results_attempt_id_rel: { select: { status: true } } },
        orderBy: { generated_at: 'asc' },
      });
      const eligibleAttempts = attempts.filter((a: any) => a.submit_type !== 'NO_SHOW'
        && a.registration_id_relation.attendance !== 'ABSENT'
        && a.registration_id_relation.status !== 'ABSENT'
        && a.exam_results_attempt_id_rel?.status !== 'ABSENT');
      const graders = await tx.lecturers.findMany({ where: { user_id_relation: {
        status: 'ACTIVE', user_roles_user_id_rel: { some: { role_id_relation: { code: 'GV' } } },
      } }, include: { lecturer_classes_lecturer_id_rel: true } });
      if (eligibleAttempts.length && graders.length < 2) throw new BadRequestException('Cần tối thiểu 2 GV hoạt động để phân chấm tự luận');
      const workload = new Map<string, number>(graders.map((g: any) => [g.id, 0]));
      const existing = await tx.gradingAssignments.findMany({ where: { attempt_id_relation: scope }, select: {
        grader_id: true, attempt_id_relation: { select: {
          submit_type: true, registration_id_relation: { select: { status: true, attendance: true } },
          exam_results_attempt_id_rel: { select: { status: true } },
        } },
      } });
      for (const row of existing) {
        const attempt = row.attempt_id_relation;
        if (attempt.submit_type === 'NO_SHOW' || attempt.registration_id_relation.attendance === 'ABSENT'
          || attempt.registration_id_relation.status === 'ABSENT' || attempt.exam_results_attempt_id_rel?.status === 'ABSENT') continue;
        if (workload.has(row.grader_id)) workload.set(row.grader_id, (workload.get(row.grader_id) || 0) + 1);
      }
      const plan: { attemptId: string; graderIds: string[] }[] = [];
      for (const attempt of eligibleAttempts) {
        const classId = attempt.registration_id_relation.student_id_relation.class_id;
        const eligible = graders.filter((g: any) =>
          !g.lecturer_classes_lecturer_id_rel.some((c: any) => c.class_id === classId) &&
          (!maximum || (workload.get(g.id) || 0) < maximum));
        eligible.sort((a: any, b: any) => (workload.get(a.id) || 0) - (workload.get(b.id) || 0) || a.id.localeCompare(b.id));
        if (eligible.length < 2) throw new BadRequestException(`Không đủ 2 GV hợp lệ cho bài ${attempt.id}; kiểm tra lớp phụ trách hoặc giới hạn số bài/GV`);
        const ids = eligible.slice(0, 2).map((g: any) => g.id as string);
        ids.forEach(id => workload.set(id, (workload.get(id) || 0) + 1));
        plan.push({ attemptId: attempt.id, graderIds: ids });
      }
      // All-or-nothing: if any assignment conflicts, the transaction rolls back.
      for (const item of plan) await this.allocateGradingPairs(tx, item.attemptId, item.graderIds, u.id, campaignId);
      return { campaignId, assignedAttempts: plan.length, totalGradingSlots: plan.length * 2,
        distribution: graders.map((g: any) => ({ graderId: g.id, name: g.user_id_relation?.full_name || g.lecturer_code, totalAssigned: workload.get(g.id) || 0 })) };
    }, { timeout: 60000 });
  }

  async myGrading(auth: string) {
    const u = await this.user(auth, ['GV']);
    const lecturer = await this.db.lecturers.findUnique({ where: { user_id: u.id } });
    if (!lecturer) throw new ForbiddenException('Không có hồ sơ giảng viên');
    const assignments = await this.db.gradingAssignments.findMany({
      where: { grader_id: lecturer.id },
      orderBy: { assigned_at: 'desc' },
      include: {
        essay_grades_assignment_id_rel: true,
        attempt_id_relation: {
          include: {
            registration_id_relation: {
              select: {
                session_room_id_relation: {
                  select: {
                    session_subject_id_relation: {
                      select: {
                        end_time: true,
                        session_id_relation: {
                          select: { code: true, campaign_id_relation: { select: { name: true } } },
                        },
                      },
                    },
                  },
                },
              },
            },
            attempt_questions_attempt_id_rel: {
              where: { paper_question_id_relation: { section: 'ESSAY' } },
              include: {
                paper_question_id_relation: { include: { question_version_id_relation: true } },
                attempt_answers_attempt_question_id_rel: true,
              },
            },
          },
        },
      },
    });
    return assignments.map(a => ({ id: a.id, status: a.status, round: a.round, doneAt: a.done_at, assignedAt: a.assigned_at,
      sessionEnd: a.attempt_id_relation.registration_id_relation.session_room_id_relation.session_subject_id_relation.end_time,
      sessionCode: a.attempt_id_relation.registration_id_relation.session_room_id_relation.session_subject_id_relation.session_id_relation.code,
      campaignName: a.attempt_id_relation.registration_id_relation.session_room_id_relation.session_subject_id_relation.session_id_relation.campaign_id_relation.name,
      student: 'Phách ' + createHmac('sha256', this.token()).update(a.attempt_id).digest('hex').slice(0, 10).toUpperCase(),
      questions: a.attempt_id_relation.attempt_questions_attempt_id_rel.map(q => ({
        answerId: q.attempt_answers_attempt_question_id_rel?.id,
        content: q.paper_question_id_relation.question_version_id_relation.content,
        response: q.attempt_answers_attempt_question_id_rel?.essay_text,
        maxScore: Number(q.paper_question_id_relation.score),
        myGrade: a.essay_grades_assignment_id_rel.find(g => g.answer_id === q.attempt_answers_attempt_question_id_rel?.id)?.score,
        myComment: a.essay_grades_assignment_id_rel.find(g => g.answer_id === q.attempt_answers_attempt_question_id_rel?.id)?.comment,
      })) }));
  }

  private gradingUploadDirectory() {
    // Keep evidence out of web/public. Set this env to a persistent, private mount in deployment.
    return resolve(process.env.EXAM_PRIVATE_UPLOAD_DIR || join(process.cwd(), '.private_uploads', 'grading-incidents'));
  }

  private proctorEvidenceDirectory() {
    // Separate GT evidence from grading records without changing existing storage paths.
    return join(this.gradingUploadDirectory(), 'proctor');
  }

  private decodeGradingAttachment(value: unknown) {
    if (value == null) return null;
    if (!value || typeof value !== 'object' || Array.isArray(value)) throw new BadRequestException('File minh chứng không hợp lệ');
    const data = value as Record<string, unknown>;
    const filename = String(data.filename || '').replace(/[\\/]/g, '_').trim().slice(0, 180);
    const mimeType = String(data.mimeType || '');
    const permitted: Record<string, string[]> = {
      'application/pdf': ['.pdf'], 'image/png': ['.png'], 'image/jpeg': ['.jpg', '.jpeg'], 'text/plain': ['.txt'],
    };
    const base64 = data.base64;
    if (!filename || !permitted[mimeType]?.some(ext => filename.toLowerCase().endsWith(ext)) ||
        typeof base64 !== 'string' || !base64.length || base64.length > 2_800_000 ||
        !/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(base64))
      throw new BadRequestException('Chỉ hỗ trợ PDF, PNG, JPG hoặc TXT tối đa 2 MB');
    const buffer = Buffer.from(base64, 'base64');
    if (!buffer.length || buffer.length > 2 * 1024 * 1024 || buffer.toString('base64') !== base64)
      throw new BadRequestException('Nội dung file không hợp lệ hoặc quá 2 MB');
    const valid = mimeType === 'application/pdf' ? buffer.subarray(0, 5).toString() === '%PDF-' :
      mimeType === 'image/png' ? buffer.subarray(0, 8).equals(Buffer.from([137,80,78,71,13,10,26,10])) :
      mimeType === 'image/jpeg' ? buffer[0] === 0xff && buffer[1] === 0xd8 && buffer.at(-2) === 0xff && buffer.at(-1) === 0xd9 :
      !buffer.includes(0) && Buffer.from(buffer.toString('utf8'), 'utf8').equals(buffer);
    if (!valid) throw new BadRequestException('Loại nội dung file không trùng với phần mở rộng');
    return { filename, mimeType, buffer, checksum: createHash('sha256').update(buffer).digest('hex') };
  }

  async reportGradingIncident(auth: string, assignmentId: string, b: any) {
    const actor = await this.user(auth, ['GV']);
    const lecturer = await this.db.lecturers.findUnique({ where: { user_id: actor.id }, select: { id: true } });
    if (!lecturer) throw new ForbiddenException('Không có hồ sơ giảng viên');
    const note = String(b?.note || '').trim();
    if (!note || note.length > 2000) throw new BadRequestException('Mô tả sự cố cần từ 1–2000 ký tự');
    const attachment = this.decodeGradingAttachment(b?.attachment);
    const assignment = await this.db.gradingAssignments.findFirst({ where: { id: assignmentId, grader_id: lecturer.id },
      select: { id: true, attempt_id_relation: { select: { registration_id: true, registration_id_relation: { select: { session_room_id: true } } } } } });
    if (!assignment) throw new ForbiddenException('Bài chấm không thuộc quyền của giảng viên');
    const fileId = attachment ? randomUUID() : null;
    const storageKey = fileId ? `grading-incidents/${fileId}` : '';
    if (attachment && fileId) {
      await mkdir(this.gradingUploadDirectory(), { recursive: true, mode: 0o700 });
      await writeFile(join(this.gradingUploadDirectory(), fileId), attachment.buffer, { flag: 'wx', mode: 0o600 });
    }
    try {
      const event = await this.db.$transaction(async tx => {
        if (attachment && fileId) await tx.files.create({ data: {
          id: fileId, file_type: 'GRADING_INCIDENT', storage_key: storageKey,
          filename: attachment.filename, mime_type: attachment.mimeType, size_bytes: attachment.buffer.length,
          checksum: attachment.checksum, uploaded_by: actor.id, retention_status: 'ACTIVE',
        } });
        return tx.roomEvents.create({ data: {
          session_room_id: assignment.attempt_id_relation.registration_id_relation.session_room_id,
          registration_id: assignment.attempt_id_relation.registration_id,
          type: 'INCIDENT', detail: { note, source: 'GRADING', actor: actor.id, actorName: actor.full_name,
            assignmentId, timestamp: new Date().toISOString(), officeStatus: 'NEW',
            ...(attachment && fileId ? { attachment: { fileId, filename: attachment.filename,
              mimeType: attachment.mimeType, sizeBytes: attachment.buffer.length } } : {}) },
        } });
      });
      return { id: event.id, createdAt: event.created_at, status: 'NEW' };
    } catch (error) {
      if (fileId) await unlink(join(this.gradingUploadDirectory(), fileId)).catch(() => {});
      throw error;
    }
  }

  async proctorIncidentAttachment(auth: string, eventId: string) {
    const actor = await this.user(auth, ['KT', 'GT']);
    const event = await this.db.roomEvents.findUnique({ where: { id: eventId },
      select: { proctor_id: true, detail: true } });
    if (!event || !event.detail || typeof event.detail !== 'object' || Array.isArray(event.detail))
      throw new NotFoundException('Không tìm thấy minh chứng');
    const detail = event.detail as Record<string, unknown>;
    const attachment = detail.attachment && typeof detail.attachment === 'object' && !Array.isArray(detail.attachment)
      ? detail.attachment as Record<string, unknown> : null;
    if (detail.source === 'GRADING' || !attachment?.fileId)
      throw new NotFoundException('Không tìm thấy minh chứng giám thị');
    if (!actor.roles.includes('KT')) {
      // Reporter's identity is checked from the room event, not from an untrusted fileId.
      const lecturer = await this.db.lecturers.findUnique({ where: { user_id: actor.id }, select: { id: true } });
      if (!lecturer || event.proctor_id !== lecturer.id || detail.actor !== actor.id)
        throw new ForbiddenException('Chỉ giám thị đã gửi mới được xem minh chứng');
    }
    const file = await this.db.files.findFirst({ where: { id: String(attachment.fileId),
      file_type: 'PROCTOR_INCIDENT', retention_status: 'ACTIVE' } });
    if (!file || file.storage_key !== `proctor-incidents/${file.id}` || !/^[0-9a-f-]{36}$/i.test(file.id))
      throw new NotFoundException('File minh chứng không tồn tại');
    let content: Buffer;
    try { content = await readFile(join(this.proctorEvidenceDirectory(), file.id)); }
    catch { throw new NotFoundException('Không tìm thấy file trên máy chủ'); }
    if (content.length !== file.size_bytes || createHash('sha256').update(content).digest('hex') !== file.checksum)
      throw new ServiceUnavailableException('File không vượt qua kiểm tra toàn vẹn');
    return { filename: file.filename, mimeType: file.mime_type, base64: content.toString('base64') };
  }

  async gradingIncidentAttachment(auth: string, eventId: string) {
    const actor = await this.user(auth, ['KT', 'GV']);
    const event = await this.db.roomEvents.findUnique({ where: { id: eventId }, select: { detail: true } });
    if (!event || !event.detail || typeof event.detail !== 'object' || Array.isArray(event.detail))
      throw new NotFoundException('Không tìm thấy minh chứng');
    const detail = event.detail as Record<string, unknown>;
    const attachment = detail.attachment && typeof detail.attachment === 'object' && !Array.isArray(detail.attachment)
      ? detail.attachment as Record<string, unknown> : null;
    if (detail.source !== 'GRADING' || !attachment?.fileId ||
        (!actor.roles.includes('KT') && detail.actor !== actor.id))
      throw new ForbiddenException('Không có quyền xem minh chứng này');
    const file = await this.db.files.findFirst({ where: { id: String(attachment.fileId), file_type: 'GRADING_INCIDENT', retention_status: 'ACTIVE' } });
    if (!file || !/^grading-incidents\/[0-9a-f-]{36}$/i.test(file.storage_key))
      throw new NotFoundException('File minh chứng không tồn tại');
    let content: Buffer;
    try { content = await readFile(join(this.gradingUploadDirectory(), file.id)); }
    catch { throw new NotFoundException('Không tìm thấy nội dung file trên máy chủ'); }
    if (content.length !== file.size_bytes || createHash('sha256').update(content).digest('hex') !== file.checksum)
      throw new ServiceUnavailableException('File không vượt qua kiểm tra toàn vẹn');
    return { filename: file.filename, mimeType: file.mime_type, base64: content.toString('base64') };
  }

  async gradingIncidents(auth: string) {
    const actor = await this.user(auth, ['GV']);
    return this.db.roomEvents.findMany({
      where: { AND: [ { detail: { path: ['source'], equals: 'GRADING' } },
        { detail: { path: ['actor'], equals: actor.id } } ] },
      select: { id: true, created_at: true, detail: true, type: true },
      orderBy: { created_at: 'desc' }, take: 200,
    });
  }

  async finishGrading(auth: string, assignmentId: string, b: any) {
    const u = await this.user(auth, ['GV']);
    const lecturer = await this.db.lecturers.findUnique({ where: { user_id: u.id } });
    if (!lecturer) throw new ForbiddenException('Không có hồ sơ giảng viên');
    const grades = Array.isArray(b?.grades) ? b.grades : [];
    if (!grades.length) throw new BadRequestException('Cần nhập điểm tất cả câu tự luận trước khi chốt');
    return this.db.$transaction(async tx => {
      const assignment = await tx.gradingAssignments.findFirst({ where: { id: assignmentId, grader_id: lecturer.id } });
      if (!assignment || !['ASSIGNED', 'IN_PROGRESS'].includes(assignment.status)) throw new ForbiddenException('Lượt chấm không hợp lệ hoặc đã khóa');
      const essayQuestions = await tx.attemptQuestions.findMany({ where: {
        attempt_id: assignment.attempt_id, paper_question_id_relation: { section: 'ESSAY' },
      }, include: { paper_question_id_relation: true, attempt_answers_attempt_question_id_rel: true } });
      const expected = new Map(essayQuestions.map(q => [q.attempt_answers_attempt_question_id_rel?.id, Number(q.paper_question_id_relation.score)]));
      if (essayQuestions.length === 0 || grades.length !== essayQuestions.length || grades.some((g: any) => !g?.answerId || !expected.has(String(g.answerId))))
        throw new BadRequestException('Phải nhập đúng một điểm cho mỗi câu tự luận');
      if (new Set(grades.map((g: any) => String(g.answerId))).size !== grades.length) throw new BadRequestException('Không được chấm trùng một câu');
      for (const g of grades) {
        const score = Number(g.score);
        if (!Number.isFinite(score) || score < 0 || score > expected.get(String(g.answerId))! || Math.abs(score * 4 - Math.round(score * 4)) > 1e-8)
          throw new BadRequestException('Điểm từng câu phải theo bước 0,25 và không vượt điểm tối đa');
      }
      // Claim the assignment before writing grades: a concurrent finalize must fail without changing scores.
      const locked = await tx.gradingAssignments.updateMany({ where: { id: assignment.id, status: { in: ['ASSIGNED', 'IN_PROGRESS'] } },
        data: { status: 'LOCKED', done_at: new Date() } });
      if (!locked.count) throw new BadRequestException('Lượt chấm đã được chốt từ thao tác khác');
      for (const g of grades) {
        await tx.essayGrades.upsert({ where: { assignment_id_answer_id: { assignment_id: assignment.id, answer_id: String(g.answerId) } },
          create: { assignment_id: assignment.id, answer_id: String(g.answerId), score: String(g.score), comment: String(g.comment || '').slice(0, 2000) },
          update: { score: String(g.score), comment: String(g.comment || '').slice(0, 2000) } });
      }
      const round = await tx.gradingAssignments.findMany({ where: { attempt_id: assignment.attempt_id, round: assignment.round },
        include: { essay_grades_assignment_id_rel: true } });
      if (round.length !== 2 || round.some(a => a.status !== 'LOCKED')) return { status: 'WAITING_FOR_OTHER_GRADER' };
      const totals = round.map(a => a.essay_grades_assignment_id_rel.reduce((sum, g) => sum + Number(g.score), 0));
      const gap = Math.abs(totals[0] - totals[1]);
      const averageQuarter = Math.round(((totals[0] + totals[1]) / 2) * 4) / 4;
      await tx.gradingReviews.create({ data: { attempt_id: assignment.attempt_id, round: assignment.round,
        grader1_total: String(totals[0]), grader2_total: String(totals[1]), score_gap: String(gap),
        average_score: gap <= 1 ? String(averageQuarter) : null, status: gap <= 1 ? 'ACCEPTED' : 'NEED_REGRADE' } });
      if (gap > 1) {
        await tx.gradingAssignments.createMany({ data: round.map(a => ({ attempt_id: a.attempt_id, grader_id: a.grader_id,
          slot: a.slot, round: a.round + 1, status: 'ASSIGNED' as const, assigned_by: assignment.assigned_by })) });
        return { status: 'NEED_REGRADE', round: assignment.round + 1,
          notice: 'Chênh lệch điểm lớn hơn 1. Đã tạo lượt chấm lại cho đúng hai GV.' };
      }
      await tx.examResults.update({ where: { attempt_id: assignment.attempt_id },
        data: { essay_score: String(averageQuarter), status: 'ESSAY_GRADED' } });
      return { status: 'ACCEPTED', average: averageQuarter,
        notice: 'Hai lượt chấm thống nhất. Điểm tự luận đã được đối soát.' };
    });
  }

  // Preview is read-only. Missing accounts are created only after explicit confirmation.
  async previewStudentSheet(auth: string, b: any) {
    await this.user(auth, ['KT', 'ADM']);
    const sheet = await parseStudentXlsx(String(b?.base64 || ''));
    const codes = sheet.rows.map(r => r.studentCode);
    const emails = sheet.rows.map(r => r.email.toLowerCase());
    const [students, users] = await Promise.all([
      this.db.students.findMany({ where: { student_code: { in: codes } }, include: { user_id_relation: { select: { id: true, full_name: true, email: true } }, class_id_relation: { select: { code: true } } } }),
      this.db.users.findMany({ where: { email: { in: emails, mode: 'insensitive' } }, select: { id: true, email: true, full_name: true, students_user_id_rel: { select: { student_code: true } } } }),
    ]);
    const byCode = new Map(students.map(s => [s.student_code.toUpperCase(), s]));
    const byEmail = new Map(users.filter(u => u.email).map(u => [u.email!.trim().toLowerCase(), u]));
    const seenCode = new Set<string>(), seenEmail = new Set<string>();
    const rows = sheet.rows.map(r => {
      const code = r.studentCode.toUpperCase(), email = r.email.toLowerCase();
      const student = byCode.get(code), user = byEmail.get(email);
      const issues: string[] = [];
      if (seenCode.has(code)) issues.push('Trùng MSSV trong file');
      if (seenEmail.has(email)) issues.push('Trùng email trong file');
      seenCode.add(code); seenEmail.add(email);
      if (!r.name.trim() || !r.className.trim()) issues.push('Thiếu họ tên hoặc lớp');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) issues.push('Email không hợp lệ');
      if (student && student.user_id_relation.email?.toLowerCase() !== email && student.user_id_relation.email) issues.push('MSSV đã tồn tại với email khác');
      if (student && student.user_id_relation.full_name.normalize('NFKC').trim().toLocaleLowerCase('vi') !== r.name.normalize('NFKC').trim().toLocaleLowerCase('vi')) issues.push('Tên khác tài khoản hiện có');
      if (student && student.class_id_relation.code.toUpperCase() !== r.className.toUpperCase()) issues.push('Lớp khác dữ liệu hiện có; cần đối chiếu trước khi import');
      if (user && user.students_user_id_rel && user.students_user_id_rel.student_code.toUpperCase() !== code) issues.push('Email đã gắn với MSSV khác');
      if (student && user && student.user_id !== user.id) issues.push('Email thuộc tài khoản khác với MSSV');
      const action = student ? 'EXISTS' : user ? 'LINK' : 'CREATE';
      return { ...r, studentId: student?.id || null, action, issue: issues.join('; ') || null };
    });
    return { examName: sheet.examName, rows, validCount: rows.filter(r => !r.issue).length, createCount: rows.filter(r => !r.issue && r.action === 'CREATE').length, errorCount: rows.filter(r => r.issue).length };
  }

  async confirmStudentSheet(auth: string, b: any) {
    const actor = await this.user(auth, ['KT', 'ADM']);
    const sheet = await parseStudentXlsx(String(b?.base64 || ''));
    const preview = await this.previewStudentSheet(auth, b);
    if (preview.errorCount) throw new BadRequestException(`Có ${preview.errorCount} dòng chưa hợp lệ. Sửa file rồi xem trước lại.`);
    if (b?.campaignId) {
      const campaign = await this.db.examCampaigns.findUnique({ where: { id: String(b.campaignId) }, select: { name: true } });
      if (!campaign) throw new BadRequestException('Đợt thi không tồn tại');
      if (sheet.examName && sheet.examName.normalize('NFKC').trim().toLocaleLowerCase('vi') !== campaign.name.normalize('NFKC').trim().toLocaleLowerCase('vi')) throw new BadRequestException(`Kỳ thi trong Excel (${sheet.examName}) khác đợt đang chọn (${campaign.name})`);
    }
    // Demo-only initial password requested by Supervisor. Never store plaintext in DB/audit.
    const initialHash = await argon2.hash('password');
    return this.db.$transaction(async tx => {
      const faculty = await tx.faculties.upsert({ where: { code: 'IMPORT' }, update: {}, create: { code: 'IMPORT', name: 'Khoa tạm cho danh sách import' } });
      const role = await tx.roles.upsert({ where: { code: 'SV' }, update: {}, create: { code: 'SV', name: 'Sinh viên' } });
      const classCache = new Map<string, string>();
      const ids: string[] = []; let created = 0, existing = 0, linked = 0;
      for (const item of sheet.rows) {
        const code = item.studentCode.toUpperCase(), email = item.email.toLowerCase();
        const classCode = item.className.trim();
        const classKey = classCode.toUpperCase();
        let classId = classCache.get(classKey);
        if (!classId) {
          const cls = await tx.classes.upsert({ where: { code: classCode }, update: {}, create: { code: classCode, name: classCode, faculty_id: faculty.id } });
          classId = cls.id; classCache.set(classKey, classId);
        }
        let student = await tx.students.findUnique({ where: { student_code: code }, include: { user_id_relation: true } });
        if (student) {
          const existingEmail = student.user_id_relation.email?.trim().toLowerCase();
          if (existingEmail && existingEmail !== email) throw new BadRequestException(`MSSV ${code} đã có email khác`);
          if (student.user_id_relation.full_name.normalize('NFKC').trim().toLocaleLowerCase('vi') !== item.name.normalize('NFKC').trim().toLocaleLowerCase('vi')) throw new BadRequestException(`MSSV ${code} có tên khác`);
          if (student.class_id !== classId) throw new BadRequestException(`MSSV ${code} thuộc lớp khác file nhập; không tự chuyển lớp`);
          if (!existingEmail) await tx.users.update({ where: { id: student.user_id }, data: { email, phone: item.phone || null } });
          ids.push(student.id); existing++;
          continue;
        }
        let user = await tx.users.findFirst({ where: { email: { equals: email, mode: 'insensitive' } }, include: { students_user_id_rel: true } });
        if (user?.students_user_id_rel) throw new BadRequestException(`Email ${email} đã thuộc một MSSV khác`);
        if (!user) {
          user = await tx.users.create({ data: { username: email, email, phone: item.phone || null, full_name: item.name, password_hash: initialHash, status: 'ACTIVE' }, include: { students_user_id_rel: true } });
          created++;
        } else {
          if (user.full_name.normalize('NFKC').trim().toLocaleLowerCase('vi') !== item.name.normalize('NFKC').trim().toLocaleLowerCase('vi')) throw new BadRequestException(`Email ${email} đã thuộc tên khác`);
          linked++;
        }
        if (!user) throw new BadRequestException(`Không thể tạo hoặc tìm tài khoản cho ${email}`);
        await tx.userRoles.upsert({ where: { user_id_role_id: { user_id: user.id, role_id: role.id } }, update: {}, create: { user_id: user.id, role_id: role.id } });
        student = await tx.students.create({ data: { student_code: code, user_id: user.id, class_id: classId }, include: { user_id_relation: true } });
        ids.push(student.id);
      }
      await tx.auditLogs.create({ data: { actor_user_id: actor.id, action: 'STUDENT_IMPORT_CONFIRMED', entity_type: 'STUDENT_BATCH', entity_id: String(b?.campaignId || sheet.examName || 'MANUAL'), after_data: { total: sheet.rows.length, created, linked, existing, examName: sheet.examName } } });
      return { examName: sheet.examName, imported: ids.length, created, linked, existing, studentIds: ids, notice: `Nhập ${ids.length} SV: tạo ${created} tài khoản mới, gắn ${linked} tài khoản có sẵn, giữ ${existing} SV đã có. Mật khẩu của tài khoản mới: password (chỉ dùng bản demo).` };
    }, { maxWait: 15000, timeout: 120000, isolationLevel: 'Serializable' });
  }
  /** Preview is calculated client-side. Commit the exact per-room plan atomically. */
  private async scheduleWithRoomPlan(auth: string, campaignId: string, b: any) {
    const actor = await this.user(auth, ['KT']);
    const plans: { roomId: string; studentIds: string[]; proctorId?: string }[] = Array.isArray(b?.roomPlans)
      ? b.roomPlans.map((p: any) => ({
          roomId: String(p?.roomId || ''),
          studentIds: Array.isArray(p?.studentIds) ? p.studentIds.map((id: unknown) => String(id)) : [],
          proctorId: p?.proctorId ? String(p.proctorId) : undefined,
        })) : [];
    if (!plans.length || plans.length > 20) throw new BadRequestException('Phải có 1–20 phòng đã chia trước khi phân công giám thị');
    const roomIds = plans.map(p => p.roomId);
    if (roomIds.some(id => !id) || new Set(roomIds).size !== roomIds.length)
      throw new BadRequestException('Mỗi phòng vật lý chỉ được sử dụng một lần trong cùng phiên thi');
    if (plans.some(p => !p.studentIds.length || new Set(p.studentIds).size !== p.studentIds.length))
      throw new BadRequestException('Mỗi phòng phải có sinh viên và không được trùng sinh viên');
    const studentIds = plans.flatMap(p => p.studentIds);
    if (studentIds.length > 2000 || new Set(studentIds).size !== studentIds.length)
      throw new BadRequestException('Sinh viên bị phân trùng giữa các phòng hoặc vượt giới hạn 2000');
    if (Array.isArray(b.studentIds) && (b.studentIds.length !== studentIds.length ||
        b.studentIds.some((id: unknown) => !studentIds.includes(String(id)))))
      throw new BadRequestException('Phân phòng chưa đủ hoặc có sinh viên ngoài danh sách đã chọn');
    const paper = await this.lockedPaperForCampaign(campaignId);
    await this.ensureCampaignNotStarted(campaignId);
    if (typeof b.startTime !== 'string' || !/([zZ]|[+-]\d{2}:\d{2})$/.test(b.startTime) ||
        typeof b.endTime !== 'string' || !/([zZ]|[+-]\d{2}:\d{2})$/.test(b.endTime))
      throw new BadRequestException('Ngày giờ bắt đầu/kết thúc phải kèm múi giờ');
    const start = new Date(b.startTime);
    const end = new Date(b.endTime);
    const minutes = Number(b.minutes);
    if (!Number.isFinite(start.getTime()) || !Number.isFinite(end.getTime()) || start.getTime() <= Date.now() || end <= start)
      throw new BadRequestException('Ngày giờ thi phải hợp lệ, trong tương lai và kết thúc sau bắt đầu');
    if (!Number.isInteger(minutes) || minutes < 5 || minutes > 180)
      throw new BadRequestException('Thời gian làm bài phải là số nguyên từ 5 đến 180 phút');
    // Current schema uses session_subjects.end_time as each attempt's deadline.
    // Reject a different end time rather than silently granting more/less exam time.
    if (Math.abs(end.getTime() - start.getTime() - minutes * 60000) > 1000)
      throw new BadRequestException('Giờ kết thúc phải bằng giờ bắt đầu + thời gian làm bài (hiện hệ thống dùng một hạn nộp chung)');
    const autoProctors = b.autoProctors === true;
    const deferProctors = b.deferProctors === true;
    const manualIds = plans.map(p => p.proctorId).filter((id): id is string => Boolean(id));
    if (autoProctors && manualIds.length) throw new BadRequestException('Chọn tự động hoặc thủ công, không được gán đồng thời');
    if (deferProctors && (autoProctors || manualIds.length))
      throw new BadRequestException('Khi chỉ phân phòng, không truyền giám thị; phân công ở bước sau');
    if (!deferProctors && !autoProctors && manualIds.length !== plans.length)
      throw new BadRequestException('Phải gán một giám thị cho mỗi phòng trước khi tạo phiên');
    if (new Set(manualIds).size !== manualIds.length)
      throw new BadRequestException('Một giám thị không thể phụ trách đồng thời nhiều phòng');
    return this.db.$transaction(async tx => {
      const [rooms, students] = await Promise.all([
        tx.examRooms.findMany({ where: { id: { in: roomIds }, status: 'ACTIVE' } }),
        tx.students.findMany({ where: { id: { in: studentIds } } }),
      ]);
      if (rooms.length !== roomIds.length) throw new BadRequestException('Có phòng vật lý không hoạt động hoặc không tồn tại');
      if (students.length !== studentIds.length) throw new BadRequestException('Danh sách sinh viên chưa hợp lệ');
      const roomMap = new Map(rooms.map(room => [room.id, room]));
      for (const plan of plans) {
        const room = roomMap.get(plan.roomId)!;
        if (!room.capacity || plan.studentIds.length > room.capacity)
          throw new BadRequestException(`Phòng ${room.code}: sĩ số ${plan.studentIds.length} vượt sức chứa ${room.capacity ?? 'chưa khai báo'}`);
        await this.ensureNoConflict(tx, start, end, plan.roomId, undefined, plan.studentIds);
      }
      let proctorIds = manualIds;
      if (autoProctors) {
        const candidates: { id: string; lecturer_code: string }[] = await tx.lecturers.findMany({ where: { user_id_relation: {
          user_roles_user_id_rel: { some: { role_id_relation: { code: 'GT' } } }, status: 'ACTIVE',
        } }, orderBy: { lecturer_code: 'asc' } });
        if (candidates.length < plans.length) {
          throw new BadRequestException(`Cần ${plans.length} giám thị cho ${plans.length} phòng, nhưng chỉ có ${candidates.length} tài khoản GT đang hoạt động và có hồ sơ giảng viên. Hãy tạo/bổ sung GT tại Quản lý tài khoản.`);
        }
        // Every room uses the same time window. Existing busy proctors can be
        // discovered once, without hiding query failures in a broad catch block.
        const overlapping: { room_proctors_session_room_id_rel: { lecturer_id: string }[] }[] = await tx.sessionRooms.findMany({
          where: {
            status: { not: 'CLOSED' },
            session_subject_id_relation: {
              session_id_relation: { start_time: { lt: end } },
              end_time: { gt: start },
            },
          },
          select: { room_proctors_session_room_id_rel: { select: { lecturer_id: true } } },
        });
        const occupiedIds = new Set(overlapping.flatMap(room =>
          room.room_proctors_session_room_id_rel.map(gt => gt.lecturer_id)));
        const free = candidates.filter(gt => !occupiedIds.has(gt.id));
        if (free.length < plans.length) {
          throw new BadRequestException(`Cần ${plans.length} giám thị rảnh, hiện chỉ có ${free.length}/${candidates.length} GT rảnh trong khung giờ đã chọn. Hãy đổi lịch, giải quyết lịch trùng hoặc thêm GT.`);
        }
        // Assign one different GT to each room. Final overlap check remains
        // inside the same serializable transaction as session creation.
        proctorIds = free.slice(0, plans.length).map(gt => gt.id);
        for (let i = 0; i < plans.length; i++) {
          await this.ensureNoConflict(tx, start, end, plans[i].roomId, proctorIds[i], []);
        }
      }
      if (!autoProctors && !deferProctors) {
        const eligible = await tx.lecturers.count({ where: { id: { in: proctorIds }, user_id_relation: {
          status: 'ACTIVE', user_roles_user_id_rel: { some: { role_id_relation: { code: 'GT' } } },
        } } });
        if (eligible !== plans.length) throw new BadRequestException('Một hoặc nhiều giám thị không hợp lệ / không có quyền GT');
        for (let i = 0; i < plans.length; i++) await this.ensureNoConflict(tx, start, end, plans[i].roomId, proctorIds[i], []);
      }
      const session = await tx.examSessions.create({ data: {
        campaign_id: campaignId, code: `S${Date.now()}-${randomUUID().slice(0, 6)}`,
        name: 'Phiên thi đã phân phòng', start_time: start, status: 'READY',
      } });
      const sessionSubject = await tx.sessionSubjects.create({ data: {
        session_id: session.id, paper_id: paper.id, end_time: end, status: 'READY',
      } });
      const assignedLecturers: { id: string; user_id_relation: { full_name: string; email: string | null } }[] = await tx.lecturers.findMany({
        where: { id: { in: proctorIds } },
        include: { user_id_relation: { select: { full_name: true, email: true } } },
      });
      const lecturerNames = new Map(assignedLecturers.map(gt => [gt.id, gt.user_id_relation.full_name]));
      const distribution: { roomId: string; physicalRoom: string; students: number; virtualCode: string; proctorId: string; proctorName: string }[] = [];
      for (let i = 0; i < plans.length; i++) {
        const plan = plans[i];
        const physical = roomMap.get(plan.roomId)!;
        const sessionRoom = await tx.sessionRooms.create({ data: {
          session_subject_id: sessionSubject.id, room_id: physical.id,
          status: 'READY', opened_at: start, released_at: start,
        } });
        await tx.examRegistrations.createMany({ data: plan.studentIds.map(student_id => ({
          session_room_id: sessionRoom.id, student_id, attendance: 'UNKNOWN' as const, status: 'REGISTERED' as const,
        })) });
        if (!deferProctors) await tx.roomProctors.create({ data: {
          session_room_id: sessionRoom.id, lecturer_id: proctorIds[i], assigned_by: actor.id, status: 'ACTIVE',
        } });
        distribution.push({ roomId: sessionRoom.id, physicalRoom: physical.code, students: plan.studentIds.length,
          virtualCode: `${session.code}-${physical.code}`, proctorId: proctorIds[i] || '',
          proctorName: proctorIds[i] ? lecturerNames.get(proctorIds[i]) || proctorIds[i] : '' });
      }
      await tx.examCampaigns.update({ where: { id: campaignId }, data: { status: 'READY' } });
      return { sessionId: session.id, registered: studentIds.length, startTime: start, endTime: end, distribution };
    }, { isolationLevel: 'Serializable', maxWait: 15000, timeout: 45000 });
  }

  /** A separate, post-room-allocation step. Existing exam registrations remain untouched. */
  async assignProctorToRoom(auth: string, roomId: string, body: any) {
    const actor = await this.user(auth, ['KT']);
    const lecturerId = String(body?.lecturerId || '');
    if (!lecturerId) throw new BadRequestException('Phải chọn giám thị để phân công');
    return this.db.$transaction(async tx => {
      const room = await tx.sessionRooms.findUnique({ where: { id: roomId }, include: {
        session_subject_id_relation: { include: { session_id_relation: true } },
        room_proctors_session_room_id_rel: true,
      } });
      if (!room) throw new NotFoundException('Phòng thi không tồn tại');
      if (room.status === 'CLOSED' || room.closed_at ||
          room.session_subject_id_relation.session_id_relation.start_time.getTime() <= Date.now())
        throw new BadRequestException('Chỉ phân công trước khi giờ thi bắt đầu');
      const previous = room.room_proctors_session_room_id_rel.find(row => row.status === 'ACTIVE');
      if (previous && body?.replace !== true)
        throw new BadRequestException('Phòng đã có giám thị; cần xác nhận thay thế');
      if (previous?.lecturer_id === lecturerId) return previous;
      const lecturer = await tx.lecturers.findFirst({ where: { id: lecturerId, user_id_relation: {
        status: 'ACTIVE', user_roles_user_id_rel: { some: { role_id_relation: { code: 'GT' } } },
      } } });
      if (!lecturer) throw new BadRequestException('Giám thị không hợp lệ, chưa ACTIVE hoặc chưa có quyền GT');
      const start = room.session_subject_id_relation.session_id_relation.start_time;
      const end = room.session_subject_id_relation.end_time;
      const overlaps = await tx.sessionRooms.count({ where: {
        id: { not: roomId }, status: { not: 'CLOSED' },
        session_subject_id_relation: { session_id_relation: { start_time: { lt: end } }, end_time: { gt: start } },
        room_proctors_session_room_id_rel: { some: { lecturer_id: lecturerId, status: 'ACTIVE' } },
      } });
      if (overlaps) throw new BadRequestException('Giám thị đã có phòng khác trùng lịch');
      if (previous) await tx.roomProctors.update({ where: { id: previous.id }, data: { status: 'REPLACED' } });
      const assignment = await tx.roomProctors.upsert({
        where: { session_room_id_lecturer_id: { session_room_id: roomId, lecturer_id: lecturerId } },
        create: { session_room_id: roomId, lecturer_id: lecturerId, assigned_by: actor.id, status: 'ACTIVE' },
        update: { assigned_by: actor.id, status: 'ACTIVE' },
      });
      await tx.auditLogs.create({ data: { actor_user_id: actor.id,
        action: previous ? 'ROOM_PROCTOR_REPLACED' : 'ROOM_PROCTOR_ASSIGNED', entity_type: 'session_rooms', entity_id: roomId,
        before_data: previous ? { lecturerId: previous.lecturer_id } : undefined, after_data: { roomId, lecturerId }, created_at: new Date() } });
      return assignment;
    }, { isolationLevel: 'Serializable' });
  }

  /** Delete an allocated room only while it is still untouched and before its scheduled start. */
  async deleteScheduledRoom(auth: string, roomId: string) {
    const actor = await this.user(auth, ['KT']);
    return this.db.$transaction(async tx => {
      const room = await tx.sessionRooms.findUnique({ where: { id: roomId }, include: {
        session_subject_id_relation: { include: { session_id_relation: true } },
      } });
      if (!room) throw new NotFoundException('Không tìm thấy phòng đã phân');
      if (room.session_subject_id_relation.session_id_relation.start_time.getTime() <= Date.now() ||
        room.opened_at && room.opened_at.getTime() <= Date.now() || room.status === 'CLOSED')
        throw new BadRequestException('Không xóa phòng đã bắt đầu thi');
      const [attempts, events, adjustments] = await Promise.all([
        tx.examAttempts.count({ where: { registration_id_relation: { session_room_id: roomId } } }),
        tx.roomEvents.count({ where: { session_room_id: roomId } }),
        tx.timeAdjustmentRequests.count({ where: { session_room_id: roomId } }),
      ]);
      if (attempts || events || adjustments) throw new BadRequestException('Phòng đã có bài làm, sự cố hoặc yêu cầu bù giờ; không thể xóa');
      await tx.roomProctors.deleteMany({ where: { session_room_id: roomId } });
      const registered = await tx.examRegistrations.deleteMany({ where: { session_room_id: roomId } });
      await tx.sessionRooms.delete({ where: { id: roomId } });
      if (!(await tx.sessionRooms.count({ where: { session_subject_id: room.session_subject_id } }))) {
        await tx.sessionSubjects.delete({ where: { id: room.session_subject_id } });
        const sessionId=room.session_subject_id_relation.session_id;
        if (!(await tx.sessionSubjects.count({ where: { session_id: sessionId } }))) await tx.examSessions.delete({ where: { id: sessionId } });
      }
      await tx.auditLogs.create({ data: { actor_user_id: actor.id,
        action: 'ROOM_ALLOCATION_DELETED', entity_type: 'session_rooms', entity_id: roomId,
        before_data: { roomId, physicalRoomId: room.room_id, registered: registered.count }, created_at: new Date() } });
      return { deleted: true, removedRegistrations: registered.count };
    }, { isolationLevel: 'Serializable' });
  }

  async autoSchedule(auth: string, id: string, b: any) {
    if (Array.isArray(b?.roomPlans)) return this.scheduleWithRoomPlan(auth, id, b);
    const u = await this.user(auth, ['KT']);
    const roomIds: string[] = Array.isArray(b?.roomIds) ? [...new Set<string>(b.roomIds.map((v:unknown)=>String(v)))] : [];
    const studentIds: string[] = Array.isArray(b?.studentIds) ? [...new Set<string>(b.studentIds.map((v:unknown)=>String(v)))] : [];
    const selectedProctors: string[] = Array.isArray(b?.proctorIds) ? [...new Set<string>(b.proctorIds.map((v:unknown)=>String(v)))] : [];
    if (!roomIds.length || roomIds.length > 20 || studentIds.length < roomIds.length || studentIds.length > 2000) throw new BadRequestException('Cần 1–20 phòng, mỗi phòng ít nhất một sinh viên');
    const paperForSession = await this.lockedPaperForCampaign(id);
    await this.ensureCampaignNotStarted(id);
    if (typeof b.startTime !== 'string' || !/([zZ]|[+-]\d{2}:\d{2})$/.test(b.startTime)) throw new BadRequestException('Ngày/giờ phải kèm múi giờ');
    const start = new Date(b.startTime), minutes = Number(b.minutes);
    if (!Number.isFinite(start.getTime()) || start.getTime() <= Date.now() || !Number.isInteger(minutes) || minutes < 5 || minutes > 180) throw new BadRequestException('Giờ thi và thời lượng không hợp lệ');
    const end = new Date(start.getTime() + minutes*60000);
    return this.db.$transaction(async tx => {
      const [rooms, students] = await Promise.all([
        tx.examRooms.findMany({ where: { id: { in: roomIds }, status: 'ACTIVE' } }),
        tx.students.findMany({ where: { id: { in: studentIds } }, include: { user_id_relation: { select: { full_name: true } } } }),
      ]);
      if (rooms.length !== roomIds.length || students.length !== studentIds.length) throw new BadRequestException('Phòng hoặc sinh viên chưa hợp lệ');
      const orderedRooms = roomIds.map(roomId=>rooms.find((r:any)=>r.id===roomId)!);
      const capacities = orderedRooms.map(room=>room.capacity || 2000);
      if (capacities.reduce((a,b)=>a+b,0) < studentIds.length) throw new BadRequestException('Tổng sức chứa phòng không đủ');
      const orderedStudents = students.sort((a,b)=>a.user_id_relation.full_name.localeCompare(b.user_id_relation.full_name,'vi'));
      for (const roomId of roomIds) await this.ensureNoConflict(tx,start,end,roomId,undefined,studentIds);
      let proctors: string[] = selectedProctors;
      if (b.autoProctors && !proctors.length) {
        const all = await tx.lecturers.findMany({ where: { user_id_relation: { user_roles_user_id_rel: { some: { role_id_relation: { code: 'GT' } } } } }, orderBy: { lecturer_code: 'asc' } });
        proctors = all.slice(0, roomIds.length).map(g=>g.id);
      }
      if (proctors.length && proctors.length !== roomIds.length) throw new BadRequestException('Phải đủ một giám thị cho mỗi phòng, hoặc để trống');
      if (proctors.length) {
        if ((await tx.lecturers.count({ where: { id: { in: proctors }, user_id_relation: { user_roles_user_id_rel: { some: { role_id_relation: { code: 'GT' } } } } } })) !== proctors.length) throw new BadRequestException('Có giám thị không hợp lệ');
        for (const pid of proctors) await this.ensureNoConflict(tx,start,end,roomIds[0],pid,[]);
      }
      const session = await tx.examSessions.create({ data: { campaign_id: id, code: `S${Date.now()}-${randomUUID().slice(0,4)}`, name: 'Phiên thi phân phòng tự động', start_time: start, status: 'READY' } });
      const sessionSubject = await tx.sessionSubjects.create({ data: { session_id: session.id, paper_id: paperForSession.id, end_time: end, status: 'READY' } });
      const distribution: any[] = []; let offset=0;
      for (let i=0;i<orderedRooms.length;i++) {
        const remaining = orderedStudents.length-offset;
        const laterCapacity = capacities.slice(i+1).reduce((sum,c)=>sum+c,0);
        const minimum = Math.max(1, remaining-laterCapacity);
        const target = Math.max(minimum,Math.ceil(remaining/(orderedRooms.length-i)));
        const take = Math.min(capacities[i],target);
        if (take<1 || remaining-take<orderedRooms.length-i-1) throw new BadRequestException('Không thể phân phòng theo sức chứa');
        const room=await tx.sessionRooms.create({ data: { session_subject_id: sessionSubject.id, room_id: orderedRooms[i].id, status: 'READY', opened_at:start, released_at:start } });
        const batch = orderedStudents.slice(offset,offset+take); offset+=take;
        await tx.examRegistrations.createMany({ data: batch.map(s=>({session_room_id:room.id,student_id:s.id,attendance:'UNKNOWN',status:'REGISTERED'})) });
        if (proctors[i]) await tx.roomProctors.create({ data: { session_room_id: room.id, lecturer_id: proctors[i], assigned_by: u.id, status:'ACTIVE' } });
        distribution.push({roomId:room.id, physicalRoom:orderedRooms[i].code, students:batch.length, virtualCode:`${session.code}-${orderedRooms[i].code}`});
      }
      if (offset!==orderedStudents.length) throw new BadRequestException('Phân phòng chưa đủ sinh viên');
      await tx.examCampaigns.update({where:{id},data:{status:'READY'}});
      return {sessionId:session.id,distribution,registered:orderedStudents.length};
    }, {isolationLevel:'Serializable'});
  }
  async finalizeResult(auth: string, resultId: string) {
    const actor=await this.user(auth,['KT']);
    return this.db.$transaction(async tx=>{
      const result=await tx.examResults.findUnique({where:{id:resultId},include:{attempt_id_relation:{include:{paper_id_relation:true}}}});
      if (!result) throw new NotFoundException('Kết quả không tồn tại');
      if (result.finalized_at) throw new BadRequestException('Kết quả đã chốt');
      if (!['MCQ_GRADED','ESSAY_GRADED'].includes(result.status)) throw new BadRequestException('Phải chấm xong trắc nghiệm và tự luận trước khi chốt');
      const full=Number(result.mcq_score||0)+Number(result.essay_score||0);
      const final=Math.round(full*4)/4;
      // Đề tổng hợp nhiều môn cần chính sách đậu/rớt riêng; không tự giả định ngưỡng.
      const passed=null;
      const updated=await tx.examResults.update({where:{id:resultId},data:{final_score:String(final),passed,status:'FINALIZED',finalized_at:new Date(),finalized_by:actor.id}});
      await tx.resultVersions.create({data:{result_id:resultId,version:1,reason:'INITIAL',mcq_score:String(result.mcq_score||0),essay_score:result.essay_score,
        final_score:String(final),created_by:actor.id,reason_note:'KT chốt kết quả lần đầu'}});
      await tx.auditLogs.create({data:{actor_user_id:actor.id,action:'RESULT_FINALIZED',entity_type:'exam_results',entity_id:resultId,after_data:{finalScore:final},created_at:new Date()}});
      return updated;
    });
  }

  async exportResultsXlsx(auth: string) {
    await this.user(auth,['KT']);
    const results=await this.results(auth);
    const { createResultsXlsx } = await import('./results-xlsx.js');
    const rows=results.map((r:any)=>{
      const reg=r.attempt_id_relation?.registration_id_relation;
      const room=reg?.session_room_id_relation;
      const ss=room?.session_subject_id_relation;
      return [reg?.student_id_relation?.student_code||'',reg?.student_id_relation?.user_id_relation?.full_name||'',
        ss?.session_id_relation?.campaign_id_relation?.name||'',r.attempt_id_relation?.paper_id_relation?.title||ss?.campaign_subject_id_relation?.subject_id_relation?.name||'',room?.room_id_relation?.code||'',
        r.mcq_score==null?'':Number(r.mcq_score),r.essay_score==null?'':Number(r.essay_score),r.final_score==null?'':Number(r.final_score),r.status];
    });
    const xlsx=await createResultsXlsx(rows);
    return {filename:'ket_qua_thi.xlsx',mime:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',base64:xlsx.toString('base64')};
  }

}
