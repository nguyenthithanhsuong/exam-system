import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { spawn } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { createServer } from 'node:net';
import { writeOfficeWorkbook, readOfficeWorkbook, unzipOffice } from '../khao-thi/subject-xlsx.mjs';
import { stopTestServersAndRemoveTemp } from './process-cleanup.mjs';

const root=resolve(import.meta.dirname,'..');
const headers=['Mã môn','CĐR','Độ khó','Nội dung câu hỏi','Phương án A','Phương án B','Phương án C','Phương án D','Đáp án đúng'];
const secret=()=>randomBytes(40).toString('hex');
async function freePort(){const s=createServer();await new Promise(r=>s.listen(0,'127.0.0.1',r));const p=s.address().port;await new Promise(r=>s.close(r));return p;}

test('new questions/exams require no lecturer author; legacy metadata is discarded without changing content', {timeout:60000}, async()=>{
 const dir=mkdtempSync(join(tmpdir(),'uhs-no-author-')),port=await freePort(),officeToken=secret();
 const env={...process.env,KHAO_THI_DATA_DIR:dir,KHAO_THI_PORT:String(port),KHAO_THI_HOST:'127.0.0.1',OFFICE_ADMIN_TOKEN:officeToken,EXAM_TRANSFER_KEY:secret()};
 let processRef=null;
 const base=`http://127.0.0.1:${port}/api`;
 const start=async()=>{processRef=spawn(process.execPath,[join(root,'khao-thi/server.mjs')],{cwd:root,env,stdio:'ignore'});for(let i=0;i<100;i++){try{if((await fetch(base+'/health')).ok)return;}catch{}await new Promise(r=>setTimeout(r,60));}throw Error('Server did not start');};
 const stop=async()=>{const p=processRef;processRef=null;if(p&&!p.killed&&p.exitCode===null&&p.signalCode===null){p.kill();await new Promise(r=>p.once('exit',r));}};
 const api=async(path,method='GET',body)=>{const r=await fetch(base+path,{method,headers:{Authorization:`Bearer ${officeToken}`,...(body===undefined?{}:{'Content-Type':'application/json'})},body:body===undefined?undefined:JSON.stringify(body)});return {code:r.status,data:await r.json()};};
 try{
  await start();
  const subject=await api('/subjects','POST',{code:'ABC101',name:'Môn kiểm thử',outcomes:[{code:'CH01',title:'Kiến thức'}]});assert.equal(subject.code,200);
  const question={subjectId:subject.data.id,outcomeCode:'CH01',difficulty:2,stem:'Câu hỏi về kiến thức chương một?',choices:['Lựa chọn A','Lựa chọn B','Lựa chọn C','Lựa chọn D'],correctIndex:0,author:'Không được lưu'};
  const created=await api('/questions','POST',question);assert.equal(created.code,200);assert(!Object.hasOwn(created.data,'author'));
  const updated=await api(`/questions/${created.data.id}`,'PATCH',{author:'Vẫn không được lưu',stem:'Câu hỏi đã được chỉnh nội dung?'});
  assert.equal(updated.code,200);assert(!Object.hasOwn(updated.data,'author'));
  const campaign=await api('/campaigns','POST',{code:'KT-ABC01',name:'Kỳ thi thử',subjectIds:[subject.data.id],durationMinutes:45,instructorName:'Không được lưu'});
  assert.equal(campaign.code,200);assert(!Object.hasOwn(campaign.data,'instructorName'));
  assert.equal((await api(`/campaigns/${campaign.data.id}`,'PATCH',{instructorName:'Không lưu 2'})).code,200);
  const formPage=readFileSync(join(root,'khao-thi/public/app.js'),'utf8'),markup=readFileSync(join(root,'khao-thi/public/index.html'),'utf8');
  assert.match(formPage,/\beditingQuestion=null\b/);assert(!markup.includes('name="author"'));assert(!markup.includes('name="instructorName"'));
  const excel=await fetch(base+'/questions/template.xlsx',{headers:{Authorization:`Bearer ${officeToken}`}});assert.equal(excel.status,200);assert.deepEqual(readOfficeWorkbook(Buffer.from(await excel.arrayBuffer()),headers),[]);
  const word=await fetch(base+'/questions/template.docx',{headers:{Authorization:`Bearer ${officeToken}`}});assert.equal(word.status,200);assert(!unzipOffice(Buffer.from(await word.arrayBuffer())).get('word/document.xml').includes('Giảng viên:'));
  const legacyBytes=writeOfficeWorkbook([...headers,'Giảng viên'],[['ABC101','CH01','2','Câu nhập từ Excel 10 cột cũ?','Đúng','Sai 1','Sai 2','Sai 3','A','Tên cũ']],'Cau hoi');
  const importResponse=await fetch(base+'/questions/import/excel',{method:'POST',headers:{Authorization:`Bearer ${officeToken}`,'Content-Type':'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'},body:legacyBytes});
  assert.equal(importResponse.status,200,await importResponse.text());
  assert(!(await api('/questions/import/draft')).data.items[0].question.author);
  await stop();
  // Simulate an existing SQLite installation made with the older version.
  const db=new DatabaseSync(join(dir,'khao-thi.sqlite'));
  for(const [table,id,field,value] of [['Question',created.data.id,'author','Cũ'],['Campaign',campaign.data.id,'instructorName','Cũ']]){
   const row=db.prepare(`SELECT data FROM "${table}" WHERE id=?`).get(id);const data=JSON.parse(row.data);data[field]=value;
   db.prepare(`UPDATE "${table}" SET data=? WHERE id=?`).run(JSON.stringify(data),id);
  }
  db.close();
  await start();
  const state=await api('/state');assert.equal(state.code,200);
  assert(!Object.hasOwn(state.data.questions.find(q=>q.id===created.data.id),'author'));
  assert(!Object.hasOwn(state.data.campaigns.find(c=>c.id===campaign.data.id),'instructorName'));
  assert.equal(state.data.questions.find(q=>q.id===created.data.id).stem,'Câu hỏi đã được chỉnh nội dung?');
  assert.equal(state.data.campaigns.find(c=>c.id===campaign.data.id).durationMinutes,45);
 }finally{await stopTestServersAndRemoveTemp(processRef?[processRef]:[],dir);}
});
