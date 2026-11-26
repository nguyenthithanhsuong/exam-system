#!/usr/bin/env node
// Self-contained LAN room runtime. Operates without access to Khảo thí or Prototype APIs.
import http from 'node:http';
import { serveUiAsset, uiPolicy } from '../shared/ui-static.mjs';
import { createFileRequestLimiter } from '../shared/request-limits.mjs';
import https from 'node:https';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createId, verifyPin, isToken, seal, unseal, digestEnvelope } from './secure.mjs';
import { readJson, respond, fail } from './io.mjs';
import { openSqliteRoomStore, emptyRoomState } from './db-store.mjs';
import {encodeExchangeXlsx,decodeExchangeXlsx} from '../shared/exchange-xlsx.mjs';
const here = dirname(fileURLToPath(import.meta.url));
const storage = resolve(process.env.THI_DATA_DIR || join(here, 'data'));
const port = Number(process.env.THI_PORT || 3001);
const host = process.env.THI_HOST || '127.0.0.1';
const limitFileRequest=createFileRequestLimiter({limit:Number(process.env.FILE_REQUESTS_PER_MINUTE||240)});
if (!process.env.ROOM_ADMIN_TOKEN || process.env.ROOM_ADMIN_TOKEN.length < 24) throw Error('Cần ROOM_ADMIN_TOKEN bí mật ít nhất 24 ký tự');
if (!process.env.EXAM_TRANSFER_KEY || process.env.EXAM_TRANSFER_KEY.length < 32) throw Error('Cần EXAM_TRANSFER_KEY ít nhất 32 ký tự');
const roomStore = openSqliteRoomStore(storage);
let state = roomStore.state;
// Retire credentials from old LAN packages without touching answers or active attempts.
if(state.bundle?.operator){delete state.bundle.operator;roomStore.state=state;roomStore.save();}
const save = () => { roomStore.state = state; roomStore.save(); };
const sessions=new Map(), failedLogins=new Map();
const ONLINE_WINDOW_MS=35_000; // heartbeat every 10s; allow network jitter

