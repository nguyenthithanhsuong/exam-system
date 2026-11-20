#!/usr/bin/env node
// Self-contained LAN room runtime. Operates without access to Khảo thí or Prototype APIs.
import http from 'node:http';
import https from 'node:https';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createId, verifyPin, isToken, seal, unseal, digestEnvelope } from './secure.mjs';
import { readJson, respond, fail } from './io.mjs';
import { openSqliteRoomStore, emptyRoomState } from './db-store.mjs';
const here = dirname(fileURLToPath(import.meta.url));
const storage = resolve(process.env.THI_DATA_DIR || join(here, 'data'));
const port = Number(process.env.THI_PORT || 3001);
const host = process.env.THI_HOST || '127.0.0.1';
if (!process.env.ROOM_ADMIN_TOKEN || process.env.ROOM_ADMIN_TOKEN.length < 24) throw Error('Cần ROOM_ADMIN_TOKEN bí mật ít nhất 24 ký tự');
if (!process.env.EXAM_TRANSFER_KEY || process.env.EXAM_TRANSFER_KEY.length < 32) throw Error('Cần EXAM_TRANSFER_KEY ít nhất 32 ký tự');
const roomStore = openSqliteRoomStore(storage);
let state = roomStore.state;
const save = () => { roomStore.state = state; roomStore.save(); };
const sessions=new Map(), failedLogins=new Map();
const text=(x,n=400)=>String(x??'').trim().slice(0,n);
const error=(message,status=400)=>fail(message,status);
const fullPin=(candidate, expected)=>verifyPin(candidate, expected);
const now=()=>Date.now();
const authHeader=req=>String(req.headers.authorization||'').replace(/^Bearer\s+/i,'');
const asAdmin=req=>{const bearer=authHeader(req),s=sessions.get(bearer);if(s?.role==='ADMIN'&&s.exp>now())return s;if(!isToken(bearer,process.env.ROOM_ADMIN_TOKEN))error('Cần quyền quản trị phòng thi',401);return {role:'ADMIN'};};
const asUser=(req,roles)=>{
  const t=authHeader(req),s=sessions.get(t);
  if(!s || s.bundleId!==state.bundle?.bundleId || s.exp<now() || !roles.includes(s.role))error('Phiên đăng nhập hết hạn hoặc không đủ quyền',403);
  return s;
};
const ensureBundle=()=>state.bundle||error('Chưa nhập gói thi');
const persist=()=>save();
const event=(action,details={})=>state.audit.push({at:new Date().toISOString(),action,...details});
const deadlineFor=code=>{
  if(!state.startedAt)return null;
  return new Date(Date.parse(state.startedAt)+(state.bundle.campaign.durationMinutes+(state.extensions[code]||0))*60_000).toISOString();
};
const isPast=code=>{const d=deadlineFor(code);return d&&now()>=Date.parse(d);};
const currentStatus=code=>{
  const a=state.attempts[code];
  if(!state.startedAt)return 'NOT_STARTED';
  if(a?.status==='SUBMITTED')return 'SUBMITTED';
  if(isPast(code))return a?.status==='IN_PROGRESS'?'AUTO_SUBMITTED':'ABSENT';
  return a?.status||'WAITING';
};
function publicRoom() {
  const b=ensureBundle();
  return {campaign:b.campaign,room:b.room,startedAt:state.startedAt,students:b.students.map(s=>({code:s.code,name:s.name,status:currentStatus(s.code),deadline:deadlineFor(s.code)})),incidents:state.incidents.map(i=>({id:i.id,at:i.at,category:i.category,message:i.message,studentCode:i.studentCode,reportedBy:i.reportedBy,hasAttachment:!!i.attachment}))};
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
  const attempts=b.students.map(s=>({studentCode:s.code,status:currentStatus(s.code),answers:state.attempts[s.code]?.answers||{},extensions:state.extensions[s.code]||0}));
  const exportId=createId();
  return {version:1,exportId,bundleId:b.bundleId,campaignId:b.campaign.id,roomId:b.room.id,exportedAt:new Date().toISOString(),startedAt:state.startedAt,attempts,incidents:state.incidents,audit:state.audit};
}
function importBundle(container) {
  if(state.bundle)error('Phòng đã có gói thi; phải bàn giao và dọn trước khi nhập gói khác');
  const b=unseal('exam-package',container);
  if(b.version!==1 || !b.bundleId || !b.campaign?.id || !b.room?.id || !b.paper?.questions?.length || !b.students?.length || !b.proctors?.length || !b.operator)error('Gói thi thiếu thông tin bắt buộc');
  const allCodes=[...b.students.map(s=>s.code),...b.proctors.map(p=>p.code),b.operator.code];
  if(new Set(allCodes.map(code=>String(code).toUpperCase())).size!==allCodes.length || allCodes.some(code=>String(code).toUpperCase()==='ADMIN'))error('Trùng mã người dùng hoặc mã ADMIN được dành riêng cho quản trị phòng');
  if(new Set(b.paper.questions.map(q=>q.id)).size!==b.paper.questions.length)error('Trùng câu hỏi');
  if(b.paper.questions.some(q=>!Array.isArray(q.choices)||q.choices.length!==4||!Number.isInteger(q.correctIndex)||q.correctIndex<0||q.correctIndex>3))error('Đề không hỗ trợ câu hỏi ngoài trắc nghiệm một đáp án');
  for(const p of [...b.students,...b.proctors,b.operator]) if(!p.pinHash) error('Thiếu xác thực của người dùng');
  // Accept historical packages but never retain email/SSO or plaintext PIN in LAN storage.
  const onlyRuntimeIdentity=({code,name,className,pinHash})=>({code,name,className,pinHash});
  b.students=b.students.map(onlyRuntimeIdentity);
  b.proctors=b.proctors.map(({code,name,pinHash})=>({code,name,pinHash}));
  b.operator={code:b.operator.code,name:b.operator.name,pinHash:b.operator.pinHash};
  state={version:1,bundle:b,startedAt:null,attempts:{},incidents:[],extensions:{},audit:[],exports:[],acknowledged:null,lastPurge:state.lastPurge||null,lastCancellation:state.lastCancellation||null};
  for(const [token,session] of sessions)if(session.role!=='ADMIN')sessions.delete(token);event('PACKAGE_IMPORTED',{bundleId:b.bundleId});save();
  return {bundleId:b.bundleId,room:b.room,campaign:b.campaign,studentCount:b.students.length,questionCount:b.paper.questions.length,proctorCount:b.proctors.length};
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
  if(req.method==='GET'&&path==='/api/health')return respond(res,200,{ok:true,app:'thi',independent:true,hasBundle:!!state.bundle});
  if(path.startsWith('/api/')) {
    roomStore.refresh(); state = roomStore.state;
    if(req.method==='POST'&&path==='/api/auth') {
      const ip=String(req.socket.remoteAddress),x=failedLogins.get(ip)||{count:0,until:0};
      if(x.count>=5&&now()<x.until)error('Quá nhiều lần đăng nhập sai; thử lại sau 15 phút',429);
      if(now()>=x.until){x.count=0;x.until=now()+15*60_000;}
      const body=await readJson(req,10_000),code=text(body.code,50).toUpperCase(),pin=text(body.pin,200);
      let role=null,target=null;
      if(code==='ADMIN' && isToken(pin,process.env.ROOM_ADMIN_TOKEN))role='ADMIN';
      else if(state.bundle){
        const b=state.bundle,person=b.students.find(s=>s.code===code),proctor=b.proctors.find(s=>s.code===code),operator=b.operator.code===code?b.operator:null;
        target=operator||proctor||person;role=operator?'OPERATOR':proctor?'PROCTOR':person?'STUDENT':null;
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
    if(req.method==='GET'&&path==='/api/me') {const u=asUser(req,['STUDENT','PROCTOR','OPERATOR']);return respond(res,200,{role:u.role,code:u.code});}
    if(req.method==='GET'&&path==='/api/room') {asUser(req,['PROCTOR','OPERATOR']);return respond(res,200,publicRoom());}
    if(req.method==='GET'&&path==='/api/student/attempt') {
      const u=asUser(req,['STUDENT']);const result=getAttempt(u.code); if(result.status==='IN_PROGRESS')persist();return respond(res,200,result);
    }
    if(req.method==='GET'&&path==='/api/admin/status') {
      asAdmin(req);return respond(res,200,{hasBundle:!!state.bundle,bundleId:state.bundle?.bundleId,room:state.bundle?.room,startedAt:state.startedAt,exported:state.exports.length>0,acknowledged:!!state.acknowledged,finished:state.bundle?state.bundle.students.every(s=>['SUBMITTED','AUTO_SUBMITTED','ABSENT'].includes(currentStatus(s.code))):false,lastPurge:state.lastPurge,lastCancellation:state.lastCancellation});
    }
    if(req.method==='POST') {
      const body=await readJson(req,3_000_000);
      if(path==='/api/admin/import') {asAdmin(req);return respond(res,200,importBundle(body));}
    if(path==='/api/admin/export-results') {
      asAdmin(req);
      if(state.exports.length) return respond(res,200,{exportId:state.exports[0].exportId,envelope:state.exports[0].envelope,checksum:state.exports[0].checksum});
      const results=buildResult(),envelope=seal('exam-result',results),checksum=digestEnvelope(envelope);
      state.exports.push({exportId:results.exportId,envelope,checksum,createdAt:results.exportedAt});
      event('RESULT_EXPORTED',{exportId:results.exportId});persist();
      return respond(res,200,{exportId:results.exportId,envelope,checksum});
    }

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
        state={version:1,bundle:null,startedAt:null,attempts:{},incidents:[],extensions:{},audit:[],exports:[],acknowledged:null,lastPurge:receipt,lastCancellation:state.lastCancellation};
        for(const [token,session] of sessions)if(session.role!=='ADMIN')sessions.delete(token);save();return respond(res,200,{purged:true,receipt});
      }
      if(path==='/api/room/start') {
        const u=asUser(req,['PROCTOR','OPERATOR']);ensureBundle();
        if(state.startedAt)error('Phòng đã bắt đầu, không thể mở lại');
        if(state.exports.length)error('Đã xuất kết quả');
        state.startedAt=new Date().toISOString();event('ROOM_STARTED',{by:u.code});persist();return respond(res,200,{startedAt:state.startedAt});
      }
      if(path==='/api/student/answer') {
        const u=asUser(req,['STUDENT']);const b=ensureBundle(),q=b.paper.questions.find(x=>x.id===body.questionId);
        if(!q||!Number.isInteger(body.choice)||body.choice<0||body.choice>3)error('Đáp án không hợp lệ');
        const a=getAttempt(u.code);
        if(a.status!=='IN_PROGRESS')error('Bài thi chưa mở hoặc đã hết giờ');
        state.attempts[u.code].answers[q.id]=body.choice;event('ANSWER_SAVED',{studentCode:u.code,questionId:q.id});persist();return respond(res,200,{saved:true});
      }
      if(path==='/api/student/submit') {
        const u=asUser(req,['STUDENT']);ensureBundle();const a=state.attempts[u.code];
        if(!a||a.status!=='IN_PROGRESS')error('Chưa bắt đầu bài thi hoặc bài đã được nộp');
        a.status=isPast(u.code)?'AUTO_SUBMITTED':'SUBMITTED';a.submittedAt=new Date().toISOString();event('STUDENT_SUBMITTED',{studentCode:u.code,status:a.status});persist();return respond(res,200,{status:a.status});
      }
      if(path==='/api/proctor/incident') {
        const u=asUser(req,['PROCTOR','OPERATOR']);ensureBundle();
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
        const incident={id:createId(),at:new Date().toISOString(),category,message,studentCode:studentCode||null,reportedBy:u.code,attachment};state.incidents.push(incident);
        event('INCIDENT_REPORTED',{incidentId:incident.id,by:u.code});persist();return respond(res,200,{id:incident.id,status:'NEW'});
      }
      if(path==='/api/operator/extend') {
        const u=asUser(req,['OPERATOR']);const b=ensureBundle();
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
  const asset=path==='/'?'index.html':path.slice(1);
  if(!['index.html','app.js','styles.css','icons.svg','favicon.svg'].includes(asset))return respond(res,404,{error:'Not found'});
  const content=readFileSync(join(here,'public',asset));
  res.writeHead(200,{'Content-Type':asset.endsWith('.js')?'text/javascript; charset=utf-8':asset.endsWith('.css')?'text/css; charset=utf-8':asset.endsWith('.svg')?'image/svg+xml':'text/html; charset=utf-8','Cache-Control':'no-store','Content-Security-Policy':"default-src 'self'; script-src 'self'; style-src 'self'; connect-src 'self'; img-src 'self' data:; object-src 'none'; base-uri 'none'; frame-ancestors 'none'",'X-Content-Type-Options':'nosniff'});res.end(content);
}
const tls=process.env.THI_TLS_CERT&&process.env.THI_TLS_KEY;
const handler=(req,res)=>{Promise.resolve(handle(req,res)).catch(e=>{const code=e.status||400;respond(res,code,{error:code===500?'Lỗi nội bộ':e.message});if(code===500)console.error(e);});};
const server=tls?https.createServer({cert:readFileSync(process.env.THI_TLS_CERT),key:readFileSync(process.env.THI_TLS_KEY)},handler):http.createServer(handler);
server.listen(port,host,()=>console.log(`Thi LAN: ${tls?'https':'http'}://${host}:${port} (storage ${roomStore.dbPath})${tls?'':' — CHỈ DÙNG HTTP TRÊN MẠNG TEST CÁCH LY'}`));
