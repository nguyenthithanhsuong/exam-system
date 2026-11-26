import test from 'node:test';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdtempSync, readFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {randomBytes} from 'node:crypto';
import {createServer} from 'node:net';
import {DatabaseSync} from 'node:sqlite';
import {readOfficeWorkbook,readRoomPinsWorkbook} from '../khao-thi/subject-xlsx.mjs';
import {stopTestServersAndRemoveTemp} from './process-cleanup.mjs';
const root=resolve(import.meta.dirname,'..');
const key=()=>randomBytes(40).toString('hex');
const headers=['STT','Mã kỳ thi','Môn thi','Phòng thi','MSSV','Họ','Tên','Lớp','PIN đăng nhập'];
async function port(){const s=createServer();await new Promise(r=>s.listen(0,'127.0.0.1',r));const x=s.address().port;await new Promise(r=>s.close(r));return x;}
async function ready(url,p){for(let i=0;i<120;i++){if(p.exitCode!==null)throw Error('Server exited');try{if((await fetch(url+'/api/health')).ok)return;}catch{}await new Promise(r=>setTimeout(r,40));}throw Error('Server unavailable');}
async function call(base,path,token,method='GET',body,binary=false){const res=await fetch(base+'/api'+path,{method,headers:{Authorization:`Bearer ${token}`,...(body?{'Content-Type':'application/json'}:{})},body:body?JSON.stringify(body):undefined});const data=binary?Buffer.from(await res.arrayBuffer()):await res.json();return {status:res.status,data};}
test('roster import defers PIN until room assigned; Excel export can repeat after LAN package without changing PIN', {timeout:45_000},async()=>{
 const dir=mkdtempSync(join(tmpdir(),'room-pin-excel-'));
 const officePort=await port(),lanPort=await port(),office=`http://127.0.0.1:${officePort}`,lan=`http://127.0.0.1:${lanPort}`,secret=key(),officeToken=key(),adminToken=key(),ps=[];
 const launch=(file,env)=>{const p=spawn(process.execPath,[resolve(root,file)],{cwd:root,env:{...process.env,...env},stdio:'ignore'});ps.push(p);return p;};
 const officeCall=(path,method='GET',body,binary=false)=>call(office,path,officeToken,method,body,binary);
 try{
  await Promise.all([ready(office,launch('khao-thi/server.mjs',{KHAO_THI_PORT:String(officePort),KHAO_THI_DATA_DIR:join(dir,'office'),OFFICE_ADMIN_TOKEN:officeToken,EXAM_TRANSFER_KEY:secret})),ready(lan,launch('thi/server.mjs',{THI_PORT:String(lanPort),THI_DATA_DIR:join(dir,'lan'),ROOM_ADMIN_TOKEN:adminToken,EXAM_TRANSFER_KEY:secret}))]);
  const sub=(await officeCall('/subjects','POST',{code:'TEST101',name:'Thử nghiệm',outcomes:[{code:'CH01',title:'Khởi đầu'}]})).data;
  const ids=[];
  for(let i=0;i<5;i++)ids.push((await officeCall('/questions','POST',{subjectId:sub.id,outcomeCode:'CH01',difficulty:1,stem:`Câu hỏi ${i+1}?`,choices:['Một','Hai','Ba','Bốn'],correctIndex:0})).data.id);
  const c=(await officeCall('/campaigns','POST',{code:'KYTEST',name:'Kỳ kiểm thử',subjectIds:[sub.id],plannedStart:'2026-12-20T01:00:00.000Z',durationMinutes:30})).data;
  const p=(await officeCall('/papers','POST',{campaignId:c.id,subjectId:sub.id,title:'Đề kiểm thử',matrix:[{subjectId:sub.id,outcomeCode:'CH01',difficulty:1,count:5}],selectedIds:ids})).data;
  assert.equal((await officeCall(`/papers/${p.id}/lock`,'POST',{})).status,200);
  const students=(await officeCall(`/campaigns/${c.id}/students`,'POST',{students:[{code:'SV001',name:'Nguyễn Văn A',className:'L01'},{code:'SV002',name:'Trần Thị B',className:'L01'}]}));
  assert.equal(students.status,200);assert.equal(students.data.pinsIssued,false);assert.equal(students.data.students.length,0);
  const pre=new DatabaseSync(join(dir,'office','khao-thi.sqlite'),{readOnly:true});
  assert.equal(JSON.parse(pre.prepare('SELECT data FROM Student WHERE code=?').get('SV001').data).pinHash,null);pre.close();
  assert.equal((await officeCall(`/campaigns/${c.id}/proctors`,'POST',{proctors:[{code:'GT01',name:'Nguyễn Văn C'},{code:'GT02',name:'Trần Thị D'}]})).status,200);
  const r=(await officeCall(`/campaigns/${c.id}/rooms/auto`,'POST',{count:1,proctorsPerRoom:2,physicalCodes:['PM101']})).data.rooms[0];
  const exportPins=async()=>{
    const out=await officeCall(`/campaigns/${c.id}/rooms/${r.id}/pins.xlsx`,'POST',undefined,true);
    assert.equal(out.status,200);return readRoomPinsWorkbook(out.data);
  };
  const x1=await exportPins();assert.equal(x1.length,2);assert.equal(x1[0][1],'SV001');assert.equal(x1[0][5].length,10);assert.match(x1[0][5],/^[0-9A-F]{10}$/);
  const x2=await exportPins();assert.deepEqual(x2,x1,'tải lại không đổi PIN');
  const pkg=await officeCall(`/export/${c.id}/${r.id}`,'POST',{});assert.equal(pkg.status,200,JSON.stringify(pkg.data));
  const x3=await exportPins();assert.deepEqual(x3,x1,'tải PIN sau khi gói đã phát hành vẫn khớp');
  const state=(await officeCall('/state')).data;assert(!JSON.stringify(state).includes(x1[0][5]));assert(!JSON.stringify(state).includes('pinVault'));
  const file=readFileSync(join(dir,'office','khao-thi.sqlite'));
  assert(!file.includes(Buffer.from(x1[0][5])),'PIN không nằm ở dạng rõ trong SQLite');
  assert.equal((await call(lan,'/admin/import',adminToken,'POST',pkg.data.envelope)).status,200);
  for(const row of x3){const login=await call(lan,'/auth',null,'POST',{code:row[1],pin:row[5]});assert.equal(login.status,200,JSON.stringify(login.data));}
 }finally{await stopTestServersAndRemoveTemp(ps,dir);}
});
