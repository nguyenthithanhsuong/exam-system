import { stopTestServersAndRemoveTemp } from './process-cleanup.mjs';
import {pinHash} from '../thi/secure.mjs';
import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { randomBytes } from 'node:crypto';
import net from 'node:net';
import { openOfficeStore, officePublicState } from '../khao-thi/store.mjs';
import {readOfficeWorkbook,readRoomPinsWorkbook} from '../khao-thi/subject-xlsx.mjs';

const root=resolve(import.meta.dirname,'..');
const rand=()=>randomBytes(36).toString('hex');
async function freePort(){const s=net.createServer();await new Promise(r=>s.listen(0,'127.0.0.1',r));const port=s.address().port;await new Promise(r=>s.close(r));return port;}
async function ready(base,proc){for(let i=0;i<100;i++){if(proc.exitCode!==null)throw Error('Server died');try{if((await fetch(base+'/api/health')).ok)return;}catch{}await new Promise(r=>setTimeout(r,50));}throw Error('No health');}
function cli(args,env){return new Promise((resolveResult,reject)=>{const p=spawn(process.execPath,['scripts/transfer.mjs',...args],{cwd:root,env:{...process.env,...env},stdio:['ignore','pipe','pipe']});let out='',err='';p.stdout.on('data',b=>out+=b);p.stderr.on('data',b=>err+=b);p.on('error',reject);p.on('close',exit=>resolveResult({exit,out,err}));});}

test('legacy office.json migrates without retaining cleartext user data',()=>{
 const dir=mkdtempSync(join(tmpdir(),'legacy-office-'));
 try{
  writeFileSync(join(dir,'office.json'),JSON.stringify({subjects:[{id:'s',code:'A',name:'Test',outcomes:[]}],questions:[],campaigns:[{id:'x',code:'LEGACY',students:[{code:'SV1',name:'An',email:'private@example.test',pin:'P1',pinHash:'hashed'}],proctors:[],rooms:[],operator:null}],papers:[],imports:[],audits:[]}));
  const x=openOfficeStore(dir);assert.equal(x.data.campaigns[0].students[0].email,undefined);
  assert.equal(x.data.campaigns[0].students[0].pin,undefined);
  assert.equal(officePublicState(x.data).campaigns[0].students[0].pinHash,undefined);
  x.save();
  for(const file of ['question-bank.json','exam-workspace.json','exam-results.json','office.json.legacy-backup']) assert(existsSync(join(dir,file)));
  assert(!readFileSync(join(dir,'exam-workspace.json'),'utf8').includes('private@example.test'));
  assert(!readFileSync(join(dir,'exam-workspace.json'),'utf8').includes('"pin"'));
 }finally{rmSync(dir,{recursive:true,force:true});}
});

