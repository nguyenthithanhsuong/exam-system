import { bar, mountSplitter, initializeUi } from '/ui/components.js';
const el=id=>document.getElementById(id), html=(s)=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let selectedView='student', activeRole=null, users={student:null,admin:null},questionData=null,incidentCache=[],openedIncident=null;
let studentQuestionIndex=0,incidentEventsInitialized=false,seenIncidentIds=new Set(),packageDetailData=null;
const newestFirst=list=>[...list].sort((a,b)=>String(b.at||b.createdAt||'').localeCompare(String(a.at||a.createdAt||'')));

const roleMeta={student:{label:'Sinh viên',icon:'graduate'},admin:{label:'Quản trị và điều hành',icon:'transfer'}};
const notice=(s,error=false)=>{const x=el('notice');x.classList.remove('hidden');el('notice-dismiss').classList.remove('hidden');x.classList.toggle('error',error);el('notice-text').textContent=s;};
el('notice-dismiss').onclick=()=>{el('notice').classList.add('hidden');el('notice-dismiss').classList.add('hidden');};
function lanConfirm(message){
 return new Promise(resolve=>{
  const dialog=document.createElement('dialog');dialog.className='lan-preview-dialog app-confirm';
  const heading=document.createElement('h2');heading.textContent='Xác nhận thao tác';
  const msg=document.createElement('p');msg.textContent=message;
  const actions=document.createElement('div');actions.className='actions';
  const cancel=document.createElement('button');cancel.className='btn secondary';cancel.textContent='Hủy';cancel.type='button';
  const agree=document.createElement('button');agree.className='btn';agree.textContent='Xác nhận';agree.type='button';
  actions.append(cancel,agree);dialog.append(heading,msg,actions);document.body.append(dialog);
  let done=false;const finish=v=>{if(done)return;done=true;if(dialog.open)dialog.close();dialog.remove();resolve(v);};
  cancel.onclick=()=>finish(false);agree.onclick=()=>finish(true);dialog.oncancel=e=>{e.preventDefault();finish(false);};dialog.onclose=()=>finish(false);dialog.showModal();
 });
}
let pending=0;
function loading(active){pending=Math.max(0,pending+(active?1:-1));el('loading-strip').classList.toggle('hidden',pending===0);el('room-login').querySelector('[type="submit"]').disabled=pending>0;}
function closeNav(){el('app-shell').classList.remove('sidebar-open');el('sidebar-toggle').setAttribute('aria-expanded','false');}
el('sidebar-toggle').onclick=()=>{const open=el('app-shell').classList.toggle('sidebar-open');el('sidebar-toggle').setAttribute('aria-expanded',String(open));};
el('sidebar-scrim').onclick=closeNav;
const on=async fn=>{loading(true);try{await fn();}catch(e){notice(e.message,true);const dialog=[...document.querySelectorAll('dialog[open]')].at(-1);if(dialog){let error=dialog.querySelector(':scope > .modal-operation-error');if(!error){error=document.createElement('div');error.className='status error modal-operation-error';error.setAttribute('role','alert');dialog.prepend(error);}error.textContent=e.message;}}finally{loading(false);}};
const adminToken=()=>users.admin?.token||'';
let lanRefreshPending=null,adminSocket=null,socketLoad=null;
async function connectAdminSocket(){
 if(activeRole!=='admin'||!users.admin?.refreshToken)return;const actor=users.admin;
 try{if(!window.io){socketLoad||=new Promise((resolve,reject)=>{const s=document.createElement('script');s.src='/socket.io/socket.io.js';s.onload=resolve;s.onerror=reject;document.head.append(s);});await socketLoad;}
  if(activeRole!=='admin'||users.admin!==actor||!window.io)return;adminSocket?.disconnect();const socket=window.io({auth:{token:await lanAccess(actor.token)},transports:['polling','websocket']});adminSocket=socket;
  let busy=false;socket.on('exam:changed',()=>{if(activeRole!=='admin'||users.admin!==actor||busy||pending>0)return;busy=true;void (async()=>{if(selectedView==='monitor')await refreshRoom();else if(selectedView==='incidents')await refreshIncidents();else if(selectedView==='timeline')await refreshAuditLog();else await refreshAdminStatus();})().catch(()=>{}).finally(()=>{busy=false;});});
 }catch{/* polling remains active */}
}

async function lanAccess(auth){
 const current=activeRole&&users[activeRole];if(!auth||!current||!current.refreshToken)return auth;
 // Callers may have captured a just-rotated access token. Only this logged-in actor may replace it.
 if(auth!==current.token&&auth!==current.previousToken)return auth;
 if(Date.parse(current.expiresAt)>Date.now()+60000)return current.token;
 if(!lanRefreshPending)lanRefreshPending=(async()=>{
  const r=await fetch('/api/auth/refresh',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({refreshToken:current.refreshToken})});const data=await r.json();
  if(!r.ok)throw Object.assign(Error(data.error||'Phiên đăng nhập hết hạn'),{status:r.status});if(users[activeRole]!==current)throw Error('Phiên đã thay đổi');
  current.previousToken=current.token;Object.assign(current,data);if(activeRole==='admin')queueMicrotask(()=>void connectAdminSocket());return current.token;
 })().finally(()=>{lanRefreshPending=null;});return lanRefreshPending;
}
async function api(path,method='GET',body,auth){
 const actor=auth&&activeRole==='student'&&users.student&&(auth===users.student.token||auth===users.student.previousToken)?users.student:null;
 try{if(path!=='/auth/logout')auth=await lanAccess(auth);const response=await fetch('/api'+path,{method,headers:{...(auth?{Authorization:`Bearer ${auth}`} :{}),...(body!==undefined?{'Content-Type':'application/json'}:{})},body:body!==undefined?JSON.stringify(body):undefined});const r=await response.json();if(!response.ok)throw Object.assign(Error(r.error||`HTTP ${response.status}`),{status:response.status});return r;}
 catch(e){if(actor&&users.student===actor&&[401,403].includes(e.status)&&path!=='/auth/logout'){resetAuthentication();el('room-auth-error').textContent='Phiên thi đã bị thu hồi hoặc hết hiệu lực. '+e.message;el('room-auth-error').classList.remove('hidden');}throw e;}
}
const download=(name,o)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(o,null,2)],{type:'application/json'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500);};
async function fileToBase64(file){const bytes=new Uint8Array(await file.arrayBuffer());let raw='';for(let i=0;i<bytes.length;i+=8192)raw+=String.fromCharCode(...bytes.subarray(i,i+8192));return btoa(raw);}
function downloadBase64Excel(name,base64){const raw=atob(base64),bytes=Uint8Array.from(raw,c=>c.charCodeAt(0)),blob=new Blob([bytes],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);}
const readSelectedFile=async id=>{const f=el(id).files[0];if(!f)throw Error('Chưa chọn file JSON');if(f.size>9_000_000)throw Error('File quá lớn');try{return JSON.parse(await f.text());}catch{throw Error('File JSON không đọc được');}};
const date=s=>s?new Date(s).toLocaleString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh'}):'—';
const formatStatus=s=>({NOT_STARTED:'Chưa mở',WAITING:'Chưa vào',IN_PROGRESS:'Đang làm',SUBMITTED:'Đã nộp',AUTO_SUBMITTED:'Hết giờ - tự nộp',ABSENT:'Vắng thi',DISQUALIFIED:'Đình chỉ'})[s]||s;
const integer=n=>Number(n||0).toLocaleString('vi-VN');
const countdown=seconds=>seconds===null||seconds===undefined?'—':`${Math.floor(Math.max(0,seconds)/60)}:${String(Math.max(0,seconds)%60).padStart(2,'0')}`;
let examDeadline=null,serverClockOffset=0,hasQuestionsRendered=false,studentRecordingActive=true,roomStartedAt=null,navTail=Promise.resolve();
const studentVisibility=()=>document.hidden?'hidden':(document.hasFocus()?'visible':'blurred');
function syncStudentTiming(r){if(r.serverTime&&Number.isFinite(Date.parse(r.serverTime)))serverClockOffset=Date.parse(r.serverTime)-Date.now();if(Object.hasOwn(r,'startedAt'))roomStartedAt=r.startedAt?Date.parse(r.startedAt):null;updateExamClock();}
function updateExamClock(){const elapsed=el('student-elapsed');elapsed.classList.toggle('hidden',activeRole!=='student'||!studentRecordingActive||!Number.isFinite(roomStartedAt));if(activeRole==='student'&&studentRecordingActive&&Number.isFinite(roomStartedAt)){const t=Math.max(0,Math.floor((Date.now()+serverClockOffset-roomStartedAt)/1000));elapsed.textContent=`Ca thi đã trôi qua ${Math.floor(t/3600)} giờ ${Math.floor(t%3600/60)} phút ${t%60} giây · tính từ lúc giám thị mở ca`;}
 const x=el('exam-countdown');if(!x||!examDeadline)return;const seconds=Math.max(0,Math.ceil((examDeadline-Date.now()-serverClockOffset)/1000));x.textContent=countdown(seconds);x.classList.toggle('time-critical',seconds<=300);}

