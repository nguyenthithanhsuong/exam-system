import { stopTestServersAndRemoveTemp } from './process-cleanup.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, mkdtempSync, existsSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import {spawn, spawnSync} from 'node:child_process';
import {createServer} from 'node:net';
import {randomBytes} from 'node:crypto';
import {readSubjectsWorkbook,readOfficeWorkbook,planSubjectsImport} from '../khao-thi/subject-xlsx.mjs';
const root=resolve(import.meta.dirname,'..');
const folder=resolve(root,'scripts/legacy-fixtures/operations');
const load=f=>JSON.parse(readFileSync(join(folder,f),'utf8'));
const csv=(f,h)=>readOfficeWorkbook(readFileSync(join(folder,f)),h);
const token=randomBytes(32).toString('hex');
const port=()=>new Promise(done=>{const s=createServer();s.listen(0,'127.0.0.1',()=>{const p=s.address().port;s.close(()=>done(p));});});
const ready=async(u,proc)=>{for(let i=0;i<100;i++){if(proc.exitCode!==null)throw Error('server terminated');try{const r=await fetch(u);if(r.ok)return;}catch{}await new Promise(r=>setTimeout(r,50));}throw Error('server did not start');};

test('complete examples: real XLSX + 1/3/5 rooms × 2 proctors, no stored PINs',()=>{
 const rows=readSubjectsWorkbook(readFileSync(join(folder,'mon-hoc-5mon-25cdr.xlsx')));
 assert.equal(rows.length,25);assert.equal(new Set(rows.map(r=>r[0])).size,5);
 const existing=rows.reduce((acc,[code,name,cdr,title])=>{let x=acc.find(y=>y.code===code);if(!x){x={code,name,outcomes:[]};acc.push(x);}x.outcomes.push({code:cdr,title});return acc;},[]);
 assert.equal(planSubjectsImport(rows,[]).summary.newSubjects,5);
 assert.equal(planSubjectsImport(rows,existing).summary.unchanged,25);
 for(const [name,n,rooms] of [['01phong',24,1],['03phong',78,3],['05phong',150,5]]){
  const sv=csv(`sinh-vien-${name}.xlsx`,['Mã sinh viên','Họ tên','Lớp']),gt=csv(`giam-thi-${name}.xlsx`,['Mã giám thị','Họ tên']),plan=csv(`phan-phong-${name}.xlsx`,['Mã phòng','Phòng máy','Mã sinh viên','Mã giám thị 1','Mã giám thị 2']);
  assert.equal(sv.length,n);assert.equal(gt.length,2*rooms);assert.equal(plan.length,n);
  assert(sv.every(x=>x.length===3));assert(gt.every(x=>x.length===2));
  assert.equal(new Set(sv.map(x=>x[0])).size,n);assert.equal(new Set(gt.map(x=>x[0])).size,2*rooms);
  assert.equal(new Set(plan.map(r=>r[2])).size,n);
  assert(plan.every(r=>r[3]&&r[4]));
 }
 assert.equal(load('ky-thi-05phong.json').roomCount,5);
 for(const file of ['ky-thi-05phong.json'])assert(!/"pin"\s*:|"pinHash"\s*:|"password"\s*:/i.test(readFileSync(join(folder,file),'utf8')));
});

test('operations CLI seeds complete campaign + generated PINs only in ignored private output; idempotence guard',async()=>{
 const dir=mkdtempSync(join(tmpdir(),'uhs-operations-example-')),p=await port(),out=join(dir,'secret.json'),base=`http://127.0.0.1:${p}`;
 const env={...process.env,KHAO_THI_PORT:String(p),KHAO_THI_DATA_DIR:join(dir,'data'),OFFICE_ADMIN_TOKEN:token,EXAM_TRANSFER_KEY:randomBytes(32).toString('hex')};
 const proc=spawn(process.execPath,[resolve(root,'khao-thi/server.mjs')],{cwd:root,env,stdio:['ignore','ignore','pipe']});
 let serverErrors='';proc.stderr.on('data',part=>{serverErrors+=String(part);});
 const request=async(path,method='GET',body)=>{const r=await fetch(base+'/api'+path,{method,headers:{Authorization:`Bearer ${token}`,Connection:'close',...(body===undefined?{}:{'Content-Type':'application/json'})},body:body===undefined?undefined:JSON.stringify(body)}); const j=await r.json();assert.equal(r.status,200,JSON.stringify(j));return j;};
 try{
  await ready(base+'/api/health',proc);
  const s=await request('/subjects','POST',{code:'LTP101',name:'Kỹ thuật lập trình',outcomes:[{code:'CH01',title:'Biến, kiểu dữ liệu và phạm vi'}]});
  // Need only 50 items, not 7,500, to run the complete CLI integration against a temporary bank.
  await request('/questions/import','POST',{questions:Array.from({length:50},(_,i)=>({subjectCode:s.code,outcomeCode:'CH01',difficulty:1,stem:`[DEMO-OPERATIONS] Câu hỏi ${i+1}`,choices:['A','B','C','D'],correctIndex:0}))});
  await request('/matrices','POST',{code:'MT-LTP101-01',name:'Ma trận chạy thử',rows:[{subjectId:s.id,outcomeCode:'CH01',difficulty:1,count:50}]});
  const call=flags=>spawnSync(process.execPath,['scripts/seed-operations-examples.mjs',...flags],{cwd:root,env,encoding:'utf8',timeout:60000});
  const preview=call(['--preview']);assert.equal(preview.status,0,preview.stderr);assert.equal((await request('/state')).campaigns.length,0);
  const apply=call(['--apply','--confirm=SEED_OPERATIONS_EXAMPLES',`--output=${out}`]);assert.equal(apply.status,0,apply.stderr);assert(existsSync(out));assert(existsSync(out.replace(/\.json$/i,'.xlsx')));
  const privateResult=JSON.parse(readFileSync(out,'utf8'));assert.equal(privateResult.status,'CREATED');assert.equal(privateResult.students.length,150);assert.equal(privateResult.proctors.length,10);assert.equal(privateResult.rooms.length,5);assert.equal(privateResult.rooms[0].proctors.length,2);assert(privateResult.students[0].pin);
  let state;try{state=await request('/state');}catch(e){throw Error(`Server failed after CLI apply (exit=${proc.exitCode}, signal=${proc.signalCode}): ${serverErrors.slice(-3000)}; original: ${e.message}`); }assert.equal(state.campaigns.length,1);assert(!JSON.stringify(state).includes(privateResult.students[0].pin));
  const verify=call(['--verify']);assert.equal(verify.status,0,verify.stderr);
  const rerun=call(['--apply','--confirm=SEED_OPERATIONS_EXAMPLES',`--output=${join(dir,'do-not-create.json')}`]);assert.notEqual(rerun.status,0);assert(!existsSync(join(dir,'do-not-create.json')));
 } finally {await stopTestServersAndRemoveTemp(proc,dir);}
});
