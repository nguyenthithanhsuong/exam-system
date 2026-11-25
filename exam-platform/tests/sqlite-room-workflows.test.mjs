import { stopTestServersAndRemoveTemp } from './process-cleanup.mjs';
import {pinHash} from '../thi/secure.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { DatabaseSync } from 'node:sqlite';
import { mkdtempSync, readFileSync, writeFileSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { randomBytes } from 'node:crypto';
import net from 'node:net';
import { openSqliteOfficeStore } from '../khao-thi/db-store.mjs';
import { openSqliteRoomStore } from '../thi/db-store.mjs';

const root=resolve(import.meta.dirname,'..');
const random=()=>randomBytes(48).toString('hex');
async function port(){const server=net.createServer();await new Promise(r=>server.listen(0,'127.0.0.1',r));const n=server.address().port;await new Promise(r=>server.close(r));return n;}
async function ready(url,p){for(let i=0;i<120;i++){if(p.exitCode!==null)throw Error('Server exited early');try{if((await fetch(url+'/api/health')).ok)return;}catch{}await new Promise(r=>setTimeout(r,50));}throw Error('Server startup timeout');}
async function req(url,path,method='GET',body,token){const r=await fetch(url+'/api'+path,{method,headers:{...(token?{Authorization:`Bearer ${token}`}:{}) ,...(body!==undefined?{'Content-Type':'application/json'}:{})},body:body===undefined?undefined:JSON.stringify(body)});return {status:r.status,body:await r.json()};}

test('SQLite loads existing JSON once, retains backups and observes Prisma Studio writes',()=>{
 const directory=mkdtempSync(join(tmpdir(),'studio-data-'));
 const office=join(directory,'office'),room=join(directory,'lan');mkdirSync(office);mkdirSync(room);
 const source={version:2,subjects:[{id:'S1',code:'LTP',name:'Lập trình',outcomes:[{code:'CH1',title:'Chương 1'}]}],questions:[]};
 writeFileSync(join(office,'question-bank.json'),JSON.stringify(source));
 writeFileSync(join(room,'room.json'),JSON.stringify({version:1,bundle:null,startedAt:null,attempts:{},incidents:[],extensions:{},audit:[],exports:[],acknowledged:null,lastPurge:null}));
 let store,lan;
 try{
  store=openSqliteOfficeStore(office);
  assert.equal(store.data.subjects.length,1);
  assert.equal(store.data.subjects[0].name,'Lập trình');
  assert(existsSync(join(office,'khao-thi.sqlite')));
  const secondary=new DatabaseSync(join(office,'khao-thi.sqlite'));
  secondary.prepare('UPDATE "Subject" SET "name"=? WHERE "id"=?').run('Lập trình mới','S1');secondary.close();
  store.refresh();assert.equal(store.data.subjects[0].name,'Lập trình mới');
  store.save();assert.equal(JSON.parse(readFileSync(join(office,'question-bank.json'),'utf8')).subjects[0].name,'Lập trình');
  lan=openSqliteRoomStore(room);assert.equal(lan.state.bundle,null);
  assert(existsSync(join(room,'thi-lan.sqlite')));
  assert(existsSync(join(room,'room.json')),'original LAN JSON is kept for recovery');
 }finally{store?.close();lan?.close();rmSync(directory,{recursive:true,force:true});}
});

test('edit room while assigning; lock freezes; cancel running LAN package and import another', {timeout:40_000},async()=>{
 const directory=mkdtempSync(join(tmpdir(),'room-workflow-')),oport=await port(),lport=await port();
 const secret=random(),offToken=random(),adminToken=random();
 const office=`http://127.0.0.1:${oport}`,lan=`http://127.0.0.1:${lport}`;
 const children=[];
 const start=(file,env)=>{const p=spawn(process.execPath,[resolve(root,file)],{cwd:root,env:{...process.env,...env},stdio:'ignore'});children.push(p);return p;};
 const ask=(where,path,method='GET',body,token=where===office?offToken:adminToken)=>req(where,path,method,body,token);
 try{
  const a=start('khao-thi/server.mjs',{KHAO_THI_PORT:String(oport),KHAO_THI_DATA_DIR:join(directory,'office'),OFFICE_ADMIN_TOKEN:offToken,EXAM_TRANSFER_KEY:secret});
  const b=start('thi/server.mjs',{THI_PORT:String(lport),THI_DATA_DIR:join(directory,'lan'),ROOM_ADMIN_TOKEN:adminToken,EXAM_TRANSFER_KEY:secret,ROOM_OPERATOR_CODE:'NVKT01',ROOM_OPERATOR_PIN_HASH:pinHash('pin-local-test')});
  await Promise.all([ready(office,a),ready(lan,b)]);
  const seed=await ask(office,'/demo/seed','POST',{});assert.equal(seed.status,200,JSON.stringify(seed.body));
  const id=seed.body.campaignId;
  let state=(await ask(office,'/state')).body;let c=state.campaigns.find(x=>x.id===id);
  const [room1,room2,room3]=c.rooms;
  // Bulk roster updates after auto allocation preserve existing PIN hashes.
  const amended=c.proctors.map(p=>({code:p.code,name:p.code==='GT1'?'Giám thị cập nhật':p.name}));
  let r=await ask(office,`/campaigns/${id}/proctors`,'POST',{proctors:amended});
  assert.equal(r.status,200,JSON.stringify(r.body));assert.deepEqual(r.body.proctors,[],'no new PIN issued for existing codes');
  r=await ask(office,`/campaigns/${id}/rooms/${room1.id}`,'PATCH',{physicalCode:'LAB-EDIT',proctorCodes:['GT1'],students:room1.students});
  assert.equal(r.status,200,JSON.stringify(r.body));assert.equal(r.body.physicalCode,'LAB-EDIT');
  assert.equal((await ask(office,`/campaigns/${id}/rooms/${room1.id}/lock`,'POST',{})).status,400,'need two proctors');
  assert.equal((await ask(office,`/campaigns/${id}/rooms/${room1.id}`,'PATCH',{proctorCodes:['GT1','GT5']})).status,400,'cannot duplicate proctor in a different room of the same subject');
  assert.equal((await ask(office,`/campaigns/${id}/rooms/${room1.id}`,'PATCH',{proctorCodes:['GT1','GT2']})).status,200);
  assert.equal((await ask(office,`/campaigns/${id}/rooms/${room1.id}/lock`,'POST',{})).status,200);
  assert.equal((await ask(office,`/campaigns/${id}/rooms/${room1.id}`,'PATCH',{physicalCode:'LAB-OOPS'})).status,409);
  assert.equal((await ask(office,`/campaigns/${id}/rooms/reset`,'POST',{})).status,409,'cannot reset previously locked rooms');
  assert.equal((await ask(office,`/campaigns/${id}/proctors`,'POST',{proctors:amended})).status,409,'locked room freezes roster');
  const pkg1=await ask(office,`/export/${id}/${room1.id}`,'POST',{});assert.equal(pkg1.status,200,JSON.stringify(pkg1.body));
  r=await ask(office,`/campaigns/${id}/rooms/${room2.id}`,'PATCH',{physicalCode:'LAB-2-EDIT'});
  assert.equal(r.status,200,'unexported room remains editable after another room was exported');
  assert.equal((await ask(lan,'/admin/import','POST',pkg1.body.envelope)).status,200);
  assert.equal((await ask(lan,'/admin/cancel-package','POST',{reason:'Dữ liệu bị kẹt',confirm:'CANCEL_P1'},'invalid')).status,401);
  assert.equal((await ask(lan,'/admin/cancel-package','POST',{reason:'Dữ liệu bị kẹt',confirm:'WRONG'})).status,400);
  const noProctor=await ask(lan,'/auth','POST',{code:'GT1',pin:'legacy-pin'},null);
  assert.equal(noProctor.status,401,'giám thị không có tài khoản');
  const removedOperator=await ask(lan,'/auth','POST',{code:'NVKT01',pin:'pin-local-test'},null);
  assert.equal(removedOperator.status,401,'old operator credential is no longer accepted');
  assert.equal((await ask(lan,'/room/start','POST',{},adminToken)).status,200);
  const student=seed.body.students.find(s=>s.code===room1.students[0]);
  const auth=await ask(lan,'/auth','POST',{code:student.code,pin:student.pin},null);
  assert.equal(auth.status,200);
  assert.equal((await ask(lan,'/student/attempt','GET',undefined,auth.body.token)).status,200);
  const canceled=await ask(lan,'/admin/cancel-package','POST',{reason:'Dữ liệu bị kẹt khi đang chạy',confirm:'CANCEL_P1'});
  assert.equal(canceled.status,200,JSON.stringify(canceled.body));assert.equal(canceled.body.canceled,true);
  assert.equal((await ask(lan,'/admin/status')).body.hasBundle,false);
  assert.equal((await ask(lan,'/student/attempt','GET',undefined,auth.body.token)).status,403,'old student session invalidated');
  const db=new DatabaseSync(join(directory,'lan','thi-lan.sqlite'),{readOnly:true});
  assert.equal(db.prepare('SELECT COUNT(*) n FROM "CanceledPackage"').get().n,1);
  const recovered=JSON.parse(db.prepare('SELECT data FROM "CanceledPackage" LIMIT 1').get().data);
  assert(recovered.startedAt);assert(recovered.attempts[student.code]);
  assert.equal(db.prepare('SELECT COUNT(*) n FROM "StudentAttempt"').get().n,0,'no orphaned active attempt');db.close();
  const pkg3=await ask(office,`/export/${id}/${room3.id}`,'POST',{});assert.equal(pkg3.status,200);
  assert.equal((await ask(lan,'/admin/import','POST',pkg3.body.envelope)).status,200,'new package accepted after emergency cancel');
  assert.equal((await ask(lan,'/admin/status')).body.room.code,'P3');
 }finally{await stopTestServersAndRemoveTemp(children,directory);}
});
