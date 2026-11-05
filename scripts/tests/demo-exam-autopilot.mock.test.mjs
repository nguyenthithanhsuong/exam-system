import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { spawn } from 'node:child_process';
import { mkdtemp, writeFile, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const CAMPAIGN_ID = 'aaaa1111-aaaa-4aaa-aaaa-aaaaaaaaaaaa';
const root = resolve(import.meta.dirname, '../..');
const roster = Array.from({ length: 50 }, (_, i) => `sv${String(i+1).padStart(3,'0')}@example.test`);
function createMock() {
  const counters = { login: 0, enter: 0, submit: 0, patch: 0, essays: 0 };
  const attempts = new Map();
  const server = createServer(async (req, res) => {
    const path = new URL(req.url, 'http://localhost').pathname.replace(/^\/api\/prototype/, '');
    const body = await new Promise((done, fail) => { let value=''; req.on('data', c => value+=c);req.on('end', ()=>{try {done(value ? JSON.parse(value) : {});}catch(e){fail(e);} }); });
    const email = req.headers.authorization?.replace(/^Bearer /, '');
    const json = (status, data) => {res.writeHead(status, {'Content-Type':'application/json'});res.end(JSON.stringify(data));};
    if (path === '/login') {
      counters.login++;
      if (!roster.includes(body.email) || body.password !== 'password') return json(401,{ message:'Invalid credentials' });
      return json(201,{ token: body.email, user: { email: body.email, roles: ['SV'] }});
    }
    if (!roster.includes(email)) return json(401,{message:'Missing auth'});
    const ix = roster.indexOf(email);
    const start = new Date(Date.now()-60*60*1000).toISOString();
    const end = new Date(Date.now()+60*60*1000).toISOString();
    if (path === '/student/exams') return json(200,[{ id:`reg-${ix}`,status:'REGISTERED',exam_attempts_registration_id_rel: null,
      session_room_id_relation:{id:`room-${Math.floor(ix/18)}`,status:'OPEN',opened_at:start,released_at:start,closed_at:null,
        session_subject_id_relation:{ end_time:end,paper_id_relation:{id:'paper-demo',status:'LOCKED'},session_id_relation:{campaign_id:CAMPAIGN_ID,start_time:start,campaign_id_relation:{name:'Demo exam'}} }
      } }]);
    const enter = /^\/student\/enter\/reg-(\d+)$/.exec(path);
    if (enter) {
      counters.enter++;
      const id = `attempt-${enter[1]}`;
      attempts.set(id, { email, answers: [], submitted: false });
      return json(201,{ attemptId: id, status:'WAITING' });
    }
    const att = /^\/student\/attempt\/(attempt-\d+)(?:\/answers\/([\w-]+)|\/(submit))?$/.exec(path);
    if (att) {
      const attempt = attempts.get(att[1]);
      if (!attempt || attempt.email !== email) return json(403,{message:'Not owned'});
      if (req.method === 'GET') return json(200,{id:att[1],active:true,status:'IN_PROGRESS',questions:[
        {id:'q-single',type:'MCQ_SINGLE',options:['A','B','C','D'].map(key=>({key})),version:0},
        {id:'q-multi',type:'MCQ_MULTI',options:['A','B','C','D'].map(key=>({key})),version:0},
        {id:'q-essay',type:'ESSAY',content:'Write a short essay',options:[],version:0},
      ]});
      if (att[2] && req.method === 'PATCH') {
        counters.patch++;
        attempt.answers.push({question:att[2],body});
        if (att[2]==='q-essay' && body.essay?.trim()) counters.essays++;
        return json(200,{saved:true,seq:body.seq});
      }
      if (att[3] && req.method === 'POST') {
        counters.submit++; attempt.submitted=true;
        return json(201,{id:att[1],status:'SUBMITTED',active:false});
      }
    }
    return json(404,{message:`Unknown path ${path}`});
  });
  return {server,counters,attempts};
}
function execute(args, cwd) {
  return new Promise((resolvePromise, reject) => {
    const child = spawn(process.execPath, [resolve(root,'scripts/demo-exam-autopilot.mjs'), ...args], { cwd, env: {...process.env, DEMO_STUDENT_PASSWORD: 'password'}, stdio:['ignore','pipe','pipe'] });
    let stdout='',stderr=''; child.stdout.on('data', d=>stdout+=d);child.stderr.on('data',d=>stderr+=d);
    child.on('error', reject);child.on('close',code=>resolvePromise({code,stdout,stderr}));
  });
}
test('mocked API: preview is read-only; apply creates 45 essays, 2 blank and 3 absent', { timeout:30000 }, async () => {
  const {server,counters,attempts} = createMock();
  await new Promise(done => server.listen(0,'127.0.0.1',done));
  try {
    const tmp = await mkdtemp(join(tmpdir(),'demo-autopilot-test-'));
    const rosterFile = join(tmp,'roster.txt'); await writeFile(rosterFile,roster.join('\n'));
    const api = `http://127.0.0.1:${server.address().port}/api/prototype`;
    const common = [`--api=${api}`,`--roster=${rosterFile}`,`--campaign-id=${CAMPAIGN_ID}`];
    const preview = await execute(common,tmp);
    assert.equal(preview.code,0,preview.stderr); assert.match(preview.stdout,/DRY-RUN COMPLETE/);
    assert.equal(counters.enter,0);assert.equal(counters.submit,0);assert.equal(counters.patch,0);
    const log = join(tmp,'run.jsonl');
    const real = await execute([...common,'--apply','--confirm=RUN_DEMO_50',`--output=${log}`],tmp);
    assert.equal(real.code,0,real.stderr+'\n'+real.stdout.slice(-2500));
    assert.equal(counters.enter,47); assert.equal(counters.submit,47); assert.equal(counters.essays,45);
    assert.equal(attempts.size,47);
    assert.equal(attempts.get('attempt-45').answers.length,0);
    assert.equal(attempts.get('attempt-46').answers.length,0);
    assert(!attempts.has('attempt-47') && !attempts.has('attempt-48') && !attempts.has('attempt-49'));
    const events=(await readFile(log,'utf8')).trim().split('\n').map(JSON.parse);
    assert.equal(events.filter(e=>e.status==='SKIPPED_FOR_ABSENCE').length,3);
    assert.equal(events.filter(e=>e.status==='SUBMITTED').length,47);
    assert(events.every(e=>!JSON.stringify(e).includes('"token"')));
  } finally { await new Promise(done=>server.close(done)); }
});
