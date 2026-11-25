import { bar, mountSplitter, initializeUi } from '/ui/components.js';
const el=id=>document.getElementById(id), html=(s)=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let selectedView='student', activeRole=null, users={student:null,proctor:null,operator:null,admin:null},questionData=null,incidentCache=[],openedIncident=null;
const roleMeta={student:{label:'Sinh viên',icon:'graduate'},proctor:{label:'Giám thị',icon:'shield'},operator:{label:'Cán bộ vận hành',icon:'wrench'},admin:{label:'Quản trị phòng',icon:'transfer'}};
const notice=(s,error=false)=>{const x=el('notice');x.classList.remove('hidden');x.classList.toggle('error',error);x.textContent=s;};
let pending=0;
function loading(active){pending=Math.max(0,pending+(active?1:-1));el('loading-strip').classList.toggle('hidden',pending===0);el('room-login').querySelector('[type="submit"]').disabled=pending>0;}
function closeNav(){el('app-shell').classList.remove('sidebar-open');el('sidebar-toggle').setAttribute('aria-expanded','false');}
el('sidebar-toggle').onclick=()=>{const open=el('app-shell').classList.toggle('sidebar-open');el('sidebar-toggle').setAttribute('aria-expanded',String(open));};
el('sidebar-scrim').onclick=closeNav;
const on=async fn=>{loading(true);try{await fn();}catch(e){notice(e.message,true);}finally{loading(false);}};
const adminToken=()=>users.admin?.token||'';
async function api(path,method='GET',body,auth){const response=await fetch('/api'+path,{method,headers:{...(auth?{Authorization:`Bearer ${auth}`} :{}),...(body!==undefined?{'Content-Type':'application/json'}:{})},body:body!==undefined?JSON.stringify(body):undefined});const r=await response.json();if(!response.ok)throw Error(r.error||`HTTP ${response.status}`);return r;}
const download=(name,o)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(o,null,2)],{type:'application/json'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500);};
async function fileToBase64(file){const bytes=new Uint8Array(await file.arrayBuffer());let raw='';for(let i=0;i<bytes.length;i+=8192)raw+=String.fromCharCode(...bytes.subarray(i,i+8192));return btoa(raw);}
function downloadBase64Excel(name,base64){const raw=atob(base64),bytes=Uint8Array.from(raw,c=>c.charCodeAt(0)),blob=new Blob([bytes],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);}
const readSelectedFile=async id=>{const f=el(id).files[0];if(!f)throw Error('Chưa chọn file JSON');if(f.size>9_000_000)throw Error('File quá lớn');try{return JSON.parse(await f.text());}catch{throw Error('File JSON không đọc được');}};
const date=s=>s?new Date(s).toLocaleString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh'}):'—';
const formatStatus=s=>({NOT_STARTED:'Chưa mở',WAITING:'Chưa vào',IN_PROGRESS:'Đang làm',SUBMITTED:'Đã nộp',AUTO_SUBMITTED:'Hết giờ - tự nộp',ABSENT:'Vắng thi'})[s]||s;
const integer=n=>Number(n||0).toLocaleString('vi-VN');
const countdown=seconds=>seconds===null||seconds===undefined?'—':`${Math.floor(Math.max(0,seconds)/60)}:${String(Math.max(0,seconds)%60).padStart(2,'0')}`;
let examDeadline=null,serverClockOffset=0,hasQuestionsRendered=false;
function updateExamClock(){const x=el('exam-countdown');if(!x||!examDeadline)return;const seconds=Math.max(0,Math.ceil((examDeadline-Date.now()-serverClockOffset)/1000));x.textContent=countdown(seconds);x.classList.toggle('time-critical',seconds<=300);}

