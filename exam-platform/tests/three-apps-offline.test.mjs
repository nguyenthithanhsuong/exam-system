import { stopTestServersAndRemoveTemp } from './process-cleanup.mjs';
import {pinHash} from '../thi/secure.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { randomBytes } from 'node:crypto';
import net from 'node:net';
const root=resolve(import.meta.dirname,'..');
async function freePort(){const s=net.createServer();await new Promise((a,b)=>s.listen(0,'127.0.0.1',a).once('error',b));const n=s.address().port;await new Promise(r=>s.close(r));return n;}
async function wait(url,child){for(let i=0;i<90;i++){if(child.exitCode!==null)throw Error(`App exited early ${child.exitCode}`);try{const r=await fetch(`${url}/api/health`);if(r.ok)return;}catch{}await new Promise(r=>setTimeout(r,70));}throw Error(`App not ready: ${url}`);}
async function request(url,path,method='GET',body,token){const r=await fetch(url+'/api'+path,{method,headers:{...(token?{Authorization:`Bearer ${token}`} : {}),...(body!==undefined?{'Content-Type':'application/json'}:{})},body:body!==undefined?JSON.stringify(body):undefined});return {code:r.status,data:await r.json()};}
const secret=randomBytes(48).toString('hex'),officeToken=randomBytes(32).toString('hex'),adminToken=randomBytes(32).toString('hex');

