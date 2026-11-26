import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdtempSync,rmSync,readFileSync,existsSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {randomBytes} from 'node:crypto';
import net from 'node:net';
import {fileURLToPath} from 'node:url';
const root=resolve(fileURLToPath(new URL('../',import.meta.url)));
const secret=()=>randomBytes(42).toString('hex');
async function freePort(){const s=net.createServer();await new Promise(r=>s.listen(0,'127.0.0.1',r));const port=s.address().port;await new Promise(r=>s.close(r));return port;}
const run=(file,args,env)=>new Promise((resolve,reject)=>{
 const p=spawn(process.execPath,[join(root,'scripts',file),...args],{cwd:root,env,stdio:['ignore','pipe','pipe']});let log='';p.stdout.on('data',b=>log+=b);p.stderr.on('data',b=>log+=b);p.on('error',reject);p.on('close',code=>resolve({code,log}));
});
// This integration includes 7,500 questions and hundreds of real scrypt hashes.
// Measured at ~128s alone on Windows; allow bounded headroom under parallel CI load.
test('question import staged preview persists; selection/dedupe; without question versions; five historical scheduled example exams', {timeout:300000},async()=>{
 const dir=mkdtempSync(join(tmpdir(),'uhs-version-historical-')),port=await freePort(),token=secret();
 const env={...process.env,KHAO_THI_DATA_DIR:dir,KHAO_THI_PORT:String(port),KHAO_THI_HOST:'127.0.0.1',OFFICE_ADMIN_TOKEN:token,EXAM_TRANSFER_KEY:secret()};
 let server;
 const start=async()=>{server=spawn(process.execPath,[join(root,'khao-thi/server.mjs')],{cwd:root,env,stdio:'ignore'});for(let i=0;i<100;i++){try{const r=await fetch(`http://127.0.0.1:${port}/api/health`);if(r.ok)return;}catch{}await new Promise(r=>setTimeout(r,50));}throw Error('Server did not start');};
 const stop=async()=>{if(server){const p=server;server=null;if(p.exitCode!==null||p.signalCode!==null)return;p.kill();if(p.exitCode===null&&p.signalCode===null)await new Promise(r=>p.once('exit',r));}};
 const api=async(path,method='GET',body,auth=true)=>{const r=await fetch(`http://127.0.0.1:${port}/api${path}`,{method,headers:{...(auth?{Authorization:`Bearer ${token}`}:{}) ,...(body===undefined?{}:{'Content-Type':'application/json'})},body:body===undefined?undefined:JSON.stringify(body)});return {status:r.status,data:await r.json()};};
 try{
  await start();
  assert.equal((await api('/questions/import/draft','GET',undefined,false)).status,401);
  const sub=(await api('/subjects','POST',{code:'TST-IMPORT',name:'Thử nhập',outcomes:[{code:'CH01',title:'Chương 1'}]}));assert.equal(sub.status,200);
  const question={subjectId:sub.data.id,outcomeCode:'CH01',difficulty:3,stem:'Câu hỏi kiểm tra phiên bản?',choices:['Một','Hai','Ba','Bốn'],correctIndex:0,author:'Giảng viên'};
  const one=await api('/questions','POST',question);assert.equal(one.status,200);assert(!Object.hasOwn(one.data,'version'));assert(!Object.hasOwn(one.data,'revisionHistory'));
  let changed=await api(`/questions/${one.data.id}`,'PATCH',{stem:'Câu hỏi kiểm tra phiên bản đã sửa?'});assert.equal(changed.status,200);assert(!Object.hasOwn(changed.data,'version'));assert(!Object.hasOwn(changed.data,'revisionHistory'));
  const withoutChange=await api(`/questions/${one.data.id}`,'PATCH',{stem:'Câu hỏi kiểm tra phiên bản đã sửa?'});assert(!Object.hasOwn(withoutChange.data,'version'));
  let stage=await api('/questions/import/draft','PUT',{items:[
   {rowId:'row1',selected:true,question:{...question,stem:'Câu mới chưa được xuất bản'}},
   {rowId:'row2',selected:true,question:{...question,stem:'Câu mới chưa được xuất bản'}},
   {rowId:'row3',selected:false,question:{...question,stem:'Câu không chọn'}},
  ]});assert.equal(stage.status,200);assert.equal(stage.data.items.length,3);
  const before=await api('/state');assert.equal(before.data.questions.length,1);
  assert(existsSync(join(dir,'khao-thi.sqlite')));
  const db=new DatabaseSync(join(dir,'khao-thi.sqlite'),{readOnly:true});
  assert.equal(JSON.parse(db.prepare(`SELECT value FROM AppMeta WHERE key='question-import-stage'`).get().value).items.length,3);db.close();
  await stop();await start();
  stage=await api('/questions/import/draft');assert.equal(stage.data.items.length,3);
  const wrong=await api('/questions/import/draft/commit','POST',{updatedAt:'wrong'});assert.equal(wrong.status,409);
  const committed=await api('/questions/import/draft/commit','POST',{updatedAt:stage.data.updatedAt});
  assert.equal(committed.status,200);assert.deepEqual([committed.data.imported,committed.data.duplicates],[1,1]);
  assert.equal((await api('/state')).data.questions.length,2);
  assert.equal((await api('/questions/import/draft')).data.items.length,0);
  // The five past campaigns require the real fixture question bank; import without wiping test questions.
  const faculty=await run('seed-faculty-7500.mjs',['--apply','--confirm=SEED_FACULTY_7500'],env);assert.equal(faculty.code,0,faculty.log.slice(-2500));
  const out=join(dir,'private-credentials.json');
  const history=await run('seed-historical-exams.mjs',['--apply','--confirm=SEED_HISTORICAL_UHS',`--output=${out}`],env);assert.equal(history.code,0,history.log.slice(-2500));
  const data=(await api('/state')).data;
  const historical=data.campaigns.filter(x=>x.code.startsWith('KT-'));
  assert.equal(historical.length,5);assert.equal(historical.reduce((n,c)=>n+c.students.length,0),232);
  assert.equal(historical.reduce((n,c)=>n+c.rooms.length,0),11);assert.equal(historical.reduce((n,c)=>n+c.proctors.length,0),22);
  assert(historical.every(c=>c.rooms.every(r=>r.proctorCodes.length===2)));
  assert(historical.every(c=>Date.parse(c.plannedStart)<Date.parse('2026-11-20T00:00:00+07:00')));
  assert.equal(data.imports.length,0,'historical schedule is not fake submitted results');
  const credentials=JSON.parse(readFileSync(out,'utf8'));assert.equal(credentials.entries.length,5);
  const verify=await run('seed-historical-exams.mjs',['--verify'],env);assert.equal(verify.code,0,verify.log);
  const again=await run('seed-historical-exams.mjs',['--apply','--confirm=SEED_HISTORICAL_UHS',`--output=${out}`],env);assert.notEqual(again.code,0);
 }finally{await stop();rmSync(dir,{recursive:true,force:true});}
});