function renderNavigation(){
  const meta=roleMeta[activeRole];if(!meta)return;
  const incidentNav=['admin','proctor'].includes(activeRole)?`<button type="button" data-view="incidents"><svg class="icon" aria-hidden="true"><use href="/icons.svg#alert"></use></svg><span>Sự cố</span><span id="incident-nav-badge" class="incident-nav-badge hidden">0</span></button>`:'';
  el('role-nav').innerHTML=`<button type="button" data-view="${activeRole}" class="active"><svg class="icon" aria-hidden="true"><use href="/icons.svg#${meta.icon}"></use></svg><span>${meta.label}</span></button>${incidentNav}<button type="button" data-view="help"><svg class="icon" aria-hidden="true"><use href="/icons.svg#book"></use></svg><span>Trợ giúp</span></button>`;
  el('role-nav').querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{selectedView=b.dataset.view;showView();if(selectedView==='incidents')void on(refreshIncidents);window.scrollTo({top:0,behavior:'instant'});});
  document.querySelectorAll('[data-help-role]').forEach(x=>x.classList.toggle('hidden',x.dataset.helpRole!==activeRole));
}
function showView(){
  const permitted=selectedView===activeRole||selectedView==='help'||(selectedView==='incidents'&&['admin','proctor'].includes(activeRole));if(!activeRole||!permitted)return;
  document.querySelectorAll('[data-page]').forEach(x=>x.classList.toggle('hidden',x.dataset.page!==selectedView));
  el('role-nav').querySelectorAll('[data-view]').forEach(x=>{const active=x.dataset.view===selectedView;x.classList.toggle('active',active);active?x.setAttribute('aria-current','page'):x.removeAttribute('aria-current');});
  el('headline').textContent=selectedView==='help'?'Trợ giúp':selectedView==='incidents'?'Sự cố phòng thi':roleMeta[activeRole].label;
  closeNav();
}
function enterAuthenticatedRole(result){
  const role=String(result.role||'').toLowerCase();if(!Object.hasOwn(roleMeta,role))throw Error('Vai trò không được hỗ trợ');
  users={student:null,proctor:null,operator:null,admin:null};users[role]=result;activeRole=role;selectedView=role;
  const shell=el('app-shell');shell.inert=false;shell.classList.remove('is-locked');el('role-gate').classList.add('hidden');
  el('notice').classList.add('hidden');el('room-headline').textContent=result.room?.code?`${result.exam||'Phòng thi'} · ${result.room.code}`:'UHS / PHÒNG THI LAN';
  renderNavigation();showView();
}
function resetAuthentication(){
  users={student:null,proctor:null,operator:null,admin:null};activeRole=null;selectedView='student';questionData=null;incidentCache=[];openedIncident=null;el('incident-detail-dialog').close();
  el('student-exam').classList.add('hidden');hasQuestionsRendered=false;examDeadline=null;el('notice').classList.add('hidden');el('app-shell').inert=true;el('app-shell').classList.add('is-locked');
  el('role-nav').replaceChildren();document.querySelectorAll('[data-page] form').forEach(f=>f.reset());el('role-gate').classList.remove('hidden');
  el('room-login').reset();el('room-login-pin').type='password';el('toggle-pin').textContent='Hiện';el('toggle-pin').setAttribute('aria-pressed','false');el('toggle-pin').setAttribute('aria-label','Hiện mã truy cập');el('room-auth-error').classList.add('hidden');el('student-exam-status').textContent='Đang chờ trạng thái phiên thi.';closeNav();
  el('room-login-code').focus();
}
el('switch-role').onclick=()=>on(async()=>{const current=activeRole&&users[activeRole];try{if(current?.token)await api('/auth/logout','POST',{},current.token);}finally{resetAuthentication();}});
el('toggle-pin').onclick=()=>{const input=el('room-login-pin'),show=input.type==='password';input.type=show?'text':'password';el('toggle-pin').textContent=show?'Ẩn':'Hiện';el('toggle-pin').setAttribute('aria-pressed',String(show));el('toggle-pin').setAttribute('aria-label',show?'Ẩn mã truy cập':'Hiện mã truy cập');};
el('room-login').addEventListener('submit',async e=>{
  e.preventDefault();const error=el('room-auth-error');error.classList.add('hidden');loading(true);
  try{
    const f=new FormData(e.currentTarget),r=await api('/auth','POST',{code:f.get('code'),pin:f.get('pin')});
    enterAuthenticatedRole(r);el('room-login-pin').value='';
    if(activeRole==='student'){renderAttempt(await api('/student/attempt','GET',undefined,users.student.token));await refreshStudentIncidents();}
    else if(activeRole==='proctor'||activeRole==='operator'){await refreshRoom(activeRole);if(activeRole==='proctor')await refreshIncidentBadge();}
    else if(activeRole==='admin'){await refreshAdminStatus();await refreshIncidentBadge();}
  }catch(e){if(!activeRole){error.textContent=e.message;error.classList.remove('hidden');}else notice(e.message,true);}finally{loading(false);}
});
async function refreshAdminStatus(){
  if(!users.admin)throw Error('Cần đăng nhập quản trị');
  const s=await api('/admin/status','GET',undefined,adminToken());
  const status=s.hasBundle?(s.finished?'Đã kết thúc':s.startedAt?'Đang thi':'Chưa mở'):'Chưa có gói thi';
  const transfer=s.acknowledged?'Đã nhận biên nhận':s.exported?'Chờ biên nhận':'Chưa xuất kết quả';
  const items=[['Gói thi',s.hasBundle?`${s.room?.code||'Đã nhận'}`:'Chưa nhập'],['Phiên thi',status],['Bàn giao',transfer],['Thí sinh',Number(s.monitor?.total||0)],['Đang kết nối',Number(s.monitor?.online||0)],['Đã nộp',Number(s.monitor?.submitted||0)+Number(s.monitor?.autoSubmitted||0)],['Dọn dữ liệu',s.lastPurge?date(s.lastPurge.at):'Chưa dọn'],['Hủy khẩn cấp',s.lastCancellation?date(s.lastCancellation.canceledAt):'Chưa hủy']];
  el('admin-info').innerHTML=items.map(([label,value])=>`<div class="stat"><small>${html(label)}</small><strong class="${typeof value==='number'?'lan-status-number':'lan-status-value'}">${html(typeof value==='number'?integer(value):value)}</strong></div>`).join('');
  el('admin-package-details').textContent=s.paper?`${s.campaign?.name||'Kỳ thi'} · ${s.paper.title} · ${s.paper.subjects.join(', ')} · ${s.paper.questionCount} câu`:'Chưa nhập gói thi. Chọn gói thi bảo mật được xuất từ Khảo thí để tiếp tục.';
  el('import-package').disabled=Boolean(s.hasBundle);
  el('export-result').disabled=!s.hasBundle||!s.finished;
  el('import-receipt').disabled=!s.exported||Boolean(s.acknowledged);
  el('purge').disabled=!s.acknowledged;
  el('cancel-package').disabled=!s.hasBundle;
  el('cancel-confirm').placeholder=s.room?.code?`CANCEL_${s.room.code}`:'CANCEL_P1';
}
function renderRoom(r,id){
  el('room-headline').textContent=`${r.campaign.name} · ${r.room.code} · ${r.room.physicalCode}`;
  const m=r.summary||{},cards=[['Tổng thí sinh',m.total],['Đang kết nối',m.online],['Đang làm',m.active],['Chờ bắt đầu',m.waiting],['Đã nộp',m.submitted],['Tự nộp',m.autoSubmitted],['Vắng thi',m.absent],['Mất / chưa kết nối',m.notConnected],['Sự cố chưa nhận',m.newIncidents],['Câu đã trả lời',`${integer(m.answered)} / ${integer(m.totalAnswers)}`]];
  const total=Math.max(1,m.total||0),done=(m.submitted||0)+(m.autoSubmitted||0)+(m.absent||0),active=m.active||0;
  const progress=`<div role="img" aria-label="${done} hoàn thành, ${active} đang làm" class="progress-track">${bar(done,total,'Đã hoàn thành')}${bar(active,total,'Đang làm')}${bar(Math.max(0,total-done-active),total,'Đang chờ')}</div>`;
  const metrics=`<div class="lan-monitor-meta"><strong>${html(r.paper?.title||'Đề thi')}</strong><span>${html((r.paper?.subjects||[]).join(', '))} · ${r.paper?.questionCount||0} câu · ${r.startedAt?'Bắt đầu '+date(r.startedAt):'Chưa mở ca thi'}</span><span class="live-label">Tự cập nhật mỗi 10 giây</span></div><div class="lan-metric-grid">${cards.map(([label,value])=>`<article class="lan-metric"><strong>${html(value??0)}</strong><small>${html(label)}</small></article>`).join('')}</div>`;
  const rows=(r.students||[]).map(s=>{
    const connected=s.online?'<span class="connection-pill connected">Đang kết nối</span>':s.lastSeenAt?'<span class="connection-pill disconnected">Mất tín hiệu</span>':'<span class="connection-pill unknown">Chưa kết nối</span>';
    const attention=s.visibilityChanges?`<span class="monitor-detail">${s.visibilityChanges} lần thay đổi hiển thị*</span>`:'—';
    return `<tr><td><strong>${html(s.code)}</strong></td><td>${html(s.name)}</td><td><span class="status-pill">${html(formatStatus(s.status))}</span></td><td>${connected}<small class="table-subline">${s.lastSeenAt?'Lần cuối: '+date(s.lastSeenAt):'Chưa ghi nhận truy cập'}</small></td><td><strong>${s.answered}/${s.questionCount}</strong></td><td>${html(countdown(s.secondsLeft))}</td><td>${attention}</td></tr>`;
  }).join('');
  el(id).innerHTML=metrics+progress+`<div class="tablewrap"><table class="lan-monitor-table"><thead><tr><th>Mã SV</th><th>Họ tên</th><th>Bài thi</th><th>Kết nối</th><th>Đã làm</th><th>Còn lại</th><th>Tín hiệu tab</th></tr></thead><tbody>${rows}</tbody></table></div><p class="lan-disclaimer">* Tín hiệu thay đổi hiển thị chỉ để hỗ trợ giám thị kiểm tra, không phải bằng chứng gian lận. Trạng thái kết nối dựa trên heartbeat trong 35 giây gần nhất.</p>`;
  if(id==='proctor-room')el('room-start').disabled=Boolean(r.startedAt);
}
async function refreshRoom(role){if(!users[role])throw Error('Hãy đăng nhập trước');const r=await api('/room','GET',undefined,users[role].token);renderRoom(r,role==='proctor'?'proctor-room':'operator-room');}
function renderAttempt(result){
  const canReport=result.status==='IN_PROGRESS';
  el('student-report-submit').disabled=!canReport;el('student-report-availability').textContent=canReport?'Đang tiếp nhận':'Chỉ gửi khi đang làm bài';
  const section=el('student-exam');
  el('student-exam-status').textContent=result.status==='IN_PROGRESS'?'Bài thi đang diễn ra':formatStatus(result.status);
  if(result.status!=='IN_PROGRESS'){section.classList.add('hidden');hasQuestionsRendered=false;examDeadline=null;notice(result.status==='NOT_STARTED'?'Phòng thi chưa được giám thị mở.':`Bài thi: ${formatStatus(result.status)}. Không được xem lại nội dung.`);return;}
  questionData=result;section.classList.remove('hidden');hasQuestionsRendered=true;examDeadline=Date.parse(result.deadline);el('exam-deadline').textContent=`Kết thúc ${date(result.deadline)}`;el('exam-title').textContent=`Bài thi · ${result.questions.length} câu`;updateExamClock();
  el('questions').innerHTML=result.questions.map((q,i)=>`<div class="list-item"><strong>${i+1}. ${html(q.stem)}</strong><small class="muted">${html(q.subjectName)} · ${html(q.outcomeCode)}</small>${q.choices.map((choice,j)=>`<label class="qchoice"><input type="radio" name="ans_${q.id}" value="${j}" data-question="${q.id}" ${result.answers?.[q.id]===j?'checked':''}>${'ABCD'[j]}. ${html(choice)}</label>`).join('')}<span id="saved_${q.id}" class="notice"></span></div>`).join('');
  document.querySelectorAll('[data-question]').forEach(input=>input.onchange=()=>on(async()=>{const r=await api('/student/answer','POST',{questionId:input.dataset.question,choice:Number(input.value)},users.student.token);el(`saved_${input.dataset.question}`).textContent=r.saved?'Đã lưu':'Chưa lưu';}));
}
el('load-attempt').onclick=()=>on(async()=>{if(!users.student)throw Error('Hãy đăng nhập sinh viên');renderAttempt(await api('/student/attempt','GET',undefined,users.student.token));});
el('submit-exam').onclick=()=>on(async()=>{if(!users.student)throw Error('Chưa đăng nhập');if(!confirm('Nộp bài thi? Bạn sẽ không thể xem hoặc sửa lại câu trả lời.'))return;const r=await api('/student/submit','POST',{},users.student.token);renderAttempt({status:r.status});});
el('room-start').onclick=()=>on(async()=>{if(!users.proctor)throw Error('Hãy đăng nhập giám thị');if(!confirm('Xác nhận máy và thí sinh đã ổn định để bắt đầu thi?'))return;await api('/room/start','POST',{},users.proctor.token);notice('Đã mở phiên thi');await refreshRoom('proctor');});
el('extend-form').addEventListener('submit',e=>{e.preventDefault();on(async()=>{if(!users.operator)throw Error('Hãy đăng nhập cán bộ vận hành');const f=new FormData(e.currentTarget);const result=await api('/operator/extend','POST',{studentCode:f.get('studentCode'),minutes:Number(f.get('minutes')),reason:f.get('reason')},users.operator.token);notice(`Đã cộng giờ cho ${result.studentCode}; hạn mới: ${date(result.deadline)}`);await refreshRoom('operator');});});
el('incident-form').addEventListener('submit',e=>{e.preventDefault();const form=e.currentTarget;submitIncident(form,async()=>{if(!users.proctor)throw Error('Hãy đăng nhập giám thị');const f=new FormData(form),file=el('incident-file').files[0];let attachment=null;if(file){if(file.size>1_000_000)throw Error('Minh chứng vượt 1 MB');const raw=new Uint8Array(await file.arrayBuffer());let binary='';for(const byte of raw)binary+=String.fromCharCode(byte);attachment={name:file.name,mime:file.type,data:btoa(binary)};}const result=await api('/proctor/incident','POST',{category:f.get('category'),studentCode:f.get('studentCode'),message:f.get('message'),attachment},users.proctor.token);notice(`Đã báo sự cố ${result.id}`);form.reset();await refreshRoom('proctor');await refreshIncidentBadge();});});
el('student-incident-form').addEventListener('submit',e=>{e.preventDefault();const form=e.currentTarget;submitIncident(form,async()=>{
  if(!users.student)throw Error('Hãy đăng nhập sinh viên');const f=new FormData(form);
  await api('/student/incidents','POST',{category:f.get('category'),message:f.get('message')},users.student.token);
  form.reset();notice('Đã gửi sự cố đến giám thị và quản trị phòng');await refreshStudentIncidents();
});});
async function submitIncident(form,action){if(form.dataset.submitting)return;form.dataset.submitting='true';const button=form.querySelector('button[type=submit],button:not([type])');if(button)button.disabled=true;try{await on(action);}finally{delete form.dataset.submitting;if(button)button.disabled=false;}}
const incidentLabel=status=>({NEW:'Chưa tiếp nhận',ACKNOWLEDGED:'Đang xử lý',RESOLVED:'Đã xử lý'})[status]||'Chưa tiếp nhận';
const incidentBadge=status=>`<span class="incident-status status-${html(status)}">${html(incidentLabel(status))}</span>`;
async function refreshStudentIncidents(){
  if(!users.student)return;
  const r=await api('/student/incidents','GET',undefined,users.student.token);
  el('student-incident-list').innerHTML=(r.incidents||[]).map(i=>`<button type="button" class="incident-mini" data-incident-detail="${html(i.id)}"><span><strong>${html(i.category)}</strong><small>${date(i.at)}</small></span>${incidentBadge(i.status)}</button>`).join('')||'<div class="incident-empty">Chưa có sự cố.</div>';
}
async function fetchIncidents(){
  const role=activeRole;
  if(!['proctor','admin'].includes(role))return [];
  const r=await api(role==='admin'?'/admin/incidents':'/proctor/incidents','GET',undefined,users[role].token);
  incidentCache=r.incidents||[];const newCount=incidentCache.filter(i=>i.status==='NEW').length;
  const badge=el('incident-nav-badge');if(badge){badge.classList.toggle('hidden',newCount===0);badge.textContent=String(newCount);}
  return incidentCache;
}
async function refreshIncidentBadge(){await fetchIncidents();if(selectedView==='incidents')renderIncidentBoard();}
function renderIncidentBoard(){
  const all=incidentCache,filter=el('incident-filter').value,rows=filter==='ALL'?all:all.filter(i=>i.status===filter);
  const count=status=>all.filter(i=>i.status===status).length;
  el('incident-summary').innerHTML=`<span><strong>${all.length}</strong> Tổng sự cố</span><span><strong>${count('NEW')}</strong> Chưa tiếp nhận</span><span><strong>${count('ACKNOWLEDGED')}</strong> Đang xử lý</span><span><strong>${count('RESOLVED')}</strong> Đã xử lý</span>`;
  el('incident-list').innerHTML=rows.map(i=>`<button type="button" class="incident-row" data-incident-detail="${html(i.id)}"><span class="incident-row-main"><strong>${html(i.category)} · ${html(i.studentCode||'Toàn phòng')}</strong><small>${html(i.message)}</small><small>${date(i.at)} · ${html(i.reporterRole==='STUDENT'?'Sinh viên':'Giám thị')}</small></span>${incidentBadge(i.status)}<svg class="icon" aria-hidden="true"><use href="/icons.svg#chevron"></use></svg></button>`).join('')||'<div class="incident-empty">Không có sự cố phù hợp.</div>';
}
async function refreshIncidents(){await fetchIncidents();renderIncidentBoard();}
el('incident-filter').onchange=renderIncidentBoard;
el('incidents-refresh').onclick=()=>on(refreshIncidents);
function eventDetails(container){container.addEventListener('click',e=>{const target=e.target.closest('[data-incident-detail]');if(target)void on(()=>openIncidentDetail(target.dataset.incidentDetail));});}
eventDetails(el('incident-list'));eventDetails(el('student-incident-list'));
el('incident-detail-close').onclick=()=>el('incident-detail-dialog').close();
async function openIncidentDetail(id){
  const current=activeRole&&users[activeRole];if(!current)throw Error('Cần đăng nhập');
  const i=await api('/incidents/'+encodeURIComponent(id),'GET',undefined,current.token);openedIncident=i;
  const history=(i.history||[]).map(h=>`<li><b>${html(incidentLabel(h.status))}</b> · ${date(h.at)} · ${html(h.by)}${h.note?`<div>${html(h.note)}</div>`:''}</li>`).join('');
  el('incident-details').innerHTML=`<div class="incident-detail-status">${incidentBadge(i.status)}<span>${date(i.at)}</span></div><div class="incident-detail-grid"><div><small>Loại sự cố</small><strong>${html(i.category)}</strong></div><div><small>Sinh viên</small><strong>${html(i.studentCode||'Toàn phòng')}</strong></div><div><small>Người báo</small><strong>${html(i.reportedBy)}</strong></div><div><small>Cập nhật</small><strong>${date(i.updatedAt)}</strong></div></div><h3>Nội dung</h3><p class="incident-detail-message">${html(i.message)}</p>${i.resolution?`<h3>Kết quả xử lý</h3><p class="incident-detail-message">${html(i.resolution)}</p>`:''}${i.attachment?'<div id="incident-evidence"></div>':''}${history?`<h3>Lịch sử xử lý</h3><ul class="incident-history">${history}</ul>`:''}`;
  const allowed=['proctor','admin'].includes(activeRole);
  el('incident-actions').innerHTML=allowed&&i.status==='NEW'?'<button class="btn" type="button" id="incident-acknowledge">Tiếp nhận sự cố</button>':allowed&&i.status==='ACKNOWLEDGED'?'<form id="incident-resolve-form"><div class="field"><label for="incident-resolution">Kết quả xử lý</label><textarea id="incident-resolution" minlength="8" maxlength="600" required placeholder="Ghi rõ biện pháp đã thực hiện..."></textarea></div><div class="actions"><button class="btn" type="submit">Đánh dấu đã xử lý</button></div></form>':'';
  if(i.attachment){const button=document.createElement('button');button.type='button';button.className='btn secondary';button.textContent='Tải file minh chứng';button.onclick=()=>{
    const bytes=Uint8Array.from(atob(i.attachment.data),c=>c.charCodeAt(0));const blob=new Blob([bytes],{type:i.attachment.mime});const url=URL.createObjectURL(blob);
    const a=document.createElement('a');a.href=url;a.download=i.attachment.name;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
  };el('incident-evidence').append(button);}
  const ack=el('incident-acknowledge');if(ack)ack.onclick=()=>on(async()=>{await updateIncident('ACKNOWLEDGED');});
  const form=el('incident-resolve-form');if(form)form.onsubmit=e=>{e.preventDefault();void on(async()=>updateIncident('RESOLVED',el('incident-resolution').value));};
  el('incident-detail-dialog').showModal();
}
async function updateIncident(status,resolution=''){
  await api('/incidents/status','POST',{incidentId:openedIncident.id,status,resolution},users[activeRole].token);
  const id=openedIncident.id;await refreshIncidentBadge();await openIncidentDetail(id);
  notice(status==='RESOLVED'?'Đã lưu kết quả xử lý':'Đã tiếp nhận sự cố');
}

