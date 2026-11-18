import { createHash, randomInt } from 'node:crypto';

export const COUNTS = Object.freeze({ ANSWERED: 45, BLANK: 2, ABSENT: 3 });
export const TERMINAL = new Set(['SUBMITTED', 'AUTO_SUBMITTED', 'EXPELLED']);

export function parseRoster(text) {
  // Roster format is intentionally simple: demo emails, one per line (header allowed).
  const rows = text.replace(/^\uFEFF/, '').split(/\r?\n/)
    .map(line => line.trim()).filter(Boolean).filter(line => !line.startsWith('#'));
  if (rows[0]?.toLowerCase() === 'email') rows.shift();
  const emails = rows.map(s => s.toLowerCase());
  if (emails.length !== 50) throw new Error(`Expected exactly 50 demo emails; received ${emails.length}`);
  if (new Set(emails).size !== emails.length) throw new Error('Duplicate student email in roster');
  for (const email of emails) {
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || !email.endsWith('@example.test')) throw new Error(`Only @example.test demo emails are allowed: ${email}`);
  }
  return emails;
}
export function createPlan(emails) {
  return emails.map((email, index) => ({ email, mode: index < 45 ? 'ANSWERED' : index < 47 ? 'BLANK' : 'ABSENT' }));
}
export function campaignFromRegistration(r) {
  const room = r?.session_room_id_relation;
  const subject = room?.session_subject_id_relation;
  const session = subject?.session_id_relation;
  const campaign = session?.campaign_id_relation;
  return { campaignId: session?.campaign_id ?? campaign?.id ?? '', campaignName: campaign?.name ?? '',
    start: session?.start_time, end: subject?.end_time, room,
    paper: subject?.paper_id_relation, registrationId: r?.id, registrationStatus: r?.status,
    existingAttempt: r?.exam_attempts_registration_id_rel };
}
export function selectedRegistration(registrations, campaignId) {
  const matches = (Array.isArray(registrations) ? registrations : [])
    .map(r => campaignFromRegistration(r))
    .filter(r => String(r.campaignId) === String(campaignId));
  if (matches.length !== 1) throw new Error(`Expected 1 registration in campaign ${campaignId}; found ${matches.length}`);
  return matches[0];
}
export function validatePreflight(item, nowMs, minMinutes, forApply) {
  const r = item.assignment;
  if (r.existingAttempt) throw new Error('Existing attempt found; refusing to overwrite or resubmit');
  if (r.registrationStatus !== 'REGISTERED') throw new Error(`Registration status is ${r.registrationStatus}`);
  if (!r.start || !r.end || !Number.isFinite(Date.parse(r.start)) || !Number.isFinite(Date.parse(r.end))) throw new Error('Missing or invalid session start/end');
  const endMs = Date.parse(r.end);
  if (nowMs >= endMs) throw new Error('Exam already ended');
  if (!r.paper || r.paper.status !== 'LOCKED') throw new Error('Paper not locked/linked');
  if (item.mode !== 'ABSENT' && forApply) {
    if (nowMs < Date.parse(r.start)) throw new Error('Exam not started; no early entry');
    if (!r.room?.opened_at || Date.parse(r.room.opened_at) > nowMs || !r.room?.released_at || Date.parse(r.room.released_at) > nowMs) throw new Error('Room not yet opened/released');
    if (r.room?.closed_at || r.room?.status === 'CLOSED') throw new Error('Room closed');
    const remaining = (endMs - nowMs) / 60000;
    if (remaining < minMinutes) throw new Error(`Only ${remaining.toFixed(1)} minutes left (minimum ${minMinutes})`);
  }
}
function deriveNumber(seed, ...parts) {
  const bytes = createHash('sha256').update([seed, ...parts].join('::')).digest();
  return bytes.readUInt32BE(0);
}
export function answerForQuestion(q, email, ordinal, seed = 'exam-demo') {
  const kind = String(q?.type ?? '');
  const options = Array.isArray(q?.options) ? q.options.map(x => String(x.key)).filter(Boolean) : [];
  const n = deriveNumber(seed, email, q.id, ordinal);
  if (kind === 'ESSAY') {
    const english = /^(write|describe|explain|discuss|analy[sz]e|compare|give|what|how)\b/i.test(String(q.content ?? '').trim());
    const level = n % 5;
    const essay = english
      ? [
          'In my opinion, the topic needs clear evidence and a practical example. First, the main idea should be defined carefully. Next, we can compare two different situations and explain their consequences. Finally, the conclusion should follow from the evidence.',
          'This issue has several possible perspectives. A useful response needs relevant facts, organized arguments, and a realistic example. One advantage is that it can improve decision-making. However, limitations must also be considered before drawing a conclusion.',
          'I think this is an important issue. There are different points of view. For example, different people may make different choices based on their goals. A balanced answer should discuss the benefits and challenges.',
          'The topic is interesting because it has both positive and negative aspects. We should examine the context before making a decision. I would support a solution that is fair, clear and practical.',
          'I think it is useful. It can help people, but sometimes it is difficult. More examples are needed to explain the answer.'
        ][level]
      : [
          'Theo em, cần xác định rõ yêu cầu của đề trước khi lập luận. Trước hết, em phân tích dữ kiện và nêu vấn đề chính. Tiếp theo, em đưa ra ví dụ minh họa, xem xét các trường hợp khác nhau và giải thích nguyên nhân. Cuối cùng, em đối chiếu kết quả với yêu cầu ban đầu để rút ra kết luận.',
          'Vấn đề này có thể được nhìn nhận từ nhiều góc độ. Em chọn phân tích các yếu tố quan trọng, nêu ví dụ cụ thể và chỉ ra mối liên hệ giữa chúng. Bên cạnh kết quả thuận lợi, cũng cần lưu ý những giới hạn của cách tiếp cận để đưa ra kết luận phù hợp.',
          'Em hiểu rằng để giải quyết câu hỏi cần trình bày luận điểm rõ ràng. Trước tiên, em xác định nội dung trọng tâm. Sau đó, em nêu hai ý chính cùng dẫn chứng đơn giản. Từ đó có thể rút ra nhận xét về vấn đề đang được đề cập.',
          'Theo em, câu hỏi có thể giải thích bằng cách xem xét các dữ kiện và tìm mối quan hệ giữa chúng. Một số trường hợp có điểm giống nhau, nhưng cũng có những khác biệt cần chú ý. Em cho rằng nên lựa chọn phương án phù hợp nhất với bối cảnh.',
          'Em nghĩ vấn đề này có ý nghĩa thực tế. Theo em cần quan sát và phân tích. Ví dụ, khi có nhiều trường hợp khác nhau, ta nên cân nhắc kỹ trước khi kết luận.'
        ][level];
    return { selected: [], essay: essay + `\n\n[DEMO/AUTOPILOT — bài làm mô phỏng #${ordinal + 1}]` };
  }
  if (kind !== 'MCQ_SINGLE' && kind !== 'MCQ_MULTI') throw new Error(`Unknown question type ${kind}`);
  if (!options.length) throw new Error(`Question ${q.id} has no options`);
  // A little variation: 65-100% of MCQ are answered; every essay is answered.
  const answerProbability = 65 + (deriveNumber(seed, email, 'rate') % 36);
  if (deriveNumber(seed, email, q.id, 'skip') % 100 >= answerProbability) return { selected: [], essay: '' };
  const rotated = [...options].sort((a, b) => (deriveNumber(seed, email, q.id, a) - deriveNumber(seed, email, q.id, b)));
  const count = kind === 'MCQ_SINGLE' ? 1 : Math.min(rotated.length, 1 + (n % Math.min(rotated.length, 3)));
  return { selected: rotated.slice(0, count), essay: '' };
}
export function ensureLocalApi(url) {
  const u = new URL(url);
  if (!['http:', 'https:'].includes(u.protocol) || !['localhost', '127.0.0.1', '[::1]'].includes(u.hostname))
    throw new Error('For safety, demo automation only accepts localhost/127.0.0.1 API hosts');
  if (u.username || u.password) throw new Error('Do not embed credentials in the API URL');
  return u.toString().replace(/\/$/, '');
}
export function shuffleRolesSummary(plan) {
  const counts = plan.reduce((a, p) => (a[p.mode]++, a), { ANSWERED: 0, BLANK: 0, ABSENT: 0 });
  for (const [key, expected] of Object.entries(COUNTS)) if (counts[key] !== expected) throw new Error(`Wrong ${key} count`);
  return counts;
}