function renderNavigation(){
  const meta=roleMeta[activeRole];if(!meta)return;
  const nav=activeRole==='admin'?
    [['admin','Gói thi','transfer'],['monitor','Điều hành ca thi','wrench'],['incident-actions','Sự cố','alert'],['incidents','Danh sách sự cố','alert'],['timeline','Nhật ký quyết định','book'],['results','Xuất kết quả thi','transfer']]:
    [['student','Thông tin ca thi','graduate'],...(hasQuestionsRendered?[['exam','Bài thi','book']]:[])];
  el('role-nav').innerHTML=nav.map(([value,label,icon])=>`<button type="button" data-view="${value}"><svg class="icon" aria-hidden="true"><use href="/icons.svg#${icon}"></use></svg><span>${label}</span>${value==='incidents'?'<span id="incident-nav-badge" class="incident-nav-badge hidden">0</span>':''}</button>`).join('');
  el('role-nav').querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{
    selectedView=b.dataset.view;showView();
    if(selectedView==='incidents')void on(refreshIncidents);
    if(selectedView==='timeline')void on(refreshAuditLog);
    if(selectedView==='monitor')void on(refreshRoom);
    if(selectedView==='results'||selectedView==='admin')void on(refreshAdminStatus);
    window.scrollTo({top:0,behavior:'smooth'});
  });
}
function showView(){
  const allowed=activeRole==='admin'?['admin','monitor','incident-actions','incidents','timeline','results']:['student','exam'];
  if(!activeRole||!allowed.includes(selectedView)||(selectedView==='exam'&&!hasQuestionsRendered))return;
  document.querySelectorAll('[data-page]').forEach(x=>x.classList.toggle('hidden',x.dataset.page!==selectedView));
  el('role-nav').querySelectorAll('[data-view]').forEach(x=>{const active=x.dataset.view===selectedView;x.classList.toggle('active',active);active?x.setAttribute('aria-current','page'):x.removeAttribute('aria-current');});
  el('headline').textContent=({student:'Thông tin ca thi',exam:'Bài thi',admin:'Gói thi',monitor:'Điều hành ca thi','incident-actions':'Sự cố',incidents:'Danh sách sự cố',timeline:'Nhật ký quyết định',results:'Xuất kết quả thi'})[selectedView];
  el('notice').classList.add('hidden');el('notice-dismiss').classList.add('hidden');closeNav();
}
function enterAuthenticatedRole(result){
  const role=String(result.role||'').toLowerCase();if(!Object.hasOwn(roleMeta,role))throw Error('Vai trò không được hỗ trợ');
  users={student:null,admin:null};users[role]=result;activeRole=role;selectedView=role;studentRecordingActive=true;roomStartedAt=null;serverClockOffset=0;navTail=Promise.resolve();
  const shell=el('app-shell');shell.inert=false;shell.classList.remove('is-locked');el('role-gate').classList.add('hidden');
  el('notice').classList.add('hidden');el('room-headline').textContent=result.room?.code?`${result.exam||'Phòng thi'} · ${result.room.code}`:'UHS / PHÒNG THI LAN';
  el('student-name').textContent=role==='student'?`Sinh viên: ${result.name||result.code}`:'';
  renderNavigation();showView();
}
function resetAuthentication(){
  adminSocket?.disconnect();adminSocket=null;
  users={student:null,admin:null};activeRole=null;selectedView='student';studentRecordingActive=false;questionData=null;incidentCache=[];openedIncident=null;incidentEventsInitialized=false;seenIncidentIds.clear();el('incident-detail-dialog').close();el('incident-details').replaceChildren();el('incident-actions').replaceChildren();
  document.querySelectorAll('dialog[open]').forEach(d=>d.close());el('student-exam').classList.add('hidden');el('questions').replaceChildren();el('student-question-grid').replaceChildren();el('student-incident-list').replaceChildren();hasQuestionsRendered=false;examDeadline=null;roomStartedAt=null;el('student-elapsed').classList.add('hidden');el('notice').classList.add('hidden');el('app-shell').inert=true;el('app-shell').classList.add('is-locked');
  el('role-nav').replaceChildren();document.querySelectorAll('[data-page] form').forEach(f=>f.reset());el('role-gate').classList.remove('hidden');
  el('student-name').textContent='';el('room-login').reset();el('room-login-pin').type='password';el('toggle-pin').textContent='Hiện';el('toggle-pin').setAttribute('aria-pressed','false');el('toggle-pin').setAttribute('aria-label','Hiện mã truy cập');el('room-auth-error').classList.add('hidden');el('student-exam-status').textContent='Đang chờ trạng thái phiên thi.';closeNav();
  el('room-login-code').focus();
}
el('switch-role').onclick=()=>on(async()=>{const current=activeRole&&users[activeRole];try{if(current?.token)await api('/auth/logout','POST',{},current.token);}finally{resetAuthentication();}});
el('toggle-pin').onclick=()=>{const input=el('room-login-pin'),show=input.type==='password';input.type=show?'text':'password';el('toggle-pin').textContent=show?'Ẩn':'Hiện';el('toggle-pin').setAttribute('aria-pressed',String(show));el('toggle-pin').setAttribute('aria-label',show?'Ẩn mã truy cập':'Hiện mã truy cập');};
el('room-login').addEventListener('submit',async e=>{
  e.preventDefault();const error=el('room-auth-error');error.classList.add('hidden');loading(true);
  try{
    const f=new FormData(e.currentTarget),r=await api('/auth','POST',{code:f.get('code'),pin:f.get('pin')});
    enterAuthenticatedRole(r);el('room-login-pin').value='';if(activeRole==='admin')void connectAdminSocket();
    if(activeRole==='student'){await loadStudentEntry();await refreshStudentIncidents();}
        else if(activeRole==='admin'){const st=await refreshAdminStatus();await refreshIncidentBadge();if(st.hasBundle){selectedView='monitor';showView();await refreshRoom();}}
  }catch(e){if(!activeRole){error.textContent=e.message;error.classList.remove('hidden');}else notice(e.message,true);}finally{loading(false);}
});
async function refreshAdminStatus(){
  if(!users.admin)throw Error('Cần đăng nhập quản trị');
  const s=await api('/admin/status','GET',undefined,adminToken());
  const status=s.hasBundle?(s.finished?'Đã kết thúc':s.startedAt?'Đang thi':'Chưa mở'):'Chưa có gói thi';
  const transfer=s.exported?'Đã xuất kết quả':'Chưa xuất kết quả';
  const items=[['Gói thi',s.hasBundle?`${s.room?.code||'Đã nhận'}`:'Chưa nhập'],['Phiên thi',status],['Kết quả',transfer],['Thí sinh',integer(s.monitor?.total||0)],['Đang kết nối',integer(s.monitor?.online||0)],['Đã nộp',integer((s.monitor?.submitted||0)+(s.monitor?.autoSubmitted||0))],['Dọn dữ liệu',s.lastPurge?date(s.lastPurge.at):'Chưa dọn'],['Đóng kỳ thi',s.lastClosure?date(s.lastClosure.at):'Chưa đóng'],['Phiên đăng nhập',s.monitor?.signedIn||0]];
  el('admin-info').innerHTML=items.map(([label,value])=>`<div class="stat"><small>${html(label)}</small><strong class="lan-status-value">${html(value)}</strong></div>`).join('');
  el('admin-package-details').textContent=s.paper?`${s.campaign?.name||'Kỳ thi'} · ${s.paper.title} · ${s.paper.subjects.join(', ')} · ${s.paper.questionCount} câu`:'Chưa nhập ca thi. Chọn gói JSON bảo mật xuất từ Khảo thí để bắt đầu hoặc xếp hàng chờ.';
  el('import-package').disabled=!!s.hasBundle;el('package-file').disabled=!!s.hasBundle;
  el('export-result').disabled=!s.hasBundle||!s.finished;
  el('close-package').disabled=!s.hasBundle||!s.finished;el('show-package-details').disabled=!s.hasBundle;
  el('close-confirm').placeholder=s.room?.code?`CLOSE_${s.room.code}`:'CLOSE_P1';
  return s;
}
let latestMonitor=null,selectedStudentCode=null;
function renderRoom(r,id){
 if(id==='monitor-room')latestMonitor=r;
  el('room-headline').textContent=`${r.campaign.name} · ${r.room.code} · ${r.room.physicalCode}`;
  const m=r.summary||{},cards=[['Tổng thí sinh',m.total],['Đang kết nối',m.online],['Đang làm',m.active],['Chờ bắt đầu',m.waiting],['Đã nộp',m.submitted],['Tự nộp',m.autoSubmitted],['Vắng thi',m.absent],['Đình chỉ',m.disqualified||0],['Mất / chưa kết nối',m.notConnected],['Sự cố chưa nhận',m.newIncidents],['Câu đã trả lời',`${integer(m.answered)} / ${integer(m.totalAnswers)}`]];
  const total=Math.max(1,m.total||0),done=(m.submitted||0)+(m.autoSubmitted||0)+(m.absent||0)+(m.disqualified||0),active=m.active||0;
  const progress=`<div role="img" aria-label="${done} hoàn thành, ${active} đang làm" class="progress-track">${bar(done,total,'Đã hoàn thành')}${bar(active,total,'Đang làm')}${bar(Math.max(0,total-done-active),total,'Đang chờ')}</div>`;
  const metrics=`<div class="lan-monitor-meta"><strong>${html(r.paper?.title||'Đề thi')}</strong><span>${html((r.paper?.subjects||[]).join(', '))} · ${r.paper?.questionCount||0} câu · ${r.startedAt?'Bắt đầu '+date(r.startedAt):'Chưa mở ca thi'}</span><span class="live-label">Tự cập nhật mỗi 10 giây</span></div><div class="lan-metric-grid">${cards.map(([label,value])=>`<article class="lan-metric"><strong>${html(value??0)}</strong><small>${html(label)}</small></article>`).join('')}</div>`;
  const keyword=(el('monitor-search')?.value||'').toLocaleLowerCase('vi'),sort=el('monitor-sort')?.value||'code';
  const allStudents=(r.students||[]).filter(s=>`${s.code} ${s.name} ${formatStatus(s.status)}`.toLocaleLowerCase('vi').includes(keyword));
  const students=allStudents.sort((a,b)=>{
   if(sort==='connection')return Number(b.online)-Number(a.online)||a.code.localeCompare(b.code);
   if(sort==='answered')return b.answered-a.answered||a.code.localeCompare(b.code);
   if(sort==='visibility')return b.visibilityChanges-a.visibilityChanges||a.code.localeCompare(b.code);
   return String(sort==='name'?a.name:sort==='status'?a.status:a.code).localeCompare(String(sort==='name'?b.name:sort==='status'?b.status:b.code),'vi');
  });
  const rows=students.map(s=>{
    const connected=s.online?'<span class="connection-pill connected">Đang kết nối</span>':s.lastSeenAt?'<span class="connection-pill disconnected">Mất tín hiệu</span>':'<span class="connection-pill unknown">Chưa kết nối</span>';
    const attention=s.visibilityChanges?`<span class="monitor-detail">${s.visibilityChanges} lần thay đổi hiển thị*</span>`:'—';
    return `<tr><td><button type="button" class="btn secondary" data-monitor-student="${html(s.code)}">${html(s.code)}</button></td><td>${html(s.name)}</td><td><span class="status-pill">${html(formatStatus(s.status))}</span></td><td>${connected}<small class="table-subline">${s.lastSeenAt?'Lần cuối: '+date(s.lastSeenAt):'Chưa ghi nhận truy cập'}</small></td><td><strong>${s.answered}/${s.questionCount}</strong></td><td>${html(countdown(s.secondsLeft))}</td><td>${attention}</td><td>${s.loginStatus==='SIGNED_IN'?'Đang đăng nhập':'Đã đăng xuất / chưa vào'}</td></tr>`;
  }).join('');
  el(id).innerHTML=metrics+progress+`<div class="tablewrap"><table class="lan-monitor-table"><thead><tr><th>Mã SV</th><th>Họ tên</th><th>Bài thi</th><th>Kết nối</th><th>Đã làm</th><th>Còn lại</th><th>Tín hiệu tab</th><th>Phiên đăng nhập</th></tr></thead><tbody>${rows}</tbody></table></div><p class="lan-disclaimer">* Tín hiệu thay đổi hiển thị chỉ để hỗ trợ ADMIN kiểm tra, không phải bằng chứng gian lận. Trạng thái kết nối dựa trên heartbeat trong 35 giây gần nhất.</p>`;
  if(id==='monitor-room')el('room-start').disabled=Boolean(r.startedAt);
}
async function refreshRoom(){if(!users.admin)throw Error('Hãy đăng nhập ADMIN');const s=await api('/admin/status','GET',undefined,adminToken());if(!s.hasBundle){el('monitor-room').textContent='Chưa có ca thi. Vào Quản trị để nhập gói.';el('room-start').disabled=true;return;}const r=await api('/room','GET',undefined,adminToken());renderRoom(r,'monitor-room');}
function recordNavigation(){const actor=users.student,q=questionData?.questions?.[studentQuestionIndex];if(!actor||!q||!studentRecordingActive)return;navTail=navTail.catch(()=>{}).then(()=>{if(users.student===actor&&studentRecordingActive)return api('/student/navigate','POST',{questionId:q.id},actor.token);}).catch(()=>{});}
async function loadStudentEntry(){const actor=users.student;if(!actor)return;const result=await api('/student/entry','GET',undefined,actor.token);if(users.student!==actor)return;syncStudentTiming(result);if(result.status==='IN_PROGRESS'){const attempt=await api('/student/attempt','GET',undefined,actor.token);if(users.student===actor)renderAttempt(attempt);}else renderAttempt(result);}
function showStudentQuestion(index,record=false){
 const data=questionData;if(!data?.questions?.length)return;
 studentQuestionIndex=Math.max(0,Math.min(index,data.questions.length-1));
 const q=data.questions[studentQuestionIndex];
 document.querySelectorAll('[data-question-card]').forEach(card=>card.classList.toggle('hidden',Number(card.dataset.questionCard)!==studentQuestionIndex));
 el('question-position').textContent=`Câu ${studentQuestionIndex+1}/${data.questions.length}`;
 el('question-prev').disabled=studentQuestionIndex===0;
 el('question-next').disabled=studentQuestionIndex===data.questions.length-1;
 document.querySelectorAll('[data-question-jump]').forEach(btn=>btn.classList.toggle('current',Number(btn.dataset.questionJump)===studentQuestionIndex));if(record)recordNavigation();
}
function renderQuestionMap(){
 const data=questionData;if(!data?.questions)return;
 const answered=new Set(Object.keys(data.answers||{})),marked=new Set(data.marked||[]);
 el('student-answer-count').textContent=`${answered.size}/${data.questions.length} câu đã trả lời`;
 el('student-question-grid').innerHTML=data.questions.map((q,i)=>`<button type="button" data-question-jump="${i}" class="lan-question-jump ${marked.has(q.id)?'marked':''} ${answered.has(q.id)?'answered':''} ${i===studentQuestionIndex?'current':''}" aria-label="Đến câu ${i+1}${marked.has(q.id)?', đánh dấu':''}${answered.has(q.id)?', đã trả lời':''}">${i+1}</button>`).join('');
}
function renderAttempt(result){
 syncStudentTiming(result);
 const canReport=result.status==='IN_PROGRESS';
 el('student-report-submit').disabled=!canReport;el('student-report-availability').textContent=canReport?'Đang tiếp nhận':'Chỉ gửi khi đang làm bài';
 const section=el('student-exam');
 el('student-exam-status').textContent=canReport?'Bài thi đang diễn ra':formatStatus(result.status);
 if(!canReport){
   if(['SUBMITTED','AUTO_SUBMITTED','ABSENT','DISQUALIFIED'].includes(result.status))studentRecordingActive=false;
   section.classList.add('hidden');el('questions').replaceChildren();el('student-question-grid').replaceChildren();questionData=null;hasQuestionsRendered=false;examDeadline=null;updateExamClock();
   selectedView='student';renderNavigation();showView();
   if(['NOT_STARTED','WAITING'].includes(result.status)){
     el('load-attempt').disabled=result.status==='NOT_STARTED';if(result.status==='WAITING')el('student-exam-status').textContent='Phòng thi đã mở — xác nhận vào bài để bắt đầu';
   }else{el('load-attempt').disabled=true;notice(`Bài thi: ${formatStatus(result.status)}. Không được xem lại nội dung.`);}
   return;
 }
 questionData=result;section.classList.remove('hidden');hasQuestionsRendered=true;
 examDeadline=Date.parse(result.deadline);el('exam-deadline').textContent=`Kết thúc ${date(result.deadline)}`;
 el('exam-title').textContent=`Bài thi · ${result.questions.length} câu`;updateExamClock();
 el('questions').innerHTML=result.questions.map((q,i)=>`<article class="lan-question-card ${i!==studentQuestionIndex?'hidden':''}" data-question-card="${i}"><div class="lan-question-heading"><h3>Câu ${i+1}. ${html(q.stem)}</h3><button type="button" class="btn secondary mark-question" data-mark-question="${html(q.id)}" aria-pressed="${(result.marked||[]).includes(q.id)}">${(result.marked||[]).includes(q.id)?'★ Bỏ đánh dấu':'☆ Đánh dấu câu'}</button></div><p class="muted">${html(q.subjectName)} · ${html(q.outcomeCode)}</p>${q.choices.map((choice,j)=>`<label class="qchoice"><input type="radio" name="ans_${html(q.id)}" value="${j}" data-question="${html(q.id)}" ${result.answers?.[q.id]===j?'checked':''}>${'ABCD'[j]}. ${html(choice)}</label>`).join('')}<span id="saved_${html(q.id)}" class="lan-save-state" aria-live="polite"></span></article>`).join('');
 renderQuestionMap();showStudentQuestion(studentQuestionIndex,true);
 document.querySelectorAll('[data-mark-question]').forEach(button=>button.onclick=()=>on(async()=>{
   const questionId=button.dataset.markQuestion,marked=!(questionData.marked||[]).includes(questionId);
   const actor=users.student,r=await api('/student/mark','POST',{questionId,marked},actor.token);if(users.student!==actor||!questionData)return;
   questionData.marked=r.marked;button.textContent=marked?'★ Bỏ đánh dấu':'☆ Đánh dấu câu';button.setAttribute('aria-pressed',String(marked));renderQuestionMap();
 }));
 document.querySelectorAll('[data-question]').forEach(input=>input.onchange=()=>on(async()=>{
   const actor=users.student,id=input.dataset.question,choices=[...input.closest('[data-question-card]').querySelectorAll('[data-question]')];choices.forEach(x=>x.disabled=true);
   try{const r=await api('/student/answer','POST',{questionId:id,choice:Number(input.value)},actor.token);if(users.student!==actor||!questionData)return;
   if(r.saved){questionData.answers||={};questionData.answers[id]=Number(input.value);renderQuestionMap();showStudentQuestion(studentQuestionIndex);}
   el(`saved_${id}`).textContent=r.saved?'Đã lưu câu trả lời':'Chưa lưu';
   }catch(e){if(users.student===actor&&questionData){for(const x of choices)x.checked=questionData.answers?.[id]===Number(x.value);el(`saved_${id}`).textContent='Chưa lưu lựa chọn mới — hãy thử lại';}throw e;}finally{choices.forEach(x=>x.disabled=false);}
 }));
 el('load-attempt').disabled=true;selectedView='exam';renderNavigation();showView();
}
el('exam-report-incident').onclick=()=>{selectedView='student';showView();el('student-incident-message').focus();};
el('question-prev').onclick=()=>showStudentQuestion(studentQuestionIndex-1,true);
el('question-next').onclick=()=>showStudentQuestion(studentQuestionIndex+1,true);
el('student-question-grid').onclick=e=>{const b=e.target.closest('[data-question-jump]');if(b)showStudentQuestion(Number(b.dataset.questionJump),true);};
el('load-attempt').onclick=()=>on(async()=>{
 if(!users.student)throw Error('Hãy đăng nhập sinh viên');
 if(!await lanConfirm('Xác nhận vào bài thi? Thời gian được tính theo giờ mở ca chung, không bắt đầu lại khi bạn vào muộn.'))return;
 studentQuestionIndex=0;const actor=users.student;if(!actor)return;const attempt=await api('/student/attempt','GET',undefined,actor.token);if(users.student===actor)renderAttempt(attempt);
});
el('submit-exam').onclick=()=>{if(pending>0){notice('Đang lưu thao tác. Hãy đợi lưu xong rồi nộp bài.',true);return;}void on(async()=>{
 const actor=users.student;if(!actor||!questionData)throw Error('Chưa vào bài thi');
 const missing=questionData.questions.flatMap((q,i)=>Number.isInteger(questionData.answers?.[q.id])?[]:[i+1]);
 const warning=missing.length?`CẢNH BÁO: Còn ${missing.length} câu chưa trả lời: ${missing.map(n=>'Câu '+n).join(', ')}.\n\n`:'Bạn đã trả lời tất cả câu hỏi.\n\n';
 if(!await lanConfirm(warning+'Xác nhận nộp bài thi? Sau khi nộp không thể xem hoặc sửa lại bài làm.'))return;
 if(users.student!==actor||!questionData)return;await navTail;if(users.student!==actor||!questionData)return;const r=await api('/student/submit','POST',{},actor.token);if(users.student===actor)renderAttempt({status:r.status});
 });};
