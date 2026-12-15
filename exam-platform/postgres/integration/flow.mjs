import test from 'node:test';
import assert from 'node:assert/strict';
import {spawn,spawnSync} from 'node:child_process';
import {mkdtempSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {randomBytes} from 'node:crypto';
import {unseal} from '../../khao-thi/secure.mjs';
import net from 'node:net';
import {encodeOfficePassword} from '../passwords.mjs';
import {io} from 'socket.io-client';
import pg from 'pg';
import {browserSmoke} from './browser-smoke.mjs';
import {nextBrowserSmoke} from './next-browser.mjs';
if(process.env.EXAM_PG_ISOLATED_TEST!=='YES'||![process.env.KHAO_THI_DATABASE_URL,process.env.THI_DATABASE_URL].every(x=>/^\/exam_test_[a-z0-9_]+$/.test(new URL(x).pathname)))throw Error('Run via test:real; dedicated databases required');
import {stopTestServersAndRemoveTemp} from '../../tests/process-cleanup.mjs';
import {unzipOffice} from '../../shared/office-xlsx.mjs';
import {readRoomPinsWorkbook} from '../../khao-thi/subject-xlsx.mjs';
const root=resolve(import.meta.dirname,'../..'),pgRoot=resolve(root,'postgres'),secret=()=>randomBytes(48).toString('hex');
async function freePort(){const s=net.createServer();await new Promise(r=>s.listen(0,'127.0.0.1',r));const n=s.address().port;await new Promise(r=>s.close(r));return n;}
import {waitForServer as ready} from './server-ready.mjs';
async function api(base,path,method='GET',body,token){const r=await fetch(`${base}/api${path}`,{method,headers:{...(token?{Authorization:`Bearer ${token}`}:{}) ,...(body!==undefined?{'Content-Type':'application/json'}:{})},body:body===undefined?undefined:JSON.stringify(body)});return {status:r.status,data:await r.json()};}
test('One LAN package, explicit preview, single login, marked questions, shuffled answer grading, incident files and safe early close', {timeout:600_000},async()=>{
 const dir=mkdtempSync(join(tmpdir(),'lan-new-contract-')),op=await freePort(),lp=await freePort(),k=secret(),ot=secret(),at=secret();
 const office=`http://127.0.0.1:${op}`,lan=`http://127.0.0.1:${lp}`,children=[];
 const start=(app,env)=>{const p=spawn(process.execPath,['--import','tsx',resolve(pgRoot,'start.mjs'),app],{cwd:pgRoot,env:{...process.env,...env,PG_CANDIDATE_HOST:'127.0.0.1',LAN_ROOM_CODES:'M1,M2,M3,M4,M5',THI_TLS_CERT:'',THI_TLS_KEY:'',NODE_ENV:'test'},stdio:'inherit'});children.push(p);return p;};
 try{
  // Preserve the exact credential configuration across restarts. Argon2 uses a random
  // salt, so rehashing the same password would change the credential fingerprint
  // and correctly invalidate all existing sessions rather than test persistence.
  const officeEnv=Object.freeze({OFFICE_PG_APP_PORT:String(op),OFFICE_ADMIN_USERNAME:'pg-test',OFFICE_ADMIN_PASSWORD_HASH:await encodeOfficePassword('isolated-test-password-123456'),KHAO_THI_DATA_DIR:join(dir,'office'),OFFICE_ADMIN_TOKEN:ot,EXAM_TRANSFER_KEY:k});
  const officeProcess=start('khao-thi',officeEnv);
  const roomDir=join(dir,'lan');
  const lanProcess=start('thi',{LAN_PG_APP_PORT:String(lp),THI_DATA_DIR:roomDir,ROOM_ADMIN_TOKEN:at,EXAM_TRANSFER_KEY:k});
  await Promise.all([ready(office,officeProcess,'khao-thi'),ready(lan,lanProcess,'thi')]);
  const officeLogin=await api(office,'/auth/login','POST',{username:'pg-test',password:'isolated-test-password-123456'});assert.equal(officeLogin.status,200);
  // Restart the actual Nest process; refresh must still work from PostgreSQL.
  await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Office shutdown timeout')),15000);officeProcess.once('exit',()=>{clearTimeout(timer);resolve();});officeProcess.kill('SIGTERM');});
  const restarted=start('khao-thi',officeEnv);await ready(office,restarted,'khao-thi');
  const beforeRefresh=await api(office,'/state','GET',undefined,officeLogin.data.token);
  assert.equal(beforeRefresh.status,200,'Existing access session must survive restart with unchanged credentials');
  const rotatedAfterRestart=await api(office,'/auth/refresh','POST',{refreshToken:officeLogin.data.refreshToken});
  assert.equal(rotatedAfterRestart.status,200,'Persisted refresh session must survive restart with unchanged credentials');
  assert.equal((await api(office,'/state','GET',undefined,rotatedAfterRestart.data.token)).status,200,'Rotated access token must authorize protected state endpoint');
  const replay=await Promise.all([api(office,'/auth/refresh','POST',{refreshToken:rotatedAfterRestart.data.refreshToken}),api(office,'/auth/refresh','POST',{refreshToken:rotatedAfterRestart.data.refreshToken})]);assert.deepEqual(replay.map(x=>x.status).sort(),[200,401]);
  // Real Nest API via Supertest; separate Jest process uses the same isolated databases.
  const jest=spawnSync(process.execPath,[resolve(pgRoot,'node_modules/jest/bin/jest.js'),'--config',resolve(pgRoot,'jest.http.config.cjs'),'--runInBand'],{cwd:pgRoot,env:{...process.env,TEST_OFFICE_URL:office,TEST_LAN_URL:lan,TEST_LAN_ADMIN_PIN:at},stdio:'inherit'});assert.equal(jest.status,0,'Jest/Supertest HTTP gate');
  const admin=(await api(lan,'/auth','POST',{code:'ADMIN',pin:at})).data;
  let socket;try{socket=io(lan,{auth:{token:admin.token},transports:['websocket'],reconnection:false});await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Socket.IO connection timeout')),10000);socket.once('connect',()=>{clearTimeout(timer);resolve();});socket.once('connect_error',e=>{clearTimeout(timer);reject(e);});});}finally{socket?.disconnect();}

  const seed=await api(office,'/demo/seed','POST',{},ot);assert.equal(seed.status,200);
  const data=(await api(office,'/state','GET',undefined,ot)).data;
  const c=data.campaigns.find(c=>c.id===seed.data.campaignId),room=c.rooms[0];
  if(process.env.EXAM_PG_BROWSER==='YES')await browserSmoke({pgRoot,office,lan,officeUsername:'pg-test',officePassword:'isolated-test-password-123456',adminPin:at,children});
  // Calendar is separate from the exact subject schedules; existing fixture times stay unchanged.
  const calendarDay=ms=>new Date(ms+7*3600000).toISOString().slice(0,10);
  const calendar={plannedStartDate:calendarDay(Math.min(...c.subjectExams.map(x=>Date.parse(x.plannedStart)))),plannedEndDate:calendarDay(Math.max(...c.subjectExams.map(x=>Date.parse(x.plannedStart)+x.durationMinutes*60000)))};
  const newCalendarBody={code:'CALENDAR-TEST',name:'Independent subject schedules',plannedStartDate:'2026-12-04',plannedEndDate:'2026-12-09',subjectIds:c.subjectIds,subjectExams:c.subjectIds.map((subjectId,i)=>({subjectId,plannedStart:i===0?'2026-12-05T08:00:00+07:00':'2026-12-08T13:30:00+07:00',durationMinutes:i===0?45:75}))};
  assert.equal((await api(office,'/campaigns','POST',{...newCalendarBody,plannedEndDate:'2026-12-06'},ot)).status,400);
  const createdCalendar=await api(office,'/campaigns','POST',newCalendarBody,ot);assert.equal(createdCalendar.status,200,JSON.stringify(createdCalendar.data));assert.deepEqual(createdCalendar.data.subjectExams.map(x=>x.durationMinutes),[45,75]);assert.equal(createdCalendar.data.plannedEndDate,'2026-12-09');
  const savedCalendar=await api(office,`/campaigns/${c.id}`,'PATCH',{...calendar,subjectExams:c.subjectExams},ot);assert.equal(savedCalendar.status,200,JSON.stringify(savedCalendar.data));assert.equal(savedCalendar.data.plannedStartDate,calendar.plannedStartDate);
  const rejectedCalendar=await api(office,`/campaigns/${c.id}`,'PATCH',{name:'DO NOT SAVE',plannedEndDate:'2000-01-01'},ot);assert.equal(rejectedCalendar.status,400,JSON.stringify(rejectedCalendar.data));
  const checkedCalendar=(await api(office,'/state','GET',undefined,ot)).data.campaigns.find(x=>x.id===c.id);assert.equal(checkedCalendar.name,c.name);assert.equal(checkedCalendar.plannedEndDate,calendar.plannedEndDate);
  // Bulk lock is scoped to one subject and must reject the entire batch on validation failure.
  const sid=c.subjectIds.find(id=>c.rooms.filter(r=>(r.subjectId||data.papers.find(p=>p.id===r.paperId)?.subjectId)===id).length>1);
  assert(sid,'Demo must have at least two rooms of one subject');
  const group=c.rooms.filter(r=>(r.subjectId||data.papers.find(p=>p.id===r.paperId)?.subjectId)===sid);
  const other=c.rooms.find(r=>!group.some(g=>g.id===r.id));assert(other);
  const bulkPath=`/campaigns/${c.id}/subjects/${sid}/rooms/lock`,roomIds=group.map(r=>r.id),invalid=group[1];
  const editPath=`/campaigns/${c.id}/rooms/${invalid.id}`;
  assert.equal((await api(office,bulkPath,'POST',{roomIds})).status,401);
  assert.equal((await api(office,bulkPath,'POST',{roomIds:[roomIds[0],other.id]},ot)).status,409);
  assert.equal((await api(office,editPath,'PATCH',{proctorCodes:[]},ot)).status,200);
  const rejected=await api(office,bulkPath,'POST',{roomIds},ot);assert.equal(rejected.status,400,JSON.stringify(rejected.data));assert(rejected.data.error.includes(invalid.code));
  let snapshot=(await api(office,'/state','GET',undefined,ot)).data.campaigns.find(x=>x.id===c.id);
  assert(snapshot.rooms.every(r=>!r.lockedAt),'Invalid room must not lock any room');
  assert.equal((await api(office,editPath,'PATCH',{proctorCodes:invalid.proctorCodes},ot)).status,200);
  const locked=await api(office,bulkPath,'POST',{roomIds},ot);assert.equal(locked.status,200,JSON.stringify(locked.data));assert.equal(locked.data.count,group.length);assert.deepEqual([...locked.data.roomIds].sort(),[...roomIds].sort());
  snapshot=(await api(office,'/state','GET',undefined,ot)).data.campaigns.find(x=>x.id===c.id);
  assert(snapshot.rooms.filter(r=>roomIds.includes(r.id)).every(r=>r.lockedAt===locked.data.lockedAt));assert(!snapshot.rooms.find(r=>r.id===other.id).lockedAt,'Other subject must not change');
  assert.equal((await api(office,editPath,'PATCH',{proctorCodes:[]},ot)).status,409,'Locked room is immutable');
  assert.equal((await api(office,bulkPath,'POST',{roomIds},ot)).status,409,'Stale repeated confirmation must be rejected');
  const changedLockedSchedule=c.subjectExams.map(x=>x.subjectId===sid?{...x,durationMinutes:x.durationMinutes+1}:x);
  assert.equal((await api(office,`/campaigns/${c.id}`,'PATCH',{subjectExams:changedLockedSchedule},ot)).status,409,'Locked subject schedule is immutable');
  const pins=await fetch(`${office}/api/campaigns/${c.id}/rooms/${room.id}/pins.xlsx`,{method:'POST',headers:{Authorization:`Bearer ${ot}`}});assert.equal(pins.status,200);
  const xlsx=Buffer.from(await pins.arrayBuffer());
  const xml=unzipOffice(xlsx).get('xl/worksheets/sheet1.xml');
  assert(xml.indexOf('Mã kỳ thi')<xml.indexOf('Môn thi')&&xml.indexOf('Môn thi')<xml.indexOf('Phòng thi'));
  const roster=readRoomPinsWorkbook(xlsx);assert(roster.length>1);
  const package1=await api(office,`/export/${c.id}/${room.id}`,'POST',{},ot);assert.equal(package1.status,200);
  const reexportPath=`/export/${c.id}/${room.id}`;
  const repeatedPreview=await api(office,reexportPath+'/preview','GET',undefined,ot);assert.equal(repeatedPreview.status,200);assert.equal(repeatedPreview.data.reexport,true);
  assert.equal((await api(office,reexportPath,'POST',{})).status,401);
  const repeated=await api(office,reexportPath,'POST',{},ot);assert.equal(repeated.status,200,JSON.stringify(repeated.data));assert.equal(repeated.data.reexport,true);assert.equal(repeated.data.bundleId,package1.data.bundleId);assert.deepEqual(repeated.data.envelope,package1.data.envelope);
  const exportedRoom=(await api(office,'/state','GET',undefined,ot)).data.campaigns.find(x=>x.id===c.id).rooms.find(x=>x.id===room.id);assert.equal(exportedRoom.exports.length,1);assert.equal(exportedRoom.exports[0].bundleId,package1.data.bundleId);assert(!Object.hasOwn(exportedRoom.exports[0],'packageEnvelope'));
  // Simulate an older issued room (metadata only) in the dedicated test database.
  const legacyDb=new pg.Client({connectionString:process.env.KHAO_THI_DATABASE_URL});await legacyDb.connect();
  try{const {rows}=await legacyDb.query('SELECT data FROM "ExamRoom" WHERE id=$1',[room.id]);const record=JSON.parse(rows[0].data);delete record.exports[0].packageEnvelope;await legacyDb.query('UPDATE "ExamRoom" SET data=$1 WHERE id=$2',[JSON.stringify(record),room.id]);}finally{await legacyDb.end();}
  const rebuilt=await api(office,reexportPath,'POST',{},ot);assert.equal(rebuilt.status,200,JSON.stringify(rebuilt.data));assert.equal(rebuilt.data.bundleId,package1.data.bundleId);
  const originalKey=process.env.EXAM_TRANSFER_KEY;try{process.env.EXAM_TRANSFER_KEY=k;assert.deepEqual(unseal('exam-package',rebuilt.data.envelope),unseal('exam-package',package1.data.envelope));}finally{if(originalKey===undefined)delete process.env.EXAM_TRANSFER_KEY;else process.env.EXAM_TRANSFER_KEY=originalKey;}
  const rebuiltAgain=await api(office,reexportPath,'POST',{},ot);assert.deepEqual(rebuiltAgain.data.envelope,rebuilt.data.envelope);


  const handoff=await api(office,`/campaigns/${c.id}/handoff-key`,'POST',{},ot);assert.equal(handoff.status,200,JSON.stringify(handoff.data));
  const adminToken=admin.token;
  const reg=await api(lan,'/admin/register-campaign','POST',handoff.data.envelope,adminToken);assert.equal(reg.status,200,JSON.stringify(reg.data));
  const chairAuth=await api(lan,'/auth','POST',{role:'CHAIR',code:reg.data.chair.code,pin:reg.data.chair.pin});assert.equal(chairAuth.status,200);const ct=chairAuth.data.token;
  const wrap=envelope=>({packages:[{format:'json',content:envelope}]});
  assert.equal((await api(lan,'/chair/import-batch','POST',wrap(package1.data.envelope),adminToken)).status,403);
  const preview=await api(lan,'/chair/package-batch-preview','POST',wrap(package1.data.envelope),ct);assert.equal(preview.status,200,JSON.stringify(preview.data));assert.equal(preview.data.packages[0].studentCount,roster.length);
  assert.equal((await api(lan,'/chair/overview','GET',undefined,ct)).data.pendingPackages.length,0,'preview must not import package');
  const imported=await api(lan,'/chair/import-batch','POST',wrap(repeated.data.envelope),ct);assert.equal(imported.status,200,JSON.stringify(imported.data));
  const assign=await api(lan,'/chair/assign-package','POST',{bundleId:repeated.data.bundleId,roomCode:'M1'},ct);assert.equal(assign.status,200,JSON.stringify(assign.data));
  let secondRoster=[];if(true){const pins2=await fetch(`${office}/api/campaigns/${c.id}/rooms/${c.rooms[1].id}/pins.xlsx`,{method:'POST',headers:{Authorization:`Bearer ${ot}`}});assert.equal(pins2.status,200,await (pins2.ok?Promise.resolve(''):pins2.text()));secondRoster=readRoomPinsWorkbook(Buffer.from(await pins2.arrayBuffer()));}
  const second=await api(office,`/export/${c.id}/${c.rooms[1].id}`,'POST',{},ot);assert.equal(second.status,200);
  assert.equal((await api(lan,'/chair/import-batch','POST',wrap(second.data.envelope),ct)).status,200);assert.equal((await api(lan,'/chair/assign-package','POST',{bundleId:second.data.bundleId,roomCode:'M1'},ct)).status,409,'cannot overwrite active room');
  const student=roster[0];
  let auth=await api(lan,'/auth','POST',{code:student[1],pin:student[5]});assert.equal(auth.status,200);let token=auth.data.token;
  assert.match(auth.data.name||'',/./,'login returns student name');
  const duplicate=await api(lan,'/auth','POST',{code:student[1],pin:student[5]});assert.equal(duplicate.status,409,'second login rejected');
  const rotated=await api(lan,'/auth/refresh','POST',{refreshToken:auth.data.refreshToken});assert.equal(rotated.status,200);assert.equal((await api(lan,'/auth/refresh','POST',{refreshToken:auth.data.refreshToken})).status,401);
  const studentSocket=io(lan,{auth:{token},transports:['websocket'],reconnection:false});
  let begin;
  try{
   await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Student socket connection timeout')),10000);studentSocket.once('connect',()=>{clearTimeout(timer);resolve();});studentSocket.once('connect_error',e=>{clearTimeout(timer);reject(e);});});
   const changed=new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Student room event timeout')),10000);studentSocket.once('exam:changed',(...args)=>{clearTimeout(timer);try{assert.equal(args.length,0,'Invalidation must not leak any data');resolve();}catch(e){reject(e);}});});changed.catch(()=>{});
   begin=await api(lan,'/room/start','POST',{},ct);assert.equal(begin.status,200);await changed;
  }finally{studentSocket.disconnect();}

  if(true){const entry=await api(lan,'/student/entry','GET',undefined,token);assert.equal(entry.status,200);assert.equal(entry.data.startedAt,begin.data.startedAt);assert(!entry.data.questions);}
  const attempt=await api(lan,'/student/attempt','GET',undefined,token);assert.equal(attempt.status,200);
  const q=attempt.data.questions[0],original=data.questions.find(x=>x.id===q.id);
  assert(original,'source question must exist');
  const shownCorrect=q.choices.indexOf(original.choices[original.correctIndex]);assert(shownCorrect>=0);
  assert.equal((await api(lan,'/student/mark','POST',{questionId:q.id,marked:true},token)).status,200);
  assert((await api(lan,'/student/attempt','GET',undefined,token)).data.marked.includes(q.id));
  assert.equal((await api(lan,'/student/answer','POST',{questionId:q.id,choice:shownCorrect},token)).status,400);
  const firstSave=await api(lan,'/student/answer','POST',{questionId:q.id,choice:shownCorrect,expectedVersion:0},token);assert.equal(firstSave.status,200);assert.equal(firstSave.data.version,1);
  assert.equal((await api(lan,'/student/answer','POST',{questionId:q.id,choice:shownCorrect,expectedVersion:0},token)).data.version,1);
  assert.equal((await api(lan,'/student/answer','POST',{questionId:q.id,choice:(shownCorrect+1)%4,expectedVersion:0},token)).status,409);
  assert.equal((await api(lan,'/student/attempt','GET',undefined,token)).data.answers[q.id],shownCorrect);
  if(true){assert.equal((await api(lan,'/student/navigate','POST',{questionId:q.id},token)).status,200);assert.equal((await api(lan,'/student/answer','POST',{questionId:q.id,choice:(shownCorrect+1)%4,expectedVersion:1},token)).status,200);assert.equal((await api(lan,'/student/answer','POST',{questionId:q.id,choice:shownCorrect,expectedVersion:2},token)).status,200);}
  const answerDb=new pg.Client({connectionString:process.env.THI_DATABASE_URL});await answerDb.connect();
  try{const {rows}=await answerDb.query('SELECT value FROM "AppMeta" WHERE key=$1',['lan-multi-room-v1']);assert.equal(rows.length,1);const stored=JSON.parse(rows[0].value).rooms.M1.attempts[student[1]];assert.equal(stored.answers[q.id],original.correctIndex);assert.equal(stored.answerVersions[q.id],3);}finally{await answerDb.end();}
  assert.equal((await api(lan,'/student/heartbeat','POST',{visibility:'visible'},token)).status,200);
  assert.equal((await api(lan,'/student/heartbeat','POST',{visibility:'blurred'},token)).status,200);
  const monitor=await api(lan,'/room','GET',undefined,ct);assert.equal(monitor.status,200);
  assert(monitor.data.students.find(s=>s.code===student[1]).visibilityChanges>=1);
  const incident=await api(lan,'/admin/incident','POST',{category:'Thiết bị',message:'Bàn phím phòng thi cần thay',studentCode:student[1],attachments:[{name:'test.txt',mime:'text/plain',data:Buffer.from('biên bản số một').toString('base64')},{name:'log.txt',mime:'text/plain',data:Buffer.from('minh chứng số hai').toString('base64')}]},ct);
  assert.equal(incident.status,200,JSON.stringify(incident.data));
  const incidentDetail=await api(lan,`/incidents/${incident.data.id}`,'GET',undefined,ct);assert.equal(incidentDetail.data.attachments.length,2);
  if(true){assert.equal(incidentDetail.data.status,'ACKNOWLEDGED');const own=await api(lan,'/student/incidents','GET',undefined,token);assert(own.data.incidents.some(i=>i.id===incident.data.id));assert.equal((await api(lan,'/incidents/status','POST',{incidentId:incident.data.id,status:'RESOLVED',resolution:'Đã thay bàn phím thành công'},ct)).status,200);const self=await api(lan,'/student/incidents','POST',{category:'Thiết bị',message:'Kiểm thử sự cố sinh viên'},token);assert.equal(self.data.status,'NEW');}
  const beforeRelease=(await api(lan,'/student/attempt','GET',undefined,token)).data;
  const releaseBody={category:'Thiết bị',studentCode:student[1],message:'Máy thi bị kẹt phiên, cần đăng nhập máy khác',decision:'release',confirm:`RELEASE_${student[1]}`};
  assert.equal((await api(lan,'/admin/incident','POST',releaseBody,token)).status,403);
  assert.equal((await api(lan,'/admin/incident','POST',{...releaseBody,confirm:''},ct)).status,409);
  const released=await api(lan,'/admin/incident','POST',releaseBody,ct);assert.equal(released.status,200,JSON.stringify(released.data));assert.equal(released.data.status,'RESOLVED');assert.equal(released.data.released,true);
  assert.equal((await api(lan,'/student/attempt','GET',undefined,token)).status,403);assert.equal((await api(lan,'/auth/refresh','POST',{refreshToken:rotated.data.refreshToken})).status,401);
  const resumed=await api(lan,'/auth','POST',{code:student[1],pin:student[5]});assert.equal(resumed.status,200);token=resumed.data.token;
  const afterRelease=(await api(lan,'/student/attempt','GET',undefined,token)).data;for(const field of ['answers','marked','questions','deadline'])assert.deepEqual(afterRelease[field],beforeRelease[field]);
  const blocked=await api(lan,'/admin/close','POST',{confirm:`CLOSE_M1`,force:true,reason:'Kiểm thử đóng sớm khi còn sinh viên đang làm bài'},ct);assert.equal(blocked.status,409);
  const submitted=await api(lan,'/student/submit','POST',{},token);assert.equal(submitted.status,200);assert.equal(submitted.data.result.correct,1);assert.equal(submitted.data.result.answered,1);assert(!Object.hasOwn(submitted.data,'questions'));
  const repeatedSubmit=await api(lan,'/student/submit','POST',{},token);assert.equal(repeatedSubmit.status,200);assert.deepEqual(repeatedSubmit.data,submitted.data);
  const finishedEntry=await api(lan,'/student/entry','GET',undefined,token);assert.deepEqual(finishedEntry.data.result,submitted.data.result);assert(!Object.hasOwn(finishedEntry.data,'questions'));
  const afterSubmitRefresh=await api(lan,'/auth/refresh','POST',{refreshToken:resumed.data.refreshToken});assert.equal(afterSubmitRefresh.status,200);
  assert.deepEqual((await api(lan,'/student/submit','POST',{},afterSubmitRefresh.data.token)).data,submitted.data);
  assert.equal((await api(lan,'/me','GET',undefined,afterSubmitRefresh.data.token)).status,200);
  assert.equal((await api(lan,'/auth/logout','POST',{},afterSubmitRefresh.data.token)).status,200);
  assert.equal((await api(lan,'/student/submit','POST',{},afterSubmitRefresh.data.token)).status,403);

  if(process.env.EXAM_PG_NEXT_BROWSER==='YES')await nextBrowserSmoke({office,lan,officeUsername:'pg-test',officePassword:'isolated-test-password-123456',adminPin:at,student,activeStudent:roster.length>=7?roster[1]:undefined});
  const script=resolve(pgRoot,'simulate-lan.mjs');
  const baseArgs=['--import','tsx',script];
  const sample=spawnSync(process.execPath,[...baseArgs,'--room=M1','--preview'],{cwd:pgRoot,encoding:'utf8',env:{...process.env,LAN_ROOM_CODES:'M1,M2,M3,M4,M5'}});assert.equal(sample.status,0,sample.stderr);assert(sample.stdout.includes('PREVIEW'));
  const denied=spawnSync(process.execPath,[...baseArgs,'--room=M1','--apply'],{cwd:pgRoot,encoding:'utf8',env:{...process.env,LAN_ROOM_CODES:'M1,M2,M3,M4,M5'}});assert.notEqual(denied.status,0,'script needs explicit confirmation');
  const fill=spawnSync(process.execPath,[...baseArgs,'--room=M1','--apply','--confirm=SIMULATE_LAN_RESULTS'],{cwd:pgRoot,encoding:'utf8',env:{...process.env,LAN_ROOM_CODES:'M1,M2,M3,M4,M5'}});assert.equal(fill.status,0,fill.stderr);
  const closed=await api(lan,'/admin/close','POST',{confirm:'CLOSE_M1'},ct);assert.equal(closed.status,200,JSON.stringify(closed.data));
  const results=await api(lan,'/chair/export-result','POST',{bundleId:package1.data.bundleId},ct);assert.equal(results.status,200,JSON.stringify(results.data));
  const resultBody={examFileBase64:results.data.examFileBase64};
  const importedResults=await api(office,'/results/import','POST',resultBody,ot);assert.equal(importedResults.status,200,JSON.stringify(importedResults.data));
  const importedRow=(await api(office,'/state','GET',undefined,ot)).data.imports.find(i=>i.exportId===importedResults.data.summary.exportId);assert(importedRow?.hasReceipt);
  assert.equal((await api(office,`/results/receipt/${importedRow.id}`)).status,401);
  const receiptAgain=await api(office,`/results/receipt/${importedRow.id}`,'GET',undefined,ot);assert.equal(receiptAgain.status,200);assert.equal(receiptAgain.data.exportId,importedResults.data.summary.exportId);assert.equal((await api(lan,'/chair/receipt','POST',receiptAgain.data.receipt,ct)).status,200);
  const scorePath=`/reports/${c.id}/rooms/${room.id}/students/${student[1]}/score-versions`,scoreBody={expectedVersion:0,score:7,maxScore:10,reason:'Xác nhận điểm gốc kiểm thử'};
  assert.equal((await api(office,scorePath,'POST',scoreBody)).status,401);
  assert.equal((await api(office,scorePath,'POST',scoreBody,ot)).status,200);
  assert.equal((await api(office,scorePath,'POST',{...scoreBody,expectedVersion:1,score:8,reason:'Biên bản phúc khảo kiểm thử'},ot)).status,200);
  assert.equal((await api(office,scorePath,'POST',scoreBody,ot)).status,409);
  const versionDetail=await api(office,scorePath.replace('/score-versions',''),'GET',undefined,ot);assert.deepEqual(versionDetail.data.scoreVersions.map(v=>v.score),[7,8]);assert.equal(versionDetail.data.correct,1);
  const downloadedAfterResults=await api(office,reexportPath,'POST',{},ot);assert.equal(downloadedAfterResults.status,200);assert.equal(downloadedAfterResults.data.bundleId,package1.data.bundleId);
  const roomAfterResults=(await api(office,'/state','GET',undefined,ot)).data.campaigns.find(x=>x.id===c.id).rooms.find(x=>x.id===room.id);assert.equal(roomAfterResults.exports.length,1);assert(roomAfterResults.exports[0].importedAt);
  assert.notEqual((await api(office,'/results/import','POST',resultBody,ot)).status,200,'Re-downloading must not permit duplicate results');

  const report=await api(office,`/reports/${c.id}`,'GET',undefined,ot);assert.equal(report.status,200);
  assert.deepEqual([...report.data.subjectIds].sort(),[...c.subjectIds].sort());
  assert.equal(report.data.rooms.length,c.rooms.length);
  for(const sourceRoom of c.rooms){
    const actual=report.data.rooms.find(r=>r.id===sourceRoom.id);
    assert(actual,`Missing report room ${sourceRoom.id}`);
    assert.equal(actual.subjectId,sourceRoom.subjectId||data.papers.find(p=>p.id===sourceRoom.paperId)?.subjectId);
  }
  // SQL result order is not guaranteed; identify the room that was actually exported.
  const matchingRooms=report.data.rooms.filter(r=>r.code===room.code&&r.physicalCode===room.physicalCode);
  assert.equal(matchingRooms.length,1,`Expected exactly one report room for ${room.code}`);
  const reportRoom=matchingRooms[0];
  assert.equal(reportRoom.imported,true,`Results must be imported for ${room.code}`);
  assert.deepEqual(reportRoom.results.map(r=>r.studentCode).sort(),roster.map(r=>r[1]).sort(),`Complete roster must match ${room.code}`);
  assert(reportRoom.results.some(r=>r.status==='ABSENT'&&r.answered===0),`Missing ABSENT in ${room.code}: ${JSON.stringify(reportRoom.results.map(({status,answered})=>({status,answered})))}`);assert(reportRoom.results.some(r=>r.status==='DISQUALIFIED'&&r.answered===0));assert(reportRoom.incidents.some(i=>i.message.includes('[GIẢ LẬP]')&&i.category==='Vi phạm quy chế'&&i.attachments.length===1));
  const studentResult=reportRoom.results.find(r=>r.studentCode===student[1]);assert(studentResult&&studentResult.correct>=1,'answer in shuffled position still grades correctly');assert.deepEqual(studentResult.recordedScore,{score:8,maxScore:10,version:2});
  if(true){const path=`/reports/${c.id}/rooms/${room.id}/students/${student[1]}`;assert.equal((await api(office,path)).status,401);const detail=await api(office,path,'GET',undefined,ot);assert.equal(detail.status,200,JSON.stringify(detail.data));assert.equal(detail.data.displayedOrderRecorded,true);assert.equal(detail.data.questions[0].id,q.id);assert.equal(detail.data.questions[0].options[shownCorrect].selected,true);assert.equal(detail.data.questions[0].options[shownCorrect].correct,true);assert(detail.data.events.some(e=>e.action==='ANSWER_SAVED'&&e.previousDisplayChoice===(shownCorrect+1)%4&&e.displayChoice===shownCorrect));assert(detail.data.events.some(e=>e.action==='QUESTION_VIEWED'));assert(detail.data.enteredAt&&detail.data.submittedAt);}
  const files=reportRoom.incidents.find(x=>x.id===incident.data.id);assert(files,'Expected original incident in imported room');assert.equal(files.attachments.length,2);
  const evidence=await api(office,`/incidents/${incident.data.id}/attachment?index=1`,'GET',undefined,ot);
  assert.equal(Buffer.from(evidence.data.data,'base64').toString('utf8'),'minh chứng số hai');
  // Inspect actual PostgreSQL, not merely the API response.
  for(const url of [process.env.KHAO_THI_DATABASE_URL]){const db=new pg.Client({connectionString:url});await db.connect();try{const {rows}=await db.query('SELECT "base64", "byteLength" FROM "EvidenceFile"');assert(rows.some(r=>Buffer.from(r.base64,'base64').toString('utf8')==='minh chứng số hai'));assert(rows.every(r=>Buffer.from(r.base64,'base64').length===r.byteLength));}finally{await db.end();}}

  const lanDb=new pg.Client({connectionString:process.env.THI_DATABASE_URL});await lanDb.connect();
  try{const {rows}=await lanDb.query('SELECT value FROM "AppMeta" WHERE key=$1',['lan-multi-room-v1']);const archived=JSON.parse(rows[0].value).archived.find(a=>a.state.bundle.bundleId===package1.data.bundleId);assert(archived);const stored=archived.state.incidents.find(i=>i.id===incident.data.id);assert.equal(Buffer.from(stored.attachments[1].data,'base64').toString('utf8'),'minh chứng số hai');}finally{await lanDb.end();}
  assert.equal((await api(lan,'/chair/assign-package','POST',{bundleId:second.data.bundleId,roomCode:'M1'},ct)).status,200);
  assert.equal((await api(lan,'/room/start','POST',{},ct)).status,200);
  const livePreview=spawnSync(process.execPath,[...baseArgs,'--room=M1','--preview','--scenario=live'],{cwd:pgRoot,encoding:'utf8',env:{...process.env,LAN_ROOM_CODES:'M1,M2,M3,M4,M5'}});assert.equal(livePreview.status,0,livePreview.stderr);
  const beforeLive=(await api(lan,'/room','GET',undefined,ct)).data;assert.equal(beforeLive.students.filter(x=>x.status==='IN_PROGRESS').length,0);
  let suspendedCode=null,suspendedQuestion=null;
  if(true){
   const last=secondRoster.at(-1);suspendedCode=last[1];
   const login=await api(lan,'/auth','POST',{code:suspendedCode,pin:last[5]});assert.equal(login.status,200);const st=login.data.token;
   const a=await api(lan,'/student/attempt','GET',undefined,st);assert.equal(a.status,200);suspendedQuestion=a.data.questions[0].id;
   assert.equal((await api(lan,'/student/answer','POST',{questionId:suspendedQuestion,choice:0,expectedVersion:0},st)).status,200);
   const suspension={category:'Đình chỉ',message:'Đình chỉ do vi phạm quy chế thi',studentCode:suspendedCode};
   assert.notEqual((await api(lan,'/admin/incident','POST',suspension,ct)).status,200);
   const suspended=await api(lan,'/admin/incident','POST',{...suspension,confirm:`DISQUALIFY_${suspendedCode}`},ct);assert.equal(suspended.status,200,JSON.stringify(suspended.data));
   assert.equal((await api(lan,'/student/entry','GET',undefined,st)).status,403);assert.equal((await api(lan,'/student/answer','POST',{questionId:suspendedQuestion,choice:1,expectedVersion:1},st)).status,403);assert.equal((await api(lan,'/auth','POST',{code:suspendedCode,pin:last[5]})).status,403);
  }
  const liveFill=spawnSync(process.execPath,[...baseArgs,'--room=M1','--apply','--scenario=live','--confirm=SIMULATE_LAN_RESULTS'],{cwd:pgRoot,encoding:'utf8',env:{...process.env,LAN_ROOM_CODES:'M1,M2,M3,M4,M5'}});assert.equal(liveFill.status,0,liveFill.stderr);
  const during=(await api(lan,'/room','GET',undefined,ct)).data;assert(during.students.some(x=>x.status==='IN_PROGRESS'&&!x.online&&x.lastSeenAt));assert(during.summary.notConnected>0);
  assert.notEqual((await api(lan,'/admin/export-results','POST',{},ct)).status,200);
  const finalize=spawnSync(process.execPath,[...baseArgs,'--room=M1','--apply','--scenario=mixed','--confirm=SIMULATE_LAN_RESULTS'],{cwd:pgRoot,encoding:'utf8',env:{...process.env,LAN_ROOM_CODES:'M1,M2,M3,M4,M5'}});assert.equal(finalize.status,0,finalize.stderr);
  assert.equal((await api(lan,'/admin/close','POST',{confirm:'CLOSE_M1'},ct)).status,200);const secondResult=await api(lan,'/chair/export-result','POST',{bundleId:second.data.bundleId},ct);assert.equal(secondResult.status,200,JSON.stringify(secondResult.data));const secondBody={examFileBase64:secondResult.data.examFileBase64};
  const secondPreview=await api(office,'/results/import/preview','POST',secondBody,ot);assert.equal(secondPreview.status,200);assert.equal(secondPreview.data.roomId,c.rooms[1].id);assert(secondPreview.data.incidentDetails.some(i=>i.category==='Kết nối'));
  if(true){assert.equal((await api(office,'/results/import','POST',secondBody,ot)).status,200);const d=await api(office,`/reports/${c.id}/rooms/${c.rooms[1].id}/students/${suspendedCode}`,'GET',undefined,ot);assert.equal(d.status,200,JSON.stringify(d.data));assert.equal(d.data.status,'DISQUALIFIED');assert.equal(d.data.answered,0);assert(d.data.questions.find(q=>q.id===suspendedQuestion).options[0].selected);assert(d.data.events.some(e=>e.action==='STUDENT_DISQUALIFIED'));}

 }finally{await stopTestServersAndRemoveTemp(children,dir);}
});