test('three app offline flow: export → LAN → submit → import → receipt → purge', {timeout:45_000},async()=>{
  const tmp=mkdtempSync(join(tmpdir(),'exam-three-'));
  const aPort=await freePort(),bPort=await freePort();
  const processes=[];
  const start=(filename,env)=>{const p=spawn(process.execPath,[resolve(root,filename)],{env:{...process.env,...env},cwd:root,stdio:'ignore'});processes.push(p);return p;};
  const office=`http://127.0.0.1:${aPort}`,room=`http://127.0.0.1:${bPort}`;
  try {
    const p1=start('khao-thi/server.mjs',{KHAO_THI_PORT:String(aPort),KHAO_THI_DATA_DIR:join(tmp,'office'),EXAM_TRANSFER_KEY:secret,OFFICE_ADMIN_TOKEN:officeToken});
    const p2=start('thi/server.mjs',{THI_PORT:String(bPort),THI_DATA_DIR:join(tmp,'room'),EXAM_TRANSFER_KEY:secret,ROOM_ADMIN_TOKEN:adminToken,ROOM_OPERATOR_CODE:'NVKT01',ROOM_OPERATOR_PIN_HASH:pinHash('pin-local-test')});
    await Promise.all([wait(office,p1),wait(room,p2)]);
    const invalidAdmin=await request(room,'/auth','POST',{code:'ADMIN',pin:'not-the-secret'});
    assert.equal(invalidAdmin.code,401,'wrong admin code must not unlock UI');
    const adminLogin=await request(room,'/auth','POST',{code:'ADMIN',pin:adminToken});
    assert.equal(adminLogin.code,200,'admin can sign in before package import');
    assert.equal(adminLogin.data.role,'ADMIN');
    const firstAdminToken=adminLogin.data.token;
    assert.equal((await request(room,'/admin/status','GET',undefined,firstAdminToken)).code,200);
    assert.equal((await request(room,'/auth/logout','POST',{},firstAdminToken)).code,200);
    assert.equal((await request(room,'/admin/status','GET',undefined,firstAdminToken)).code,401,'logout invalidates server-side admin session');
    const again=await request(room,'/auth','POST',{code:'ADMIN',pin:adminToken});
    assert.equal(again.code,200);
    const adminSession=again.data.token;
    let x=await request(office,'/state');assert.equal(x.code,401,'office rejects anonymous access');
    const d=await request(office,'/demo/seed','POST',{},officeToken);assert.equal(d.code,200,JSON.stringify(d));
    const cId=d.data.campaignId,students=d.data.students;
    assert.equal(students.length,18);
    const of=await request(office,'/state','GET',undefined,officeToken);
    const campaign=of.data.campaigns.find(c=>c.id===cId),paper=of.data.papers.find(p=>p.campaignId===cId);
    assert.equal(paper.status,'LOCKED');assert.equal(paper.matrix.length,6);
    assert.equal(campaign.rooms.length,3);
    const short=await request(office,'/papers/preview','POST',{campaignId:cId,matrix:[{subjectId:campaign.subjectIds[0],outcomeCode:'CLO1',difficulty:1,count:30}]},officeToken);
    assert.equal(short.code,200);assert(short.data.shortages.length>0);
    const invalidType=await request(office,'/questions','POST',{subjectId:campaign.subjectIds[0],outcomeCode:'CLO1',difficulty:1,type:'ESSAY',stem:'Không hỗ trợ',choices:['A','B','C','D'],correctIndex:0},officeToken);
    assert.equal(invalidType.code,400);
    x=await request(office,`/export/${cId}/${campaign.rooms[0].id}`,'POST',{},officeToken);
    assert.equal(x.code,200,JSON.stringify(x));const pkg=x.data.envelope;
    assert.equal(pkg.format,'exam-transfer-v1');assert(!JSON.stringify(pkg).includes('Phương án A'));
    const tampered=await request(room,'/admin/import','POST',{...pkg,tag:pkg.tag.slice(0,-2)+'AA'},adminToken);
    assert.equal(tampered.code,400,'modified authenticated payload is rejected');
    let imported=await request(room,'/admin/import','POST',{...pkg,extra:'unknown'},adminToken);
    // Extra untrusted JSON fields must not change the authenticated payload.
    assert.equal(imported.code,200,JSON.stringify(imported));
    assert.equal((await request(room,'/admin/status','GET',undefined,adminSession)).code,200,'import must preserve active admin session');
    x=await request(room,'/admin/import','POST',pkg,adminToken);assert.equal(x.code,409,'no double import');
    const bad=await request(room,'/room/start','POST',{},'bogus');assert.equal(bad.code,401);
    let first=await request(room,'/auth','POST',{code:students[0].code,pin:students[0].pin});assert.equal(first.code,200);const studentToken=first.data.token;
    const before=await request(room,'/student/attempt','GET',undefined,studentToken);assert.equal(before.data.status,'NOT_STARTED');
    const proctorDenied=await request(room,'/auth','POST',{code:'GT1',pin:'legacy-pin'});assert.equal(proctorDenied.code,401);
    const removedOperator=await request(room,'/auth','POST',{code:'NVKT01',pin:'pin-local-test'});assert.equal(removedOperator.code,401);
    const operatorToken=adminSession;
    assert.equal((await request(room,'/admin/status','GET',undefined,operatorToken)).code,200,'ADMIN can manage and monitor');
    x=await request(room,'/room/start','POST',{},operatorToken);assert.equal(x.code,200);
    const studentAttempt=await request(room,'/student/attempt','GET',undefined,studentToken);
    assert.equal(studentAttempt.data.questions.length,6);
    assert(!Object.hasOwn(studentAttempt.data.questions[0],'correctIndex'),'answer keys hidden from student API');
    
    x=await request(room,'/admin/extend','POST',{studentCode:students[0].code,minutes:5,reason:'Mất kết nối'},operatorToken);assert.equal(x.code,200);
    const q=studentAttempt.data.questions[0];
    const original=of.data.questions.find(z=>z.id===q.id);const right=q.choices.indexOf(original.choices[original.correctIndex]);
    x=await request(room,'/student/answer','POST',{questionId:q.id,choice:right},studentToken);assert.equal(x.code,200);
    x=await request(room,'/admin/incident','POST',{category:'Thiết bị',message:'Đổi bàn phím',studentCode:students[0].code,attachment:{name:'minhchung.txt',mime:'text/plain',data:Buffer.from('Đã kiểm tra và thay bàn phím').toString('base64')}},operatorToken);assert.equal(x.code,200);
    const roomStudents=campaign.rooms[0].students;
    for (const code of roomStudents) {
      const original=students.find(s=>s.code===code);
      const auth=code===students[0].code?{data:{token:studentToken}}:await request(room,'/auth','POST',{code,pin:original.pin});assert.equal(auth.code||200,200);
      x=await request(room,'/student/attempt','GET',undefined,auth.data.token);assert.equal(x.data.status,'IN_PROGRESS');
      x=await request(room,'/student/submit','POST',{},auth.data.token);assert.equal(x.data.status,'SUBMITTED');
    }
    x=await request(room,'/admin/export-results','POST',{},adminSession);assert.equal(x.code,200,JSON.stringify(x));const results=x.data.envelope;
    assert(!JSON.stringify(results).includes('Đổi bàn phím'));
    x=await request(room,'/admin/purge','POST',{confirm:'PURGE_P1'},adminToken);assert.equal(x.code,400,'purge requires receipt');
    const got=await request(office,'/results/import','POST',results,officeToken);assert.equal(got.code,200,JSON.stringify(got));
    assert.equal(got.data.summary.received,6);
    const duplicate=await request(office,'/results/import','POST',results,officeToken);assert.equal(duplicate.code,400);
    const report=await request(office,`/reports/${cId}`,'GET',undefined,officeToken);
    assert.equal(report.data.rooms[0].results.length,6);
    assert(report.data.rooms[0].results.some(s=>s.correct>=1));
    assert.equal(report.data.rooms[0].incidents.length,1);
    const evidenceId=report.data.rooms[0].incidents[0].id;
    const evidence=await request(office,`/incidents/${evidenceId}/attachment`,'GET',undefined,officeToken);
    assert.equal(evidence.code,200);assert.equal(Buffer.from(evidence.data.data,'base64').toString('utf8'),'Đã kiểm tra và thay bàn phím');
    x=await request(room,'/admin/receipt','POST',got.data.receipt,adminToken);assert.equal(x.code,200);
    x=await request(room,'/admin/purge','POST',{confirm:'PURGE_P1'},adminToken);assert.equal(x.code,200);assert.equal(x.data.purged,true);
    x=await request(room,'/admin/status','GET',undefined,adminSession);assert.equal(x.code,200,'admin remains signed in after controlled purge');assert.equal(x.data.hasBundle,false);
    x=await request(office,'/state','GET',undefined,officeToken);assert.equal(x.data.imports.length,1);
  } finally {
    await stopTestServersAndRemoveTemp(processes,tmp);
  }
});
