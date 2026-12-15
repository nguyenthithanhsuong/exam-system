// Real single-app regression. Only runs on the isolated DB created by run-real-tests.
import test from 'node:test';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {randomBytes} from 'node:crypto';
import {mkdtempSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import net from 'node:net';
import {encodeOfficePassword} from '../passwords.mjs';
import {waitForServer} from './server-ready.mjs';
import {stopTestServersAndRemoveTemp} from '../../tests/process-cleanup.mjs';
import {browserSmoke} from './browser-smoke.mjs';
import {unzipOffice} from '../../shared/office-xlsx.mjs';
const app=process.env.EXAM_TEST_APP;
if(app!=='khaothi'||process.env.EXAM_PG_ISOLATED_TEST!=='YES'||!/^\/exam_test_office_[a-f0-9]+$/.test(new URL(process.env.KHAO_THI_DATABASE_URL).pathname))throw Error('Scoped Office test requires dedicated isolated DB');
test('Office real API: authentication, protected state, seed, refresh rotation, logout and optional original browser', {timeout:240000},async()=>{
 const listener=net.createServer();await new Promise(r=>listener.listen(0,'127.0.0.1',r));const port=listener.address().port;await new Promise(r=>listener.close(r));
 const username='pg-test',password='isolated-test-password-123456',secret=()=>randomBytes(32).toString('hex'),dir=mkdtempSync(join(tmpdir(),'exam-office-qa-')),base=`http://127.0.0.1:${port}`,token=secret();
 const child=spawn(process.execPath,['--import','tsx',join(import.meta.dirname,'../start.mjs'),'khao-thi'],{cwd:join(import.meta.dirname,'..'),env:{...process.env,OFFICE_PG_APP_PORT:String(port),OFFICE_ADMIN_USERNAME:username,OFFICE_ADMIN_PASSWORD_HASH:await encodeOfficePassword(password),OFFICE_ADMIN_TOKEN:token,EXAM_TRANSFER_KEY:secret(),KHAO_THI_DATA_DIR:dir,PG_CANDIDATE_HOST:'127.0.0.1',NODE_ENV:'test'},stdio:'inherit'});
 async function api(path,method='GET',body,bearer){const r=await fetch(base+'/api'+path,{method,headers:{...(bearer?{Authorization:`Bearer ${bearer}`}:{ }),...(body!==undefined?{'Content-Type':'application/json'}:{})},body:body===undefined?undefined:JSON.stringify(body),signal:AbortSignal.timeout(30000)});return {status:r.status,data:await r.json()};}
 try{
  await waitForServer(base,child,'khao-thi');
  assert.equal((await api('/state')).status,401);
  assert.equal((await fetch(base+'/.env')).status,404);
  assert.equal((await api('/auth/login','POST',{username,password:'wrong-password'})).status,401);
  const login=await api('/auth/login','POST',{username,password});assert.equal(login.status,200);
  const seeded=await api('/demo/seed','POST',{},login.data.token);assert.equal(seeded.status,200,JSON.stringify(seeded.data));
  const state=await api('/state','GET',undefined,login.data.token);assert.equal(state.status,200);assert(state.data.campaigns.some(c=>c.id===seeded.data.campaignId));assert(state.data.subjects.length>0);assert(state.data.questions.length>0);
  const campaign=state.data.campaigns.find(c=>c.id===seeded.data.campaignId),first=campaign.rooms[0];
  const batchPath=`${base}/api/campaigns/${campaign.id}/export.zip`;
  assert.equal((await fetch(batchPath,{method:'POST'})).status,401);
  const single=await api(`/export/${campaign.id}/${first.id}`,'POST',{},login.data.token);assert.equal(single.status,200,JSON.stringify(single.data));
  async function downloadBatch(){const response=await fetch(batchPath,{method:'POST',headers:{Authorization:`Bearer ${login.data.token}`},signal:AbortSignal.timeout(60000)});assert.equal(response.status,200,await (response.ok?Promise.resolve(''):response.text()));assert.match(response.headers.get('content-type'),/application\/zip/);return unzipOffice(Buffer.from(await response.arrayBuffer()));}
  const zip1=await downloadBatch();assert.equal(zip1.size,campaign.rooms.length);assert.deepEqual(JSON.parse([...zip1].find(([name])=>name.endsWith(`-${single.data.bundleId}.json`))[1]),single.data.envelope);
  const published=(await api('/state','GET',undefined,login.data.token)).data.campaigns.find(c=>c.id===campaign.id);assert(published.rooms.every(r=>r.exports.length===1&&r.lockedAt));
  const zip2=await downloadBatch();assert.deepEqual([...zip2].sort(),[...zip1].sort());
  const repeated=(await api('/state','GET',undefined,login.data.token)).data.campaigns.find(c=>c.id===campaign.id);assert.deepEqual(repeated.rooms.map(r=>[r.id,r.exports]).sort(),published.rooms.map(r=>[r.id,r.exports]).sort());
  const refreshed=await api('/auth/refresh','POST',{refreshToken:login.data.refreshToken});assert.equal(refreshed.status,200);
  assert.equal((await api('/auth/refresh','POST',{refreshToken:login.data.refreshToken})).status,401);
  assert.equal((await api('/auth/logout','POST',{},refreshed.data.token)).status,200);
  assert.equal((await api('/state','GET',undefined,refreshed.data.token)).status,401);
  if(process.env.EXAM_PG_BROWSER==='YES')await browserSmoke({office:base,officeUsername:username,officePassword:password,scope:'khaothi'});
 }finally{await stopTestServersAndRemoveTemp([child],dir);}
});
