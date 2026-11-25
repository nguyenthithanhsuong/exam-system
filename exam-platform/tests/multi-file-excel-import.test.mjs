import test from 'node:test';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdtempSync,readFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {randomBytes} from 'node:crypto';
import net from 'node:net';
import {writeSubjectsWorkbook,writeOfficeWorkbook} from '../khao-thi/subject-xlsx.mjs';
import {stopTestServersAndRemoveTemp} from './process-cleanup.mjs';
const root=resolve(fileURLToPath(new URL('../',import.meta.url)));
async function freePort(){const s=net.createServer();await new Promise(r=>s.listen(0,'127.0.0.1',r));const port=s.address().port;await new Promise(r=>s.close(r));return port;}
const secret=()=>randomBytes(40).toString('hex');
const file=(name,bytes)=>({name,data:Buffer.from(bytes).toString('base64')});

test('Excel multi-file preview per source and atomic apply for subjects/matrices; merged roster validation', {timeout:45000},async()=>{
 const dir=mkdtempSync(join(tmpdir(),'uhs-multi-excel-'));const port=await freePort(),token=secret();let server;
 const base=`http://127.0.0.1:${port}/api`;
 const api=async(path,body)=>{const r=await fetch(base+path,{method:'POST',headers:{Authorization:`Bearer ${token}`,'Content-Type':'application/json'},body:JSON.stringify(body)});return {status:r.status,data:await r.json()};};
 try{
  server=spawn(process.execPath,[join(root,'khao-thi/server.mjs')],{cwd:root,env:{...process.env,KHAO_THI_DATA_DIR:dir,KHAO_THI_PORT:String(port),OFFICE_ADMIN_TOKEN:token,EXAM_TRANSFER_KEY:secret()},stdio:'ignore'});
  for(let i=0;i<100;i++){try{if((await fetch(base+'/health')).ok)break;}catch{}await new Promise(r=>setTimeout(r,60));}
  const subs=[file('mon-1.xlsx',writeSubjectsWorkbook([['M101','Môn số 1','CH01','Kiến thức 1']])),file('mon-2.xlsx',writeSubjectsWorkbook([['M202','Môn số 2','CH02','Kiến thức 2']]))];
  let p=await api('/excel/import/batch',{kind:'subjects',files:subs});assert.equal(p.status,200,JSON.stringify(p.data));assert.equal(p.data.files.length,2);assert.equal(p.data.summary.newSubjects,2);
  let commit=await api('/excel/import/batch',{kind:'subjects',files:subs,apply:true,checksum:'wrong'});assert.equal(commit.status,409);
  commit=await api('/excel/import/batch',{kind:'subjects',files:subs,apply:true,checksum:p.data.checksum});assert.equal(commit.status,200,JSON.stringify(commit.data));assert.equal(commit.data.newSubjects,2);
  const matrixHeaders=['Mã ma trận','Tên ma trận','Mã môn','CĐR','Độ khó','Số câu'];
  const mx=[file('matrix-m1.xlsx',writeOfficeWorkbook(matrixHeaders,[['MT01','Barem 1','M101','CH01',1,5]],'Matran')),file('matrix-m2.xlsx',writeOfficeWorkbook(matrixHeaders,[['MT02','Barem 2','M202','CH02',2,5]],'Matran'))];
  p=await api('/excel/import/batch',{kind:'matrices',files:mx});assert.equal(p.status,200,JSON.stringify(p.data));assert.equal(p.data.summary.newMatrices,2);
  commit=await api('/excel/import/batch',{kind:'matrices',files:mx,apply:true,checksum:p.data.checksum});assert.equal(commit.status,200,JSON.stringify(commit.data));assert.equal(commit.data.imported,2);
  const other=await api('/excel/import/batch',{kind:'matrices',files:[file('matrix-conflict.xlsx',writeOfficeWorkbook(matrixHeaders,[['MT01','Barem 1','M101','CH01',1,6]],'Matran'))]});assert.equal(other.status,200);assert.equal(other.data.canApply,false);
  const headers=['STT','MSSV','Họ','Tên','Ngày sinh','Lớp','SĐT','Email'];
  const roster=[file('sv-A.xlsx',writeOfficeWorkbook(headers,[[1,'SV001','Nguyễn Văn','An','15/06/2005','L01','0901234567','a@example.org']],'DSSV')),file('sv-B.xlsx',writeOfficeWorkbook(headers,[[1,'SV002','Trần Thị','Bình','12/07/2005','L02','0901234568','b@example.org']],'DSSV'))];
  p=await api('/excel/import/batch',{kind:'students',files:roster});assert.equal(p.status,200,JSON.stringify(p.data));assert.deepEqual(p.data.files.map(x=>x.count),[1,1]);assert.equal(p.data.items.length,2);assert.equal(p.data.items[1].code,'SV002');
  const same=await api('/excel/import/batch',{kind:'students',files:[roster[0],roster[0]]});assert.equal(same.status,200);assert.equal(same.data.items.length,1);assert.equal(same.data.summary.duplicates,1);
  const invalid=await api('/excel/import/batch',{kind:'students',files:[roster[0],file('changed.xlsx',writeOfficeWorkbook(headers,[[1,'SV001','Nguyễn Văn','Khác','15/06/2005','L01','0901234567','a@example.org']],'DSSV'))]});assert.equal(invalid.status,200);assert.equal(invalid.data.canApply,false);
  const html_question_import_file = readFileSync(join(root,'khao-thi/public/index.html'),'utf8');
  assert.match(html_question_import_file, /id="question-import-file"[^>]*multiple/);
  assert.match(html_question_import_file, /id="question-import-file"[^>]*type="file"/);
  const html_students_file = readFileSync(join(root,'khao-thi/public/index.html'),'utf8');
  assert.match(html_students_file, /id="students-file"[^>]*multiple/);
  assert.match(html_students_file, /id="students-file"[^>]*type="file"/);
 }finally{await stopTestServersAndRemoveTemp(server?[server]:[],dir);}
});
