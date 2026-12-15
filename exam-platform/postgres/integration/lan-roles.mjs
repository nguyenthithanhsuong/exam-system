// Run only via run-real-tests.mjs --roles; creates no production records.
import test from 'node:test';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {randomBytes} from 'node:crypto';
import {mkdtempSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import net from 'node:net';
import {seal,pinHash} from '../../thi/secure.mjs';
import {waitForServer} from './server-ready.mjs';
import {lanRoleBrowser} from './lan-role-browser.mjs';
import {stopTestServersAndRemoveTemp} from '../../tests/process-cleanup.mjs';
if(process.env.EXAM_PG_ISOLATED_TEST!=='YES'||!/^\/exam_test_lan_[a-z0-9]+$/.test(new URL(process.env.THI_DATABASE_URL).pathname))throw Error('Isolated database required');
test('five rooms, two campaigns, four roles and bundle scope', {timeout:360000}, async()=>{
 const listener=net.createServer();await new Promise(r=>listener.listen(0,'127.0.0.1',r));const port=listener.address().port;await new Promise(r=>listener.close(r));
 const key=randomBytes(32).toString('hex'),adminPin=randomBytes(32).toString('hex'),dir=mkdtempSync(join(tmpdir(),'exam-role-')),base=`http://127.0.0.1:${port}`;
 process.env.EXAM_TRANSFER_KEY=key;
 const p=spawn(process.execPath,['--import','tsx',join(import.meta.dirname,'../start.mjs'),'thi'],{cwd:join(import.meta.dirname,'..'),env:{...process.env,ROOM_ADMIN_TOKEN:adminPin,LAN_PG_APP_PORT:String(port),LAN_ROOM_CODES:'M1,M2,M3,M4,M5',PG_CANDIDATE_HOST:'127.0.0.1',THI_DATA_DIR:dir,THI_TLS_CERT:'',THI_TLS_KEY:'',NODE_ENV:'test'},stdio:'inherit'});
 async function api(path,method='GET',body,token,room){const r=await fetch(base+'/api'+path,{method,headers:{...(token?{Authorization:`Bearer ${token}`}:{ }),...(room?{'X-Exam-Room':room}:{}),...(body!==undefined?{'Content-Type':'application/json'}:{})},body:body===undefined?undefined:JSON.stringify(body)});return {status:r.status,data:await r.json()};}
 async function ok(...args){const r=await api(...args);assert.equal(r.status,200,JSON.stringify(r.data));return r.data;}
 try{
 await waitForServer(base,p,'thi');
 const admin=(await ok('/auth','POST',{role:'ADMIN',code:'ADMIN',pin:adminPin})).token;
 const bundles=Array.from({length:5},(_,i)=>({version:1,bundleId:`B${i}`,campaign:{id:i<4?'A':'B',code:i<4?'A':'B',name:'Fixture',durationMinutes:30,subjectId:'S',subjectName:'QA',plannedStart:new Date().toISOString()},room:{id:`R${i}`,code:`R${i}`,physicalCode:`LAB${i}`,subjectId:'S'},paper:{id:`P${i}`,title:'Fixture',questions:[{id:`Q${i}`,subjectId:'S',subjectName:'QA',outcomeCode:'C1',difficulty:1,stem:'Question',choices:['a','b','c','d'],correctIndex:1}]},students:[{code:'SV1',name:'Student',pinHash:pinHash('TESTPIN001')}],proctors:[{code:'GT1',name:'Proctor 1'},{code:'GT2',name:'Proctor 2'}]}));
 const payload=bs=>({packages:bs.map(b=>({format:'json',content:seal('exam-package',b)}))});
 const register=async id=>{const bs=bundles.filter(b=>b.campaign.id===id);const r=await ok('/admin/register-campaign','POST',seal('exam-campaign-key',{version:1,campaignId:id,campaignCode:id,campaignName:'Fixture',rooms:bs.map(b=>({roomId:b.room.id,physicalCode:b.room.physicalCode,subjectId:b.campaign.subjectId,plannedStart:b.campaign.plannedStart,durationMinutes:b.campaign.durationMinutes}))}),admin);return r.chair;};
 const creds=await register('A'),credB=await register('B'),chair=(await ok('/auth','POST',{role:'CHAIR',code:creds.code,pin:creds.pin})).token,chairB=(await ok('/auth','POST',{role:'CHAIR',code:credB.code,pin:credB.pin})).token;
 assert.equal((await api('/admin/import-batch','POST',payload(bundles),admin)).status,403);
 assert.equal((await api('/chair/import-batch','POST',payload(bundles),chair)).status,403);
 for(const [id,token] of [['A',chair],['B',chairB]]) {const bs=bundles.filter(b=>b.campaign.id===id);assert.equal((await ok('/chair/package-batch-preview','POST',payload(bs),token)).packages.length,bs.length);await ok('/chair/import-batch','POST',payload(bs),token);}
 assert.equal((await api('/chair/assign-package','POST',{bundleId:'B4',roomCode:'M5'},chair)).status,403);
 const assigned=[];for(let i=0;i<5;i++)assigned.push(await ok('/chair/assign-package','POST',{bundleId:`B${i}`,roomCode:`M${i+1}`},i<4?chair:chairB));
 const overview=await ok('/chair/overview','GET',undefined,chair);assert.equal(overview.rooms.length,4);assert(overview.rooms.every(r=>r.campaign.id==='A'&&!r.paper.questions));
 assert.equal((await api('/room','GET',undefined,chair,'M5')).status,403);
 assert.equal((await api('/admin/devices','GET',undefined,chair)).status,403);
 assert.equal((await api('/room','GET',undefined,admin,'M1')).status,403);
 const pc=assigned[0].credentials.proctors[0],proctor=(await ok('/auth','POST',{role:'PROCTOR',code:pc.code,pin:pc.pin},undefined,'M1')).token;
 assert.equal((await ok('/room','GET',undefined,proctor,'M5')).room.code,'M1');
 assert.equal((await api('/room/start','POST',{},proctor,'M1')).status,403);
 await ok('/room/start','POST',{},chair,'M1');await ok('/room/start','POST',{},chair,'M2');
 if(process.env.EXAM_PG_BROWSER==='YES')await lanRoleBrowser(base,[{path:'/admin',role:'ADMIN',code:'ADMIN',pin:adminPin,view:'admin'},{path:'/chutich',role:'CHAIR',code:creds.code,pin:creds.pin,view:'monitor'},{path:'/m1/giamthi',role:'PROCTOR',code:pc.code,pin:pc.pin,view:'monitor'},{path:'/m1/sinhvien',role:'STUDENT',code:'SV1',pin:'TESTPIN001',view:'student'}]);
 const s1=(await ok('/auth','POST',{role:'STUDENT',code:'SV1',pin:'TESTPIN001'},undefined,'M1')).token;
 const s2=(await ok('/auth','POST',{role:'STUDENT',code:'SV1',pin:'TESTPIN001'},undefined,'M2')).token;
 assert.equal((await ok('/student/attempt','GET',undefined,s1,'M2')).questions[0].id,'Q0');
 assert.equal((await api('/room','GET',undefined,s1)).status,403);
 await ok('/admin/release-student-login','POST',{studentCode:'SV1',reason:'Test scoped revoke'},chair,'M1');
 assert.equal((await api('/student/attempt','GET',undefined,s1)).status,403);
 assert.equal((await ok('/student/attempt','GET',undefined,s2,'M1')).questions[0].id,'Q1');
 }finally{await stopTestServersAndRemoveTemp([p],dir);}
});