const text=(x,n=400)=>String(x??'').trim().slice(0,n);
const error=(message,status=400)=>fail(message,status);
const fullPin=(candidate, expected)=>verifyPin(candidate, expected);
const now=()=>Date.now();
const authHeader=req=>String(req.headers.authorization||'').replace(/^Bearer\s+/i,'');
const asAdmin=req=>{const bearer=authHeader(req),s=sessions.get(bearer);if(s?.role==='ADMIN'&&s.exp>now())return s;if(!isToken(bearer,process.env.ROOM_ADMIN_TOKEN))error('Cần quyền quản trị phòng thi',401);return {role:'ADMIN',code:'ADMIN'};};
const asUser=(req,roles)=>{
  const t=authHeader(req),s=sessions.get(t);
  if(!s || s.bundleId!==state.bundle?.bundleId || s.exp<now() || !roles.includes(s.role))error('Phiên đăng nhập hết hạn hoặc không đủ quyền',403);
  return s;
};
const asUserOrAdmin=req=>{try{return asAdmin(req);}catch{}return asUser(req,['STUDENT']);};
const ensureBundle=()=>state.bundle||error('Chưa nhập gói thi');
const persist=()=>save();
const event=(action,details={})=>state.audit.push({at:new Date().toISOString(),action,...details});
const deadlineFor=code=>{
  if(!state.startedAt)return null;
  return new Date(Date.parse(state.startedAt)+(state.bundle.campaign.durationMinutes+(state.extensions[code]||0))*60_000).toISOString();
};
const isPast=code=>{const d=deadlineFor(code);return d&&now()>=Date.parse(d);};
function finishExpired() {
  if(!state.bundle||!state.startedAt)return;
  let dirty=false;
  for(const [code,a] of Object.entries(state.attempts)){
    if(a.status==='IN_PROGRESS' && isPast(code)) {
      a.status='AUTO_SUBMITTED';a.submittedAt=deadlineFor(code);
      event('ATTEMPT_AUTO_SUBMITTED',{studentCode:code});dirty=true;
    }
  }
  if(dirty)persist();
}
function touchStudent(code,visibility='unknown') {
  if(!state.bundle)return;
  const at=new Date().toISOString();
  const prior=state.presence?.[code];
  state.presence||={};
  const valid=['visible','hidden','unknown'].includes(visibility)?visibility:'unknown';
  state.presence[code]={lastSeenAt:at,firstSeenAt:prior?.firstSeenAt||at,visibility:valid==='unknown'?(prior?.visibility||'unknown'):valid,visibilityChanges:(prior?.visibilityChanges||0)+(prior&&prior.visibility!=='unknown'&&valid!=='unknown'&&prior.visibility!==valid?1:0)};
  persist();
}
function studentMetrics(s) {
  const p=state.presence?.[s.code],a=state.attempts[s.code],status=currentStatus(s.code);
  const lastMs=Date.parse(p?.lastSeenAt||'');
  const online=Number.isFinite(lastMs)&&now()-lastMs<=ONLINE_WINDOW_MS&&!['SUBMITTED','AUTO_SUBMITTED','ABSENT'].includes(status);
  const secondsLeft=deadlineFor(s.code)?Math.max(0,Math.ceil((Date.parse(deadlineFor(s.code))-now())/1000)):null;
  return {code:s.code,name:s.name,status,deadline:deadlineFor(s.code),enteredAt:a?.enteredAt||null,submittedAt:a?.submittedAt||null,lastSeenAt:p?.lastSeenAt||null,online,visibility:p?.visibility||'unknown',visibilityChanges:p?.visibilityChanges||0,answered:Object.keys(a?.answers||{}).length,questionCount:state.bundle?.paper.questions.length||0,secondsLeft,extensions:state.extensions[s.code]||0};
}
function monitorData() {
  const students=state.bundle.students.map(studentMetrics);
  const count=status=>students.filter(s=>s.status===status).length;
  const summary={total:students.length,online:students.filter(s=>s.online).length,active:count('IN_PROGRESS'),waiting:count('WAITING')+count('NOT_STARTED'),submitted:count('SUBMITTED'),autoSubmitted:count('AUTO_SUBMITTED'),absent:count('ABSENT'),notConnected:students.filter(s=>!s.online&&!['SUBMITTED','AUTO_SUBMITTED','ABSENT'].includes(s.status)).length,answered:students.reduce((n,s)=>n+s.answered,0),totalAnswers:students.reduce((n,s)=>n+s.questionCount,0),newIncidents:state.incidents.filter(i=>i.status==='NEW'||!i.status).length};
  return {students,summary};
}
const currentStatus=code=>{
  const a=state.attempts[code];
  if(!state.startedAt)return 'NOT_STARTED';
  if(a?.status==='SUBMITTED')return 'SUBMITTED';
  if(a?.status==='ABSENT'||a?.status==='AUTO_SUBMITTED')return a.status;
  if(isPast(code))return a?.status==='IN_PROGRESS'?'AUTO_SUBMITTED':'ABSENT';
  return a?.status||'WAITING';
};
function publicRoom() {
  const b=ensureBundle();
  const monitor=monitorData();return {campaign:b.campaign,room:b.room,paper:{title:b.paper.title,questionCount:b.paper.questions.length,subjects:[...new Set(b.paper.questions.map(q=>q.subjectName))]},startedAt:state.startedAt,...monitor,incidents:state.incidents.map(i=>({id:i.id,at:i.at,category:i.category,message:i.message,studentCode:i.studentCode,reportedBy:i.reportedBy,status:i.status||'NEW',hasAttachment:!!i.attachment}))};
}
function getAttempt(student) {
  const b=ensureBundle();
  if(!state.startedAt)return {status:'NOT_STARTED',plannedStart:b.campaign.plannedStart};
  const status=currentStatus(student);
  if(['SUBMITTED','AUTO_SUBMITTED','ABSENT'].includes(status))return {status,closed:true};
  if(!state.attempts[student])state.attempts[student]={answers:{},status:'IN_PROGRESS',enteredAt:new Date().toISOString()};
  return {status:'IN_PROGRESS',deadline:deadlineFor(student),answers:state.attempts[student].answers,questions:b.paper.questions.map(({id,subjectName,outcomeCode,difficulty,stem,choices})=>({id,subjectName,outcomeCode,difficulty,stem,choices}))};
}
function buildResult() {
  const b=ensureBundle();
  if(!state.startedAt)error('Phòng chưa bắt đầu thi');
  const notEnded=b.students.filter(s=>!['SUBMITTED','AUTO_SUBMITTED','ABSENT'].includes(currentStatus(s.code)));
  if(notEnded.length)error(`Còn ${notEnded.length} sinh viên chưa hoàn thành hoặc chưa hết giờ; không được xuất kết quả sớm`);
  // A no-show must never reveal an old, unfinished answer payload in an exported result.
  const attempts=b.students.map(student=>{
    const status=currentStatus(student.code);
    return {studentCode:student.code,status,answers:status==='ABSENT'?{}:{...(state.attempts[student.code]?.answers||{})},extensions:state.extensions[student.code]||0};
  });
  const exportId=createId();
  return {version:1,exportId,bundleId:b.bundleId,campaignId:b.campaign.id,roomId:b.room.id,exportedAt:new Date().toISOString(),startedAt:state.startedAt,attempts,incidents:state.incidents,audit:state.audit};
}
function importBundle(container) {
  // An encrypted, authenticated package can be safely staged before its day of examination.
  const b=unseal('exam-package',container);
  if(b.bundleId===state.bundle?.bundleId||state.queue?.some(x=>x.bundleId===b.bundleId))error('Gói thi đã được nhập hoặc đang trong danh sách chờ',409);
  if(b.version!==1 || !b.bundleId || !b.campaign?.id || !b.room?.id || !b.paper?.questions?.length || !b.students?.length || !b.proctors?.length)error('Gói thi thiếu thông tin bắt buộc');
  const allCodes=[...b.students.map(s=>s.code),...b.proctors.map(p=>p.code)];
  if(new Set(allCodes.map(code=>String(code).toUpperCase())).size!==allCodes.length || allCodes.some(code=>String(code).toUpperCase()==='ADMIN'))error('Trùng mã người dùng hoặc mã ADMIN được dành riêng cho quản trị phòng');
  if(new Set(b.paper.questions.map(q=>q.id)).size!==b.paper.questions.length)error('Trùng câu hỏi');
  if(b.paper.questions.some(q=>!Array.isArray(q.choices)||q.choices.length!==4||!Number.isInteger(q.correctIndex)||q.correctIndex<0||q.correctIndex>3))error('Đề không hỗ trợ câu hỏi ngoài trắc nghiệm một đáp án');
  for(const p of b.students) if(!p.pinHash) error('Thiếu thông tin xác thực sinh viên');
  // Accept historical packages but never retain email/SSO or plaintext PIN in LAN storage.
  const onlyRuntimeIdentity=({code,name,className,pinHash})=>({code,name,className,pinHash});
  b.students=b.students.map(onlyRuntimeIdentity);
  b.proctors=b.proctors.map(({code,name})=>({code,name}));
  // Legacy package may include operator credentials: never accept or persist them.
  delete b.operator;
  const summary={bundleId:b.bundleId,campaignId:b.campaign.id,campaignName:b.campaign.name,subjectId:b.campaign.subjectId||b.room.subjectId||null,subjectName:b.campaign.subjectName||'',plannedStart:b.campaign.plannedStart||null,roomCode:b.room.code,physicalCode:b.room.physicalCode,paperTitle:b.paper.title,studentCount:b.students.length};
  if(state.bundle){
    if((state.queue||[]).length>=100)error('Danh sách chờ tối đa 100 gói thi');
    state.queue||=[];state.queue.push({...summary,envelope:container});
    event('PACKAGE_STAGED',{bundleId:b.bundleId});persist();
    return {...summary,queued:true,questionCount:b.paper.questions.length};
  }
  state={...emptyRoomState(),bundle:b,queue:state.queue||[],lastPurge:state.lastPurge||null,lastCancellation:state.lastCancellation||null};
  for(const [token,session] of sessions)if(session.role!=='ADMIN')sessions.delete(token);event('PACKAGE_IMPORTED',{bundleId:b.bundleId});save();
  return {bundleId:b.bundleId,room:b.room,campaign:b.campaign,studentCount:b.students.length,questionCount:b.paper.questions.length,proctorCount:b.proctors.length,queued:false};
}
function verifyReceipt(container) {
  const ack=unseal('exam-receipt',container),current=state.exports[0];
  if(!state.bundle || !current || ack.version!==1 || ack.exportId!==current.exportId || ack.bundleId!==state.bundle.bundleId || ack.campaignId!==state.bundle.campaign.id || ack.roomId!==state.bundle.room.id || ack.checksum!==current.checksum)error('Biên nhận không khớp kết quả đã xuất');
  if(state.acknowledged)error('Đã nhận biên nhận trước đó');
  state.acknowledged={at:new Date().toISOString(),exportId:ack.exportId};event('DELIVERY_ACKNOWLEDGED',{exportId:ack.exportId});save();
  return state.acknowledged;
}
async function handle(req,res) {
  const path=new URL(req.url,`http://${req.headers.host||'localhost'}`).pathname;
  if(limitFileRequest(path,req,res))return;
  if(req.method==='GET'&&path==='/api/health')return respond(res,200,{ok:true,app:'thi',independent:true,hasBundle:!!state.bundle});
  if(path.startsWith('/api/')) {
    roomStore.refresh(); state = roomStore.state;finishExpired();
    if(req.method==='POST'&&path==='/api/auth') {
      const ip=String(req.socket.remoteAddress),x=failedLogins.get(ip)||{count:0,until:0};
      if(x.count>=5&&now()<x.until)error('Quá nhiều lần đăng nhập sai; thử lại sau 15 phút',429);
      if(now()>=x.until){x.count=0;x.until=now()+15*60_000;}
      const body=await readJson(req,10_000),code=text(body.code,50).toUpperCase(),pin=text(body.pin,200);
      let role=null,target=null;
      if(code==='ADMIN' && isToken(pin,process.env.ROOM_ADMIN_TOKEN))role='ADMIN';
      else if(state.bundle){
        const b=state.bundle,person=b.students.find(s=>s.code===code);
        target=person;role=person?'STUDENT':null;
      }
      if(!role || (role!=='ADMIN'&&!fullPin(pin,target.pinHash))){x.count++;failedLogins.set(ip,x);error('Thông tin đăng nhập không hợp lệ',401);}
      failedLogins.delete(ip);
      if(role==='STUDENT')for(const [key,active] of sessions)if(active.role==='STUDENT'&&active.code===code)sessions.delete(key);
      const token=createId()+createId();sessions.set(token,{role,code,bundleId:state.bundle?.bundleId||null,exp:now()+8*3600_000});
      return respond(res,200,{token,role,code,room:state.bundle?.room||null,exam:state.bundle?.campaign?.name||null});
    }
    if(req.method==='POST'&&path==='/api/auth/logout') {
      const t=authHeader(req);if(t&&sessions.has(t))sessions.delete(t);
      return respond(res,200,{ok:true});
    }
    if(req.method==='GET'&&path==='/api/me') {const u=asUserOrAdmin(req);return respond(res,200,{role:u.role,code:u.code||'ADMIN'});}
    if(req.method==='GET'&&path==='/api/room') {asAdmin(req);return respond(res,200,publicRoom());}
    if(req.method==='GET'&&path==='/api/admin/package-details'){
      asAdmin(req);const b=ensureBundle();
      return respond(res,200,{bundleId:b.bundleId,campaign:{id:b.campaign.id,name:b.campaign.name,code:b.campaign.code,plannedStart:b.campaign.plannedStart,durationMinutes:b.campaign.durationMinutes},room:{code:b.room.code,physicalCode:b.room.physicalCode},paper:{title:b.paper.title,questionCount:b.paper.questions.length},students:b.students.map(({code,name})=>({code,name})),proctors:b.proctors.map(({code,name})=>({code,name}))});
    }
    if(req.method==='GET'&&path==='/api/admin/audit'){
      asAdmin(req);return respond(res,200,{events:state.audit.filter(e=>['ROOM_STARTED','TIME_EXTENDED','ROOM_TIME_EXTENDED','ROOM_FORCE_STOPPED','RESULT_EXPORTED','INCIDENT_REPORTED','INCIDENT_STATUS_CHANGED','STUDENT_SUBMITTED'].includes(e.action)).slice().reverse()});
    }
    if(req.method==='GET'&&path==='/api/student/entry'){
      const u=asUser(req,['STUDENT']);touchStudent(u.code);
      return respond(res,200,{status:currentStatus(u.code),plannedStart:state.bundle?.campaign?.plannedStart||null});
    }
    if(req.method==='GET'&&path==='/api/student/attempt') {
      const u=asUser(req,['STUDENT']);touchStudent(u.code);const result=getAttempt(u.code); if(result.status==='IN_PROGRESS')persist();return respond(res,200,result);
    }
    if(req.method==='GET'&&path==='/api/student/incidents') {
      const u=asUser(req,['STUDENT']);return respond(res,200,{incidents:state.incidents.filter(i=>i.reporterRole==='STUDENT'&&i.reportedBy===u.code).map(({id,at,category,status,updatedAt})=>({id,at,category,status:status||'NEW',updatedAt:updatedAt||at}))});
    }
    if(req.method==='GET'&&(path==='/api/admin/incidents')) {
      asAdmin(req);
      return respond(res,200,{incidents:state.incidents.map(({attachment,...i})=>({...i,status:i.status||'NEW',reporterRole:i.reporterRole||'PROCTOR'})).sort((a,b)=>b.at.localeCompare(a.at))});
    }
    if(req.method==='GET'&&path.startsWith('/api/incidents/')) {
      const u=asUserOrAdmin(req);
      const id=decodeURIComponent(path.slice('/api/incidents/'.length));const i=state.incidents.find(x=>x.id===id);
      if(!i)error('Không tìm thấy sự cố',404);
      if(u.role==='STUDENT'&&!(i.reporterRole==='STUDENT'&&i.reportedBy===u.code))error('Không được xem sự cố của người khác',403);
      return respond(res,200,{...i,reporterRole:i.reporterRole||'PROCTOR',status:i.status||'NEW',updatedAt:i.updatedAt||i.at,history:i.history||[]});
    }
    if(req.method==='GET'&&path==='/api/admin/status') {
      asAdmin(req);return respond(res,200,{hasBundle:!!state.bundle,bundleId:state.bundle?.bundleId,room:state.bundle?.room,campaign:state.bundle?.campaign,paper:state.bundle?.paper?{title:state.bundle.paper.title,questionCount:state.bundle.paper.questions.length,subjects:[...new Set(state.bundle.paper.questions.map(q=>q.subjectName))]}:null,monitor:state.bundle?monitorData().summary:null,startedAt:state.startedAt,queued:(state.queue||[]).map(({envelope,...meta})=>meta),exported:state.exports.length>0,acknowledged:!!state.acknowledged,finished:state.bundle?state.bundle.students.every(s=>['SUBMITTED','AUTO_SUBMITTED','ABSENT'].includes(currentStatus(s.code))):false,lastPurge:state.lastPurge,lastCancellation:state.lastCancellation,lastClosure:state.lastClosure||null});
    }
    if(req.method==='POST') {
      const body=await readJson(req,3_000_000);
      if(path==='/api/student/heartbeat') {
        const u=asUser(req,['STUDENT']);
        touchStudent(u.code,text(body.visibility,20));
        return respond(res,200,{status:currentStatus(u.code),deadline:deadlineFor(u.code),serverTime:new Date().toISOString()});
      }
      if(path==='/api/student/incidents') {
        const u=asUser(req,['STUDENT']);ensureBundle();
        if(currentStatus(u.code)!=='IN_PROGRESS')error('Chỉ báo sự cố khi phòng đã mở và bài thi còn hiệu lực');
        const category=text(body.category,70),message=text(body.message,1000);
        if(!category||message.length<8)error('Chọn loại sự cố và mô tả ít nhất 8 ký tự');
        const at=new Date().toISOString();const i={id:createId(),at,updatedAt:at,category,message,studentCode:u.code,reportedBy:u.code,reporterRole:'STUDENT',status:'NEW',history:[{at,by:u.code,status:'NEW'}]};
        state.incidents.push(i);event('INCIDENT_REPORTED',{incidentId:i.id,by:u.code,reporterRole:'STUDENT'});persist();return respond(res,200,{id:i.id,status:i.status});
      }
      if(path==='/api/incidents/status') {
        const u=asUserOrAdmin(req);
        if(u.role!=='ADMIN')error('Không đủ quyền xử lý sự cố',403);
        const i=state.incidents.find(x=>x.id===body.incidentId);if(!i)error('Không tìm thấy sự cố',404);
        i.status||='NEW';i.history||=[{at:i.at,status:'NEW',by:i.reportedBy}];
        const requested=text(body.status,30),resolution=text(body.resolution,600);
        if(!((i.status==='NEW'&&requested==='ACKNOWLEDGED')||(i.status==='ACKNOWLEDGED'&&requested==='RESOLVED')))error('Chỉ được tiếp nhận sự cố mới, sau đó mới đánh dấu đã xử lý',409);
        if(requested==='RESOLVED'&&resolution.length<8)error('Cần kết quả xử lý ít nhất 8 ký tự');
        i.status=requested;i.updatedAt=new Date().toISOString();i.handledBy=u.code;i.resolution=requested==='RESOLVED'?resolution:i.resolution||null;
        i.history.push({at:i.updatedAt,by:u.code,status:requested,note:resolution||null});
        event('INCIDENT_STATUS_CHANGED',{incidentId:i.id,status:requested,by:u.code});persist();return respond(res,200,{id:i.id,status:i.status});
      }
      if(path==='/api/admin/activate-queued'){
        asAdmin(req);if(state.bundle)error('Phải kết thúc và xác nhận bàn giao hoặc hủy ca đang chạy trước khi kích hoạt gói kế tiếp',409);
        const queued=(state.queue||[]).find(q=>q.bundleId===body.bundleId);
        if(!queued)error('Không tìm thấy gói chờ',404);
        // Validate and activate the sealed package without ever exposing questions in the queue listing.
        const rest=state.queue.filter(q=>q.bundleId!==body.bundleId);
        state.queue=rest;
        try{return respond(res,200,importBundle(queued.envelope));}
        catch(e){state.queue=[...rest,queued];throw e;}
      }
      if(path==='/api/admin/remove-queued'){
        asAdmin(req);const queued=(state.queue||[]).find(q=>q.bundleId===body.bundleId);
        if(!queued)error('Gói chờ không tồn tại',404);
        if(body.confirm!==`REMOVE_${queued.roomCode}`)error(`Cần xác nhận REMOVE_${queued.roomCode}`);
        state.queue=state.queue.filter(q=>q.bundleId!==body.bundleId);
        event('QUEUED_PACKAGE_REMOVED',{bundleId:queued.bundleId});persist();return respond(res,200,{removed:true,bundleId:queued.bundleId});
      }
      if(path==='/api/admin/import') {asAdmin(req);return respond(res,200,importBundle(body));}
      if(path==='/api/admin/import-xlsx'){asAdmin(req);const bytes=Buffer.from(body.base64||'','base64');if(bytes.length>6_000_000)error('File Excel quá lớn');return respond(res,200,importBundle(decodeExchangeXlsx('package',bytes)));}
      if(path==='/api/admin/export-results-xlsx'){asAdmin(req);if(!state.exports.length){const results=buildResult(),envelope=seal('exam-result',results),checksum=digestEnvelope(envelope);state.exports.push({exportId:results.exportId,envelope,checksum,createdAt:results.exportedAt});event('RESULT_EXPORTED',{exportId:results.exportId});persist();}const e=state.exports[0];return respond(res,200,{exportId:e.exportId,base64:encodeExchangeXlsx('result',e.envelope).toString('base64')});}
      if(path==='/api/admin/export-results') {
      asAdmin(req);
      if(state.exports.length) return respond(res,200,{exportId:state.exports[0].exportId,envelope:state.exports[0].envelope,checksum:state.exports[0].checksum});
      const results=buildResult(),envelope=seal('exam-result',results),checksum=digestEnvelope(envelope);
      state.exports.push({exportId:results.exportId,envelope,checksum,createdAt:results.exportedAt});
      event('RESULT_EXPORTED',{exportId:results.exportId});persist();
      return respond(res,200,{exportId:results.exportId,envelope,checksum});
    }

      if(path==='/api/admin/receipt-xlsx'){asAdmin(req);const bytes=Buffer.from(body.base64||'','base64');if(bytes.length>6_000_000)error('File biên nhận quá lớn');return respond(res,200,verifyReceipt(decodeExchangeXlsx('receipt',bytes)));}
      if(path==='/api/admin/receipt') {asAdmin(req);return respond(res,200,verifyReceipt(body));}
      if(path==='/api/admin/cancel-package') {
        asAdmin(req);
        const cancelled = roomStore.cancelBundle(body.reason,body.confirm);
        state=roomStore.state;
        for(const [token,session] of sessions)if(session.role!=='ADMIN')sessions.delete(token);
        return respond(res,200,cancelled);
      }
      if(path==='/api/admin/purge') {
        asAdmin(req);if(!state.acknowledged||!state.bundle)error('Cần biên nhận từ Khảo thí trước khi xóa dữ liệu phòng');
        if(body.confirm!==`PURGE_${state.bundle.room.code}`)error(`Cần xác nhận chính xác PURGE_${state.bundle.room.code}`);
        const receipt={bundleId:state.bundle.bundleId,exportId:state.acknowledged.exportId,at:new Date().toISOString()};
        state={version:1,bundle:null,startedAt:null,attempts:{},incidents:[],extensions:{},audit:[],exports:[],acknowledged:null,lastPurge:receipt,lastCancellation:state.lastCancellation,queue:state.queue||[]};
        for(const [token,session] of sessions)if(session.role!=='ADMIN')sessions.delete(token);save();return respond(res,200,{purged:true,receipt});
      }
      if(path==='/api/room/start') {
        const u=asAdmin(req);ensureBundle();
        if(state.startedAt)error('Phòng đã bắt đầu, không thể mở lại');
        if(state.exports.length)error('Đã xuất kết quả');
        state.startedAt=new Date().toISOString();event('ROOM_STARTED',{by:u.code});persist();return respond(res,200,{startedAt:state.startedAt});
      }
      if(path==='/api/student/answer') {
        const u=asUser(req,['STUDENT']);const b=ensureBundle(),q=b.paper.questions.find(x=>x.id===body.questionId);
        if(!q||!Number.isInteger(body.choice)||body.choice<0||body.choice>3)error('Đáp án không hợp lệ');
        if(state.exports.length)error('Gói kết quả đã xuất; không thể sửa câu trả lời');
        const a=getAttempt(u.code);
        if(a.status!=='IN_PROGRESS')error('Bài thi chưa mở hoặc đã hết giờ');
        state.attempts[u.code].answers[q.id]=body.choice;event('ANSWER_SAVED',{studentCode:u.code,questionId:q.id});persist();return respond(res,200,{saved:true});
      }
      if(path==='/api/student/submit') {
        const u=asUser(req,['STUDENT']);ensureBundle();const a=state.attempts[u.code];
        if(state.exports.length)error('Đã xuất kết quả');
        if(!a||a.status!=='IN_PROGRESS')error('Chưa bắt đầu bài thi hoặc bài đã được nộp');
        a.status=isPast(u.code)?'AUTO_SUBMITTED':'SUBMITTED';a.submittedAt=new Date().toISOString();event('STUDENT_SUBMITTED',{studentCode:u.code,status:a.status});persist();return respond(res,200,{status:a.status});
      }
      if(path==='/api/admin/incident') {
        const u=asAdmin(req);ensureBundle();
        const message=text(body.message,1200),category=text(body.category,70);
        if(!message||!category)error('Cần loại và nội dung sự cố');
        const studentCode=text(body.studentCode,50).toUpperCase();
        if(studentCode&&!state.bundle.students.some(s=>s.code===studentCode))error('Sinh viên không thuộc phòng');
        let attachment=null;
        if(body.attachment) {
          const {name,mime,data}=body.attachment;
          if(!['image/png','image/jpeg','application/pdf','text/plain'].includes(mime)||!/^[-\w .()]{1,120}$/.test(name||'')||typeof data!=='string'||data.length>1_500_000)error('Minh chứng không hợp lệ (PNG/JPG/PDF/TXT, tối đa ~1 MB)');
          const bytes=Buffer.from(data,'base64');
          if(bytes.length>1_000_000||bytes.length===0)error('Minh chứng quá lớn');
          const signature=bytes.subarray(0,8).toString('hex');
          if(mime==='application/pdf'&&!bytes.subarray(0,5).equals(Buffer.from('%PDF-')))error('Không phải PDF');
          if(mime==='image/png'&&signature!=='89504e470d0a1a0a')error('Không phải PNG');
          if(mime==='image/jpeg'&&signature.slice(0,4)!=='ffd8')error('Không phải JPEG');
          attachment={name,mime,data};
        }
        const at=new Date().toISOString();const incident={id:createId(),at,updatedAt:at,category,message,studentCode:studentCode||null,reportedBy:u.code,reporterRole:'ADMIN',status:'NEW',history:[{at,by:u.code,status:'NEW'}],attachment};state.incidents.push(incident);
        event('INCIDENT_REPORTED',{incidentId:incident.id,by:u.code});persist();return respond(res,200,{id:incident.id,status:'NEW'});
      }
      if(path==='/api/admin/extend-room'){
        const u=asAdmin(req),b=ensureBundle();if(!state.startedAt)error('Ca thi chưa bắt đầu');
        if(state.exports.length)error('Đã xuất kết quả; không được cộng giờ');
        const minutes=Number(body.minutes),reason=text(body.reason,400);
        if(!Number.isInteger(minutes)||minutes<1||minutes>60||reason.length<8)error('Cần 1–60 phút và lý do ít nhất 8 ký tự');
        const eligible=b.students.filter(s=>['WAITING','IN_PROGRESS'].includes(currentStatus(s.code)));
        if(!eligible.length)error('Không còn sinh viên được gia hạn');
        if(eligible.some(s=>(state.extensions[s.code]||0)+minutes>120))error('Có sinh viên vượt giới hạn cộng giờ 120 phút, chưa thay đổi dữ liệu');
        for(const student of eligible)state.extensions[student.code]=(state.extensions[student.code]||0)+minutes;
        event('ROOM_TIME_EXTENDED',{by:u.code,minutes,reason,studentCodes:eligible.map(s=>s.code)});
        persist();return respond(res,200,{minutes,studentCount:eligible.length});
      }
      if(path==='/api/admin/force-stop'){
        const u=asAdmin(req),b=ensureBundle();if(!state.startedAt)error('Ca thi chưa bắt đầu');
        if(state.exports.length)error('Đã xuất kết quả');
        const reason=text(body.reason,400);
        if(reason.length<8||body.confirm!==`STOP_${b.room.code}`)error(`Cần lý do và mã STOP_${b.room.code}`);
        let submitted=0,absent=0;const at=new Date().toISOString();
        for(const student of b.students){const status=currentStatus(student.code);if(['SUBMITTED','AUTO_SUBMITTED','ABSENT'].includes(status))continue;
          const attempt=state.attempts[student.code];
          if(attempt?.status==='IN_PROGRESS'){attempt.status='AUTO_SUBMITTED';attempt.submittedAt=at;submitted++;}
          else{state.attempts[student.code]={answers:{},status:'ABSENT',submittedAt:at};absent++;}
        }
        event('ROOM_FORCE_STOPPED',{by:u.code,reason,autoSubmitted:submitted,absent});persist();
        return respond(res,200,{autoSubmitted:submitted,absent,ended:true});
      }
      if(path==='/api/admin/close'){
        asAdmin(req);const b=ensureBundle();const reason=text(body.reason,400);
        if(body.confirm!==`CLOSE_${b.room.code}`)error(`Cần mã CLOSE_${b.room.code}`);
        if(!state.exports.length&&!body.force)error('Chưa xuất kết quả. Hãy xuất kết quả trước hoặc xác nhận đóng khẩn cấp.',409);
        if(!state.exports.length&&reason.length<8)error('Đóng khẩn cấp phải ghi lý do ít nhất 8 ký tự');
        const r=roomStore.closeBundle(reason||'Đã xuất kết quả và kết thúc ca',body.confirm,!!body.force);
        state=roomStore.state;
        for(const [token,session] of sessions)if(session.role!=='ADMIN')sessions.delete(token);
        return respond(res,200,r);
      }
      if(path==='/api/admin/extend') {
        const u=asAdmin(req);const b=ensureBundle();
        if(!state.startedAt)error('Phòng chưa bắt đầu');
        const code=text(body.studentCode,50).toUpperCase(),minutes=Number(body.minutes),reason=text(body.reason,400);
        if(!b.students.some(s=>s.code===code))error('Sinh viên không thuộc phòng');
        if(!Number.isInteger(minutes)||minutes<1||minutes>60||!reason)error('Thời gian gia hạn 1–60 phút và lý do là bắt buộc');
        if(['SUBMITTED','AUTO_SUBMITTED','ABSENT'].includes(currentStatus(code)))error('Không được cộng giờ cho bài đã kết thúc');
        if((state.extensions[code]||0)+minutes>120)error('Tổng cộng giờ vượt 120 phút');
        state.extensions[code]=(state.extensions[code]||0)+minutes;event('TIME_EXTENDED',{by:u.code,studentCode:code,minutes,reason});persist();return respond(res,200,{studentCode:code,deadline:deadlineFor(code),totalExtraMinutes:state.extensions[code]});
      }
    }
    error('API không tồn tại',404);
  }
  if (serveUiAsset(path, req, res)) return;
  const asset=path==='/'?'index.html':path.slice(1);
  if(!['index.html','app.js','styles.css','icons.svg','favicon.svg'].includes(asset))return respond(res,404,{error:'Not found'});
  const content=readFileSync(join(here,'public',asset));
  res.writeHead(200,{'Content-Type':asset.endsWith('.js')?'text/javascript; charset=utf-8':asset.endsWith('.css')?'text/css; charset=utf-8':asset.endsWith('.svg')?'image/svg+xml':'text/html; charset=utf-8','Cache-Control':'no-store','Content-Security-Policy':uiPolicy,'X-Content-Type-Options':'nosniff'});res.end(content);
}
const tls=process.env.THI_TLS_CERT&&process.env.THI_TLS_KEY;
const handler=(req,res)=>{Promise.resolve(handle(req,res)).catch(e=>{const code=e.status||400;respond(res,code,{error:code===500?'Lỗi nội bộ':e.message});if(code===500)console.error(e);});};
const server=tls?https.createServer({cert:readFileSync(process.env.THI_TLS_CERT),key:readFileSync(process.env.THI_TLS_KEY)},handler):http.createServer(handler);
server.listen(port,host,()=>console.log(`Thi LAN: ${tls?'https':'http'}://${host}:${port} (storage ${roomStore.dbPath})${tls?'':' — CHỈ DÙNG HTTP TRÊN MẠNG TEST CÁCH LY'}`));
