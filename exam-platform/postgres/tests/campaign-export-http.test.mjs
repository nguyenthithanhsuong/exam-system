import test from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { spawn } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import net from 'node:net';
import { unzipOffice } from '../../shared/office-xlsx.mjs';
import { stopTestServersAndRemoveTemp } from '../../tests/process-cleanup.mjs';
const root=resolve(import.meta.dirname,'../..');

test('Khảo thí HTTP runtime: campaign key, ZIP, multi-ca LAN handoff, incidents and receipt (mock Prisma)',{timeout:90000},async()=>{
  const dir=mkdtempSync(join(tmpdir(),'office-zip-test-')),children=[];
  try {
    for(const name of ['khao-thi','thi','shared','ui','postgres']) cpSync(join(root,name),join(dir,name),{recursive:true,filter:src=>!/(?:^|[\\/])(?:node_modules|generated|data|outputs|\.next[^\/]*|\.env(?:\..*)?)(?:$|[\\/])/.test(src.slice(root.length))});
    // Same isolated adapter pattern as compatibility.test.mjs; no production DB connection.
    writeFileSync(join(dir,'postgres','client.mjs'),`import {officeTables,lanTables,lanMultiRoomTables,keyFor} from './tables.mjs';
import {existsSync,readFileSync,writeFileSync,mkdirSync,renameSync} from 'node:fs';
import {join} from 'node:path';
export async function connect(app){const tables=app==='khao-thi'?officeTables:[...lanTables,...lanMultiRoomTables],dir=process.env[app==='khao-thi'?'KHAO_THI_DATA_DIR':'THI_DATA_DIR'];mkdirSync(dir,{recursive:true});const file=join(dir,'mock.json');const read=()=>existsSync(file)?JSON.parse(readFileSync(file,'utf8')):Object.fromEntries(tables.map(t=>[t,[]]));const client=rows=>Object.fromEntries(tables.map(t=>[t[0].toLowerCase()+t.slice(1),{findMany:async()=>structuredClone(rows[t]),createMany:async({data})=>rows[t].push(...structuredClone(data)),deleteMany:async({where})=>{let k=keyFor(t);rows[t]=rows[t].filter(x=>!where[k].in.includes(x[k]));},update:async({where,data})=>{let k=keyFor(t);const index=rows[t].findIndex(x=>x[k]===where[k]);const row=rows[t][index];Object.assign(row,structuredClone(data));if(t==='ExamRoom'){rows[t].splice(index,1);rows[t].push(row);}}}]));return {$transaction:async fn=>{const rows=read(),result=await fn(client(rows));const tmp=file+'.'+process.pid;writeFileSync(tmp,JSON.stringify(rows));renameSync(tmp,file);return result;},$disconnect:async()=>{}};}
`);
    writeFileSync(join(dir,'postgres','persistent-auth.mjs'),`import {createSessionRegistry} from './auth-session.mjs';export function createPersistentRegistry(model,app,secret){const r=createSessionRegistry(app,secret);return {...r,revokeWhere:async w=>{for(const [id,s] of r.sessions)if((!w.bundleId||w.bundleId===s.bundleId)&&(!w.code||w.code===s.code)&&(!w.role||(typeof w.role==='object'?w.role.in?.includes(s.role):w.role===s.role)))r.sessions.delete(id);}};}`);
    writeFileSync(join(dir,'postgres','passwords.mjs'),`export {verifyOfficePassword} from '../khao-thi/office-auth.mjs';export {pinHash as hashPin,verifyPin} from '../thi/secure.mjs';`);

    writeFileSync(join(dir,'khao-thi','http-test.mjs'),`import http from 'node:http';import {dispatch} from './postgres-runtime.mjs';let tail=Promise.resolve();http.createServer((req,res)=>{tail=tail.then(()=>dispatch(req,res));}).listen(Number(process.env.KHAO_THI_PORT),'127.0.0.1');`);
    const listener=net.createServer();await new Promise(r=>listener.listen(0,'127.0.0.1',r));const port=listener.address().port;await new Promise(r=>listener.close(r));
    const base=`http://127.0.0.1:${port}`,token=randomBytes(32).toString('hex'),key=randomBytes(32).toString('hex');
    const child=spawn(process.execPath,[join(dir,'khao-thi','http-test.mjs')],{cwd:dir,env:{...process.env,KHAO_THI_PORT:String(port),KHAO_THI_DATA_DIR:join(dir,'office-data'),OFFICE_ADMIN_TOKEN:token,EXAM_TRANSFER_KEY:key,EXAM_PG_COMPAT:'YES'},stdio:'inherit'});children.push(child);
    let ready=false;for(let i=0;i<150;i++){if(child.exitCode!==null)throw Error('Office mock process exited');try{ready=(await fetch(base+'/api/health')).ok;}catch{}if(ready)break;await new Promise(r=>setTimeout(r,50));}assert(ready,'Office mock server not ready');
    const req=(path,method='GET',body,auth=true)=>fetch(base+'/api'+path,{method,headers:{...(auth?{Authorization:`Bearer ${token}`}:{ }),...(body!==undefined?{'Content-Type':'application/json'}:{})},body:body===undefined?undefined:JSON.stringify(body),signal:AbortSignal.timeout(30000)});
    async function ok(path,method='GET',body){const r=await req(path,method,body),data=await r.json();assert.equal(r.status,200,JSON.stringify(data));return data;}
    const seed=await ok('/demo/seed','POST',{}),state=await ok('/state'),source=state.campaigns.find(c=>c.id===seed.campaignId);
    const campaign=await ok('/campaigns','POST',{code:'ZIP-REGRESSION',name:'Mixed subject ZIP regression',subjectIds:source.subjectIds,subjectExams:source.subjectExams});
    const path=`/campaigns/${campaign.id}`;
    await ok(path+'/students','POST',{students:[{code:'QA1',name:'Test Student',className:'QA'}]});
    await ok(path+'/proctors','POST',{proctors:[{code:'GT1',name:'Test Proctor 1'},{code:'GT2',name:'Test Proctor 2'}]});
    const [a,b]=source.subjectIds,makePaper=async subjectId=>ok('/papers','POST',{campaignId:campaign.id,subjectId,templateId:state.matrices.find(m=>m.rows.every(r=>r.subjectId===subjectId)).id,title:`ZIP test ${subjectId}`});
    const pA=await makePaper(a),pB=await makePaper(b);
    const roomA=(await ok(path+'/rooms/auto','POST',{subjectId:a,count:1,physicalCodes:['LAB101']})).rooms[0];
    const roomB=(await ok(path+'/rooms/auto','POST',{subjectId:b,count:1,physicalCodes:['LAB101']})).rooms[0];
    const handoff=await ok(path+'/handoff-key','POST',{});assert.equal(handoff.envelope.kind,'exam-campaign-key');
    const batch=path+'/export.zip';assert.equal((await req(batch,'POST',undefined,false)).status,401);assert.equal((await req(batch,'POST')).status,409);
    await ok(`/papers/${pA.id}/lock`,'POST',{});
    async function download(){const r=await req(batch,'POST');assert.equal(r.status,200,await (r.ok?Promise.resolve(''):r.text()));assert.match(r.headers.get('content-type'),/application\/zip/);assert.match(r.headers.get('server-timing'),/prepare;dur=.*zip;dur=.*persist;dur=/);return unzipOffice(Buffer.from(await r.arrayBuffer()));}
    const zipA=await download();assert.equal(zipA.size,1);
    const afterA=(await ok('/state')).campaigns.find(c=>c.id===campaign.id);assert.equal(afterA.rooms.find(r=>r.id===roomA.id).exports.length,1);assert.equal(afterA.rooms.find(r=>r.id===roomB.id).exports.length,0);
    const single=await ok(`/export/${campaign.id}/${roomA.id}`,'POST',{});assert.equal(single.reexport,true);assert.deepEqual(JSON.parse([...zipA.values()][0]),single.envelope);
    await ok(`/papers/${pB.id}/lock`,'POST',{});
    const zipAB=await download();assert.equal(zipAB.size,2);assert.equal(zipAB.get([...zipA.keys()][0]),[...zipA.values()][0]);
    const zipAgain=await download();assert.deepEqual([...zipAgain].sort(),[...zipAB].sort());
    const afterAB=(await ok('/state')).campaigns.find(c=>c.id===campaign.id);assert(afterAB.rooms.every(r=>r.exports.length===1&&r.lockedAt));
    // End-to-end handoff across two sittings of the same physical lab.
    writeFileSync(join(dir,'thi','http-test.mjs'),`import http from 'node:http';import {dispatch} from './postgres-runtime.mjs';let tail=Promise.resolve();http.createServer((req,res)=>{tail=tail.then(()=>dispatch(req,res));}).listen(Number(process.env.THI_PORT),'127.0.0.1');`);
    const ln=net.createServer();await new Promise(r=>ln.listen(0,'127.0.0.1',r));const lp=ln.address().port;await new Promise(r=>ln.close(r));
    const adminPin=randomBytes(32).toString('hex'),lan=`http://127.0.0.1:${lp}`;
    const l=spawn(process.execPath,[join(dir,'thi','http-test.mjs')],{cwd:dir,env:{...process.env,THI_PORT:String(lp),LAN_ROOM_CODES:'M1,M2,M3,M4,M5',THI_DATA_DIR:join(dir,'lan-data'),ROOM_ADMIN_TOKEN:adminPin,EXAM_TRANSFER_KEY:key,EXAM_PG_COMPAT:'YES'},stdio:'inherit'});children.push(l);
    let live=false;for(let i=0;i<150;i++){if(l.exitCode!==null)throw Error('LAN mock exited');try{live=(await fetch(lan+'/api/health')).ok;}catch{}if(live)break;await new Promise(r=>setTimeout(r,50));}assert(live);
    async function lr(path,method='GET',body,token=adminPin,room='M1'){const r=await fetch(lan+'/api'+path,{method,headers:{Authorization:`Bearer ${token}`,'X-Exam-Room':room,...(body!==undefined?{'Content-Type':'application/json'}:{})},body:body===undefined?undefined:JSON.stringify(body)});return {status:r.status,data:await r.json()};}
    async function lo(...args){const r=await lr(...args);assert.equal(r.status,200,JSON.stringify(r.data));return r.data;}
    const damage=(envelope,field='ciphertext')=>{const buf=Buffer.from(envelope[field],'base64');buf[0]^=1;return {...envelope,[field]:buf.toString('base64')};};
    assert.equal((await lr('/admin/register-campaign','POST',damage(handoff.envelope))).status,400);
    assert.equal((await lr('/admin/register-campaign','POST',single.envelope)).status,400);
    const registered=await lo('/admin/register-campaign','POST',handoff.envelope);assert.equal(registered.roomCount,2);
    const again=await lo('/admin/register-campaign','POST',handoff.envelope);assert.deepEqual(again.chair,registered.chair);
    const chair=(await lo('/auth','POST',{role:'CHAIR',code:registered.chair.code,pin:registered.chair.pin})).token;
    const packA={packages:[{format:'json',content:single.envelope}]},packAB={packages:[{format:'zip',content:(await import('../../shared/office-xlsx.mjs')).zipOffice(Object.fromEntries(zipAB)).toString('base64')}]};
    assert.equal((await lr('/chair/import-batch','POST',packAB)).status,403);
    assert.equal((await lo('/chair/package-batch-preview','POST',packAB,chair)).packages.length,2);
    assert.equal((await lo('/chair/overview','GET',undefined,chair)).pendingPackages.length,0);
    const damagedZip=(await import('../../shared/office-xlsx.mjs')).zipOffice({'valid.json':JSON.stringify(single.envelope),'bad.json':JSON.stringify(damage(single.envelope))});
    assert.equal((await lr('/chair/import-batch','POST',{packages:[{format:'zip',content:damagedZip.toString('base64')}]},chair)).status,400);
    assert.equal((await lo('/chair/overview','GET',undefined,chair)).pendingPackages.length,0);
    const singleZip=(await import('../../shared/office-xlsx.mjs')).zipOffice(Object.fromEntries(zipA));
    await lo('/chair/import-batch','POST',{packages:[{format:'zip',content:singleZip.toString('base64')}]},chair);
    const assigned=await lo('/chair/assign-package','POST',{bundleId:single.bundleId,roomCode:'M1'},chair);
    assert.equal((await lr('/room/start','POST',{})).status,403);
    await lo('/room/start','POST',{},chair);
    const pc=assigned.credentials.proctors[0],proctor=(await lo('/auth','POST',{role:'PROCTOR',code:pc.code,pin:pc.pin})).token;
    const pinRes=await req(path+`/rooms/${roomA.id}/pins.xlsx`,'POST');assert.equal(pinRes.status,200);
    const {readRoomPinsWorkbook,readCampaignPinsWorkbook}=await import('../../khao-thi/subject-xlsx.mjs');
    const roster=readRoomPinsWorkbook(Buffer.from(await pinRes.arrayBuffer()));
    assert.equal((await req(path+'/pins.zip','POST',undefined,false)).status,401);
    const pinZipRes=await req(path+'/pins.zip','POST');assert.equal(pinZipRes.status,200);
    assert.match(pinZipRes.headers.get('content-type'),/application\/zip/);
    const pinZipEntries=unzipOffice(Buffer.from(await pinZipRes.arrayBuffer()),{binary:true});
    assert.equal(pinZipEntries.size,3);
    const masterPins=readCampaignPinsWorkbook(pinZipEntries.get('PIN-ky-thi-ZIP-REGRESSION-tong-hop.xlsx'));
    const roomPinFiles=[...pinZipEntries.entries()].filter(([name])=>name.startsWith('theo-phong/')).map(([,buf])=>readRoomPinsWorkbook(buf));
    assert.equal(masterPins.length,1);
    assert.equal(masterPins[0][6],roster[0][5],'Campaign master PIN must match single-room PIN');
    for(const rf of roomPinFiles) assert.equal(rf[0][5],roster[0][5],'All room sheets must carry the same shared PIN');
    const student=(await lo('/auth','POST',{role:'STUDENT',code:roster[0][1],pin:roster[0][5]})).token;
    await lo("/student/attempt","GET",undefined,student);
    const incident=await lo('/student/incidents','POST',{category:'Thiết bị',message:'Bàn phím không hoạt động'},student);
    assert.equal((await lo('/admin/system-incidents')).incidents.length,0);
    assert.equal((await lr('/staff/notify-device','POST',{message:'Không được phép'},student)).status,403);
    await lo('/staff/notify-device','POST',{incidentId:incident.id,message:'Cần kiểm tra bàn phím phòng LAB101'},proctor);
    const notices=(await lo('/admin/system-incidents')).incidents;assert.equal(notices.length,1);assert.equal(notices[0].reporterRole,'PROCTOR');assert(!('studentCode' in notices[0]));
    assert.equal((await lr('/admin/incidents','GET')).status,403);
    assert.equal((await lr('/admin/close','POST',{confirm:'CLOSE_M1'},chair)).status,409);
    await lo('/admin/force-stop','POST',{confirm:'STOP_M1',reason:'QA kết thúc ca thi'},chair);
    assert.equal((await lr('/admin/export-results','POST',{},chair)).status,409);
    await lo('/admin/close','POST',{confirm:'CLOSE_M1'},chair);
    assert.equal((await lr('/chair/export-result','POST',{bundleId:single.bundleId},chair)).status,409);
    assert.equal((await lo('/chair/results','GET',undefined,chair)).results[0].ready,false);
    const nextEnvelope=JSON.parse([...zipAB.entries()].find(([name])=>!zipA.has(name))[1]);
    const workbook=await req('/secure/exchange.xlsx','POST',{kind:'package',envelope:nextEnvelope});assert.equal(workbook.status,200);
    const next=await lo('/chair/import-batch','POST',{packages:[{format:'xlsx',content:Buffer.from(await workbook.arrayBuffer()).toString('base64')}]},chair);
    const bid=next.packages[0].bundleId;
    await lo('/chair/assign-package','POST',{bundleId:bid,roomCode:'M1'},chair);
    await lo('/room/start','POST',{},chair);
    const secondLogin=await lo('/auth','POST',{role:'STUDENT',code:roster[0][1],pin:roster[0][5]});
    assert.equal(secondLogin.role,'STUDENT','Same shared campaign PIN must work in the second subject/sitting');
    await lo('/admin/force-stop','POST',{confirm:'STOP_M1',reason:'QA kết thúc ca thi'},chair);await lo('/admin/close','POST',{confirm:'CLOSE_M1'},chair);
    const records=(await lo('/chair/results','GET',undefined,chair)).results;assert.equal(records.length,2);assert(records.every(r=>r.ready));
    const exported=await lo('/chair/export-result','POST',{bundleId:single.bundleId},chair);
    const brokenExam=Buffer.from(exported.examFileBase64,'base64');brokenExam[brokenExam.length-1]^=1;
    assert.equal((await req('/results/import','POST',{examFileBase64:brokenExam.toString('base64')})).status,400);
    assert.equal((await req('/results/import','POST',damage(single.envelope))).status,400);
    const previewResult=await ok('/results/import/preview','POST',{examFileBase64:exported.examFileBase64});assert.equal(previewResult.exportId,exported.exportId);
    const received=await ok('/results/import','POST',{examFileBase64:exported.examFileBase64});
    assert.equal((await lr('/chair/receipt','POST',damage(received.receipt),chair)).status,400);
    assert.equal((await lo('/chair/results','GET',undefined,chair)).results.find(r=>r.bundleId===single.bundleId).acknowledged,false);
    assert.notEqual((await req('/results/import','POST',{examFileBase64:exported.examFileBase64})).status,200);
    await lo('/chair/receipt','POST',received.receipt,chair);assert((await lo('/chair/results','GET',undefined,chair)).results.find(r=>r.bundleId===single.bundleId).acknowledged);
    assert.equal((await lr('/chair/import-batch','POST',packA,chair)).status,409);
    // More than 5 staged ca over different dates, another campaign. No cross-campaign import.
    const {seal,unseal}=await import('../../thi/secure.mjs');const {zipOffice}=await import('../../shared/office-xlsx.mjs');
    const old=process.env.EXAM_TRANSFER_KEY;process.env.EXAM_TRANSFER_KEY=key;
    try {
      const original=unseal('exam-package',single.envelope),future=Array.from({length:6},(_,i)=>({...original,bundleId:'QA-B'+i,campaign:{...original.campaign,id:'QA-B',code:'QA-B',name:'QA-B',plannedStart:new Date(Date.now()+(i+1)*86400000).toISOString()},room:{...original.room,id:'QA-R'+i,physicalCode:i===5?'LAB900':`LAB${900+i}`}}));
      const manifest={version:1,campaignId:'QA-B',campaignCode:'QA-B',campaignName:'QA-B',rooms:future.map(b=>({roomId:b.room.id,physicalCode:b.room.physicalCode,subjectId:b.campaign.subjectId,plannedStart:b.campaign.plannedStart,durationMinutes:b.campaign.durationMinutes}))};
      const r=await lo('/admin/register-campaign','POST',seal('exam-campaign-key',manifest));const chairB=(await lo('/auth','POST',{role:'CHAIR',code:r.chair.code,pin:r.chair.pin})).token;
      const payload={packages:[{format:'zip',content:zipOffice(Object.fromEntries(future.map(b=>[b.bundleId+'.json',JSON.stringify(seal('exam-package',b))]))).toString('base64')}]};
      assert.equal((await lr('/chair/import-batch','POST',payload,chair)).status,403);
      assert.equal((await lo('/chair/import-batch','POST',payload,chairB)).packages.length,6);
      assert.equal((await lo('/chair/overview','GET',undefined,chairB)).pendingPackages.length,6);
      assert.equal((await lo('/chair/overview','GET',undefined,chair)).pendingPackages.length,0);
      for(let i=0;i<5;i++)await lo('/chair/assign-package','POST',{bundleId:future[i].bundleId,roomCode:`M${i+1}`},chairB);
      const overview=await lo('/chair/overview','GET',undefined,chairB);assert.equal(overview.rooms.length,5);assert.equal(overview.pendingPackages.length,1);
      assert.equal((await lr('/chair/assign-package','POST',{bundleId:future[5].bundleId,roomCode:'M1'},chairB)).status,409);
      assert.equal((await lr('/room','GET',undefined,chair,'M2')).status,403);
    } finally {if(old===undefined)delete process.env.EXAM_TRANSFER_KEY;else process.env.EXAM_TRANSFER_KEY=old;}

  } finally {await stopTestServersAndRemoveTemp(children,dir);}
});