el('room-start').onclick=()=>on(async()=>{if(!users.admin)throw Error('Hãy đăng nhập ADMIN');if(!await lanConfirm('Xác nhận máy và thí sinh đã ổn định để bắt đầu thi?'))return;await api('/room/start','POST',{},adminToken());notice('Đã mở phiên thi');await refreshRoom();});
el('extend-form').addEventListener('submit',e=>{e.preventDefault();on(async()=>{if(!users.admin)throw Error('Hãy đăng nhập ADMIN');const f=new FormData(e.currentTarget);if(!await lanConfirm(`Cộng ${f.get('minutes')} phút cho ${f.get('studentCode')}?`))return;const result=await api('/admin/extend','POST',{studentCode:f.get('studentCode'),minutes:Number(f.get('minutes')),reason:f.get('reason')},adminToken());notice(`Đã cộng giờ cho ${result.studentCode}; hạn mới: ${date(result.deadline)}`);await refreshRoom();});});
el('incident-form').addEventListener('submit',e=>{e.preventDefault();const form=e.currentTarget;on(async()=>{
 if(!users.admin)throw Error('Hãy đăng nhập ADMIN');const f=new FormData(form),files=[...el('incident-file').files];
 if(files.length>5)throw Error('Tối đa 5 tệp minh chứng mỗi sự cố');if(files.reduce((n,f)=>n+f.size,0)>2_000_000)throw Error('Tổng dung lượng minh chứng không vượt 2 MB');
 const attachments=[];for(const file of files){if(file.size>1_000_000||!file.size)throw Error('Mỗi tệp minh chứng phải trong khoảng 1 byte–1 MB');
   attachments.push({name:file.name,mime:file.type||(file.name.toLowerCase().endsWith('.docx')?'application/vnd.openxmlformats-officedocument.wordprocessingml.document':'application/octet-stream'),data:await fileToBase64(file)});
 }
 const category=f.get('category'),studentCode=String(f.get('studentCode')||'').trim().toUpperCase(),message=f.get('message');let confirm;
 if(category==='Đình chỉ'){if(!studentCode||String(message).trim().length<8)throw Error('Đình chỉ cần MSSV và lý do ít nhất 8 ký tự');if(!await lanConfirm(`ĐÌNH CHỈ THI ${studentCode}? Sinh viên sẽ bị thu hồi phiên, không được đăng nhập lại, bài không được chấm. Không thể hoàn tác.`))return;confirm=`DISQUALIFY_${studentCode}`;}
 const result=await api('/admin/incident','POST',{category,studentCode,message,attachments,confirm},adminToken());
 notice(result.disqualified?`Đã đình chỉ ${studentCode} và thu hồi phiên thi`:`Đã ghi nhận sự cố ${result.id}`);form.reset();await refreshRoom();await refreshIncidentBadge();
});});
el('student-incident-form').addEventListener('submit',e=>{e.preventDefault();const form=e.currentTarget;on(async()=>{
 if(!users.student)throw Error('Hãy đăng nhập sinh viên');const f=new FormData(form);
 await api('/student/incidents','POST',{category:f.get('category'),message:f.get('message')},users.student.token);
 form.reset();notice('Đã gửi sự cố đến ADMIN và quản trị phòng');await refreshStudentIncidents();
});});
async function submitIncident(form,action){if(form.dataset.submitting)return;form.dataset.submitting='true';const button=form.querySelector('button[type=submit],button:not([type])');if(button)button.disabled=true;try{await on(action);}finally{delete form.dataset.submitting;if(button)button.disabled=false;}}
const incidentLabel=status=>({NEW:'Chưa tiếp nhận',ACKNOWLEDGED:'Đang xử lý',RESOLVED:'Đã xử lý'})[status]||'Chưa tiếp nhận';
const incidentBadge=status=>`<span class="incident-status status-${html(status)}">${html(incidentLabel(status))}</span>`;
async function refreshStudentIncidents(){
  const actor=users.student;if(!actor)return;
  const r=await api('/student/incidents','GET',undefined,actor.token);if(users.student!==actor)return;
  el('student-incident-list').innerHTML=(r.incidents||[]).map(i=>`<button type="button" class="incident-mini" data-incident-detail="${html(i.id)}"><span><strong>${html(i.category)}</strong><small>${date(i.at)}</small></span>${incidentBadge(i.status)}</button>`).join('')||'<div class="incident-empty">Chưa có sự cố.</div>';
}
async function fetchIncidents(){
  const role=activeRole;
  if(role!=='admin')return [];
  const r=await api('/admin/incidents','GET',undefined,adminToken());
  incidentCache=newestFirst(r.incidents||[]);const incoming=incidentCache.filter(i=>i.status==='NEW');const newCount=incoming.length;
  if(incidentEventsInitialized){for(const incident of incoming){if(!seenIncidentIds.has(incident.id)){
    const toast=el('urgent-incident-toast');toast.textContent=`SỰ CỐ MỚI — ${incident.studentCode||'Toàn phòng'}: ${incident.category} · ${incident.message}`;
    toast.classList.remove('hidden');toast.onclick=()=>{selectedView='incidents';showView();void on(refreshIncidents);toast.classList.add('hidden');};
  }}}
  incidentEventsInitialized=true;seenIncidentIds=new Set(incoming.map(i=>i.id));
  const badge=el('incident-nav-badge');if(badge){badge.classList.toggle('hidden',newCount===0);badge.textContent=String(newCount);}
  return incidentCache;
}
async function refreshIncidentBadge(){await fetchIncidents();if(selectedView==='incidents')renderIncidentBoard();}
function renderIncidentBoard(){
  const all=incidentCache,filter=el('incident-filter').value,rows=filter==='ALL'?all:all.filter(i=>i.status===filter);
  const count=status=>all.filter(i=>i.status===status).length;
  el('incident-summary').innerHTML=`<span><strong>${all.length}</strong> Tổng sự cố</span><span><strong>${count('NEW')}</strong> Chưa tiếp nhận</span><span><strong>${count('ACKNOWLEDGED')}</strong> Đang xử lý</span><span><strong>${count('RESOLVED')}</strong> Đã xử lý</span>`;
  el('incident-list').innerHTML=rows.map(i=>`<button type="button" class="incident-row" data-incident-detail="${html(i.id)}"><span class="incident-row-main"><strong>${html(i.category)} · ${html(i.studentCode||'Toàn phòng')}</strong><small>${html(i.message)}</small><small>${date(i.at)} · ${html(i.reporterRole==='STUDENT'?'Sinh viên':'ADMIN')}</small></span>${incidentBadge(i.status)}<svg class="icon" aria-hidden="true"><use href="/icons.svg#chevron"></use></svg></button>`).join('')||'<div class="incident-empty">Không có sự cố phù hợp.</div>';
}
async function refreshIncidents(){await fetchIncidents();renderIncidentBoard();}
el('incident-filter').onchange=renderIncidentBoard;
el('incidents-refresh').onclick=()=>on(refreshIncidents);
function eventDetails(container){container.addEventListener('click',e=>{const target=e.target.closest('[data-incident-detail]');if(target)void on(()=>openIncidentDetail(target.dataset.incidentDetail));});}
eventDetails(el('incident-list'));eventDetails(el('student-incident-list'));
el('incident-detail-close').onclick=()=>el('incident-detail-dialog').close();
async function openIncidentDetail(id){
  const current=activeRole&&users[activeRole];if(!current)throw Error('Cần đăng nhập');
  const i=await api('/incidents/'+encodeURIComponent(id),'GET',undefined,current.token);if(users[activeRole]!==current)return;openedIncident=i;
  const history=(i.history||[]).map(h=>`<li><b>${html(incidentLabel(h.status))}</b> · ${date(h.at)} · ${html(h.by)}${h.note?`<div>${html(h.note)}</div>`:''}</li>`).join('');
  el('incident-details').innerHTML=`<div class="incident-detail-status">${incidentBadge(i.status)}<span>${date(i.at)}</span></div><div class="incident-detail-grid"><div><small>Loại sự cố</small><strong>${html(i.category)}</strong></div><div><small>Sinh viên</small><strong>${html(i.studentCode||'Toàn phòng')}</strong></div><div><small>Người báo</small><strong>${html(i.reportedBy)}</strong></div><div><small>Cập nhật</small><strong>${date(i.updatedAt)}</strong></div></div><h3>Nội dung</h3><p class="incident-detail-message">${html(i.message)}</p>${i.resolution?`<h3>Kết quả xử lý</h3><p class="incident-detail-message">${html(i.resolution)}</p>`:''}${(i.attachments?.length||i.attachment)?'<div id="incident-evidence"></div>':''}${history?`<h3>Lịch sử xử lý</h3><ul class="incident-history">${history}</ul>`:''}`;
  const allowed=activeRole==='admin';
  el('incident-actions').innerHTML=allowed&&i.status==='NEW'?'<button class="btn" type="button" id="incident-acknowledge">Tiếp nhận sự cố</button>':allowed&&i.status==='ACKNOWLEDGED'?'<form id="incident-resolve-form"><div class="field"><label for="incident-resolution">Kết quả xử lý</label><textarea id="incident-resolution" minlength="8" maxlength="600" required placeholder="Ghi rõ biện pháp đã thực hiện..."></textarea></div><div class="actions"><button class="btn" type="submit">Đánh dấu đã xử lý</button></div></form>':'';
  for(const attachment of (i.attachments?.length?i.attachments:(i.attachment?[i.attachment]:[]))){
    const button=document.createElement('button');button.type='button';button.className='btn secondary';button.textContent=`Tải ${attachment.name}`;button.onclick=()=>{
      const bytes=Uint8Array.from(atob(attachment.data),c=>c.charCodeAt(0));const blob=new Blob([bytes],{type:attachment.mime});const url=URL.createObjectURL(blob);
      const a=document.createElement('a');a.href=url;a.download=attachment.name;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
    };el('incident-evidence').append(button);
  }
  const ack=el('incident-acknowledge');if(ack)ack.onclick=()=>on(async()=>{await updateIncident('ACKNOWLEDGED');});
  const form=el('incident-resolve-form');if(form)form.onsubmit=e=>{e.preventDefault();void on(async()=>updateIncident('RESOLVED',el('incident-resolution').value));};
  el('incident-detail-dialog').showModal();
}
async function updateIncident(status,resolution=''){
  await api('/incidents/status','POST',{incidentId:openedIncident.id,status,resolution},users[activeRole].token);
  const id=openedIncident.id;await refreshIncidentBadge();await openIncidentDetail(id);
  notice(status==='RESOLVED'?'Đã lưu kết quả xử lý':'Đã tiếp nhận sự cố');
}

