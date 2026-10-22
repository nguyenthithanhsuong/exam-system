import { BadRequestException, ForbiddenException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from './prisma.service';
import * as argon2 from 'argon2';
import * as jwt from 'jsonwebtoken';
import { randomUUID, createHash } from 'node:crypto';
import { parseQuestionDocx } from './docx-import';

const TERMINAL = ['SUBMITTED', 'AUTO_SUBMITTED', 'EXPELLED'];
const shuffle = <T>(list: T[], seed: string): T[] => {
  const a = [...list]; let state = parseInt(createHash('sha256').update(seed).digest('hex').slice(0, 8), 16) >>> 0;
  for (let i = a.length - 1; i > 0; i--) { state = (Math.imul(state, 1664525) + 1013904223) >>> 0; const j = state % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
@Injectable()
export class PrototypeService {
  constructor(private readonly db: PrismaService) {}
  async health() { await this.db.$queryRaw`SELECT 1`; return { status: 'ok', database: 'connected' }; }
  private token() { return process.env.JWT_SECRET || 'local-prototype-only-change-this-secret'; }
  async login(body: any) {
    if (!body?.username || !body?.password) throw new BadRequestException('Username and password required');
    const user = await this.db.users.findUnique({ where: { username: String(body.username) }, include: { user_roles_user_id_rel: { include: { role_id_relation: true } } } });
    if (!user || user.status !== 'ACTIVE' || !(await argon2.verify(user.password_hash, String(body.password)))) throw new UnauthorizedException('Invalid credentials');
    const roles = user.user_roles_user_id_rel.map(r => r.role_id_relation.code);
    const token = jwt.sign({ sub: user.id, roles }, this.token(), { expiresIn: '8h' });
    return { token, user: { id: user.id, username: user.username, full_name: user.full_name, roles } };
  }
  private async user(auth?: string, allowed?: string[]) {
    if (!auth?.startsWith('Bearer ')) throw new UnauthorizedException();
    let payload: any;
    try { payload = jwt.verify(auth.substring(7), this.token()); } catch { throw new UnauthorizedException('Expired or invalid token'); }
    const user = await this.db.users.findUnique({ where: { id: payload.sub }, include: { user_roles_user_id_rel: { include: { role_id_relation: true } } } });
    if (!user || user.status !== 'ACTIVE') throw new UnauthorizedException();
    const roles = user.user_roles_user_id_rel.map(r => r.role_id_relation.code);
    if (allowed && !allowed.some(r => roles.includes(r))) throw new ForbiddenException('Insufficient role');
    return { id: user.id, username: user.username, full_name: user.full_name, roles };
  }
  async me(auth: string) { return this.user(auth); }
  async overview(auth: string) {
    await this.user(auth, ['KT']);
    const [questions, campaigns, rooms, attempts] = await Promise.all([this.db.questions.count(), this.db.examCampaigns.count(), this.db.sessionRooms.count(), this.db.examAttempts.count()]);
    return { questions, campaigns, rooms, attempts };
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
    if (!['MCQ_SINGLE', 'MCQ_MULTI'].includes(item?.type)) issues.push('Loại câu hỏi không hợp lệ');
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
      where: { pool_id_relation: { subject_id: String(b.subjectId) } },
      include: { question_versions_question_id_rel: { orderBy: { version: 'desc' }, take: 1 } },
    });
    const known = new Set(existing.map(q => this.questionSignature(q.question_versions_question_id_rel[0] || {})));
    const seen = new Set<string>();
    const rows = b.items.map((item: any, index: number) => {
      const issues = this.validateImportedItem(item);
      if (!issues.length) {
        const signature = this.questionSignature(item);
        if (known.has(signature)) issues.push('Trùng hoàn toàn với câu hỏi đang có trong học phần');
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
    if (!b?.subjectId || !b?.content || !['MCQ_SINGLE', 'MCQ_MULTI', 'ESSAY'].includes(b.type)) throw new BadRequestException('Invalid question');
    const type = b.type as 'MCQ_SINGLE' | 'MCQ_MULTI' | 'ESSAY';
    const options = type === 'ESSAY' ? null : b.options;
    if (type !== 'ESSAY' && (!Array.isArray(options) || options.length < 2 || options.some((o: any) => !o.key || !String(o.text || '').trim()) || options.filter((o: any) => o.correct === true).length !== (type === 'MCQ_SINGLE' ? 1 : options.filter((o: any) => o.correct === true).length) || !options.some((o: any) => o.correct === true) || new Set(options.map((o: any) => o.key)).size !== options.length)) throw new BadRequestException('Single choice requires exactly one correct option; multi choice requires at least one. Option keys must be unique.');
    const pool = await this.db.questionPools.findFirst({ where: { subject_id: b.subjectId } });
    if (!pool) throw new NotFoundException('Question pool missing');
    if (type !== 'ESSAY') {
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
    if (!content || !Array.isArray(options) || options.length < 2 || options.some((o:any) => !o.key || !String(o.text || '').trim())) throw new BadRequestException('Invalid content/options');
    const correctCount = options.filter((o:any) => o.correct === true).length;
    if (!correctCount || (q.type === 'MCQ_SINGLE' && correctCount !== 1) || new Set(options.map((o:any)=>o.key)).size !== options.length) throw new BadRequestException('Invalid correct options');
    const next = (q.question_versions_question_id_rel[0]?.version || 0) + 1;
    return this.db.$transaction(async tx => {
      await tx.questionVersions.create({ data: { question_id: id, version: next, content, options_snapshot: options } });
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
    const ids = Array.isArray(body?.ids) ? [...new Set<string>(body.ids.map((x: unknown) => String(x)))] : [];
    if (!ids.length || ids.length > 100 || ids.some(id => !/^[0-9a-f-]{36}$/i.test(id))) throw new BadRequestException('Select 1–100 valid archived questions');
    return this.db.$transaction(async tx => {
      const questions = await tx.questions.findMany({ where: { id: { in: ids }, status: 'ARCHIVED' }, select: { id: true } });
      if (questions.length !== ids.length) throw new BadRequestException('Only archived questions can be deleted; reload the list');
      const questionIds = questions.map((q: any) => q.id);
      const versions = await tx.questionVersions.findMany({ where: { question_id: { in: questionIds } }, select: { id: true } });
      const versionIds = versions.map((v: any) => v.id);
      const paperQuestions = versionIds.length ? await tx.paperQuestions.findMany({ where: { question_version_id: { in: versionIds } }, select: { id: true } }) : [];
      const paperQuestionIds = paperQuestions.map((q: any) => q.id);
      const attemptQuestions = paperQuestionIds.length ? await tx.attemptQuestions.findMany({ where: { paper_question_id: { in: paperQuestionIds } }, select: { id: true, attempt_id: true } }) : [];
      const attemptQuestionIds = attemptQuestions.map((q: any) => q.id);
      const attemptIds = [...new Set(attemptQuestions.map((q: any) => q.attempt_id))];
      const answers = attemptQuestionIds.length ? await tx.attemptAnswers.findMany({ where: { attempt_question_id: { in: attemptQuestionIds } }, select: { id: true } }) : [];
      const answerIds = answers.map((a: any) => a.id);
      if (answerIds.length) {
        await tx.essayGrades.deleteMany({ where: { answer_id: { in: answerIds } } });
        await tx.attemptAnswerOptions.deleteMany({ where: { answer_id: { in: answerIds } } });
        await tx.attemptAnswers.deleteMany({ where: { id: { in: answerIds } } });
      }
      const results = attemptIds.length ? await tx.examResults.findMany({ where: { attempt_id: { in: attemptIds } }, select: { id: true } }) : [];
      const resultIds = results.map((r: any) => r.id);
      if (resultIds.length) {
        await tx.resultVersions.updateMany({ where: { result_id: { in: resultIds } }, data: { previous_version_id: null } });
        await tx.resultVersions.deleteMany({ where: { result_id: { in: resultIds } } });
        await tx.examResults.deleteMany({ where: { id: { in: resultIds } } });
      }
      if (attemptQuestionIds.length) await tx.attemptQuestions.deleteMany({ where: { id: { in: attemptQuestionIds } } });
      if (paperQuestionIds.length) await tx.paperQuestions.deleteMany({ where: { id: { in: paperQuestionIds } } });
      await tx.questionImportSources.deleteMany({ where: { question_id: { in: questionIds } } });
      if (versionIds.length) await tx.questionVersions.deleteMany({ where: { id: { in: versionIds } } });
      await tx.questions.deleteMany({ where: { id: { in: questionIds } } });
      return { deleted: questionIds.length, removedPaperQuestions: paperQuestionIds.length, removedAttemptQuestions: attemptQuestionIds.length, removedAnswers: answerIds.length, invalidatedResults: resultIds.length };
    });
  }
  async previewDocx(auth: string, body: { base64?: string }) {
    await this.user(auth, ['KT']);
    return parseQuestionDocx(String(body?.base64 || ''));
  }
  async students(auth: string) {
    await this.user(auth, ['KT']);
    return this.db.students.findMany({ include: { user_id_relation: { select: { full_name: true, username: true } } }, orderBy: { student_code: 'asc' } });
  }
  async proctors(auth: string) {
    await this.user(auth, ['KT']);
    return this.db.lecturers.findMany({ where: { user_id_relation: { user_roles_user_id_rel: { some: { role_id_relation: { code: 'GT' } } } } }, include: { user_id_relation: { select: { full_name: true, username: true } } } });
  }
    async paperPreview(auth: string, campaignId: string) {
    await this.user(auth, ['KT']);
    if (!/^[0-9a-f-]{36}$/i.test(campaignId)) throw new BadRequestException('Invalid campaign ID');
    const cs = await this.db.campaignSubjects.findFirst({
      where: { campaign_id: campaignId },
      include: {
        exam_papers_campaign_subject_id_rel: {
          include: {
            paper_questions_paper_id_rel: {
              orderBy: { original_sort_no: 'asc' },
              include: {
                question_version_id_relation: {
                  include: {
                    question_id_relation: {
                      select: { id: true, type: true, difficulty_level: true, default_score: true, current_version: true, status: true },
                    },
                  },
                },
              },
            },
          },
        },
      },
    });
    if (!cs) throw new NotFoundException('Campaign subject missing');
    return cs.exam_papers_campaign_subject_id_rel;
  }
  async importQuestions(auth: string, b: any) {
    await this.user(auth, ['KT']);
    const preview = await this.importPreview(auth, b);
    if (preview.errorCount) throw new BadRequestException({ message: 'Import bị chặn: có câu hỏi lỗi hoặc trùng', rows: preview.rows.filter((r: any) => !r.valid) });
    const results: any[] = [];
    for (const [i, item] of b.items.entries()) {
      const question = await this.createQuestion(auth, { ...item, subjectId: b.subjectId });
      results.push({ row: i + 1, success: true, question });
    }
    return results;
  }

  async campaigns(auth: string) {
    await this.user(auth, ['KT']);
    return this.db.examCampaigns.findMany({ include: { campaign_subjects_campaign_id_rel: { include: { subject_id_relation: true, exam_papers_campaign_subject_id_rel: { include: { paper_questions_paper_id_rel: true } } } }, exam_sessions_campaign_id_rel: { include: { session_subjects_session_id_rel: { include: { session_rooms_session_subject_id_rel: { include: { room_id_relation: true } } } } } } }, orderBy: { created_at: 'desc' } });
  }
  async createCampaign(auth: string, b: any) {
    const user = await this.user(auth, ['KT']);
    if (!b?.subjectId || !b?.name) throw new BadRequestException('name and subjectId required');
    const code = `DEMO-${Date.now()}`;
    return this.db.examCampaigns.create({ data: { code, name: String(b.name), status: 'DRAFT', created_by: user.id, campaign_subjects_campaign_id_rel: { create: { subject_id: b.subjectId, has_essay: false, pass_score: '5', status: 'DRAFT' } } } });
  }
  async updateCampaign(auth: string, id: string, b: any) {
    await this.user(auth, ['KT']);
    const campaign = await this.db.examCampaigns.findUnique({ where: { id }, include: { campaign_subjects_campaign_id_rel: { include: { exam_papers_campaign_subject_id_rel: true, session_subjects_campaign_subject_id_rel: true } } } });
    if (!campaign) throw new NotFoundException('Campaign not found');
    const name = String(b?.name ?? campaign.name).trim();
    if (!name) throw new BadRequestException('Campaign name is required');
    const subjects = campaign.campaign_subjects_campaign_id_rel;
    if (b?.subjectId && subjects[0]?.subject_id !== b.subjectId && (subjects.some((cs: any) => cs.exam_papers_campaign_subject_id_rel || cs.session_subjects_campaign_subject_id_rel.length) || subjects.length !== 1)) {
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
    await this.user(auth, ['KT']);
    if (!(await this.db.examCampaigns.findUnique({ where: { id } }))) throw new NotFoundException('Campaign not found');
    // Database migration changes ONLY campaign-owned descendant FKs to CASCADE.
    // One DELETE atomically removes registrations, attempts, responses and results.
    await this.db.examCampaigns.delete({ where: { id } });
    return { success: true };
  }
  async buildPaper(auth: string, id: string, b: any) {
    const user = await this.user(auth, ['KT']);
    const cs = await this.db.campaignSubjects.findFirst({ where: { campaign_id: id }, include: { exam_papers_campaign_subject_id_rel: true } });
    if (!cs) throw new NotFoundException('Campaign/subject missing');
    if (cs.exam_papers_campaign_subject_id_rel) throw new BadRequestException('Paper already exists');
    const count = Math.min(50, Math.max(1, Number(b.count || (Array.isArray(b.questionIds) ? b.questionIds.length : 5))));
    const questions = await this.db.questions.findMany({ where: { status: 'ACTIVE', pool_id_relation: { subject_id: cs.subject_id }, type: { in: ['MCQ_SINGLE', 'MCQ_MULTI'] } }, include: { question_versions_question_id_rel: { orderBy: { version: 'desc' }, take: 1 } }, take: 1000 });
    if (questions.length < count) throw new BadRequestException(`Need ${count} questions; have ${questions.length}`);
    const ids: string[] = Array.isArray(b.questionIds) ? [...new Set<string>(b.questionIds.map((x:unknown)=>String(x)))] : [];
    const selected = ids.length ? ids.map(id => questions.find(q => q.id === id)).filter((q): q is typeof questions[number] => !!q) : shuffle(questions, randomUUID()).slice(0, count);
    if (ids.length && (selected.length !== ids.length || selected.length > 50)) throw new BadRequestException('Question selection contains invalid IDs');
    if (!selected.length) throw new BadRequestException('Select at least one question');
    return this.db.examPapers.create({ data: { campaign_subject_id: cs.id, title: `${id} – Original paper`, create_mode: 'MANUAL', shuffle_questions: b.shuffleQuestions !== false, shuffle_options: b.shuffleOptions !== false, total_score: String(selected.reduce((s, q) => s + Number(q.default_score), 0)), status: 'LOCKED', created_by: user.id, locked_by: user.id, locked_at: new Date(), paper_questions_paper_id_rel: { create: selected.map((q, i) => ({ question_version_id: q.question_versions_question_id_rel[0].id, section: 'MCQ', original_sort_no: i + 1, score: q.default_score })) } } });
  }
  private timeWindow(start: Date, end: Date) { return { start, end }; }
  private async ensureNoConflict(tx: any, start: Date, end: Date, roomId: string, lecturerId?: string, studentIds: string[] = []) {
    const existing = await tx.sessionRooms.findMany({
      where: { session_subject_id_relation: { session_id_relation: { start_time: { lt: end } }, end_time: { gt: start } } },
      include: { session_subject_id_relation: { include: { session_id_relation: true } }, room_proctors_session_room_id_rel: true, exam_registrations_session_room_id_rel: true }
    });
    const active = existing.filter((r: any) => r.status !== 'CLOSED');
    if (active.some((r: any) => r.room_id === roomId)) throw new BadRequestException('Phòng máy đã có phiên thi trùng giờ');
    if (lecturerId && active.some((r: any) => r.room_proctors_session_room_id_rel.some((p: any) => p.lecturer_id === lecturerId))) throw new BadRequestException('Giám thị đã được phân công phiên thi trùng giờ');
    const conflicting = active.flatMap((r: any) => r.exam_registrations_session_room_id_rel).filter((reg: any) => studentIds.includes(reg.student_id));
    if (conflicting.length) throw new BadRequestException(`Có ${new Set(conflicting.map((r:any)=>r.student_id)).size} sinh viên bị trùng lịch thi`);
  }
  async schedule(auth: string, id: string, b: any) {
    const user = await this.user(auth, ['KT']);
    const cs = await this.db.campaignSubjects.findFirst({ where: { campaign_id: id }, include: { exam_papers_campaign_subject_id_rel: true } });
    if (!cs?.exam_papers_campaign_subject_id_rel || cs.exam_papers_campaign_subject_id_rel.status !== 'LOCKED') throw new BadRequestException('Khóa bộ đề trước khi lập phiên');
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
      const session = await tx.examSessions.create({ data: { campaign_id: id, code: `S${Date.now()}`, name: 'Phiên thi', start_time: start, status: 'READY', session_subjects_session_id_rel: { create: { campaign_subject_id: cs.id, end_time: end, status: 'READY', session_rooms_session_subject_id_rel: { create: { room_id: room.id, status: 'READY', ...(b.autoStart !== false ? { opened_at: start, released_at: start } : {}) } } } } }, include: { session_subjects_session_id_rel: { include: { session_rooms_session_subject_id_rel: true } } } });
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
    if (!l || !(await this.db.roomProctors.findFirst({ where: { lecturer_id: l.id, session_room_id: roomId } }))) throw new ForbiddenException('Not assigned to this room');
    return u;
  }
  async examRooms(auth: string) {
    await this.user(auth, ['KT']);
    return this.db.examRooms.findMany({ orderBy: { code: 'asc' }, include: { session_rooms_room_id_rel: { select: { id: true } } } });
  }
  async createExamRoom(auth: string, b: any) {
    await this.user(auth, ['KT']);
    const code = String(b?.code ?? '').trim();
    const name = String(b?.name ?? '').trim();
    const capacity = b?.capacity === '' || b?.capacity == null ? null : Number(b.capacity);
    if (!code || !name) throw new BadRequestException('Room code and name are required');
    if (capacity !== null && (!Number.isInteger(capacity) || capacity < 1)) throw new BadRequestException('Capacity must be a positive whole number');
    return this.db.examRooms.create({ data: { code, name, location: String(b?.location ?? '').trim() || null, capacity, status: 'ACTIVE' } });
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
    return this.db.examRooms.update({ where: { id }, data: { code, name, location: b?.location === undefined ? current.location : String(b.location).trim() || null, capacity, status: b?.status === undefined ? current.status : b.status === 'INACTIVE' ? 'INACTIVE' : 'ACTIVE' } });
  }
  async deleteExamRoom(auth: string, id: string) {
    await this.user(auth, ['KT']);
    const room = await this.db.examRooms.findUnique({ where: { id }, include: { session_rooms_room_id_rel: { select: { id: true } } } });
    if (!room) throw new NotFoundException('Room not found');
    if (room.session_rooms_room_id_rel.length) throw new BadRequestException('Cannot delete a room assigned to an exam session');
    await this.db.examRooms.delete({ where: { id } });
    return { success: true };
  }
  async rooms(auth: string) {
    const u = await this.user(auth, ['KT', 'GT']);
    const l = await this.db.lecturers.findUnique({ where: { user_id: u.id } });
    return this.db.sessionRooms.findMany({ where: { ...(u.roles.includes('KT') ? {} : { closed_at: null, status: { not: 'CLOSED' } }), session_subject_id_relation: { session_id_relation: { ...(u.roles.includes('KT') ? {} : { status: { not: 'CLOSED' }, campaign_id_relation: { status: { not: 'CLOSED' } } }) }, campaign_subject_id_relation: { exam_papers_campaign_subject_id_rel: { isNot: { status: 'RETIRED' } } } }, ...(u.roles.includes('KT') ? {} : { room_proctors_session_room_id_rel: { some: { lecturer_id: l?.id || '' } } }) }, include: { room_id_relation: true, session_subject_id_relation: { include: { session_id_relation: { include: { campaign_id_relation: true } }, campaign_subject_id_relation: { include: { subject_id_relation: true } } } }, exam_registrations_session_room_id_rel: true }, orderBy: { session_subject_id: 'desc' } });
  }
  async openRoom(auth: string, id: string) { await this.proctor(auth, id); const room = await this.db.sessionRooms.findUnique({ where: { id } }); if (!room) throw new NotFoundException('Room not found'); if (room.opened_at || room.released_at) throw new BadRequestException('Phòng đã được mở hoặc được đặt lịch tự động'); return this.db.sessionRooms.update({ where: { id }, data: { opened_at: new Date(), status: 'OPEN' } }); }
  async releaseRoom(auth: string, id: string) { await this.proctor(auth, id); const room = await this.db.sessionRooms.findUnique({ where: { id } }); if (!room?.opened_at) throw new BadRequestException('Open room first'); if (room.released_at) throw new BadRequestException('Đề đã được phát hoặc đã đặt lịch tự động'); const ss = await this.db.sessionSubjects.findUnique({ where: { id: room.session_subject_id }, include: { session_id_relation: true } }); if (!ss || new Date() < ss.session_id_relation.start_time) throw new BadRequestException('Chưa đến giờ bắt đầu thi'); return this.db.sessionRooms.update({ where: { id }, data: { released_at: new Date(), status: 'RELEASED' } }); }
  async monitor(auth: string, id: string) {
    await this.proctor(auth, id);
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
      where: { student_id: s.id, session_room_id_relation: { closed_at: null, status: { not: 'CLOSED' }, session_subject_id_relation: { session_id_relation: { status: { not: 'CLOSED' }, campaign_id_relation: { status: { not: 'CLOSED' } } }, campaign_subject_id_relation: { exam_papers_campaign_subject_id_rel: { isNot: { status: 'RETIRED' } } } } } },
      include: {
        session_room_id_relation: { include: {
          room_id_relation: true,
          session_subject_id_relation: { include: {
            session_id_relation: true,
            campaign_subject_id_relation: { include: { subject_id_relation: true } }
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
          campaign_subject_id_relation: { include: {
            exam_papers_campaign_subject_id_rel: { include: {
              paper_questions_paper_id_rel: { include: { question_version_id_relation: true } }
            } }
          } }
        } }
      } } }
    });
    if (!registration || registration.student_id !== s.id) throw new ForbiddenException();
    const room = registration.session_room_id_relation, paper = room.session_subject_id_relation.campaign_subject_id_relation.exam_papers_campaign_subject_id_rel;
    if (new Date() < (await this.db.sessionSubjects.findUnique({ where: { id: room.session_subject_id }, include: { session_id_relation: true } }))!.session_id_relation.start_time) throw new BadRequestException('Chưa đến giờ bắt đầu');
    if (!room.opened_at || room.opened_at > new Date() || !paper || paper.status !== 'LOCKED') throw new BadRequestException('Room is not open or paper not locked');
    let existing = await this.db.examAttempts.findUnique({ where: { registration_id: registrationId } });
    if (existing) return { attemptId: existing.id, status: existing.status };
    const seed = randomUUID();
    try {
      existing = await this.db.$transaction(async tx => tx.examAttempts.create({ data: { registration_id: registrationId, paper_id: paper.id, shuffle_seed: seed, deadline_at: room.session_subject_id_relation.end_time, status: 'WAITING', attempt_questions_attempt_id_rel: { create: (paper.shuffle_questions ? shuffle(paper.paper_questions_paper_id_rel, seed) : [...paper.paper_questions_paper_id_rel].sort((a,b)=>a.original_sort_no-b.original_sort_no)).map((pq, i) => ({ paper_question_id: pq.id, display_sort_no: i + 1, option_order: (() => { const opts = pq.question_version_id_relation.options_snapshot as any; const keys = Array.isArray(opts) ? opts.map((o:any)=>o.key) : []; return paper.shuffle_options ? shuffle(keys, `${seed}:${pq.id}`) : keys; })() })) } } }));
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
    return { id, status: a.status === 'WAITING' && room.released_at && room.released_at <= new Date() ? 'IN_PROGRESS' : a.status, active, deadline: a.deadline_at, serverTime: new Date(), questions, result: result ? { mcqScore: result.mcq_score === null ? null : Number(result.mcq_score), mcqTotal, finalScore: result.essay_score === null && result.final_score !== null ? Number(result.final_score) : null } : null };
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
    await this.db.$transaction(async tx => {
      const updated = await tx.examAttempts.updateMany({ where: { id, status: { in: ['WAITING', 'IN_PROGRESS', 'PAUSED'] } }, data: { status: auto ? 'AUTO_SUBMITTED' : 'SUBMITTED', submit_type: auto ? 'AUTO' : 'MANUAL', submitted_at: new Date() } });
      if (!updated.count) return;
      const qs = await tx.attemptQuestions.findMany({ where: { attempt_id: id }, include: { paper_question_id_relation: { include: { question_version_id_relation: { include: { question_id_relation: { select: { type: true } } } } } }, attempt_answers_attempt_question_id_rel: { include: { attempt_answer_options_answer_id_rel: true } } } });
      let mcq = 0, hasEssay = false;
      for (const q of qs) { const pq = q.paper_question_id_relation; if (pq.section === 'ESSAY') { hasEssay = true; continue; } const opts = pq.question_version_id_relation.options_snapshot as any; const correct = Array.isArray(opts) ? opts.filter((o:any)=>o.correct).map((o:any)=>o.key).sort() : []; const selected = (q.attempt_answers_attempt_question_id_rel?.attempt_answer_options_answer_id_rel || []).map(o=>o.option_key).sort(); if (correct.length && JSON.stringify(correct) === JSON.stringify(selected)) mcq += Number(pq.score); }
      await tx.examResults.create({ data: { attempt_id: id, mcq_score: String(mcq), final_score: hasEssay ? null : String(mcq), status: hasEssay ? 'PENDING_ESSAY' : 'MCQ_GRADED' } });
    });
    return this.attempt(auth, id);
  }
  async results(auth: string) {
    await this.user(auth, ['KT']);
    return this.db.examResults.findMany({
      include: {
        attempt_id_relation: {
          include: {
            paper_id_relation: { select: { total_score: true } },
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
}
