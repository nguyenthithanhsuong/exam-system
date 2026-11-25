import { stopTestServersAndRemoveTemp } from './process-cleanup.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,mkdtempSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {spawn} from 'node:child_process';
import {createServer} from 'node:net';
import {randomBytes} from 'node:crypto';
import {readSubjectsWorkbook,writeSubjectsWorkbook,planSubjectsImport} from '../khao-thi/subject-xlsx.mjs';
const root=resolve(import.meta.dirname,'..');
const token=randomBytes(32).toString('hex');
const freePort=()=>new Promise(resolvePort=>{const s=createServer();s.listen(0,'127.0.0.1',()=>{const n=s.address().port;s.close(()=>resolvePort(n));});});
const wait=async(url,proc)=>{for(let i=0;i<80;i++){if(proc.exitCode!==null)throw Error('server terminated');try{const r=await fetch(url);if(r.ok)return;}catch{}await new Promise(r=>setTimeout(r,40));}throw Error('server startup timeout');};
test('XLSX export/import: atomic preview, conflicts, idempotence, 4-column template',async()=>{
 const tpl=readFileSync(resolve(root,'scripts/legacy-fixtures/uhs-mau-mon-hoc-cdr.xlsx'));
 assert.ok(readSubjectsWorkbook(tpl).every(row=>Array.isArray(row)&&row.length===4&&row.every(value=>typeof value==='string'&&value.trim())), 'Example file must be empty or contain complete subject/CĐR rows');
 const rows=[['LTP','Kỹ thuật lập trình','CH01','Nhập môn'],['LTP','Kỹ thuật lập trình','CH02','Biến và kiểu dữ liệu'],['CSDL','Cơ sở dữ liệu','CLO1','Thiết kế dữ liệu']];
 const file=writeSubjectsWorkbook(rows);assert.deepEqual(readSubjectsWorkbook(file),rows);
 const plan=planSubjectsImport(rows,[]);assert.equal(plan.summary.newSubjects,2);assert.equal(plan.summary.newOutcomes,3);
 const dir=mkdtempSync(join(tmpdir(),'uhs-office-xlsx-')),port=await freePort(),base=`http://127.0.0.1:${port}`;
 const proc=spawn(process.execPath,[resolve(root,'khao-thi/server.mjs')],{cwd:root,env:{...process.env,KHAO_THI_PORT:String(port),KHAO_THI_DATA_DIR:dir,OFFICE_ADMIN_TOKEN:token,EXAM_TRANSFER_KEY:randomBytes(32).toString('hex')},stdio:'ignore'});
 async function request(path,method='GET',body=null,confirm=''){
  const r=await fetch(base+'/api'+path,{method,headers:{Authorization:`Bearer ${token}`,...(body?{'Content-Type':'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}:{}),...(confirm?{'X-Import-Confirm':confirm}:{})},body});return {status:r.status,body:r.headers.get('content-type')?.includes('spreadsheetml')?Buffer.from(await r.arrayBuffer()):await r.json()};
 }
 try{
  await wait(base,proc);
  let a=await request('/subjects/import/preview','POST',file);assert.equal(a.status,200);assert.equal(a.body.newSubjects,2);assert.equal(a.body.newOutcomes,3);
  const sha=a.body.checksum;
  assert.equal((await request('/subjects/import/apply','POST',file,'wrong')).status,409,'confirmation binds to exact file');
  a=await request('/subjects/import/apply','POST',file,sha);assert.equal(a.status,200);assert.deepEqual({newSubjects:a.body.newSubjects,newOutcomes:a.body.newOutcomes},{newSubjects:2,newOutcomes:3});
  a=await request('/subjects/import/preview','POST',file);assert.equal(a.status,200);assert.equal(a.body.newSubjects,0);assert.equal(a.body.newOutcomes,0);assert.equal(a.body.unchanged,3);
  a=await request('/subjects/import/apply','POST',file,sha);assert.equal(a.status,200);assert.equal(a.body.newSubjects,0);
  const conflict=writeSubjectsWorkbook([['NEW','Môn mới','CH01','Nội dung mới'],['LTP','Kỹ thuật lập trình khác','CH03','Lỗi']]);
  a=await request('/subjects/import/preview','POST',conflict);assert.equal(a.status,200);assert.equal(a.body.canApply,false);assert(a.body.errors.length>0);
  a=await request('/subjects/import/apply','POST',conflict,a.body.checksum);assert.equal(a.status,400);
  a=await request('/state');assert.equal(a.body.subjects.length,2);assert.equal(a.body.subjects[0].outcomes.length,2);
  a=await request('/subjects/export.xlsx');assert.equal(a.status,200);assert.deepEqual(readSubjectsWorkbook(a.body),rows);
  a=await request('/subjects/template.xlsx');assert.equal(a.status,200);assert.deepEqual(readSubjectsWorkbook(a.body),[]);
  assert.equal((await request('/subjects/export.xlsx','GET',null,'')).status,200);
  const unauth=await fetch(base+'/api/subjects/export.xlsx');assert.equal(unauth.status,401);
 }finally{await stopTestServersAndRemoveTemp(proc,dir);}
});