const packageDialog=el('package-detail-dialog');
let packageDetailsTab='details';
function renderPackageDetails(){
 const d=packageDetailData;if(!d)return;
 el('package-tab-details').classList.toggle('secondary',packageDetailsTab!=='details');
 el('package-tab-students').classList.toggle('secondary',packageDetailsTab!=='students');
 el('package-detail-main').innerHTML=packageDetailsTab==='details'
   ?`<dl class="lan-package-data"><dt>Kỳ thi</dt><dd>${html(d.campaign.name)}</dd><dt>Mã gói</dt><dd>${html(d.bundleId)}</dd><dt>Phòng</dt><dd>${html(d.room.code)} · ${html(d.room.physicalCode)}</dd><dt>Ngày / giờ</dt><dd>${date(d.campaign.plannedStart)}</dd><dt>Thời lượng</dt><dd>${d.campaign.durationMinutes} phút</dd><dt>Đề</dt><dd>${html(d.paper.title)}</dd><dt>Số câu</dt><dd>${d.paper.questionCount}</dd><dt>Giám thị phân công</dt><dd>${d.proctors.map(p=>html(p.name)).join(' · ')}</dd></dl>`
   :`<p>${d.students.length} sinh viên (không hiển thị PIN)</p><div class="tablewrap"><table><thead><tr><th>STT</th><th>MSSV</th><th>Họ tên</th></tr></thead><tbody>${d.students.map((x,i)=>`<tr><td>${i+1}</td><td>${html(x.code)}</td><td>${html(x.name)}</td></tr>`).join('')}</tbody></table></div>`;
}
el('show-package-details').onclick=()=>on(async()=>{packageDetailData=await api('/admin/package-details','GET',undefined,adminToken());packageDetailsTab='details';renderPackageDetails();packageDialog.showModal();});
el('package-detail-close').onclick=()=>packageDialog.close();
el('package-tab-details').onclick=()=>{packageDetailsTab='details';renderPackageDetails();};
el('package-tab-students').onclick=()=>{packageDetailsTab='students';renderPackageDetails();};
async function refreshAuditLog(){const r=await api('/admin/audit','GET',undefined,adminToken());
 const labels={ROOM_STARTED:'Mở ca thi',TIME_EXTENDED:'Cộng giờ sinh viên',ROOM_TIME_EXTENDED:'Cộng giờ toàn phòng',ROOM_FORCE_STOPPED:'Dừng ca thi',RESULT_EXPORTED:'Xuất kết quả',INCIDENT_REPORTED:'Báo sự cố',INCIDENT_STATUS_CHANGED:'Xử lý sự cố',STUDENT_SUBMITTED:'Sinh viên nộp bài'};
 el('audit-log').innerHTML=newestFirst(r.events||[]).map(a=>`<div class="lan-audit-item"><strong>${html(labels[a.action]||a.action)}</strong><small>${date(a.at)} · ${html(a.studentCode||a.studentCodes?.join(', ')||'Toàn phòng')}</small><p>${html(a.reason||a.resolution||'')}</p></div>`).join('')||'<p>Chưa có quyết định nào.</p>';
}
el('extend-room-form').onsubmit=e=>{e.preventDefault();void on(async()=>{const f=new FormData(e.target);const minutes=Number(f.get('minutes')),reason=String(f.get('reason')||'');
 if(!await lanConfirm(`Cộng ${minutes} phút cho toàn bộ sinh viên còn thi? Quyết định sẽ được ghi vào nhật ký.`))return;
 const r=await api('/admin/extend-room','POST',{minutes,reason},adminToken());notice(`Đã cộng ${r.minutes} phút cho ${r.studentCount} sinh viên`);await refreshRoom();});};
