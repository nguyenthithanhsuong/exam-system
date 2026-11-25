import { stopTestServersAndRemoveTemp } from './process-cleanup.mjs';
import {pinHash} from '../thi/secure.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdtempSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {randomBytes} from 'node:crypto';
import {createServer} from 'node:net';
import {writeOfficeWorkbook} from '../khao-thi/subject-xlsx.mjs';
import {writeQuestionsWord} from '../khao-thi/office-word.mjs';
const root=resolve(import.meta.dirname,'..'),secret=()=>randomBytes(36).toString('hex');
async function port(){const s=createServer();await new Promise(r=>s.listen(0,'127.0.0.1',r));const p=s.address().port;await new Promise(r=>s.close(r));return p;}
async function ready(base,child){for(let i=0;i<100;i++){if(child.exitCode!==null)throw Error('Server exited unexpectedly');try{if((await fetch(base+'/api/health')).ok)return;}catch{}await new Promise(r=>setTimeout(r,40));}throw Error('Server start timeout');}
async function call(base,path,method='GET',body,token){const res=await fetch(base+'/api'+path,{method,headers:{...(token?{Authorization:`Bearer ${token}`}:{ }),...(body!==undefined?{'Content-Type':'application/json'}:{})},body:body!==undefined?JSON.stringify(body):undefined});return {status:res.status,result:await res.json()};}
test('two subjects, criterion threshold, room paper assignments, LAN live metrics and incident workflow', {timeout:60_000},async()=>{
 const folder=mkdtempSync(join(tmpdir(),'uhs-live-monitor-'));const officePort=await port(),lanPort=await port(),key=secret(),officeToken=secret(),adminToken=secret();
 const a=`http://127.0.0.1:${officePort}`,b=`http://127.0.0.1:${lanPort}`,ps=[];
 const start=(entry,vars)=>{const p=spawn(process.execPath,[resolve(root,entry)],{cwd:root,env:{...process.env,...vars},stdio:'ignore'});ps.push(p);return p;};
 const office=(path,method='GET',body)=>call(a,path,method,body,officeToken);
 const admin=(path,method='GET',body)=>call(b,path,method,body,adminToken);
 try{
   await Promise.all([
    ready(a,start('khao-thi/server.mjs',{KHAO_THI_DATA_DIR:join(folder,'office'),KHAO_THI_PORT:String(officePort),EXAM_TRANSFER_KEY:key,OFFICE_ADMIN_TOKEN:officeToken})),
    ready(b,start('thi/server.mjs',{THI_DATA_DIR:join(folder,'lan'),THI_PORT:String(lanPort),EXAM_TRANSFER_KEY:key,ROOM_ADMIN_TOKEN:adminToken,ROOM_OPERATOR_CODE:'NVKT01',ROOM_OPERATOR_PIN_HASH:pinHash('pin-local-test')}))
   ]);
   const subjects=[];
   for(const code of ['LTP','CSDL']){
     let x=await office('/subjects','POST',{code,name:code,outcomes:[{code:'CLO1',title:'Chuẩn 1'}]});assert.equal(x.status,200,JSON.stringify(x));subjects.push(x.result);
     for(let i=0;i<12;i++){
       x=await office('/questions','POST',{subjectId:subjects.at(-1).id,outcomeCode:'CLO1',difficulty:1,stem:`${code} câu ${i}: chọn đáp án đúng`,choices:['A','B','C','D'],correctIndex:i%4});assert.equal(x.status,200,JSON.stringify(x));
     }
   }
   const t0='2026-12-05T08:00:00+07:00',t1='2026-12-05T13:30:00+07:00';
   let x=await office('/campaigns','POST',{code:'MULTI',name:'Thi hai môn',durationMinutes:30,subjectIds:subjects.map(s=>s.id),subjectExams:[{subjectId:subjects[0].id,plannedStart:t0,durationMinutes:45},{subjectId:subjects[1].id,plannedStart:t1,durationMinutes:75}]});assert.equal(x.status,200);const campaignId=x.result.id;
   assert.deepEqual(x.result.subjectExams.map(s=>s.durationMinutes),[45,75]);
   const papers=[];
   for(const s of subjects){
     const matrix=[{subjectId:s.id,outcomeCode:'CLO1',difficulty:1,count:5}];
     x=await office('/matrices','POST',{code:`M-${s.code}`,name:`Ma trận ${s.code}`,rows:[{...matrix[0],count:4}],minCriterion:5});assert.equal(x.status,400,'strict criterion must reject four');
     x=await office('/matrices','POST',{code:`M-${s.code}`,name:`Ma trận ${s.code}`,rows:matrix,minCriterion:5});assert.equal(x.status,200,JSON.stringify(x));const templateId=x.result.id;
     const samples=[];for(let i=0;i<7;i++){const p=await office('/papers/preview','POST',{campaignId,subjectId:s.id,templateId});assert.equal(p.status,200,JSON.stringify(p));assert.equal(p.result.selectedIds.length,5);samples.push(p.result.selectedIds.join(','));}
     assert(new Set(samples).size>1,'matrix random selection should not repeat exact same set');
     x=await office('/papers','POST',{campaignId,subjectId:s.id,title:`Đề ${s.code}`,templateId,selectedIds:samples[0].split(',')});assert.equal(x.status,200,JSON.stringify(x));papers.push(x.result);
     x=await office(`/papers/${x.result.id}/lock`,'POST',{});assert.equal(x.status,200);
   }
   const list=(await office('/state')).result;assert.equal(list.papers.filter(p=>p.campaignId===campaignId).length,2);
   x=await office(`/campaigns/${campaignId}/students`,'POST',{students:Array.from({length:4},(_,i)=>({code:`SV0${i+1}`,name:`Sinh viên ${i+1}`}))});assert.equal(x.status,200);const students=x.result.students;
   x=await office(`/campaigns/${campaignId}/proctors`,'POST',{proctors:Array.from({length:4},(_,i)=>({code:`GT0${i+1}`,name:`Giám thị ${i+1}`}))});assert.equal(x.status,200);const proctors=x.result.proctors;
   assert.equal((await office(`/campaigns/${campaignId}/operator`,'POST',{code:'OP01',name:'Kỹ thuật viên'})).status,404,'Khảo thí không được cấp tài khoản vận hành LAN');
   x=await office(`/campaigns/${campaignId}/rooms/auto`,'POST',{count:2,proctorsPerRoom:2,physicalCodes:['LAB1','LAB2']});assert.equal(x.status,200);const rooms=x.result.rooms;
   x=await office(`/export/${campaignId}/${rooms[0].id}/preview`);assert.equal(x.status,400,'multi-subject campaign requires room paper selection');
   for(let i=0;i<rooms.length;i++){
     x=await office(`/campaigns/${campaignId}/rooms/${rooms[i].id}`,'PATCH',{paperId:papers[i].id});assert.equal(x.status,200,JSON.stringify(x));
     x=await office(`/export/${campaignId}/${rooms[i].id}/preview`);assert.equal(x.status,200,JSON.stringify(x));assert.equal(x.result.paper.questionsPreview.length,5);assert.equal(x.result.campaign.durationMinutes,i===0?45:75);assert.equal(new Date(x.result.campaign.plannedStart).getTime(),new Date(i===0?t0:t1).getTime());
   }
   const officeGet=async(path)=>{const r=await fetch(a+'/api'+path,{headers:{Authorization:`Bearer ${officeToken}`}});assert.equal(r.status,200,path);return Buffer.from(await r.arrayBuffer());};
   assert((await officeGet(`/papers/${papers[0].id}.docx`)).subarray(0,2).toString()==='PK');
   assert((await officeGet(`/campaigns/${campaignId}/roster.xlsx`)).subarray(0,2).toString()==='PK');
   assert((await officeGet('/questions/template.docx')).subarray(0,2).toString()==='PK');
   assert((await officeGet('/matrices/template.xlsx')).subarray(0,2).toString()==='PK');
   const upload=async(path,type,buffer)=>{const r=await fetch(a+'/api'+path,{method:'POST',headers:{Authorization:`Bearer ${officeToken}`,'Content-Type':type},body:buffer});return {status:r.status,result:await r.json()};};
   const heads=['Mã môn','CĐR','Độ khó','Nội dung câu hỏi','Phương án A','Phương án B','Phương án C','Phương án D','Đáp án đúng','Giảng viên'];
   const example=[subjects[0].code,'CLO1',1,'Một câu hỏi nhập Excel phục vụ thử nghiệm?','Đúng','Sai','Không biết','Chưa rõ','A','Giảng viên'];
   const excel=writeOfficeWorkbook(heads,[example],'Cau hoi');
   x=await upload('/questions/import/excel','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',excel);assert.equal(x.status,200,JSON.stringify(x));assert.equal(x.result.items.length,1);
   x=await upload('/questions/import/word','application/vnd.openxmlformats-officedocument.wordprocessingml.document',writeQuestionsWord([example]));assert.equal(x.status,200,JSON.stringify(x));assert.equal(x.result.items.length,1);
   x=await office(`/export/${campaignId}/${rooms[0].id}`,'POST',{});assert.equal(x.status,200);const pkg=x.result.envelope;
   x=await admin('/admin/import','POST',pkg);assert.equal(x.status,200,JSON.stringify(x));assert.equal(x.result.questionCount,5);
   x=await admin('/admin/status');assert.equal(x.result.monitor.total,2);assert.equal(x.result.paper.questionCount,5);
   const login=async(code,pin)=>{const r=await call(b,'/auth','POST',{code,pin});assert.equal(r.status,200,JSON.stringify(r));return r.result.token;};
   const proctor=await login(proctors[0].code,proctors[0].pin);
   const st0=await login(students[0].code,students[0].pin);
   const st1=await login(students[1].code,students[1].pin);
   x=await call(b,'/room','GET',undefined,st0);assert.equal(x.status,403,'student must not see the proctor dashboard');
   x=await call(b,'/room/start','POST',{},proctor);assert.equal(x.status,200);
   x=await call(b,'/student/attempt','GET',undefined,st0);assert.equal(x.status,200);assert.equal(x.result.questions.length,5);assert(!('correctIndex' in x.result.questions[0]));
   const question=x.result.questions[0];
   x=await call(b,'/student/answer','POST',{questionId:question.id,choice:0},st0);assert.equal(x.status,200);
   x=await call(b,'/student/heartbeat','POST',{visibility:'visible'},st0);assert.equal(x.status,200);
   x=await call(b,'/student/heartbeat','POST',{visibility:'hidden'},st0);assert.equal(x.status,200);
   x=await call(b,'/room','GET',undefined,proctor);assert.equal(x.status,200);assert.equal(x.result.summary.active,1);assert.equal(x.result.summary.online,1);assert.equal(x.result.students.find(s=>s.code===students[0].code).answered,1);assert.equal(x.result.students.find(s=>s.code===students[0].code).visibilityChanges,1);assert.equal(x.result.students.find(s=>s.code===students[0].code).questionCount,5);
   x=await call(b,'/student/incidents','POST',{category:'Máy tính',message:'Không thao tác được bàn phím, đề nghị giám thị hỗ trợ'},st0);assert.equal(x.status,200,JSON.stringify(x));const incidentId=x.result.id;
   x=await call(b,'/student/incidents','GET',undefined,st0);assert.equal(x.result.incidents.length,1);
   x=await call(b,`/incidents/${incidentId}`,'GET',undefined,st1);assert.equal(x.status,403,'student cannot read another student incident');
   x=await call(b,'/incidents/status','POST',{incidentId,status:'ACKNOWLEDGED'},st0);assert.equal(x.status,403,'student cannot process incidents');
   x=await call(b,'/proctor/incidents','GET',undefined,proctor);assert.equal(x.status,200);assert.equal(x.result.incidents[0].status,'NEW');
   x=await call(b,'/incidents/status','POST',{incidentId,status:'RESOLVED',resolution:'Đã kiểm tra'},proctor);assert.equal(x.status,409,'must acknowledge first');
   x=await call(b,'/incidents/status','POST',{incidentId,status:'ACKNOWLEDGED'},proctor);assert.equal(x.status,200);
   x=await call(b,'/incidents/status','POST',{incidentId,status:'RESOLVED',resolution:'Đã thay bàn phím và kiểm tra kết nối'},proctor);assert.equal(x.status,200);
   x=await call(b,'/room','GET',undefined,proctor);assert.equal(x.result.summary.newIncidents,0);
   x=await call(b,`/incidents/${incidentId}`,'GET',undefined,proctor);assert.equal(x.result.history.length,3);
 }finally{await stopTestServersAndRemoveTemp(ps,folder);}
});
