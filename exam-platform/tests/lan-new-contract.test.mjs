import test from 'node:test';
import assert from 'node:assert/strict';
import {spawn,spawnSync} from 'node:child_process';
import {mkdtempSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {randomBytes} from 'node:crypto';
import net from 'node:net';
import {stopTestServersAndRemoveTemp} from './process-cleanup.mjs';
import {unzipOffice} from '../shared/office-xlsx.mjs';
import {readRoomPinsWorkbook} from '../khao-thi/subject-xlsx.mjs';
const root=resolve(import.meta.dirname,'..'),secret=()=>randomBytes(48).toString('hex');
async function freePort(){const s=net.createServer();await new Promise(r=>s.listen(0,'127.0.0.1',r));const n=s.address().port;await new Promise(r=>s.close(r));return n;}
async function ready(base,p){for(let i=0;i<130;i++){if(p.exitCode!==null)throw Error('Server exited');try{if((await fetch(base+'/api/health')).ok)return;}catch{}await new Promise(r=>setTimeout(r,40));}throw Error('Server startup timeout');}
async function api(base,path,method='GET',body,token){const r=await fetch(`${base}/api${path}`,{method,headers:{...(token?{Authorization:`Bearer ${token}`}:{}) ,...(body!==undefined?{'Content-Type':'application/json'}:{})},body:body===undefined?undefined:JSON.stringify(body)});return {status:r.status,data:await r.json()};}
test('One LAN package, explicit preview, single login, marked questions, shuffled answer grading, incident files and safe early close', {timeout:60_000},async()=>{
 const dir=mkdtempSync(join(tmpdir(),'lan-new-contract-')),op=await freePort(),lp=await freePort(),k=secret(),ot=secret(),at=secret();
 const office=`http://127.0.0.1:${op}`,lan=`http://127.0.0.1:${lp}`,children=[];
 const start=(file,env)=>{const p=spawn(process.execPath,[resolve(root,file)],{cwd:root,env:{...process.env,...env},stdio:'ignore'});children.push(p);return p;};
 try{
  const officeProcess=start('khao-thi/server.mjs',{KHAO_THI_PORT:String(op),KHAO_THI_DATA_DIR:join(dir,'office'),OFFICE_ADMIN_TOKEN:ot,EXAM_TRANSFER_KEY:k});
  const roomDir=join(dir,'lan');
  const lanProcess=start('thi/server.mjs',{THI_PORT:String(lp),THI_DATA_DIR:roomDir,ROOM_ADMIN_TOKEN:at,EXAM_TRANSFER_KEY:k});
  await Promise.all([ready(office,officeProcess),ready(lan,lanProcess)]);
  const seed=await api(office,'/demo/seed','POST',{},ot);assert.equal(seed.status,200);
  const data=(await api(office,'/state','GET',undefined,ot)).data;
  const c=data.campaigns.find(c=>c.id===seed.data.campaignId),room=c.rooms[0];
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
  const pins=await fetch(`${office}/api/campaigns/${c.id}/rooms/${room.id}/pins.xlsx`,{method:'POST',headers:{Authorization:`Bearer ${ot}`}});assert.equal(pins.status,200);
  const xlsx=Buffer.from(await pins.arrayBuffer());
  const xml=unzipOffice(xlsx).get('xl/worksheets/sheet1.xml');
  assert(xml.indexOf('Mã kỳ thi')<xml.indexOf('Môn thi')&&xml.indexOf('Môn thi')<xml.indexOf('Phòng thi'));
  const roster=readRoomPinsWorkbook(xlsx);assert(roster.length>1);
  const package1=await api(office,`/export/${c.id}/${room.id}`,'POST',{},ot);assert.equal(package1.status,200);
  const preview=await api(lan,'/admin/package-preview','POST',package1.data.envelope,at);assert.equal(preview.status,200);assert.equal(preview.data.studentCount,roster.length);
  assert.equal((await api(lan,'/admin/status','GET',undefined,at)).data.hasBundle,false,'preview must not import package');
  const imported=await api(lan,'/admin/import','POST',package1.data.envelope,at);assert.equal(imported.status,200);
  const second=await api(office,`/export/${c.id}/${c.rooms[1].id}`,'POST',{},ot);assert.equal(second.status,200);
  assert.equal((await api(lan,'/admin/import','POST',second.data.envelope,at)).status,409,'only one active bundle');
  const student=roster[0];
  let auth=await api(lan,'/auth','POST',{code:student[1],pin:student[5]});assert.equal(auth.status,200);const token=auth.data.token;
  assert.match(auth.data.name||'',/./,'login returns student name');
  const duplicate=await api(lan,'/auth','POST',{code:student[1],pin:student[5]});assert.equal(duplicate.status,409,'second login rejected');
  const begin=await api(lan,'/room/start','POST',{},at);assert.equal(begin.status,200);
  const attempt=await api(lan,'/student/attempt','GET',undefined,token);assert.equal(attempt.status,200);
  const q=attempt.data.questions[0],original=data.questions.find(x=>x.id===q.id);
  assert(original,'source question must exist');
  const shownCorrect=q.choices.indexOf(original.choices[original.correctIndex]);assert(shownCorrect>=0);
  assert.equal((await api(lan,'/student/mark','POST',{questionId:q.id,marked:true},token)).status,200);
  assert((await api(lan,'/student/attempt','GET',undefined,token)).data.marked.includes(q.id));
  assert.equal((await api(lan,'/student/answer','POST',{questionId:q.id,choice:shownCorrect},token)).status,200);
  assert.equal((await api(lan,'/student/attempt','GET',undefined,token)).data.answers[q.id],shownCorrect);
  assert.equal((await api(lan,'/student/heartbeat','POST',{visibility:'visible'},token)).status,200);
  assert.equal((await api(lan,'/student/heartbeat','POST',{visibility:'blurred'},token)).status,200);
  const monitor=await api(lan,'/room','GET',undefined,at);assert.equal(monitor.status,200);
  assert(monitor.data.students.find(s=>s.code===student[1]).visibilityChanges>=1);
  const incident=await api(lan,'/admin/incident','POST',{category:'Thiết bị',message:'Bàn phím phòng thi cần thay',studentCode:student[1],attachments:[{name:'test.txt',mime:'text/plain',data:Buffer.from('biên bản số một').toString('base64')},{name:'log.txt',mime:'text/plain',data:Buffer.from('minh chứng số hai').toString('base64')}]},at);
  assert.equal(incident.status,200,JSON.stringify(incident.data));
  const incidentDetail=await api(lan,`/incidents/${incident.data.id}`,'GET',undefined,at);assert.equal(incidentDetail.data.attachments.length,2);
  const blocked=await api(lan,'/admin/close','POST',{confirm:`CLOSE_${room.code}`,force:true,reason:'Kiểm thử đóng sớm khi còn sinh viên đang làm bài'},at);assert.equal(blocked.status,409);
  assert.equal((await api(lan,'/student/submit','POST',{},token)).status,200);
  const script=resolve(root,'scripts/simulate-lan-submissions.mjs');
  const baseArgs=[script,`--data-dir=${roomDir}`];
  const sample=spawnSync(process.execPath,[...baseArgs,'--preview'],{cwd:root,encoding:'utf8'});assert.equal(sample.status,0,sample.stderr);assert(sample.stdout.includes('PREVIEW'));
  const denied=spawnSync(process.execPath,[...baseArgs,'--apply'],{cwd:root,encoding:'utf8'});assert.notEqual(denied.status,0,'script needs explicit confirmation');
  const fill=spawnSync(process.execPath,[...baseArgs,'--apply','--confirm=SIMULATE_LAN_RESULTS'],{cwd:root,encoding:'utf8'});assert.equal(fill.status,0,fill.stderr);
  const results=await api(lan,'/admin/export-results','POST',{},at);assert.equal(results.status,200,JSON.stringify(results.data));
  const importedResults=await api(office,'/results/import','POST',results.data.envelope,ot);assert.equal(importedResults.status,200,JSON.stringify(importedResults.data));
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
  const studentResult=reportRoom.results.find(r=>r.studentCode===student[1]);assert(studentResult&&studentResult.correct>=1,'answer in shuffled position still grades correctly');
  const files=reportRoom.incidents.find(x=>x.id===incident.data.id);assert(files,'Expected original incident in imported room');assert.equal(files.attachments.length,2);
  const evidence=await api(office,`/incidents/${incident.data.id}/attachment?index=1`,'GET',undefined,ot);
  assert.equal(Buffer.from(evidence.data.data,'base64').toString('utf8'),'minh chứng số hai');
  const close=await api(lan,'/admin/close','POST',{confirm:`CLOSE_${room.code}`},at);assert.equal(close.status,200,JSON.stringify(close.data));
  assert.equal((await api(lan,'/admin/import','POST',second.data.envelope,at)).status,200);
  assert.equal((await api(lan,'/room/start','POST',{},at)).status,200);
  const livePreview=spawnSync(process.execPath,[...baseArgs,'--preview','--scenario=live'],{cwd:root,encoding:'utf8'});assert.equal(livePreview.status,0,livePreview.stderr);
  const beforeLive=(await api(lan,'/room','GET',undefined,at)).data;assert.equal(beforeLive.students.filter(x=>x.status==='IN_PROGRESS').length,0);
  const liveFill=spawnSync(process.execPath,[...baseArgs,'--apply','--scenario=live','--confirm=SIMULATE_LAN_RESULTS'],{cwd:root,encoding:'utf8'});assert.equal(liveFill.status,0,liveFill.stderr);
  const during=(await api(lan,'/room','GET',undefined,at)).data;assert(during.students.some(x=>x.status==='IN_PROGRESS'&&!x.online&&x.lastSeenAt));assert(during.summary.notConnected>0);
  assert.notEqual((await api(lan,'/admin/export-results','POST',{},at)).status,200);
  const finalize=spawnSync(process.execPath,[...baseArgs,'--apply','--scenario=mixed','--confirm=SIMULATE_LAN_RESULTS'],{cwd:root,encoding:'utf8'});assert.equal(finalize.status,0,finalize.stderr);
  const secondResult=await api(lan,'/admin/export-results','POST',{},at);assert.equal(secondResult.status,200,JSON.stringify(secondResult.data));
  const secondPreview=await api(office,'/results/import/preview','POST',secondResult.data.envelope,ot);assert.equal(secondPreview.status,200);assert.equal(secondPreview.data.roomId,c.rooms[1].id);assert(secondPreview.data.incidentDetails.some(i=>i.category==='Kết nối'));

 }finally{await stopTestServersAndRemoveTemp(children,dir);}
});