el('force-stop').onclick=()=>on(async()=>{
 const reason=el('force-stop-reason').value,confirmCode=el('force-stop-confirm').value;
 if(!await lanConfirm('NGỪNG THI TOÀN PHÒNG? Bài đang làm sẽ tự nộp, SV chưa vào sẽ vắng thi.'))return;
 const r=await api('/admin/force-stop','POST',{reason,confirm:confirmCode},adminToken());notice(`Đã ngừng ca: ${r.autoSubmitted} tự nộp, ${r.absent} vắng thi`);await refreshRoom();await refreshAdminStatus();
});
el('close-package').onclick=()=>on(async()=>{
 const status=await api('/admin/status','GET',undefined,adminToken());if(!status.hasBundle)throw Error('Không có ca thi');
 const emergency=!status.exported;
 const message=emergency?'CHƯA XUẤT KẾT QUẢ! Đóng khẩn cấp sẽ khiến kết quả không được tự động bàn giao. Bản sao nội bộ được giữ để phục hồi.':'Xác nhận bạn đã tải và bàn giao file kết quả? Đóng ca sẽ lưu trữ nội bộ và cho phép mở gói tiếp theo.';
 if(!await lanConfirm(message))return;
 const r=await api('/admin/close','POST',{reason:el('close-reason').value,confirm:el('close-confirm').value,force:emergency},adminToken());
 el('close-reason').value='';el('close-confirm').value='';notice(`Đã đóng ca ${r.roomCode}, lưu bản sao nội bộ`);await refreshAdminStatus();
});
el('admin-status').onclick=()=>on(refreshAdminStatus);
let pendingLanImport=null;
el('import-package').onclick=()=>on(async()=>{
 const file=el('package-file').files[0];if(!file)throw Error('Chọn gói thi JSON hoặc Excel');
 if(file.size>9_000_000)throw Error('Gói thi quá lớn');
 const excel=file.name.toLowerCase().endsWith('.xlsx');
 if(!excel&&!file.name.toLowerCase().endsWith('.json'))throw Error('Chỉ chấp nhận gói thi JSON hoặc XLSX');
 const payload=excel?{base64:await fileToBase64(file)}:JSON.parse(await file.text());
 const preview=await api(excel?'/admin/package-preview-xlsx':'/admin/package-preview','POST',payload,adminToken());
 pendingLanImport={payload,excel};
 el('lan-import-summary').innerHTML=`<dl class="lan-package-data"><dt>Kỳ thi</dt><dd>${html(preview.campaignName)}</dd><dt>Môn thi</dt><dd>${html(preview.subjectName)}</dd><dt>Phòng máy</dt><dd>${html(preview.roomCode+' · '+preview.physicalCode)}</dd><dt>Đề thi</dt><dd>${html(preview.paperTitle)}</dd><dt>Sinh viên</dt><dd>${preview.studentCount}</dd><dt>Câu hỏi</dt><dd>${preview.questionCount}</dd><dt>Giám thị</dt><dd>${preview.proctorCount}</dd></dl>`;
 el('lan-import-preview').showModal();
});
el('lan-import-cancel').onclick=()=>{pendingLanImport=null;el('lan-import-preview').close();};
el('lan-import-confirm').onclick=()=>on(async()=>{
 if(!pendingLanImport)throw Error('Chưa xem trước gói thi');
 const result=await api(pendingLanImport.excel?'/admin/import-xlsx':'/admin/import','POST',pendingLanImport.payload,adminToken());
 pendingLanImport=null;el('lan-import-preview').close();el('package-file').value='';
 notice(`Đã nhập gói ${result.room.code} · ${result.studentCount} sinh viên`);await refreshAdminStatus();
 selectedView='monitor';showView();await refreshRoom();
});
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-activate-queued]');if(!b)return;
 void on(async()=>{if(!await lanConfirm('Kích hoạt gói này sau khi đã kết thúc ca trước?'))return;
  const r=await api('/admin/activate-queued','POST',{bundleId:b.dataset.activateQueued},adminToken());
  notice(`Đã kích hoạt ${r.campaign.name} · ${r.room.code}`);await refreshAdminStatus();selectedView='monitor';showView();await refreshRoom();
 });
});
el('export-result').onclick=()=>on(async()=>{if(!await lanConfirm('Xác nhận xuất kết quả thi để bàn giao Khảo thí?'))return;const r=await api('/admin/export-results','POST',{},adminToken());download(`ket-qua-${r.exportId}.ketqua.json`,r.envelope);notice('Đã xuất file kết quả.');el('admin-status').click();});
el('refresh').onclick=()=>on(async()=>{if(selectedView==='monitor')await refreshRoom();else if(selectedView==='student'&&users.student){await loadStudentEntry();await refreshStudentIncidents();}else if(selectedView==='exam'&&users.student){renderAttempt(await api('/student/attempt','GET',undefined,users.student.token));}else if(selectedView==='incidents')await refreshIncidents();else if(selectedView==='timeline')await refreshAuditLog();else if(['admin','results','incident-actions'].includes(selectedView))await refreshAdminStatus();notice('Đã cập nhật');});
async function checkServer(){try{const h=await api('/health');const ok=h.app==='thi'&&h.ok===true;el('connection-dot').classList.toggle('online',ok);el('connection-state').textContent=ok?'Máy chủ hoạt động':'Chưa xác định máy chủ';el('login-connection-dot').classList.toggle('online',ok);el('login-connection-state').textContent=ok?(h.hasBundle?'Sẵn sàng':'Chưa có gói thi'):'Máy chủ không xác định';}catch{el('connection-dot').classList.remove('online');el('connection-state').textContent='Mất kết nối máy chủ';el('login-connection-dot').classList.remove('online');el('login-connection-state').textContent='Mất kết nối máy chủ';}}
void checkServer();
window.setInterval(()=>{if(!document.hidden)void checkServer();},30_000);
// Local LAN polling: prioritize reports over the slower monitoring dashboard.
// Serialize requests so long-running networks do not accumulate concurrent updates.
let incidentPolling=false;
window.setInterval(()=>{
 if(activeRole!=='admin'||document.hidden||incidentPolling)return;
 incidentPolling=true;
 void fetchIncidents().catch(()=>{}).finally(()=>{incidentPolling=false;});
},2500);
let studentHeartbeatBusy=false;
window.setInterval(()=>{
 if(activeRole!=='student'||!users.student||!studentRecordingActive||studentHeartbeatBusy)return;
 const actor=users.student;studentHeartbeatBusy=true;
 void api('/student/heartbeat','POST',{visibility:studentVisibility()},actor.token).then(async r=>{
  if(users.student!==actor)return;syncStudentTiming(r);
  if(r.status==='IN_PROGRESS'&&hasQuestionsRendered&&Number.isFinite(Date.parse(r.deadline))){examDeadline=Date.parse(r.deadline);el('exam-deadline').textContent=`Kết thúc ${date(r.deadline)}`;updateExamClock();}
  if(['SUBMITTED','AUTO_SUBMITTED','ABSENT','DISQUALIFIED'].includes(r.status)){document.querySelectorAll('dialog[open]').forEach(d=>d.close());renderAttempt({status:r.status});}
  else if(r.status==='WAITING'){el('load-attempt').disabled=false;el('student-exam-status').textContent='Phòng thi đã mở — xác nhận vào bài để bắt đầu';}
  if(users.student===actor&&studentRecordingActive)await refreshStudentIncidents();
 }).catch(e=>{if(users.student===actor)el('student-exam-status').textContent='Không kết nối được máy chủ — câu trả lời chưa lưu cần kiểm tra lại';}).finally(()=>{studentHeartbeatBusy=false;});
},5000);
window.setInterval(()=>{
 if(activeRole!=='admin'||pending>0)return;
 if(selectedView==='monitor')void refreshRoom().catch(e=>notice('Không lấy được trạng thái phòng: '+e.message,true));
 else void refreshAdminStatus().catch(()=>{});
 void refreshIncidentBadge().catch(()=>{});
},10000);
window.setInterval(updateExamClock,1000);
document.addEventListener('visibilitychange',()=>{if(activeRole==='student'&&users.student&&studentRecordingActive)void api('/student/heartbeat','POST',{visibility:studentVisibility()},users.student.token).catch(()=>{});});


