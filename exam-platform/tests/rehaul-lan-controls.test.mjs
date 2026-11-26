import {stopTestServersAndRemoveTemp} from './process-cleanup.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdtempSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {randomBytes} from 'node:crypto';
import net from 'node:net';
const root=resolve(import.meta.dirname,'..');
async function port(){const s=net.createServer();await new Promise(r=>s.listen(0,'127.0.0.1',r));const p=s.address().port;await new Promise(r=>s.close(r));return p;}
const secret=()=>randomBytes(40).toString('hex');
async function wait(url,p){for(let i=0;i<120;i++){if(p.exitCode!==null)throw Error('Server stopped');try{const r=await fetch(url+'/api/health');if(r.ok)return;}catch{}await new Promise(r=>setTimeout(r,65));}throw Error('Server unavailable');}
async function api(url,path,method='GET',body,token){const r=await fetch(url+'/api'+path,{method,headers:{...(token?{Authorization:`Bearer ${token}`}:{}) ,...(body!==undefined?{'Content-Type':'application/json'}:{})},body:body!==undefined?JSON.stringify(body):undefined});return {status:r.status,data:await r.json()};}
test('ADMIN package details, explicit student entry, decisions audit, forced stop, no-show answers empty and safe close', {timeout:60000},async()=>{
 const temp=mkdtempSync(join(tmpdir(),'lan-rehaul-')),officePort=await port(),lanPort=await port(),key=secret(),oToken=secret(),aToken=secret(),ps=[];
 const office=`http://127.0.0.1:${officePort}`,lan=`http://127.0.0.1:${lanPort}`;
 try{
   for(const [file,env] of [['khao-thi/server.mjs',{KHAO_THI_DATA_DIR:join(temp,'office'),KHAO_THI_PORT:String(officePort),EXAM_TRANSFER_KEY:key,OFFICE_ADMIN_TOKEN:oToken}],['thi/server.mjs',{THI_DATA_DIR:join(temp,'room'),THI_PORT:String(lanPort),EXAM_TRANSFER_KEY:key,ROOM_ADMIN_TOKEN:aToken}]])ps.push(spawn(process.execPath,[join(root,file)],{cwd:root,env:{...process.env,...env},stdio:'ignore'}));
   await Promise.all([wait(office,ps[0]),wait(lan,ps[1])]);
   const demo=await api(office,'/demo/seed','POST',{},oToken);assert.equal(demo.status,200,JSON.stringify(demo.data));
   const state=await api(office,'/state','GET',undefined,oToken);
   const campaign=state.data.campaigns.find(c=>c.id===demo.data.campaignId);
   const exportResult=await api(office,`/export/${campaign.id}/${campaign.rooms[0].id}`,'POST',{},oToken);
   assert.equal(exportResult.status,200);
   assert.equal((await api(lan,'/admin/import','POST',exportResult.data.envelope,aToken)).status,200);
   const details=await api(lan,'/admin/package-details','GET',undefined,aToken);
   assert.equal(details.status,200);assert.equal(details.data.students.length,6);
   assert(!JSON.stringify(details.data).includes('correctIndex'));
   const student=demo.data.students.find(s=>s.code===campaign.rooms[0].students[0]);
   const login=await api(lan,'/auth','POST',{code:student.code,pin:student.pin});assert.equal(login.status,200);
   assert.equal((await api(lan,'/student/entry','GET',undefined,login.data.token)).data.status,'NOT_STARTED');
   assert.equal((await api(lan,'/room/start','POST',{},aToken)).status,200);
   assert.equal((await api(lan,'/student/entry','GET',undefined,login.data.token)).data.status,'WAITING');
   const attempt=await api(lan,'/student/attempt','GET',undefined,login.data.token);assert.equal(attempt.data.status,'IN_PROGRESS');
   const answer=await api(lan,'/student/answer','POST',{questionId:attempt.data.questions[0].id,choice:1},login.data.token);assert.equal(answer.status,200);
   const extend=await api(lan,'/admin/extend-room','POST',{minutes:5,reason:'Mất nguồn điện phòng máy'},aToken);assert.equal(extend.status,200,JSON.stringify(extend.data));assert.equal(extend.data.studentCount,6);
   assert.equal((await api(lan,'/admin/force-stop','POST',{reason:'Sự cố kỹ thuật phòng thi',confirm:'bad'},aToken)).status,400);
   const stop=await api(lan,'/admin/force-stop','POST',{reason:'Sự cố kỹ thuật phòng thi',confirm:'STOP_P1'},aToken);assert.equal(stop.status,200,JSON.stringify(stop.data));assert.equal(stop.data.absent,5);
   const result=await api(lan,'/admin/export-results','POST',{},aToken);assert.equal(result.status,200,JSON.stringify(result.data));
   const resultOffice=await api(office,'/results/import/preview','POST',result.data.envelope,oToken);assert.equal(resultOffice.status,200,JSON.stringify(resultOffice.data));assert.equal(resultOffice.data.absent,5);
   const audit=await api(lan,'/admin/audit','GET',undefined,aToken);assert.equal(audit.status,200);assert(audit.data.events.some(e=>e.action==='ROOM_TIME_EXTENDED'));assert(audit.data.events.some(e=>e.action==='ROOM_FORCE_STOPPED'));
   const nextPackage=await api(office,`/export/${campaign.id}/${campaign.rooms[1].id}`,'POST',{},oToken);
   assert.equal(nextPackage.status,200);
   const queued=await api(lan,'/admin/import','POST',nextPackage.data.envelope,aToken);
   assert.equal(queued.status,200);assert.equal(queued.data.queued,true);
   const closure=await api(lan,'/admin/close','POST',{confirm:'CLOSE_P1'},aToken);assert.equal(closure.status,200,JSON.stringify(closure.data));assert.equal(closure.data.closed,true);
   const after=await api(lan,'/admin/status','GET',undefined,aToken);assert.equal(after.data.hasBundle,false);assert(after.data.lastClosure?.archived!==false);
   const activate=await api(lan,'/admin/activate-queued','POST',{bundleId:queued.data.bundleId},aToken);
   assert.equal(activate.status,200,JSON.stringify(activate.data));
   assert.equal((await api(lan,'/admin/status','GET',undefined,aToken)).data.hasBundle,true);
 }finally{await stopTestServersAndRemoveTemp(ps,temp);}
});
