// Current four-role handoff, including .exam checksum and receipt roundtrip.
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
import {readRoomPinsWorkbook} from '../../khao-thi/subject-xlsx.mjs';
if(process.env.EXAM_PG_ISOLATED_TEST!=='YES'||!/^\/exam_test_office_[a-f0-9]+$/.test(new URL(process.env.KHAO_THI_DATABASE_URL).pathname)||!/^\/exam_test_lan_[a-f0-9]+$/.test(new URL(process.env.THI_DATABASE_URL).pathname))throw Error('Isolated pair of test DBs required');
async function freePort(){const p=net.createServer();await new Promise(r=>p.listen(0,'127.0.0.1',r));const n=p.address().port;await new Promise(r=>p.close(r));return n;}
test('Office key -> LAN Admin registers -> Chair stages/assigns and opens -> student submits -> Chair exports .exam -> Office receipt', {timeout:300000},async()=>{
 const secret=()=>randomBytes(32).toString('hex'),key=secret(),ot=secret(),pin=secret(),dir=mkdtempSync(join(tmpdir(),'exam-exchange-qa-')),op=await freePort(),lp=await freePort(),office=`http://127.0.0.1:${op}`,lan=`http://127.0.0.1:${lp}`,children=[];
 function start(app,env){const p=spawn(process.execPath,['--import','tsx',join(import.meta.dirname,'../start.mjs'),app],{cwd:join(import.meta.dirname,'..'),env:{...process.env,EXAM_TRANSFER_KEY:key,PG_CANDIDATE_HOST:'127.0.0.1',THI_TLS_CERT:'',THI_TLS_KEY:'',NODE_ENV:'test',...env},stdio:'inherit'});children.push(p);return p;}
 async function api(base,path,method='GET',body,token,room){const r=await fetch(base+'/api'+path,{method,headers:{...(token?{Authorization:`Bearer ${token}`}:{ }),...(room?{'X-Exam-Room':room}:{}),...(body!==undefined?{'Content-Type':'application/json'}:{})},body:body===undefined?undefined:JSON.stringify(body),signal:AbortSignal.timeout(30000)});return {status:r.status,data:await r.json()};}
 async function ok(...args){const r=await api(...args);assert.equal(r.status,200,JSON.stringify(r.data));return r.data;}
 try{
  const o=start('khao-thi',{OFFICE_PG_APP_PORT:String(op),OFFICE_ADMIN_TOKEN:ot,OFFICE_ADMIN_USERNAME:'pg-test',OFFICE_ADMIN_PASSWORD_HASH:await encodeOfficePassword('isolated-test-password-123456'),KHAO_THI_DATA_DIR:join(dir,'office')});
  const l=start('thi',{LAN_PG_APP_PORT:String(lp),ROOM_ADMIN_TOKEN:pin,LAN_ROOM_CODES:'M1,M2,M3,M4,M5',THI_DATA_DIR:join(dir,'lan')});
  await Promise.all([waitForServer(office,o,'khao-thi'),waitForServer(lan,l,'thi')]);
  const seed=await ok(office,'/demo/seed','POST',{},ot),data=await ok(office,'/state','GET',undefined,ot),c=data.campaigns.find(c=>c.id===seed.campaignId),room=c.rooms[0];
  const pins=await fetch(`${office}/api/campaigns/${c.id}/rooms/${room.id}/pins.xlsx`,{method:'POST',headers:{Authorization:`Bearer ${ot}`}});assert.equal(pins.status,200);const roster=readRoomPinsWorkbook(Buffer.from(await pins.arrayBuffer()));assert(roster.length>0);
  const pkg=await ok(office,`/export/${c.id}/${room.id}`,'POST',{},ot),admin=(await ok(lan,'/auth','POST',{role:'ADMIN',code:'ADMIN',pin})).token;
  const payload={packages:[{format:'json',content:pkg.envelope}]};
  const handoff=await ok(office,`/campaigns/${c.id}/handoff-key`,'POST',{},ot);
  const cred=(await ok(lan,'/admin/register-campaign','POST',handoff.envelope,admin)).chair;
  const chair=(await ok(lan,'/auth','POST',{role:'CHAIR',code:cred.code,pin:cred.pin})).token;
  const preview=await ok(lan,'/chair/package-batch-preview','POST',payload,chair);assert.equal(preview.packages[0].bundleId,pkg.bundleId);
  await ok(lan,'/chair/import-batch','POST',payload,chair);
  await ok(lan,'/chair/assign-package','POST',{bundleId:pkg.bundleId,roomCode:'M1'},chair);
  assert.equal((await api(lan,'/room/start','POST',{},admin,'M1')).status,403);
  await ok(lan,'/room/start','POST',{},chair,'M1');
  const student=roster[0],token=(await ok(lan,'/auth','POST',{role:'STUDENT',code:student[1],pin:student[5]},undefined,'M1')).token;
  const attempt=await ok(lan,'/student/attempt','GET',undefined,token,'M1'),q=attempt.questions[0],original=data.questions.find(x=>x.id===q.id);assert(original);const choice=q.choices.indexOf(original.choices[original.correctIndex]);assert(choice>=0);
  await ok(lan,'/student/answer','POST',{questionId:q.id,choice,expectedVersion:0},token,'M1');
  const submitted=await ok(lan,'/student/submit','POST',{},token,'M1');assert.equal(submitted.result.correct,1);
  await ok(lan,'/admin/force-stop','POST',{confirm:'STOP_M1',reason:'Isolated regression fixture only'},chair,'M1');
  await ok(lan,'/admin/close','POST',{confirm:'CLOSE_M1'},chair,'M1');
  const exported=await ok(lan,'/chair/export-result','POST',{bundleId:pkg.bundleId},chair);assert(exported.examFileBase64);
  const resultBody={examFileBase64:exported.examFileBase64};await ok(office,'/results/import/preview','POST',resultBody,ot);
  const received=await ok(office,'/results/import','POST',resultBody,ot);assert.equal(received.summary.exportId,exported.exportId);
  await ok(lan,'/chair/receipt','POST',received.receipt,chair);
  assert.notEqual((await api(office,'/results/import','POST',resultBody,ot)).status,200);
 }finally{await stopTestServersAndRemoveTemp(children,dir);}
});