initializeUi();

for(const id of ['monitor-search','monitor-sort'])el(id).addEventListener(id==='monitor-sort'?'change':'input',()=>{if(latestMonitor)renderRoom(latestMonitor,'monitor-room');});
el('monitor-room').addEventListener('click',e=>{const b=e.target.closest('[data-monitor-student]');if(!b)return;
 const student=latestMonitor?.students.find(s=>s.code===b.dataset.monitorStudent);if(!student)return;
 selectedStudentCode=student.code;
 el('lan-student-detail-title').textContent=`${student.code} · ${student.name}`;
 el('lan-student-detail-body').innerHTML=`<div class="lan-detail-metrics"><p><strong>Trạng thái:</strong> ${html(formatStatus(student.status))}</p><p><strong>Phiên đăng nhập:</strong> ${student.loginStatus==='SIGNED_IN'?'Đang đăng nhập':'Không hoạt động'} ${student.loginAt?date(student.loginAt):''}</p><p><strong>Kết nối:</strong> ${student.online?'Đang kết nối':'Mất / chưa kết nối'}</p><p><strong>Đã làm:</strong> ${student.answered}/${student.questionCount} câu</p><p><strong>Đã chuyển hiển thị:</strong> ${student.visibilityChanges} lần (bao gồm chuyển tab, ẩn cửa sổ hoặc mất focus khi trình duyệt báo được)</p><p><strong>Lần cuối:</strong> ${date(student.lastSeenAt)}</p><p><strong>Thời gian còn lại:</strong> ${countdown(student.secondsLeft)}</p></div>`;
 el('lan-student-release-reason').value='';el('lan-student-release').disabled=student.loginStatus!=='SIGNED_IN';
 el('lan-student-detail').showModal();
});
el('lan-student-detail-close').onclick=()=>el('lan-student-detail').close();
el('lan-student-release').onclick=()=>on(async()=>{if(!selectedStudentCode)throw Error('Chưa chọn sinh viên');
 if(!await lanConfirm(`Thu hồi phiên đăng nhập của ${selectedStudentCode}?`))return;
 const result=await api('/admin/release-student-login','POST',{studentCode:selectedStudentCode,reason:el('lan-student-release-reason').value},adminToken());
 notice(`Đã thu hồi phiên ${result.studentCode}`);el('lan-student-detail').close();await refreshRoom();
});

// Focus events supplement visibilitychange: browsers do not expose which application received focus.
window.addEventListener('blur',()=>{if(activeRole==='student'&&studentRecordingActive&&users.student)void api('/student/heartbeat','POST',{visibility:'blurred'},users.student.token).catch(()=>{});});
window.addEventListener('focus',()=>{if(activeRole==='student'&&studentRecordingActive&&users.student)void api('/student/heartbeat','POST',{visibility:studentVisibility()},users.student.token).catch(()=>{});});
