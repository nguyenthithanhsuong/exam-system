import { stopTestServersAndRemoveTemp } from './process-cleanup.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {randomBytes} from 'node:crypto';
import {mkdtempSync,readFileSync,readdirSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {tmpdir} from 'node:os';
import {createServer} from 'node:net';
import {readQuestionsWord} from '../khao-thi/office-word.mjs';
import {readSubjectsWorkbook,readOfficeWorkbook,writeOfficeWorkbook,unzipOffice} from '../khao-thi/subject-xlsx.mjs';
import {encodeExchangeXlsx,decodeExchangeXlsx} from '../shared/exchange-xlsx.mjs';
import {seal,pinHash} from '../thi/secure.mjs';
const root=resolve(import.meta.dirname,'..');
const examples=join(root,'examples');
const secret=()=>randomBytes(36).toString('hex');
async function freePort(){const server=createServer();await new Promise(r=>server.listen(0,'127.0.0.1',r));const port=server.address().port;await new Promise(r=>server.close(r));return port;}
async function ready(base,p){for(let i=0;i<100;i++){if(p.exitCode!==null)throw Error(`Server unexpectedly exited ${p.exitCode}`);try{if((await fetch(base+'/api/health')).ok)return;}catch{}await new Promise(r=>setTimeout(r,80));}throw Error(`Server timed out: ${base}`);}
async function api(base,path,method='GET',body,token,asBytes=false){const response=await fetch(`${base}/api${path}`,{method,headers:{...(token?{Authorization:`Bearer ${token}`}:{ }),...(body!==undefined?{'Content-Type':'application/json'}:{})},body:body===undefined?undefined:JSON.stringify(body)});const value=asBytes?Buffer.from(await response.arrayBuffer()):await response.json();return {status:response.status,data:value};}

test('seven document templates, 8,992 McMIX questions without visible question codes, and fictional sample data',()=>{
 const top=readdirSync(examples).sort();assert.deepEqual(top,['HuongDanSuDung.txt','Mock Data','Mẫu Tài liệu'].sort());
 const template=readdirSync(join(examples,'Mẫu Tài liệu')).sort();assert.equal(template.length,7);assert.deepEqual(template.map(x=>Number(x.slice(0,2))),[1,2,3,4,5,7,9]);
 const subjects=readSubjectsWorkbook(readFileSync(join(examples,'Mock Data','MonHoc_CDR.xlsx')));assert.equal(subjects.length,25);assert.equal(new Set(subjects.map(x=>x[0])).size,5);
 let count=0;const levels=new Map(),codes=new Map();
 for(const code of new Set(subjects.map(x=>x[0]))){const d=join(examples,'Mock Data','CauHoi',code);const docs=readdirSync(d).filter(x=>x.endsWith('.docx'));assert.equal(docs.length,30);
  for(const file of docs){const rows=readQuestionsWord(readFileSync(join(d,file)));count+=rows.length;assert(rows.every(x=>x[0]===code));codes.set(code,(codes.get(code)||0)+rows.length);
   for(const q of rows){assert(q[3].length>20);assert(!q[3].includes('DEMO-'));assert(!/^\[[A-Z0-9-]+-Q\d+\]/.test(q[3]));assert.equal(q.length,9);assert('ABCD'.includes(q[8]));}
   levels.set(file,rows.length);
  }
 }
 assert.equal(count,8992);assert(new Set(levels.values()).size>5,'Variable counts are expected');for(const n of levels.values())assert(n>=50&&n<=70);assert([...codes.values()].every(n=>n>=1500&&n<=2100));
});

test('secure Excel roundtrip keeps authenticated encrypted package/result/receipt opaque and type checked',()=>{
 process.env.EXAM_TRANSFER_KEY=secret();
 for(const [kind,type] of [['package','exam-package'],['result','exam-result'],['receipt','exam-receipt']]){
  const envelope=seal(type,{version:1,payload:{code:'SV001',pin:'secret-only-in-encrypted-payload'}});
  const xlsx=encodeExchangeXlsx(kind,envelope);assert.equal(xlsx.subarray(0,2).toString(),'PK');
  assert.deepEqual(decodeExchangeXlsx(kind,xlsx),envelope);
  assert(!xlsx.includes(Buffer.from('secret-only-in-encrypted-payload')),'Sensitive plaintext must not appear in XLSX bytes');
  assert.throws(()=>decodeExchangeXlsx(kind==='package'?'result':'package',xlsx));
 }
});

test('public Word exports, complete profile records and JSON LAN exchange preserve privacy of PIN/proctors', {timeout:45_000},async()=>{
 const dir=mkdtempSync(join(tmpdir(),'examples-rehaul-'));const op=await freePort(),lp=await freePort(),key=secret(),officeToken=secret(),adminToken=secret();const a=`http://127.0.0.1:${op}`,b=`http://127.0.0.1:${lp}`;
 const ps=[];const start=(file,vars)=>{const x=spawn(process.execPath,[resolve(root,file)],{cwd:root,env:{...process.env,...vars},stdio:'ignore'});ps.push(x);return x;};
 const office=(path,method='GET',body)=>api(a,path,method,body,officeToken);
 const lan=(path,method='GET',body)=>api(b,path,method,body,adminToken);
 try{
  await Promise.all([ready(a,start('khao-thi/server.mjs',{KHAO_THI_DATA_DIR:join(dir,'office'),KHAO_THI_PORT:String(op),EXAM_TRANSFER_KEY:key,OFFICE_ADMIN_TOKEN:officeToken})),ready(b,start('thi/server.mjs',{THI_DATA_DIR:join(dir,'lan'),THI_PORT:String(lp),EXAM_TRANSFER_KEY:key,ROOM_ADMIN_TOKEN:adminToken,ROOM_OPERATOR_CODE:'NVKT01',ROOM_OPERATOR_PIN_HASH:pinHash('secureTestPin')}))]);
  const upload=async(role,headers,rows)=>{const workbook=writeOfficeWorkbook(headers,rows,'Nhap danh sach');const resp=await fetch(a+`/api/roster/import/excel?role=${role}`,{method:'POST',headers:{Authorization:`Bearer ${officeToken}`,'Content-Type':'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'},body:workbook});return {status:resp.status,data:await resp.json()};};
  const studentImport=await upload('students',['STT','MSSV','Họ','Tên','Ngày sinh','Lớp','SĐT','Email'],[[1,'SV001','Nguyễn Văn','Hải','15/06/2005','CNTT01','0901234567','sv001@example.org']]);
  assert.equal(studentImport.status,200,JSON.stringify(studentImport.data));assert.equal(studentImport.data.students[0].birthDate,'15/06/2005');
  const proctorImport=await upload('proctors',['STT','Mã GV','Họ','Tên','SĐT','Email'],[[1,'GT01','Trần Thị','Hương','0912345678','gt01@example.org'],[2,'GT02','Lê Văn','Tuấn','0912345679','gt02@example.org']]);
  assert.equal(proctorImport.status,200,JSON.stringify(proctorImport.data));assert.equal(proctorImport.data.proctors[0].email,'gt01@example.org');
  let r=await office('/subjects','POST',{code:'LTP101',name:'Kỹ thuật lập trình',outcomes:[{code:'CH01',title:'Biến và kiểu dữ liệu'}]});assert.equal(r.status,200);const sub=r.data;
  for(let i=1;i<=6;i++){
   r=await office('/questions','POST',{subjectId:sub.id,outcomeCode:'CH01',difficulty:1,stem:`Câu test số ${i}: biến là gì?`,choices:['Biến lưu giá trị','Biến là mã phòng','Biến là tệp Excel','Biến không tồn tại'],correctIndex:0,author:'Nguyễn Thị Hà'});assert.equal(r.status,200);
  }
  r=await office('/matrices','POST',{code:'MT-LTP101-01',name:'Ma trận',rows:[{subjectId:sub.id,outcomeCode:'CH01',difficulty:1,count:5}]});assert.equal(r.status,200);const matrix=r.data;
  r=await office('/campaigns','POST',{code:'KT-KIEM-THU',name:'Kiểm thử kết nối',subjectIds:[sub.id],plannedStart:'2026-12-20T08:00:00+07:00',durationMinutes:10,subjectExams:[{subjectId:sub.id,plannedStart:'2026-12-20T08:00:00+07:00',durationMinutes:10}]});assert.equal(r.status,200);const c=r.data;
  r=await office('/papers','POST',{campaignId:c.id,title:'Đề LTP',subjectId:sub.id,templateId:matrix.id});assert.equal(r.status,200);assert.equal((await office(`/papers/${r.data.id}/lock`,'POST',{})).status,200);
  r=await office(`/campaigns/${c.id}/students`,'POST',{students:studentImport.data.students});assert.equal(r.status,200);assert.equal(r.data.students.length,0,'roster import must defer PIN');const st=studentImport.data.students[0];
  r=await office(`/campaigns/${c.id}/proctors`,'POST',{proctors:proctorImport.data.proctors});assert.equal(r.status,200);assert.deepEqual(r.data.proctors,[],'không cấp PIN/tài khoản giám thị');
  assert.equal((await office(`/campaigns/${c.id}/operator`,'POST',{code:'NVKT01',name:'Cán bộ'})).status,404);
  r=await office(`/campaigns/${c.id}/rooms/auto`,'POST',{count:1,proctorsPerRoom:2,physicalCodes:['PM101']});assert.equal(r.status,200);const room=r.data.rooms[0];
  const pinResp=await api(a,`/campaigns/${c.id}/rooms/${room.id}/pins.xlsx`,'POST',undefined,officeToken,true);assert.equal(pinResp.status,200);const oldPin=readOfficeWorkbook(pinResp.data,['STT','Mã kỳ thi','Môn thi','Phòng thi','MSSV','Họ','Tên','Lớp','PIN đăng nhập'])[0][8];
  const reissuePath=`/campaigns/${c.id}/students/${st.code}/reissue-pin`;
  assert.equal((await office(reissuePath,'POST',{confirm:'WRONG'})).status,400,'explicit reset confirmation is required');
  const reset=await office(reissuePath,'POST',{confirm:`REISSUE_${st.code}`});
  assert.equal(reset.status,200);assert.equal(reset.data.students.length,1);
  const replacementPin=reset.data.students[0].pin;assert.notEqual(replacementPin,oldPin,'reissue changes PIN');
  const internal=await api(a,`/campaigns/${c.id}/roster.xlsx`,'GET',undefined,officeToken,true);
  const publicRoster=await api(a,`/campaigns/${c.id}/public-roster.docx`,'GET',undefined,officeToken,true);
  assert.equal(internal.status,200);assert.equal(publicRoster.status,200);
  const privateHeaders=['Kỳ thi','Phòng','Phòng máy','MSSV','Họ','Tên','Ngày sinh','Lớp','SĐT','Email','Giám thị 1','SĐT GT1','Email GT1','Giám thị 2','SĐT GT2','Email GT2','Môn thi'];const privateRow=readOfficeWorkbook(internal.data,privateHeaders)[0];assert.match(privateRow[10],/GT01/);assert.equal(privateRow[11],'0912345678');assert.equal(privateRow[6],'15/06/2005');
  const publicXml=publicRoster.data.toString('latin1');assert.equal(publicRoster.data.subarray(0,2).toString(),'PK');const rosterDocXml=unzipOffice(publicRoster.data).get('word/document.xml');assert(rosterDocXml.includes('CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM'));assert(rosterDocXml.includes('sv001@example.org'));assert(rosterDocXml.includes('15/06/2005'));assert(rosterDocXml.includes('w:gridSpan'));assert(!rosterDocXml.includes('GT01'));assert(!publicXml.includes('GT01'));assert(!publicXml.includes('Trần Thị Hương'));
  assert(!publicRoster.data.includes(Buffer.from(oldPin)));
  const word=await api(a,'/questions/export.docx','GET',undefined,officeToken,true);assert.equal(word.status,200);
  assert.equal(readQuestionsWord(word.data).length,6);
  r=await office(`/export/${c.id}/${room.id}`,'POST',{});assert.equal(r.status,200);const envelope=r.data.envelope;
  const repeatedPins=await api(a,`/campaigns/${c.id}/rooms/${room.id}/pins.xlsx`,'POST',undefined,officeToken,true);assert.equal(repeatedPins.status,200);assert.equal(readOfficeWorkbook(repeatedPins.data,['STT','Mã kỳ thi','Môn thi','Phòng thi','MSSV','Họ','Tên','Lớp','PIN đăng nhập'])[0][8],replacementPin);
  assert.equal((await office(reissuePath,'POST',{confirm:`REISSUE_${st.code}`})).status,409,'must not rotate PIN after a LAN package was exported');
  r=await lan('/admin/import','POST',envelope);assert.equal(r.status,200,JSON.stringify(r.data));
  const removedOperator=await api(b,'/auth','POST',{code:'NVKT01',pin:'secureTestPin'});assert.equal(removedOperator.status,401);
  const proctorDenied=await api(b,'/auth','POST',{code:'GT01',pin:'old-pin'});assert.equal(proctorDenied.status,401,'giám thị không có quyền đăng nhập');assert.equal((await api(b,'/room/start','POST',{},adminToken)).status,200);
  assert.equal((await api(b,'/auth','POST',{code:st.code,pin:st.pin})).status,401,'old PIN must be invalid');
  const student=await api(b,'/auth','POST',{code:st.code,pin:replacementPin});assert.equal(student.status,200);const attempt=await api(b,'/student/attempt','GET',undefined,student.data.token);assert.equal(attempt.status,200);
  for(const q of attempt.data.questions)assert.equal((await api(b,'/student/answer','POST',{questionId:q.id,choice:0},student.data.token)).status,200);
  assert.equal((await api(b,'/student/submit','POST',{},student.data.token)).status,200);
  const result=await lan('/admin/export-results','POST',{});assert.equal(result.status,200);
  const imported=await office('/results/import','POST',result.data.envelope);assert.equal(imported.status,200);
  const publicResults=await api(a,`/reports/${c.id}/public.docx`,'GET',undefined,officeToken,true);assert.equal(publicResults.status,200);assert.equal(publicResults.data.subarray(0,2).toString(),'PK');const resultDocXml=unzipOffice(publicResults.data).get('word/document.xml');assert(resultDocXml.includes('DANH SÁCH KẾT QUẢ THI'));assert(resultDocXml.includes('SV001'));assert(!resultDocXml.includes('GT01'));
  assert.equal((await lan('/admin/receipt','POST',imported.data.receipt)).status,200);
 }finally{await stopTestServersAndRemoveTemp(ps,dir);}
});
