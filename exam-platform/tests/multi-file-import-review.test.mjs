import test from 'node:test';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdtempSync,readFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {randomBytes} from 'node:crypto';
import net from 'node:net';
import {writeQuestionsWord} from '../khao-thi/office-word.mjs';
import {writeOfficeWorkbook} from '../khao-thi/subject-xlsx.mjs';
import {stopTestServersAndRemoveTemp} from './process-cleanup.mjs';

const root=resolve(fileURLToPath(new URL('../',import.meta.url)));
async function freePort(){const server=net.createServer();await new Promise(r=>server.listen(0,'127.0.0.1',r));const port=server.address().port;await new Promise(r=>server.close(r));return port;}
const secret=()=>randomBytes(40).toString('hex');

test('Word/Excel multi-file preview: separate file tabs, persisted edits, atomic rejection and deduplicated commit', {timeout:90_000},async()=>{
 const dir=mkdtempSync(join(tmpdir(),'uhs-multi-import-'));
 const port=await freePort(),officeToken=secret();
 const env={...process.env,KHAO_THI_DATA_DIR:dir,KHAO_THI_PORT:String(port),KHAO_THI_HOST:'127.0.0.1',OFFICE_ADMIN_TOKEN:officeToken,EXAM_TRANSFER_KEY:secret()};
 const base=`http://127.0.0.1:${port}/api`;let server;
 const start=async()=>{server=spawn(process.execPath,[join(root,'khao-thi/server.mjs')],{cwd:root,env,stdio:'ignore'});for(let i=0;i<100;i++){try{if((await fetch(base+'/health')).ok)return;}catch{}await new Promise(r=>setTimeout(r,60));}throw Error('Khảo thí server did not start');};
 const stop=async()=>{if(!server)return;const p=server;server=null;if(p.exitCode!==null||p.signalCode!==null)return;p.kill();await new Promise(r=>p.once('exit',r));};
 const api=async(path,method='GET',data)=>{const response=await fetch(base+path,{method,headers:{Authorization:`Bearer ${officeToken}`,...(data===undefined?{}:{'Content-Type':'application/json'})},body:data===undefined?undefined:JSON.stringify(data)});return {status:response.status,data:await response.json()};};
 const row=(stem)=>['TST101','CH01',1,stem,'Đúng','Sai A','Sai B','Sai C','A','GV Nguyễn'];
 const toFile=(name,bytes)=>({name,data:Buffer.from(bytes).toString('base64')});
 try{
  await start();
  assert.equal((await api('/subjects','POST',{code:'TST101',name:'Môn kiểm thử',outcomes:[{code:'CH01',title:'Kiến thức'}]})).status,200);
  const files=[
   toFile('Nhap-Cau-1.docx',writeQuestionsWord([row('Câu một từ tệp Word A?')])),
   toFile('Nhap-Cau-2.docx',writeQuestionsWord([row('Câu hai từ tệp Word B?')])),
   toFile('Nhap-Cau-3.xlsx',writeOfficeWorkbook(['Mã môn','CĐR','Độ khó','Nội dung câu hỏi','Phương án A','Phương án B','Phương án C','Phương án D','Đáp án đúng','Giảng viên'],[row('Câu ba từ tệp Excel C?')],'Cau hoi'))
  ];
  let preview=await api('/questions/import/batch','POST',{mode:'append',updatedAt:null,files});
  assert.equal(preview.status,200,JSON.stringify(preview.data));
  assert.deepEqual(preview.data.files.map(x=>x.count),[1,1,1]);
  assert.equal(new Set(preview.data.items.map(x=>x.sourceId)).size,3);
  assert.deepEqual(preview.data.items.map(x=>x.sourceFile),files.map(x=>x.name));
  assert.equal((await api('/state')).data.questions.length,0,'preview must not publish questions');
  const before=preview.data.updatedAt;
  const bad=await api('/questions/import/batch','POST',{mode:'append',updatedAt:before,files:[files[0],{name:'bad.docx',data:Buffer.from('not office doc').toString('base64')}]});
  assert.equal(bad.status,400);assert.match(bad.data.error,/bad.docx/);
  assert.equal((await api('/questions/import/draft')).data.items.length,3,'invalid file must not change stage');
  const edited=preview.data.items.map(x=>({...x,selected:x.sourceFile!=='Nhap-Cau-2.docx'}));
  const saved=await api('/questions/import/draft','PUT',{items:edited,updatedAt:before});
  assert.equal(saved.status,200,JSON.stringify(saved.data));
  assert.equal((await api('/questions/import/draft','PUT',{items:edited,updatedAt:before})).status,409);
  const appended=await api('/questions/import/batch','POST',{mode:'append',updatedAt:saved.data.updatedAt,files:[files[0]]});
  assert.equal(appended.status,200,JSON.stringify(appended.data));
  assert.equal(appended.data.items.length,4);
  assert.equal(new Set(appended.data.items.map(x=>x.rowId)).size,4);
  await stop();await start();
  const resumed=await api('/questions/import/draft');assert.equal(resumed.data.items.length,4);
  assert.equal(resumed.data.items.filter(x=>x.selected).length,3);
  const committed=await api('/questions/import/draft/commit','POST',{updatedAt:resumed.data.updatedAt});
  assert.equal(committed.status,200,JSON.stringify(committed.data));
  assert.deepEqual([committed.data.imported,committed.data.duplicates],[2,1]);
  assert.equal((await api('/state')).data.questions.length,2);
  const emptyStage=(await api('/questions/import/draft')).data;
  assert.equal(emptyStage.items.length,0);
  assert.equal(committed.data.updatedAt,emptyStage.updatedAt,'commit returns new revision of empty draft');
  // Regression: on the same page, a second import must use the new revision.
  // Previously the UI reset updatedAt to null, causing a 409 conflict.
  const next=await api('/questions/import/batch','POST',{mode:'append',updatedAt:committed.data.updatedAt,files:[
   toFile('Tiep-Tuc-Nhap.docx',writeQuestionsWord([row('Câu mới nhập sau khi đã xác nhận đợt trước?')]))
  ]});
  assert.equal(next.status,200,JSON.stringify(next.data));
  assert.equal(next.data.items.length,1);
  assert.equal(next.data.files[0].name,'Tiep-Tuc-Nhap.docx');
  const secondCommit=await api('/questions/import/draft/commit','POST',{updatedAt:next.data.updatedAt});
  assert.equal(secondCommit.status,200,JSON.stringify(secondCommit.data));
  assert.equal(secondCommit.data.imported,1);
  assert.equal((await api('/state')).data.questions.length,3);
  // Real concurrent edits are still guarded; stale revisions must not overwrite.
  assert.equal((await api('/questions/import/batch','POST',{mode:'append',updatedAt:next.data.updatedAt,files:[files[0]]})).status,409);
 }finally{await stopTestServersAndRemoveTemp(server?[server]:[],dir);}
});

// The original bug was in the browser after a successful commit: it discarded
// the server revision and the next upload got a false 409 conflict.
test('browser keeps cleared draft revision for subsequent imports',()=>{
 const script=readFileSync(join(root,'khao-thi/public/app.js'),'utf8');
 assert.match(script,/importUpdatedAt=result\.updatedAt;importDirty=false;activeImportSource=/);
 assert.match(script,/const latestStage=await api\('\/questions\/import\/draft'\)/);
});