el('admin-status').onclick=()=>on(refreshAdminStatus);
el('import-package').onclick=()=>on(async()=>{const file=el('package-file').files[0];if(!file)throw Error('Chọn gói thi');if(!confirm('Nhập gói thi vào máy này? Phòng chỉ nhận một gói trước khi bàn giao.'))return;const s=file.name.toLowerCase().endsWith('.xlsx')?await api('/admin/import-xlsx','POST',{base64:await fileToBase64(file)},adminToken()):await api('/admin/import','POST',JSON.parse(await file.text()),adminToken());notice(`Đã nhận ${s.campaign.name} · ${s.room.code} với ${s.studentCount} sinh viên`);el('room-headline').textContent=`${s.campaign.name} · ${s.room.code}`;el('admin-status').click();});
el('export-result').onclick=()=>on(async()=>{const r=await api('/admin/export-results','POST',{},adminToken());download(`ket-qua-${r.exportId}.ketqua.json`,r.envelope);notice('Đã xuất file kết quả.');el('admin-status').click();});
el('import-receipt').onclick=()=>on(async()=>{const file=el('receipt-file').files[0];if(!file)throw Error('Chọn file biên nhận');const isExcel=file.name.toLowerCase().endsWith('.xlsx');const r=isExcel?await api('/admin/receipt-xlsx','POST',{base64:await fileToBase64(file)},adminToken()):await api('/admin/receipt','POST',JSON.parse(await file.text()),adminToken());notice(`Đã xác nhận biên nhận ${r.exportId}`);el('admin-status').click();});
el('cancel-package').onclick=()=>on(async()=>{
 const reason=el('cancel-reason').value.trim(),confirmCode=el('cancel-confirm').value.trim();
 if(reason.length<8)throw Error('Cần lý do cụ thể, ít nhất 8 ký tự');
 if(!confirm('HỦY GÓI THI ĐANG CHẠY? Mọi phiên làm bài sẽ kết thúc ngay. Gói đã hủy chỉ còn trong kho khôi phục SQLite và không thể gửi kết quả bình thường.'))return;
 if(!confirm(`XÁC NHẬN LẦN CUỐI: hủy ${confirmCode}? Sinh viên sẽ bị đăng xuất và có thể nhập gói mới.`))return;
 const r=await api('/admin/cancel-package','POST',{reason,confirm:confirmCode},adminToken());
 el('cancel-confirm').value='';el('cancel-reason').value='';
 notice(`Đã hủy ${r.roomCode} · ${r.bundleId}. Có thể nhập gói mới.`);
 await refreshAdminStatus();
});
el('purge').onclick=()=>on(async()=>{if(!confirm('Xóa vĩnh viễn đề thi, danh sách sinh viên, câu trả lời và sự cố trên máy này?'))return;const r=await api('/admin/purge','POST',{confirm:el('purge-confirm').value},adminToken());notice(r.purged?'Đã dọn sạch dữ liệu phòng sau khi nhận biên nhận':'Không thể xóa');el('admin-status').click();});
el('refresh').onclick=()=>on(async()=>{if(selectedView==='proctor')await refreshRoom('proctor');else if(selectedView==='operator')await refreshRoom('operator');else if(selectedView==='student'&&users.student){renderAttempt(await api('/student/attempt','GET',undefined,users.student.token));await refreshStudentIncidents();}else if(selectedView==='incidents')await refreshIncidents();else if(selectedView==='admin')await refreshAdminStatus();else if(selectedView==='help')await checkServer();notice('Đã cập nhật');});
async function checkServer(){try{const h=await api('/health');const ok=h.app==='thi'&&h.ok===true;el('connection-dot').classList.toggle('online',ok);el('connection-state').textContent=ok?'Máy chủ hoạt động':'Chưa xác định máy chủ';el('login-connection-dot').classList.toggle('online',ok);el('login-connection-state').textContent=ok?(h.hasBundle?'Sẵn sàng':'Chưa có gói thi'):'Máy chủ không xác định';}catch{el('connection-dot').classList.remove('online');el('connection-state').textContent='Mất kết nối máy chủ';el('login-connection-dot').classList.remove('online');el('login-connection-state').textContent='Mất kết nối máy chủ';}}
void checkServer();
window.setInterval(()=>{if(!document.hidden)void checkServer();},30_000);
window.setInterval(()=>{
 if(!activeRole||pending>0)return;
 if(activeRole==='student'){
   const session=users.student;
   if(!session)return;
   void api('/student/heartbeat','POST',{visibility:document.visibilityState},session.token).then(r=>{
      if(r.serverTime&&Number.isFinite(Date.parse(r.serverTime)))serverClockOffset=Date.parse(r.serverTime)-Date.now();
      if(r.status==='IN_PROGRESS'&&hasQuestionsRendered&&Number.isFinite(Date.parse(r.deadline))){examDeadline=Date.parse(r.deadline);el('exam-deadline').textContent=`Kết thúc ${date(r.deadline)}`;updateExamClock();}
     if(r.status!=='IN_PROGRESS'&&r.status!=='WAITING'&&r.status!=='NOT_STARTED'){
       if(hasQuestionsRendered)renderAttempt({status:r.status});
     } else if(r.status==='IN_PROGRESS'&&!hasQuestionsRendered){
       void api('/student/attempt','GET',undefined,session.token).then(renderAttempt).catch(()=>{});
     }
   }).catch(e=>{el('student-exam-status').textContent='Không kết nối được máy chủ — câu trả lời chưa lưu cần kiểm tra lại';});
   void refreshStudentIncidents().catch(()=>{});
 } else if(activeRole==='proctor'||activeRole==='operator'){
   void refreshRoom(activeRole).catch(e=>notice('Không lấy được trạng thái phòng: '+e.message,true));
   if(activeRole==='proctor')void refreshIncidentBadge().catch(()=>{});
 } else if(activeRole==='admin'){
   void refreshAdminStatus().catch(()=>{});void refreshIncidentBadge().catch(()=>{});
 }
},10_000);
window.setInterval(updateExamClock,1000);
document.addEventListener('visibilitychange',()=>{if(activeRole==='student'&&users.student)void api('/student/heartbeat','POST',{visibility:document.visibilityState},users.student.token).catch(()=>{});});


initializeUi();
