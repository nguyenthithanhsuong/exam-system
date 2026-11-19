/** Run with both services up: node scripts/smoke-demo.mjs
 * Writes a new DEMO campaign and exam records to local PostgreSQL.
 */
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
const BASE = process.env.API_URL || 'http://localhost:4001/api/prototype';
const password = process.env.DEMO_PASSWORD || 'Demo12345!';
async function request(token, route, method = 'GET', payload, expected = 200) {
  const response = await fetch(`${BASE}${route}`, {
    method,
    headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}), ...(payload !== undefined ? { 'Content-Type': 'application/json' } : {}) },
    body: payload === undefined ? undefined : JSON.stringify(payload),
  });
  const result = await response.json().catch(() => ({}));
  if (response.status !== expected && (expected !== 200 || !response.ok)) throw Error(`${method} ${route} -> HTTP ${response.status} (expected ${expected}): ${JSON.stringify(result)}`);
  return result;
}
const login = async username => (await request(undefined, '/login', 'POST', { username, password })).token;
const check = (assertion, message) => { if (!assertion) throw Error(`FAILED: ${message}`); console.log(`✔ ${message}`); };
try {
  await request(undefined, '/health');
  const [kt,gt,sv1,sv2] = await Promise.all(['khaothi','giamthi','sv001','sv002'].map(login));
  check(!!kt && !!gt && !!sv1 && !!sv2, 'All four demo logins succeeded');
  const docx = await readFile(resolve('examples/mau-import-gach-chan.docx'));
  const preview = await request(kt, '/questions/import-docx/preview', 'POST', { base64: docx.toString('base64') });
  check(preview.items.length === 2 && preview.errors.length === 0, 'DOCX preview has 2 valid questions');
  check(preview.items[0].type === 'MCQ_SINGLE' && preview.items[1].type === 'MCQ_MULTI', 'Single and multiple detection correct');
  check(preview.items[0].options.filter(x=>x.correct).length === 1 && preview.items[1].options.filter(x=>x.correct).length === 2, 'Underline correctly detects 1 / 2 answers');
  const [subject] = await request(kt, '/subjects');
  if (!subject) throw Error('No seeded subject; run npm run db:seed');
  const imported = await request(kt, '/questions/import', 'POST', { subjectId:subject.id, items:preview.items });
  check(imported.length === 2 && imported.every(x=>x.success), 'DOCX questions committed to database');
  const q1 = imported[0].question.id;
  const paperIds = imported.map(x=>x.question.id);
  await request(kt, `/questions/${q1}`, 'PATCH', { content:'Thủ đô Việt Nam là thành phố nào?', options:preview.items[0].options, score:1, difficulty:1 });
  const qs = await request(kt, '/questions');
  check(qs.find(x=>x.id===q1).current_version >= 2, 'Question edit creates a new version');
  await request(kt, `/questions/${q1}`, 'DELETE');
  check((await request(kt,'/questions')).find(x=>x.id===q1).status==='ARCHIVED','Question archived without deletion');
  await request(kt, `/questions/${q1}/restore`, 'POST');
  const campaign = await request(kt, '/campaigns', 'POST', {subjectId:subject.id,name:`DOCX smoke test ${Date.now()}`});
  await request(kt, `/campaigns/${campaign.id}/paper`, 'POST', { questionIds:paperIds, shuffleQuestions:true, shuffleOptions:true });
  const students = await request(kt, '/students');
  const proctors = await request(kt, '/proctors');
  const desired = students.filter(s=>['SV001','SV002'].includes(s.student_code)).map(s=>s.id);
  check(desired.length===2&&proctors.length>0,'Demo students and proctor available');
  const assigned = await request(kt, `/campaigns/${campaign.id}/schedule`, 'POST', {studentIds:desired,proctorId:proctors[0].id,minutes:30});
  check(assigned.registered===2,'Two students assigned');
  const roomId=assigned.roomId;
  await request(gt, `/rooms/${roomId}/open`, 'POST');
  const exams1=await request(sv1,'/student/exams');
  const exams2=await request(sv2,'/student/exams');
  const reg1=exams1.find(x=>x.session_room_id===roomId);
  const reg2=exams2.find(x=>x.session_room_id===roomId);
  check(!!reg1&&!!reg2,'Students see their assigned exam');
  const [entered1,entered2]=await Promise.all([
    request(sv1, `/student/enter/${reg1.id}`, 'POST'),request(sv2, `/student/enter/${reg2.id}`, 'POST'),
  ]);
  await request(gt, `/rooms/${roomId}/release`, 'POST');
  const [attempt1,attempt2]=await Promise.all([
    request(sv1, `/student/attempt/${entered1.attemptId}`), request(sv2, `/student/attempt/${entered2.attemptId}`),
  ]);
  check(attempt1.questions.length===2 && attempt2.questions.length===2,'Both students received questionnaires');
  check(attempt1.questions.every(q=>q.options.every(o=>!('correct' in o))), 'Correct answer keys never sent to student');
  const q=attempt1.questions[0];
  await request(sv1, `/student/attempt/${entered1.attemptId}/answers/${q.id}`, 'PATCH', {selected:[q.options[0].key],seq:1,flagged:false});
  const restarted=await request(sv1, `/student/attempt/${entered1.attemptId}`);
  check(restarted.questions.map(x=>x.id).join()===attempt1.questions.map(x=>x.id).join(), 'Refresh preserves question order');
  check(restarted.questions[0].selected.length===1, 'Autosaved answer recovered');
  const monitor=await request(gt, `/rooms/${roomId}/monitor`);
  check(monitor.some(x=>x.progress>0), 'Proctor monitoring receives progress');
  check(monitor.every(x=>!['mcq_score','final_score','answers','options'].some(key=>key in x)), 'Monitoring excludes scores and answer fields');
  await request(gt, '/results', 'GET', undefined,403);
  await request(sv1, '/results', 'GET', undefined,403);
  check(true,'Proctor and student forbidden from Khảo thí results');
  await request(sv1, `/student/attempt/${entered1.attemptId}/submit`, 'POST');
  const results=await request(kt, '/results');
  check(results.some(r=>r.attempt_id===entered1.attemptId),'Khảo thí sees submitted result');
  console.log('\nDEMO SMOKE PASSED — data was inserted in your local database.');
} catch (error) {
  console.error('\nDEMO SMOKE FAILED:',error);
  process.exitCode = 1;
}