test('question bank → editable exam → USB/port → result → archive', {timeout:60_000},async()=>{
 const dir=mkdtempSync(join(tmpdir(),'office-lifecycle-'));const officeToken=rand(),roomToken=rand(),key=rand();
 const officePort=await freePort(),lanPort=await freePort(),a=`http://127.0.0.1:${officePort}`,b=`http://127.0.0.1:${lanPort}`;
 const ps=[],env={OFFICE_ADMIN_TOKEN:officeToken,ROOM_ADMIN_TOKEN:roomToken,ROOM_OPERATOR_CODE:'NVKT01',ROOM_OPERATOR_PIN_HASH:pinHash('pin-local-test')};
 const req=async(base,path,method='GET',body,token=officeToken)=>{const r=await fetch(base+'/api'+path,{method,headers:{...(token?{Authorization:`Bearer ${token}`}:{ }),...(body!==undefined?{'Content-Type':'application/json'}:{})},body:body!==undefined?JSON.stringify(body):undefined});return {code:r.status,body:await r.json()};};
 const start=(file,variables)=>{const p=spawn(process.execPath,[resolve(root,file)],{env:{...process.env,...variables},cwd:root,stdio:'ignore'});ps.push(p);return p;};
 try{
  await Promise.all([ready(a,start('khao-thi/server.mjs',{KHAO_THI_PORT:String(officePort),KHAO_THI_DATA_DIR:join(dir,'office'),EXAM_TRANSFER_KEY:key,OFFICE_ADMIN_TOKEN:officeToken})),ready(b,start('thi/server.mjs',{THI_PORT:String(lanPort),THI_DATA_DIR:join(dir,'lan'),EXAM_TRANSFER_KEY:key,ROOM_ADMIN_TOKEN:roomToken,ROOM_OPERATOR_CODE:'NVKT01',ROOM_OPERATOR_PIN_HASH:pinHash('pin-local-test')}))]);
  let x=await req(a,'/subjects','POST',{code:'LTP',name:'Lập trình',outcomes:[{code:'CLO1',title:'Đọc code'}]});assert.equal(x.code,200);const subject=x.body;
  x=await req(a,'/questions','POST',{subjectId:subject.id,outcomeCode:'CLO1',difficulty:2,stem:'2+2=?',choices:['3','4','5','6'],correctIndex:1,author:'GV'});assert.equal(x.code,200);const q=x.body;
  x=await req(a,`/questions/${q.id}`,'PATCH',{stem:'2 + 2 = ?'});assert.equal(x.code,200);assert.equal(x.body.stem,'2 + 2 = ?');
  x=await req(a,'/questions/import','POST',{questions:[{subjectCode:'LTP',outcomeCode:'CLO1',difficulty:2,stem:'5+5?',choices:['8','9','10','11'],correctIndex:2},{subjectCode:'NONE',outcomeCode:'CLO1',difficulty:1,stem:'BAD',choices:['1','2','3','4'],correctIndex:0}]});assert.equal(x.code,404);
  assert.equal((await req(a,'/state')).body.questions.length,1,'invalid bulk import is atomic');
  x=await req(a,'/questions/import','POST',{questions:[{subjectCode:'LTP',outcomeCode:'CLO1',difficulty:3,stem:'5+5?',choices:['8','9','10','11'],correctIndex:2}]});assert.equal(x.code,200);const imported=(await req(a,'/state')).body.questions.find(item=>item.id!==q.id);
  assert.equal((await req(a,`/questions/${imported.id}`,'DELETE')).code,200);
  x=await req(a,'/campaigns','POST',{code:'KT01',name:'Kỳ thi 1',instructorName:'Giảng viên',durationMinutes:30,subjectIds:[subject.id]});assert.equal(x.code,200);const id=x.body.id;
  assert.equal((await req(a,`/campaigns/${id}`,'PATCH',{name:'Kỳ thi cập nhật',durationMinutes:25})).code,200);
  const matrix=[{subjectId:subject.id,outcomeCode:'CLO1',difficulty:2,count:1}];
  x=await req(a,'/papers','POST',{campaignId:id,title:'Đề 1',matrix,selectedIds:[q.id]});assert.equal(x.code,200);
  assert.equal((await req(a,`/questions/${q.id}`,'DELETE')).code,400,'referenced questions cannot be deleted');
  assert.equal((await req(a,`/papers/${x.body.id}/lock`,'POST',{})).code,200);
  x=await req(a,`/campaigns/${id}/students`,'POST',{students:[{code:'SV01',name:'Nguyễn An',className:'SE1',email:'ignored@example.test'},{code:'SV02',name:'Trần Bình',className:'SE1'}]});assert.equal(x.code,200);assert.equal(x.body.students.length,0,'PIN generated only when room assigned');let students=[];
  x=await req(a,`/campaigns/${id}/proctors`,'POST',{proctors:[{code:'GT01',name:'Giám thị A'},{code:'GT02',name:'Giám thị B'}]});assert.deepEqual(x.body.proctors,[],'không phát PIN giám thị');
  // ADMIN Thi LAN is also the exam operator.
  x=await req(a,`/campaigns/${id}/rooms/auto`,'POST',{count:1,proctorsPerRoom:2,physicalCodes:['PC101']});assert.equal(x.code,200);
  assert.equal((await req(a,`/campaigns/${id}/rooms/reset`,'POST',{})).code,200);
  x=await req(a,`/campaigns/${id}/rooms/auto`,'POST',{count:1,proctorsPerRoom:2,physicalCodes:['PC102']});const room=x.body.rooms[0];
  const pinRes=await fetch(`${a}/api/campaigns/${id}/rooms/${room.id}/pins.xlsx`,{method:'POST',headers:{Authorization:`Bearer ${officeToken}`}});assert.equal(pinRes.status,200);
  students=readRoomPinsWorkbook(Buffer.from(await pinRes.arrayBuffer())).map(r=>({code:r[1],pin:r[5]}));
  const roster=await req(a,`/campaigns/${id}/roster`);assert.equal(roster.code,200);assert.equal(roster.body.rows.length,2);assert(!JSON.stringify(roster.body).includes('ignored@example.test'));
  const state=(await req(a,'/state')).body;const responseJson=JSON.stringify(state);
  assert(!responseJson.includes('pinHash')&&!responseJson.includes('ignored@example.test')&&!responseJson.includes(students[0].pin));
  const preview=await req(a,`/export/${id}/${room.id}/preview`);assert.equal(preview.code,200);assert.equal(preview.body.room.proctors.length,2);assert.equal(preview.body.paper.questionsPreview.length,1);
  x=await req(a,`/export/${id}/${room.id}`,'POST',{});assert.equal(x.code,200);const pkg=x.body.envelope;
  assert.equal((await req(a,`/campaigns/${id}`,'PATCH',{name:'Không thể'})).code,409);
  assert.equal((await req(a,`/campaigns/${id}/archive`,'POST',{confirm:'ARCHIVE_KT01'})).code,400);
  const pkgFile=join(dir,'package.json'),resFile=join(dir,'results.json'),ackFile=join(dir,'receipt.json');writeFileSync(pkgFile,JSON.stringify(pkg));
  const scriptEnv={...env};
  assert.equal((await cli(['send-package',`--file=${pkgFile}`,`--to=${b}`],scriptEnv)).exit,0);
  assert.equal((await cli(['send-package',`--file=${pkgFile}`,'--to=http://8.8.8.8:3001'],scriptEnv)).exit,1,'blocks internet targets');
  assert.equal((await cli(['get-results',`--to=${b}`,`--output=${resFile}`],scriptEnv)).exit,1,'cannot export before exam finished');
  const login=async(code,pin)=>{const r=await req(b,'/auth','POST',{code,pin},null);assert.equal(r.code,200,JSON.stringify(r.body));return r.body.token;};
  const gtDenied=await req(b,'/auth','POST',{code:'GT01',pin:'legacy-pin'});assert.equal(gtDenied.code,401);
  const kt=await login('ADMIN',roomToken);
  assert.equal((await req(b,'/room/start','POST',{},kt)).code,200);
  assert.equal((await req(b,'/admin/extend','POST',{studentCode:'SV01',minutes:5,reason:'Sự cố'},kt)).code,200);
  for(const student of students){const t=await login(student.code,student.pin);const attempt=await req(b,'/student/attempt','GET',undefined,t);assert.equal(attempt.code,200);assert.equal(attempt.body.questions.length,1);assert.equal((await req(b,'/student/answer','POST',{questionId:q.id,choice:attempt.body.questions[0].choices.indexOf(q.choices[q.correctIndex])},t)).code,200);assert.equal((await req(b,'/student/submit','POST',{},t)).code,200);}
  assert.equal((await cli(['get-results',`--to=${b}`,`--output=${resFile}`],scriptEnv)).exit,0);
  const resultEnvelope=JSON.parse(readFileSync(resFile,'utf8'));
  const inspected=await req(a,'/results/import/preview','POST',resultEnvelope);
  assert.equal(inspected.code,200);
  assert.equal(inspected.body.proctors.length,2);
  assert.equal(inspected.body.received,2);
  assert.equal(inspected.body.results.length,2);
  assert.equal((await req(a,'/results/import/preview','POST',{...resultEnvelope,ciphertext:resultEnvelope.ciphertext.slice(0,-4)+'AAAA'})).code,400,'rejects modified encrypted result');
  assert.equal((await cli(['send-results',`--file=${resFile}`,`--to=${a}`,`--output=${ackFile}`],scriptEnv)).exit,0);
  assert.equal((await cli(['send-receipt',`--file=${ackFile}`,`--to=${b}`],scriptEnv)).exit,0);
  assert.equal((await req(a,`/campaigns/${id}/archive`,'POST',{confirm:'ARCHIVE_KT01'})).code,200);
  const report=await req(a,`/reports/${id}`);assert.equal(report.code,200);assert.equal(report.body.rooms[0].results.length,2);assert.equal(report.body.rooms[0].results[0].correct,1);
  const archived=(await req(a,'/state')).body;assert.equal(archived.campaigns.length,0);assert.equal(archived.archivedCampaigns.length,1);
  const db=new DatabaseSync(join(dir,'office','khao-thi.sqlite'),{readOnly:true});
  assert.equal(db.prepare('SELECT COUNT(*) AS n FROM "Campaign"').get().n,0,'archived campaign no longer active');
  assert.equal(db.prepare('SELECT COUNT(*) AS n FROM "Student"').get().n,0,'temporary PIN hashes and roster removed');
  assert.equal(db.prepare('SELECT COUNT(*) AS n FROM "Question"').get().n,1);
  assert.equal(db.prepare('SELECT COUNT(*) AS n FROM "ResultImport"').get().n,1);
  assert(!db.prepare('SELECT data FROM "ResultImport"').get().data.includes('ignored@example.test'));
  db.close();
  assert.equal((await req(b,'/admin/purge','POST',{confirm:'PURGE_P1'},roomToken)).code,200);
 }finally{await stopTestServersAndRemoveTemp(ps,dir);}
});
