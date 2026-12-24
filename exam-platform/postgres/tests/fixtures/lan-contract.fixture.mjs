// Test-only template, copied by compatibility.test.mjs into a temporary tree.
import test from 'node:test';
import assert from 'node:assert/strict';
import {spawn,spawnSync} from 'node:child_process';
import {mkdtempSync,existsSync,readFileSync,writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {randomBytes} from 'node:crypto';
import {unseal} from '../khao-thi/secure.mjs';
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
  const officeProcess=start('khao-thi/compat-http-test.mjs',{KHAO_THI_PORT:String(op),KHAO_THI_DATA_DIR:join(dir,'office'),OFFICE_ADMIN_TOKEN:ot,EXAM_TRANSFER_KEY:k});
  const roomDir=join(dir,'lan');
  const lanProcess=start('thi/compat-http-test.mjs',{THI_PORT:String(lp),LAN_ROOM_CODES:'M1,M2,M3,M4,M5',THI_DATA_DIR:roomDir,ROOM_ADMIN_TOKEN:at,EXAM_TRANSFER_KEY:k});
  await Promise.all([ready(office,officeProcess),ready(lan,lanProcess)]);
  // Direct mock runtime has no Next export. It must fail closed and never grant API access.
  for(const [base,paths,gate] of [[office,['/dashboard','/subjects','/subject','/questions','/matrices','/campaigns','/papers','/rooms','/handoff','/results','/incidents','/help'],'id="auth-gate"'],[lan,['/admin','/monitor','/incident-actions','/incidents','/timeline','/results','/help','/student','/exam'],'id="role-gate"']]){
    for(const path of paths){const r=await fetch(base+path);assert.equal(r.status,503,path);assert.match((await r.json()).error,/Frontend React/);}
    assert.equal((await fetch(base+'/unknown-route')).status,404);
    assert.equal((await fetch(base+paths[0],{method:'POST'})).status,405);
    const head=await fetch(base+paths[0],{method:'HEAD'});assert.equal(head.status,503);assert.equal(await head.text(),'');
    assert.equal((await fetch(base+'/app.js')).status,404);
  }
  assert.equal((await api(office,'/state')).status,401);
  assert.equal((await api(lan,'/admin/status')).status,401);

  const seed=await api(office,'/demo/seed','POST',{},ot);assert.equal(seed.status,200);
  const data=(await api(office,'/state','GET',undefined,ot)).data;
  const c=data.campaigns.find(c=>c.id===seed.data.campaignId),room=c.rooms[0];
  // Wording uniqueness and archival are enforced server-side, including cross-subject duplicates.
  const sourceQ=data.questions[0],otherSubject=data.subjects.find(x=>x.id!==sourceQ.subjectId);
  const crossDuplicate=await api(office,'/questions','POST',{...sourceQ,subjectId:otherSubject.id,outcomeCode:otherSubject.outcomes[0].code,difficulty:6,choices:[...sourceQ.choices].reverse(),correctIndex:3-sourceQ.correctIndex},ot);
  assert.equal(crossDuplicate.status,409,JSON.stringify(crossDuplicate.data));
  const extraSubject=await api(office,'/subjects','POST',{code:'QA-ARCHIVE',name:'QA archive subject',outcomes:[{code:'C1',title:'QA'}]},ot);assert.equal(extraSubject.status,200,JSON.stringify(extraSubject.data));
  const extraQuestion=await api(office,'/questions','POST',{subjectId:extraSubject.data.id,outcomeCode:'C1',difficulty:2,stem:'QA archival standalone question '+k,choices:['Unique answer A','B','C','D'],correctIndex:0},ot);assert.equal(extraQuestion.status,200,JSON.stringify(extraQuestion.data));
  const scopeResponse=await fetch(office+'/api/questions/export.xlsx',{method:'POST',headers:{Authorization:`Bearer ${ot}`,'Content-Type':'application/json'},body:JSON.stringify({scope:[{subjectId:extraSubject.data.id,outcomeCode:'C1',difficulty:2}]})});assert.equal(scopeResponse.status,200);assert(unzipOffice(Buffer.from(await scopeResponse.arrayBuffer())).has('xl/worksheets/sheet1.xml'));
  assert.equal((await api(office,`/questions/${extraQuestion.data.id}`,'PATCH',{archive:true},ot)).status,200);
  assert.equal((await api(office,`/questions/${extraQuestion.data.id}`,'PATCH',{stem:'Do not modify archival history'},ot)).status,409);
  assert.equal((await api(office,`/subjects/${extraSubject.data.id}`,'PATCH',{archive:true},ot)).status,200);
  assert.equal((await api(office,'/questions','POST',{subjectId:extraSubject.data.id,outcomeCode:'C1',difficulty:2,stem:'Do not create in archived subject',choices:['A','B','C','D'],correctIndex:0},ot)).status,409);
  const archiveState=(await api(office,'/state','GET',undefined,ot)).data;assert(archiveState.subjects.find(x=>x.id===extraSubject.data.id).archivedAt);assert(archiveState.questions.find(x=>x.id===extraQuestion.data.id).archivedAt);
  // Calendar is separate from the exact subject schedules; existing fixture times stay unchanged.
  const calendarDay=ms=>new Date(ms+7*3600000).toISOString().slice(0,10);
  const calendar={plannedStartDate:calendarDay(Math.min(...c.subjectExams.map(x=>Date.parse(x.plannedStart)))),plannedEndDate:calendarDay(Math.max(...c.subjectExams.map(x=>Date.parse(x.plannedStart)+x.durationMinutes*60000)))};
  const newCalendarBody={code:'CALENDAR-TEST',name:'Independent subject schedules',plannedStartDate:'2026-12-04',plannedEndDate:'2026-12-09',subjectIds:c.subjectIds,subjectExams:c.subjectIds.map((subjectId,i)=>({subjectId,plannedStart:i===0?'2026-12-05T08:00:00+07:00':'2026-12-08T13:30:00+07:00',durationMinutes:i===0?45:75}))};
  assert.equal((await api(office,'/campaigns','POST',{...newCalendarBody,plannedEndDate:'2026-12-06'},ot)).status,400);
  const createdCalendar=await api(office,'/campaigns','POST',newCalendarBody,ot);assert.equal(createdCalendar.status,200,JSON.stringify(createdCalendar.data));assert.deepEqual(createdCalendar.data.subjectExams.map(x=>x.durationMinutes),[45,75]);assert.equal(createdCalendar.data.plannedEndDate,'2026-12-09');
  // Regression: a saved draft can randomize from its immutable matrix without selecting the template again.
  const draftCampaign=createdCalendar.data,draftSubject=draftCampaign.subjectIds[0],draftTemplate=data.matrices.find(m=>m.rows.every(r=>r.subjectId===draftSubject));
  const draft=await api(office,'/papers','POST',{campaignId:draftCampaign.id,subjectId:draftSubject,templateId:draftTemplate.id,title:'Preview regression'},ot);assert.equal(draft.status,200,JSON.stringify(draft.data));
  const draftPreview=await api(office,'/papers/preview','POST',{campaignId:draftCampaign.id,subjectId:draftSubject,paperId:draft.data.id},ot);assert.equal(draftPreview.status,200,JSON.stringify(draftPreview.data));assert.deepEqual(draftPreview.data.matrix,draft.data.matrix);assert.equal(draftPreview.data.templateId,draftTemplate.id);
  assert.equal((await api(office,'/papers/preview','POST',{campaignId:c.id,subjectId:draftSubject,paperId:draft.data.id},ot)).status,409);
  assert.equal((await api(office,'/papers/preview','POST',{campaignId:draftCampaign.id,subjectId:draftCampaign.subjectIds[1],paperId:draft.data.id},ot)).status,409);
  // Explicit template and preview paths also work on a fresh draft.
  const templatePreview=await api(office,'/papers/preview','POST',{campaignId:draftCampaign.id,subjectId:draftSubject,templateId:draftTemplate.id},ot);assert.equal(templatePreview.status,200);assert.deepEqual(templatePreview.data.matrix,draft.data.matrix);
  // A truly unfinished second subject remains editable after publishing the first subject.
  const draftPath=`/campaigns/${draftCampaign.id}`;
  const third=await api(office,'/subjects','POST',{code:'QA-THIRD',name:'Third subject',outcomes:[{code:'C1',title:'Third outcome'}]},ot);assert.equal(third.status,200);
  const thirdId=third.data.id;
  for(let i=0;i<5;i++){const q=await api(office,'/questions','POST',{subjectId:thirdId,outcomeCode:'C1',difficulty:1,stem:`Third subject regression ${i} ${k}`,choices:['A','B','C','D'],correctIndex:i%4},ot);assert.equal(q.status,200,JSON.stringify(q.data));}
  const thirdMatrix=await api(office,'/matrices','POST',{code:'QA-THIRD-MATRIX',name:'Third matrix',minCriterion:5,rows:[{subjectId:thirdId,outcomeCode:'C1',difficulty:1,count:5}]},ot);assert.equal(thirdMatrix.status,200,JSON.stringify(thirdMatrix.data));
  const expanded=await api(office,draftPath,'PATCH',{subjectExams:[...draftCampaign.subjectExams,{subjectId:thirdId,plannedStart:'2026-12-09T08:00:00+07:00',durationMinutes:45}]},ot);assert.equal(expanded.status,200,JSON.stringify(expanded.data));Object.assign(draftCampaign,expanded.data);
  const dStudents=[{code:'QA-SV1',name:'QA Student',className:'QA'}],dProctors=[{code:'QA-GT1',name:'QA Proctor One'},{code:'QA-GT2',name:'QA Proctor Two'}];
  assert.equal((await api(office,draftPath+'/students','POST',{students:dStudents},ot)).status,200);
  assert.equal((await api(office,draftPath+'/proctors','POST',{proctors:dProctors},ot)).status,200);
  assert.equal((await api(office,`/papers/${draft.data.id}/lock`,'POST',{},ot)).status,200);
  const allocatedA=await api(office,draftPath+'/rooms/auto','POST',{subjectId:draftSubject,count:1,physicalCodes:['QA-LAB']},ot);assert.equal(allocatedA.status,200,JSON.stringify(allocatedA.data));
  const firstRoom=allocatedA.data.rooms[0];
  const exportA=await api(office,`/export/${draftCampaign.id}/${firstRoom.id}`,'POST',{},ot);assert.equal(exportA.status,200,JSON.stringify(exportA.data));
  for(const [kind,people] of [['students',dStudents],['proctors',dProctors]]){
    const same=await api(office,draftPath+'/'+kind,'POST',{[kind]:[...people].reverse()},ot);assert.equal(same.status,200,JSON.stringify(same.data));assert.equal(same.data.reused,true);
    const changed=await api(office,draftPath+'/'+kind,'POST',{[kind]:people.map((p,i)=>i===0?{...p,name:'Changed Person'}:p)},ot);assert.equal(changed.status,409,JSON.stringify(changed.data));
    const added=await api(office,draftPath+'/'+kind,'POST',{[kind]:[...people,{code:'QA-NEW',name:'New Person'}]},ot);assert.equal(added.status,409,JSON.stringify(added.data));
  }
  const secondSubject=draftCampaign.subjectIds[1],secondTemplate=data.matrices.find(m=>m.rows.every(r=>r.subjectId===secondSubject));
  const previewB=await api(office,'/papers/preview','POST',{campaignId:draftCampaign.id,subjectId:secondSubject,templateId:secondTemplate.id},ot);assert.equal(previewB.status,200,JSON.stringify(previewB.data));
  const draftB=await api(office,'/papers','POST',{campaignId:draftCampaign.id,subjectId:secondSubject,templateId:secondTemplate.id,title:'Second subject after export'},ot);assert.equal(draftB.status,200,JSON.stringify(draftB.data));
  assert.equal((await api(office,`/papers/${draftB.data.id}`,'PATCH',{title:'Second subject updated'},ot)).status,200);
  assert.equal((await api(office,`/papers/${draft.data.id}`,'PATCH',{title:'Published must not change'},ot)).status,409);
  const allocatedB=await api(office,draftPath+'/rooms/auto','POST',{subjectId:secondSubject,count:1,physicalCodes:['QA-LAB']},ot);assert.equal(allocatedB.status,200,JSON.stringify(allocatedB.data));
  const clashSchedule=draftCampaign.subjectExams.map(x=>x.subjectId===secondSubject?{...x,plannedStart:draftCampaign.subjectExams[0].plannedStart}:x);
  assert.equal((await api(office,draftPath,'PATCH',{subjectExams:clashSchedule},ot)).status,409,'New conflicting schedule must not be stored');
  const equivalentSchedule=draftCampaign.subjectExams.map(x=>x.subjectId===draftSubject?{...x,plannedStart:new Date(x.plannedStart).toISOString()}:x);
  const equivalentEdit=await api(office,draftPath,'PATCH',{subjectExams:equivalentSchedule},ot);assert.equal(equivalentEdit.status,200,JSON.stringify(equivalentEdit.data));assert.deepEqual(equivalentEdit.data.subjectExams,draftCampaign.subjectExams);
  const exportAAgain=await api(office,`/export/${draftCampaign.id}/${firstRoom.id}`,'POST',{},ot);assert.equal(exportAAgain.status,200);assert.deepEqual(exportAAgain.data.envelope,exportA.data.envelope);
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
  const from=group[0].proctorCodes[0],to=invalid.proctorCodes[0],swapPath=`/campaigns/${c.id}/rooms/${group[0].id}`;
  const swapped=await api(office,swapPath,'PATCH',{swapProctors:{otherRoomId:invalid.id,fromCode:from,toCode:to}},ot);assert.equal(swapped.status,200,JSON.stringify(swapped.data));assert(swapped.data.room.proctorCodes.includes(to));assert(swapped.data.other.proctorCodes.includes(from));
  const restoredSwap=await api(office,swapPath,'PATCH',{swapProctors:{otherRoomId:invalid.id,fromCode:to,toCode:from}},ot);assert.equal(restoredSwap.status,200,JSON.stringify(restoredSwap.data));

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
  // Partial export freezes only the exported/locked subject and shared roster, not the other subject.
  const otherSubjectId=other.subjectId||data.papers.find(p=>p.id===other.paperId)?.subjectId;
  assert(otherSubjectId&&otherSubjectId!==sid);
  const partialSchedule=c.subjectExams.map(x=>x.subjectId===otherSubjectId?{...x,durationMinutes:x.durationMinutes+1}:x);
  const partialEdit=await api(office,`/campaigns/${c.id}`,'PATCH',{subjectExams:partialSchedule},ot);assert.equal(partialEdit.status,200,JSON.stringify(partialEdit.data));
  assert.deepEqual(partialEdit.data.subjectExams.find(x=>x.subjectId===sid),c.subjectExams.find(x=>x.subjectId===sid));
  assert.equal((await api(office,`/campaigns/${c.id}`,'PATCH',{subjectExams:c.subjectExams},ot)).status,200);
  assert.equal((await api(office,`/campaigns/${c.id}`,'PATCH',{subjectExams:changedLockedSchedule},ot)).status,409);
  const otherPath=`/campaigns/${c.id}/rooms/${other.id}`;
  assert.equal((await api(office,otherPath,'PATCH',{physicalCode:'QA-PARTIAL-EXPORT'},ot)).status,200);
  assert.equal((await api(office,otherPath,'PATCH',{physicalCode:other.physicalCode},ot)).status,200);
  const otherSubjectRecord=data.subjects.find(x=>x.id===otherSubjectId);
  assert.equal((await api(office,`/subjects/${otherSubjectId}`,'PATCH',{name:otherSubjectRecord.name},ot)).status,200);
  assert.equal((await api(office,`/subjects/${sid}`,'PATCH',{name:'Cannot mutate published subject'},ot)).status,409);
  assert.equal((await api(office,`/campaigns/${c.id}/students`,'POST',{students:c.students.map((p,i)=>i===0?{...p,name:'Different Student'}:p)},ot)).status,409);
  const finishAndExport=async(paper,room,sid)=>{
    const lock=await api(office,`/papers/${paper.id}/lock`,'POST',{},ot);assert.equal(lock.status,200,JSON.stringify(lock.data));
    const roomLock=await api(office,`${draftPath}/rooms/${room.id}/lock`,'POST',{},ot);assert.equal(roomLock.status,200,JSON.stringify(roomLock.data));
    const pins=await fetch(`${office}/api${draftPath}/rooms/${room.id}/pins.xlsx`,{method:'POST',headers:{Authorization:`Bearer ${ot}`}});assert.equal(pins.status,200,await (pins.ok?Promise.resolve(''):pins.text()));
    const path=`/export/${draftCampaign.id}/${room.id}`,preview=await api(office,path+'/preview','GET',undefined,ot);assert.equal(preview.status,200,JSON.stringify(preview.data));assert.equal(preview.data.campaign.subjectId,sid);
    const result=await api(office,path,'POST',{},ot);assert.equal(result.status,200,JSON.stringify(result.data));assert.equal(result.data.reexport,false);return result.data;
  };
  const exportB=await finishAndExport(draftB.data,allocatedB.data.rooms[0],secondSubject);
  const draftC=await api(office,'/papers','POST',{campaignId:draftCampaign.id,subjectId:thirdId,templateId:thirdMatrix.data.id,title:'Third subject after A and B'},ot);assert.equal(draftC.status,200,JSON.stringify(draftC.data));
  const allocatedC=await api(office,draftPath+'/rooms/auto','POST',{subjectId:thirdId,count:1,physicalCodes:['QA-LAB']},ot);assert.equal(allocatedC.status,200,JSON.stringify(allocatedC.data));
  const exportC=await finishAndExport(draftC.data,allocatedC.data.rooms[0],thirdId);
  assert.equal(new Set([exportA.data.bundleId,exportB.bundleId,exportC.bundleId]).size,3);
  const oldKey=process.env.EXAM_TRANSFER_KEY;try{process.env.EXAM_TRANSFER_KEY=k;const a=unseal('exam-package',exportA.data.envelope),b=unseal('exam-package',exportB.envelope),thirdPackage=unseal('exam-package',exportC.envelope);assert.deepEqual(a.students,b.students);assert.deepEqual(a.students,thirdPackage.students);assert.deepEqual([a.campaign.subjectId,b.campaign.subjectId,thirdPackage.campaign.subjectId],[draftSubject,secondSubject,thirdId]);}finally{if(oldKey===undefined)delete process.env.EXAM_TRANSFER_KEY;else process.env.EXAM_TRANSFER_KEY=oldKey;}
  const finalCampaign=(await api(office,'/state','GET',undefined,ot)).data.campaigns.find(x=>x.id===draftCampaign.id);assert.equal(finalCampaign.rooms.filter(r=>r.exports.length===1).length,3);
  const exportBAgain=await api(office,`/export/${draftCampaign.id}/${allocatedB.data.rooms[0].id}`,'POST',{},ot);assert.equal(exportBAgain.status,200);assert.deepEqual(exportBAgain.data.envelope,exportB.envelope);
  const reexportPath=`/export/${c.id}/${room.id}`;
  const repeatedPreview=await api(office,reexportPath+'/preview','GET',undefined,ot);assert.equal(repeatedPreview.status,200);assert.equal(repeatedPreview.data.reexport,true);
  assert.equal((await api(office,reexportPath,'POST',{})).status,401);
  const repeated=await api(office,reexportPath,'POST',{},ot);assert.equal(repeated.status,200,JSON.stringify(repeated.data));assert.equal(repeated.data.reexport,true);assert.equal(repeated.data.bundleId,package1.data.bundleId);assert.deepEqual(repeated.data.envelope,package1.data.envelope);
  const exportedRoom=(await api(office,'/state','GET',undefined,ot)).data.campaigns.find(x=>x.id===c.id).rooms.find(x=>x.id===room.id);assert.equal(exportedRoom.exports.length,1);assert.equal(exportedRoom.exports[0].bundleId,package1.data.bundleId);assert(!Object.hasOwn(exportedRoom.exports[0],'packageEnvelope'));
  // In the isolated mock-Prisma run, remove the new snapshot to exercise pre-patch records.
  const mockFile=join(dir,'office','mock.json');
  if(existsSync(mockFile)){
    const snapshot=JSON.parse(readFileSync(mockFile,'utf8'));const record=snapshot.ExamRoom.find(x=>x.id===room.id);const payload=JSON.parse(record.data);delete payload.exports[0].packageEnvelope;record.data=JSON.stringify(payload);writeFileSync(mockFile,JSON.stringify(snapshot));
  const rebuilt=await api(office,reexportPath,'POST',{},ot);assert.equal(rebuilt.status,200,JSON.stringify(rebuilt.data));assert.equal(rebuilt.data.bundleId,package1.data.bundleId);
  const originalKey=process.env.EXAM_TRANSFER_KEY;try{process.env.EXAM_TRANSFER_KEY=k;assert.deepEqual(unseal('exam-package',rebuilt.data.envelope),unseal('exam-package',package1.data.envelope));}finally{if(originalKey===undefined)delete process.env.EXAM_TRANSFER_KEY;else process.env.EXAM_TRANSFER_KEY=originalKey;}
  const rebuiltAgain=await api(office,reexportPath,'POST',{},ot);assert.deepEqual(rebuiltAgain.data.envelope,rebuilt.data.envelope);
  }


  const handoff=await api(office,`/campaigns/${c.id}/handoff-key`,'POST',{},ot);assert.equal(handoff.status,200,JSON.stringify(handoff.data));
  const adminToken=(await api(lan,'/auth','POST',{role:'ADMIN',code:'ADMIN',pin:at})).data.token;
  const reg=await api(lan,'/admin/register-campaign','POST',handoff.data.envelope,adminToken);assert.equal(reg.status,200,JSON.stringify(reg.data));
  const chairAuth=await api(lan,'/auth','POST',{role:'CHAIR',code:reg.data.chair.code,pin:reg.data.chair.pin});assert.equal(chairAuth.status,200);const ct=chairAuth.data.token;
  const wrap=envelope=>({packages:[{format:'json',content:envelope}]});
  assert.equal((await api(lan,'/chair/import-batch','POST',wrap(package1.data.envelope),adminToken)).status,403);
  const preview=await api(lan,'/chair/package-batch-preview','POST',wrap(package1.data.envelope),ct);assert.equal(preview.status,200,JSON.stringify(preview.data));assert.equal(preview.data.packages[0].studentCount,roster.length);
  assert.equal((await api(lan,'/chair/overview','GET',undefined,ct)).data.pendingPackages.length,0,'preview must not import package');
  const imported=await api(lan,'/chair/import-batch','POST',wrap(repeated.data.envelope),ct);assert.equal(imported.status,200,JSON.stringify(imported.data));
  const assign=await api(lan,'/chair/assign-package','POST',{bundleId:repeated.data.bundleId,roomCode:'M1'},ct);assert.equal(assign.status,200,JSON.stringify(assign.data));
  let secondRoster=[];if(process.env.EXAM_PG_COMPAT==='YES'){const pins2=await fetch(`${office}/api/campaigns/${c.id}/rooms/${c.rooms[1].id}/pins.xlsx`,{method:'POST',headers:{Authorization:`Bearer ${ot}`}});assert.equal(pins2.status,200,await (pins2.ok?Promise.resolve(''):pins2.text()));secondRoster=readRoomPinsWorkbook(Buffer.from(await pins2.arrayBuffer()));}
  const second=await api(office,`/export/${c.id}/${c.rooms[1].id}`,'POST',{},ot);assert.equal(second.status,200);
  assert.equal((await api(lan,'/chair/import-batch','POST',wrap(second.data.envelope),ct)).status,200);assert.equal((await api(lan,'/chair/assign-package','POST',{bundleId:second.data.bundleId,roomCode:'M1'},ct)).status,409,'cannot overwrite an active room');
  const student=roster[0];
  let auth=await api(lan,'/auth','POST',{code:student[1],pin:student[5]});assert.equal(auth.status,200);const token=auth.data.token;
  assert.match(auth.data.name||'',/./,'login returns student name');
  const duplicate=await api(lan,'/auth','POST',{code:student[1],pin:student[5]});assert.equal(duplicate.status,409,'second login rejected');
  const begin=await api(lan,'/room/start','POST',{},ct);assert.equal(begin.status,200);
  if(process.env.EXAM_PG_COMPAT==='YES'){const entry=await api(lan,'/student/entry','GET',undefined,token);assert.equal(entry.status,200);assert.equal(entry.data.startedAt,begin.data.startedAt);assert(!entry.data.questions);}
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
  if(process.env.EXAM_PG_COMPAT==='YES'){assert.equal((await api(lan,'/student/navigate','POST',{questionId:q.id},token)).status,200);assert.equal((await api(lan,'/student/answer','POST',{questionId:q.id,choice:(shownCorrect+1)%4,expectedVersion:1},token)).status,200);assert.equal((await api(lan,'/student/answer','POST',{questionId:q.id,choice:shownCorrect,expectedVersion:2},token)).status,200);}
  assert.equal((await api(lan,'/student/heartbeat','POST',{visibility:'visible'},token)).status,200);
  assert.equal((await api(lan,'/student/heartbeat','POST',{visibility:'blurred'},token)).status,200);
  const monitor=await api(lan,'/room','GET',undefined,ct);assert.equal(monitor.status,200);
  assert(monitor.data.students.find(s=>s.code===student[1]).visibilityChanges>=1);
  const incident=await api(lan,'/admin/incident','POST',{category:'Thiết bị',message:'Bàn phím phòng thi cần thay',studentCode:student[1],attachments:[{name:'test.txt',mime:'text/plain',data:Buffer.from('biên bản số một').toString('base64')},{name:'log.txt',mime:'text/plain',data:Buffer.from('minh chứng số hai').toString('base64')}]},ct);
  assert.equal(incident.status,200,JSON.stringify(incident.data));
  const incidentDetail=await api(lan,`/incidents/${incident.data.id}`,'GET',undefined,ct);assert.equal(incidentDetail.data.attachments.length,2);
  if(process.env.EXAM_PG_COMPAT==='YES'){assert.equal(incidentDetail.data.status,'ACKNOWLEDGED');const own=await api(lan,'/student/incidents','GET',undefined,token);assert(own.data.incidents.some(i=>i.id===incident.data.id));assert.equal((await api(lan,'/incidents/status','POST',{incidentId:incident.data.id,status:'RESOLVED',resolution:'Đã thay bàn phím thành công'},ct)).status,200);const self=await api(lan,'/student/incidents','POST',{category:'Thiết bị',message:'Kiểm thử sự cố sinh viên'},token);assert.equal(self.data.status,'NEW');}
  const beforeExtend=(await api(lan,'/student/attempt','GET',undefined,token)).data.deadline;
  const decision=await api(lan,'/admin/incident','POST',{category:'Mạng',message:'Mất mạng cần cộng giờ',studentCode:student[1],decision:'extend',minutes:3},ct);assert.equal(decision.status,200,JSON.stringify(decision.data));assert.equal(decision.data.status,'RESOLVED');
  assert.equal(Date.parse((await api(lan,'/student/attempt','GET',undefined,token)).data.deadline)-Date.parse(beforeExtend),180000);
  const blocked=await api(lan,'/admin/close','POST',{confirm:`CLOSE_M1`,force:true,reason:'Kiểm thử đóng sớm khi còn sinh viên đang làm bài'},ct);assert.equal(blocked.status,409);
  const submitted=await api(lan,'/student/submit','POST',{},token);assert.equal(submitted.status,200);assert.equal(submitted.data.result.correct,1);assert.equal(submitted.data.result.answered,1);assert(!Object.hasOwn(submitted.data,'questions'));
  const repeatedSubmit=await api(lan,'/student/submit','POST',{},token);assert.equal(repeatedSubmit.status,200);assert.deepEqual(repeatedSubmit.data,submitted.data);
  const finishedEntry=await api(lan,'/student/entry','GET',undefined,token);assert.deepEqual(finishedEntry.data.result,submitted.data.result);assert(!Object.hasOwn(finishedEntry.data,'questions'));
  const afterSubmitRefresh=await api(lan,'/auth/refresh','POST',{refreshToken:auth.data.refreshToken});assert.equal(afterSubmitRefresh.status,200);
  assert.deepEqual((await api(lan,'/student/submit','POST',{},afterSubmitRefresh.data.token)).data,submitted.data);
  assert.equal((await api(lan,'/me','GET',undefined,afterSubmitRefresh.data.token)).status,200);
  assert.equal((await api(lan,'/auth/logout','POST',{},afterSubmitRefresh.data.token)).status,200);
  assert.equal((await api(lan,'/student/submit','POST',{},afterSubmitRefresh.data.token)).status,403);

  const script=resolve(root,'postgres/simulate-lan.mjs');
  const baseArgs=[script];
  const sample=spawnSync(process.execPath,[...baseArgs,'--preview'],{cwd:root,encoding:'utf8',env:{...process.env,THI_DATA_DIR:roomDir}});assert.equal(sample.status,0,sample.stderr);assert(sample.stdout.includes('PREVIEW'));
  const denied=spawnSync(process.execPath,[...baseArgs,'--apply'],{cwd:root,encoding:'utf8',env:{...process.env,THI_DATA_DIR:roomDir}});assert.notEqual(denied.status,0,'script needs explicit confirmation');
  const fill=spawnSync(process.execPath,[...baseArgs,'--apply','--confirm=SIMULATE_LAN_RESULTS'],{cwd:root,encoding:'utf8',env:{...process.env,THI_DATA_DIR:roomDir}});assert.equal(fill.status,0,fill.stderr);
  const closed=await api(lan,'/admin/close','POST',{confirm:'CLOSE_M1'},ct);assert.equal(closed.status,200,JSON.stringify(closed.data));
  const results=await api(lan,'/chair/export-result','POST',{bundleId:package1.data.bundleId},ct);assert.equal(results.status,200,JSON.stringify(results.data));
  const resultBody={examFileBase64:results.data.examFileBase64};
  const importedResults=await api(office,'/results/import','POST',resultBody,ot);assert.equal(importedResults.status,200,JSON.stringify(importedResults.data));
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
  if(process.env.EXAM_PG_COMPAT==='YES'){const path=`/reports/${c.id}/rooms/${room.id}/students/${student[1]}`;assert.equal((await api(office,path)).status,401);const detail=await api(office,path,'GET',undefined,ot);assert.equal(detail.status,200,JSON.stringify(detail.data));assert.equal(detail.data.displayedOrderRecorded,true);assert.equal(detail.data.questions[0].id,q.id);assert.equal(detail.data.questions[0].options[shownCorrect].selected,true);assert.equal(detail.data.questions[0].options[shownCorrect].correct,true);assert(detail.data.events.some(e=>e.action==='ANSWER_SAVED'&&e.previousDisplayChoice===(shownCorrect+1)%4&&e.displayChoice===shownCorrect));assert(detail.data.events.some(e=>e.action==='QUESTION_VIEWED'));assert(detail.data.enteredAt&&detail.data.submittedAt);}
  const files=reportRoom.incidents.find(x=>x.id===incident.data.id);assert(files,'Expected original incident in imported room');assert.equal(files.attachments.length,2);
  const evidence=await api(office,`/incidents/${incident.data.id}/attachment?index=1`,'GET',undefined,ot);
  assert.equal(Buffer.from(evidence.data.data,'base64').toString('utf8'),'minh chứng số hai');
  assert.equal((await api(lan,'/chair/receipt','POST',importedResults.data.receipt,ct)).status,200);
  assert.equal((await api(lan,'/chair/assign-package','POST',{bundleId:second.data.bundleId,roomCode:'M1'},ct)).status,200);
  assert.equal((await api(lan,'/room/start','POST',{},ct)).status,200);
  const livePreview=spawnSync(process.execPath,[...baseArgs,'--preview','--scenario=live'],{cwd:root,encoding:'utf8',env:{...process.env,THI_DATA_DIR:roomDir}});assert.equal(livePreview.status,0,livePreview.stderr);
  const beforeLive=(await api(lan,'/room','GET',undefined,ct)).data;assert.equal(beforeLive.students.filter(x=>x.status==='IN_PROGRESS').length,0);
  let suspendedCode=null,suspendedQuestion=null;
  if(process.env.EXAM_PG_COMPAT==='YES'){
   const last=secondRoster.at(-1);suspendedCode=last[1];
   const login=await api(lan,'/auth','POST',{code:suspendedCode,pin:last[5]});assert.equal(login.status,200);const st=login.data.token;
   const a=await api(lan,'/student/attempt','GET',undefined,st);assert.equal(a.status,200);suspendedQuestion=a.data.questions[0].id;
   assert.equal((await api(lan,'/student/answer','POST',{questionId:suspendedQuestion,choice:0,expectedVersion:0},st)).status,200);
   const suspension={category:'Đình chỉ',message:'Đình chỉ do vi phạm quy chế thi',studentCode:suspendedCode};
   assert.notEqual((await api(lan,'/admin/incident','POST',suspension,ct)).status,200);
   const suspended=await api(lan,'/admin/incident','POST',{...suspension,confirm:`DISQUALIFY_${suspendedCode}`},ct);assert.equal(suspended.status,200,JSON.stringify(suspended.data));
   assert.equal((await api(lan,'/student/entry','GET',undefined,st)).status,403);assert.equal((await api(lan,'/student/answer','POST',{questionId:suspendedQuestion,choice:1,expectedVersion:1},st)).status,403);assert.equal((await api(lan,'/auth','POST',{code:suspendedCode,pin:last[5]})).status,403);
  }
  const liveFill=spawnSync(process.execPath,[...baseArgs,'--apply','--scenario=live','--confirm=SIMULATE_LAN_RESULTS'],{cwd:root,encoding:'utf8',env:{...process.env,THI_DATA_DIR:roomDir}});assert.equal(liveFill.status,0,liveFill.stderr);
  const during=(await api(lan,'/room','GET',undefined,ct)).data;assert(during.students.some(x=>x.status==='IN_PROGRESS'&&!x.online&&x.lastSeenAt));assert(during.summary.notConnected>0);
  assert.notEqual((await api(lan,'/admin/export-results','POST',{},ct)).status,200);
  const finalize=spawnSync(process.execPath,[...baseArgs,'--apply','--scenario=mixed','--confirm=SIMULATE_LAN_RESULTS'],{cwd:root,encoding:'utf8',env:{...process.env,THI_DATA_DIR:roomDir}});assert.equal(finalize.status,0,finalize.stderr);
  assert.equal((await api(lan,'/admin/close','POST',{confirm:'CLOSE_M1'},ct)).status,200);const secondResult=await api(lan,'/chair/export-result','POST',{bundleId:second.data.bundleId},ct);assert.equal(secondResult.status,200,JSON.stringify(secondResult.data));const secondBody={examFileBase64:secondResult.data.examFileBase64};
  const secondPreview=await api(office,'/results/import/preview','POST',secondBody,ot);assert.equal(secondPreview.status,200);assert.equal(secondPreview.data.roomId,c.rooms[1].id);assert(secondPreview.data.incidentDetails.some(i=>i.category==='Kết nối'));
  if(process.env.EXAM_PG_COMPAT==='YES'){assert.equal((await api(office,'/results/import','POST',secondBody,ot)).status,200);const d=await api(office,`/reports/${c.id}/rooms/${c.rooms[1].id}/students/${suspendedCode}`,'GET',undefined,ot);assert.equal(d.status,200,JSON.stringify(d.data));assert.equal(d.data.status,'DISQUALIFIED');assert.equal(d.data.answered,0);assert(d.data.questions.find(q=>q.id===suspendedQuestion).options[0].selected);assert(d.data.events.some(e=>e.action==='STUDENT_DISQUALIFIED'));}

 }finally{await stopTestServersAndRemoveTemp(children,dir);}
});
