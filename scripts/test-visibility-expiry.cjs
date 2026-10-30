/* Independent API behavioral tests. Run from project root: node scripts/test-visibility-expiry.cjs */
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const ts = require('typescript');

const source = fs.readFileSync(path.join(__dirname, '../apps/api/src/prototype/prototype.service.ts'), 'utf8');
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, experimentalDecorators: true, esModuleInterop: true } }).outputText;
const jsModule = { exports: {} };
class StubException extends Error {}
const logger = class { error() {} warn() {} };
const mockModule = id => {
  if (id === '@nestjs/common') return { Injectable: () => cls => cls, Logger: logger,
    BadRequestException: StubException, ForbiddenException: StubException,
    NotFoundException: StubException, UnauthorizedException: StubException };
  if (id === 'node:crypto') return require(id);
  if (id === './prisma.service') return { PrismaService: class {} };
  if (id === 'argon2') return { hash: async () => 'HASH', verify: async () => true };
  if (id === 'jsonwebtoken') return { verify: () => ({}), sign: () => 'TOKEN' };
  if (id === './attempt-question-order.js') return { orderQuestionsForAttempt: x => x, shuffleForAttempt: x => x };
  if (id === './rule-shared-allocation.js') return { allocateSharedQuestions: () => [], resolveSubjectShares: () => [], parseStoredShares: () => [], secureShuffle: x => x };
  if (id === './rule-type-quota.js') return { allocateQuestions: () => [], resolveTypeCounts: () => [], storedTypeCounts: () => [] };
  return {};
};
vm.runInNewContext(compiled, { module: jsModule, exports: jsModule.exports, require: mockModule, process, Buffer, console, setInterval, clearInterval, Date });
const Service = jsModule.exports.PrototypeService;

async function testRoomListBeforeStart() {
  let where;
  const db = { lecturers: { findUnique: async () => ({ id: 'GT01' }) },
    sessionRooms: { updateMany: async () => ({ count: 0 }), findMany: async query => { where = query.where; return [{ id: 'room-future' }]; } } };
  const svc = new Service(db);
  svc.user = async () => ({ id: 'user', roles: ['GT'] });
  assert.equal((await svc.rooms('token'))[0].id, 'room-future');
  assert.equal(where.opened_at, undefined, 'Không lọc phòng bằng giờ mở');
  assert.equal(where.session_subject_id_relation, undefined, 'Không lọc phòng bằng giờ bắt đầu');
  assert.deepEqual(JSON.parse(JSON.stringify(where.room_proctors_session_room_id_rel)), { some: { lecturer_id: 'GT01', status: 'ACTIVE' } });
}
async function testStudentListBeforeStart() {
  let where;
  const db = { examRegistrations: { findMany: async query => { where = query.where; return [{ id: 'registration-future' }]; } } };
  const svc = new Service(db);
  svc.student = async () => ({ id: 'SV01' });
  assert.equal((await svc.studentExams('token'))[0].id, 'registration-future');
  assert.deepEqual(JSON.parse(JSON.stringify(where)), { student_id: 'SV01' });
}
async function testAnsweredMcqEssayBlank() {
  let data;
  const qs = [
    { paper_question_id_relation: { section: 'MCQ', score: '1', question_version_id_relation: { options_snapshot: [{ key: 'A', correct: true }] } }, attempt_answers_attempt_question_id_rel: { attempt_answer_options_answer_id_rel: [{ option_key: 'A' }] } },
    { paper_question_id_relation: { section: 'ESSAY', score: '1', question_version_id_relation: {} }, attempt_answers_attempt_question_id_rel: { essay_text: '' } },
  ];
  const tx = { examAttempts: { updateMany: async () => ({ count: 1 }) }, attemptQuestions: { findMany: async () => qs }, examResults: { upsert: async x => { data = x.create; } } };
  const svc = new Service({ $transaction: async cb => cb(tx) });
  await svc.finalizeAttempt('a', true);
  assert.equal(data.mcq_score, '1');
  assert.equal(data.final_score, '1');
  assert.equal(data.status, 'MCQ_GRADED', 'Tự luận bỏ trống không phải chờ 2 GV chấm');
}
async function testEntirelyBlank() {
  let data;
  const tx = { examAttempts: { updateMany: async () => ({ count: 1 }) }, attemptQuestions: { findMany: async () => [
    { paper_question_id_relation: { section: 'ESSAY', score: '1', question_version_id_relation: {} }, attempt_answers_attempt_question_id_rel: null },
  ] }, examResults: { upsert: async x => { data = x.create; } } };
  await new Service({ $transaction: async cb => cb(tx) }).finalizeAttempt('a', true);
  assert.equal(data.status, 'NO_ANSWER');
  assert.equal(data.final_score, '0');
}
async function testNoShowResult() {
  const created = [];
  const reg = { id: 'reg01', session_room_id_relation: { session_subject_id_relation: { paper_id: 'paper01', campaign_subject_id: null, end_time: new Date(0) } } };
  let count = 0;
  const tx = { examAttempts: { create: async x => { created.push(['attempt', x.data]); return { id: 'at01' }; } },
    examResults: { create: async x => { created.push(['result', x.data]); } },
    examRegistrations: { update: async x => { created.push(['registration', x.data]); } } };
  const db = { examAttempts: { findMany: async () => [] },
    examRegistrations: { findMany: async () => count++ ? [] : [reg] },
    sessionRooms: { updateMany: async () => ({ count: 1 }) },
    $transaction: async cb => cb(tx) };
  const svc = new Service(db);
  await svc.sweepExpiredExams();
  await svc.sweepExpiredExams();
  assert.equal(created.filter(x => x[0] === 'result').length, 1);
  assert.equal(created[1][1].status, 'ABSENT');
  assert.equal(created[1][1].final_score, '0');
  assert.equal(created[2][1].attendance, 'ABSENT');
}
async function testIdempotentAutoSubmit() {
  let upserts = 0;
  const tx = { examAttempts: { updateMany: async () => ({ count: 0 }) },
    attemptQuestions: { findMany: async () => { throw Error('Should not read completed attempt'); } },
    examResults: { upsert: async () => { upserts++; } } };
  await new Service({ $transaction: async cb => cb(tx) }).finalizeAttempt('already-completed', true);
  assert.equal(upserts, 0);
}
(async () => {
  for (const [name, test] of Object.entries({ testRoomListBeforeStart, testStudentListBeforeStart, testAnsweredMcqEssayBlank, testEntirelyBlank, testNoShowResult, testIdempotentAutoSubmit })) {
    await test(); console.log('PASS', name);
  }
})().catch(e => { console.error(e); process.exitCode = 1; });
