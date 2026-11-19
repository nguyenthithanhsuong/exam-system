const el=id=>document.getElementById(id), html=(s)=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let selectedView='student', activeRole=null, users={student:null,proctor:null,operator:null,admin:null},questionData=null;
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
const readSelectedFile=async id=>{const f=el(id).files[0];if(!f)throw Error('Chưa chọn file JSON');if(f.size>9_000_000)throw Error('File quá lớn');try{return JSON.parse(await f.text());}catch{throw Error('File JSON không đọc được');}};
const date=s=>s?new Date(s).toLocaleString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh'}):'—';
const formatStatus=s=>({NOT_STARTED:'Chưa mở',WAITING:'Chưa vào',IN_PROGRESS:'Đang làm',SUBMITTED:'Đã nộp',AUTO_SUBMITTED:'Tự nộp khi hết giờ',ABSENT:'Vắng thi'})[s]||s;
function renderNavigation(){
  const meta=roleMeta[activeRole];if(!meta)return;
  el('role-nav').innerHTML=`<button type="button" data-view="${activeRole}" class="active"><svg class="icon" aria-hidden="true"><use href="/icons.svg#${meta.icon}"></use></svg><span>${meta.label}</span></button><button type="button" data-view="help"><svg class="icon" aria-hidden="true"><use href="/icons.svg#book"></use></svg><span>Trợ giúp</span></button>`;
  el('role-nav').querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{selectedView=b.dataset.view;showView();window.scrollTo({top:0,behavior:'smooth'});});
  document.querySelectorAll('[data-help-role]').forEach(x=>x.classList.toggle('hidden',x.dataset.helpRole!==activeRole));
}
function showView(){
  const permitted=selectedView===activeRole||selectedView==='help';if(!activeRole||!permitted)return;
  document.querySelectorAll('[data-page]').forEach(x=>x.classList.toggle('hidden',x.dataset.page!==selectedView));
  el('role-nav').querySelectorAll('[data-view]').forEach(x=>{const active=x.dataset.view===selectedView;x.classList.toggle('active',active);active?x.setAttribute('aria-current','page'):x.removeAttribute('aria-current');});
  el('headline').textContent=selectedView==='help'?'Trợ giúp':roleMeta[activeRole].label;
  closeNav();
}
function enterAuthenticatedRole(result){
  const role=String(result.role||'').toLowerCase();if(!Object.hasOwn(roleMeta,role))throw Error('Vai trò không được hỗ trợ');
  users={student:null,proctor:null,operator:null,admin:null};users[role]=result;activeRole=role;selectedView=role;
  const shell=el('app-shell');shell.inert=false;shell.classList.remove('is-locked');el('role-gate').classList.add('hidden');
  el('notice').classList.add('hidden');el('room-headline').textContent=result.room?.code?`${result.exam||'Phòng thi'} · ${result.room.code}`:'PHÒNG THI LAN';
  renderNavigation();showView();
}
function resetAuthentication(){
  users={student:null,proctor:null,operator:null,admin:null};activeRole=null;selectedView='student';questionData=null;
  el('student-exam').classList.add('hidden');el('notice').classList.add('hidden');el('app-shell').inert=true;el('app-shell').classList.add('is-locked');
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
    if(activeRole==='student')renderAttempt(await api('/student/attempt','GET',undefined,users.student.token));
    else if(activeRole==='proctor'||activeRole==='operator')await refreshRoom(activeRole);
    else if(activeRole==='admin')await refreshAdminStatus();
  }catch(e){if(!activeRole){error.textContent=e.message;error.classList.remove('hidden');}else notice(e.message,true);}finally{loading(false);}
});
async function refreshAdminStatus(){
  if(!users.admin)throw Error('Cần đăng nhập quản trị');
  const s=await api('/admin/status','GET',undefined,adminToken());
  const status=s.hasBundle?(s.finished?'Đã kết thúc':s.startedAt?'Đang thi':'Chưa mở'):'Chưa có gói thi';
  const transfer=s.acknowledged?'Đã nhận biên nhận':s.exported?'Chờ biên nhận':'Chưa xuất kết quả';
  const items=[['Gói thi',s.hasBundle?`${s.room?.code||'Đã nhận'}`:'Chưa nhập'],['Phiên thi',status],['Bàn giao',transfer],['Dọn dữ liệu',s.lastPurge?date(s.lastPurge.at):'Chưa dọn']];
  el('admin-info').innerHTML=items.map(([label,value])=>`<div class="stat"><small>${html(label)}</small><strong class="lan-status-value">${html(value)}</strong></div>`).join('');
  el('import-package').disabled=Boolean(s.hasBundle);
  el('export-result').disabled=!s.hasBundle||!s.finished;
  el('import-receipt').disabled=!s.exported||Boolean(s.acknowledged);
  el('purge').disabled=!s.acknowledged;
}
function renderRoom(r,id){el('room-headline').textContent=`${r.campaign.name} · ${r.room.code} · ${r.room.physicalCode}`;const total=r.students.length||1,done=r.students.filter(s=>['SUBMITTED','AUTO_SUBMITTED','ABSENT'].includes(s.status)).length,active=r.students.filter(s=>s.status==='IN_PROGRESS').length;
  const progress=`<div role="img" aria-label="${done} đã hoàn thành, ${active} đang làm, ${Math.max(0,r.students.length-done-active)} chưa thi" class="progress-track"><span class="done" style="width:${done/total*100}%"></span><span class="active" style="width:${active/total*100}%"></span><span class="waiting" style="width:${Math.max(0,r.students.length-done-active)/total*100}%"></span></div>`;
  el(id).innerHTML=progress+`<div class="grid"><div class="stat"><small>Ngày bắt đầu</small><strong style="font-size:18px">${date(r.startedAt)}</strong></div><div class="stat"><small>Thí sinh</small><strong>${r.students.length}</strong></div><div class="stat"><small>Đã nộp / hoàn thành</small><strong>${r.students.filter(s=>['SUBMITTED','AUTO_SUBMITTED','ABSENT'].includes(s.status)).length}</strong></div></div><div class="tablewrap"><table><thead><tr><th>Mã</th><th>Họ tên</th><th>Trạng thái</th><th>Hạn giờ cá nhân</th></tr></thead><tbody>${r.students.map(s=>`<tr><td>${html(s.code)}</td><td>${html(s.name)}</td><td>${formatStatus(s.status)}</td><td>${date(s.deadline)}</td></tr>`).join('')}</tbody></table></div><h3 style="margin-top:24px">Sự cố đã gửi</h3>${r.incidents.map(i=>`<div class="list-item"><b>${html(i.category)} · ${html(i.studentCode||'Toàn phòng')}</b><div>${html(i.message)}</div><small class="muted">${date(i.at)} · ${html(i.reportedBy)} · ${i.hasAttachment?'Có minh chứng':''}</small></div>`).join('')||'<p>Chưa có sự cố</p>'}`;}
async function refreshRoom(role){if(!users[role])throw Error('Hãy đăng nhập trước');const r=await api('/room','GET',undefined,users[role].token);renderRoom(r,role==='proctor'?'proctor-room':'operator-room');}
function renderAttempt(result){
  const section=el('student-exam');
  el('student-exam-status').textContent=result.status==='IN_PROGRESS'?'Bài thi đang diễn ra':formatStatus(result.status);
  if(result.status!=='IN_PROGRESS'){section.classList.add('hidden');notice(result.status==='NOT_STARTED'?'Phòng thi chưa được giám thị mở.':`Bài thi: ${formatStatus(result.status)}. Không được xem lại nội dung.`);return;}
  questionData=result;section.classList.remove('hidden');el('exam-deadline').textContent=`Kết thúc ${date(result.deadline)}`;el('exam-title').textContent=`Bài thi · ${result.questions.length} câu`;
  el('questions').innerHTML=result.questions.map((q,i)=>`<div class="list-item" style="margin:12px 0"><strong>${i+1}. ${html(q.stem)}</strong><small class="muted">${html(q.subjectName)} · ${html(q.outcomeCode)}</small>${q.choices.map((choice,j)=>`<label class="qchoice" style="font-size:14px"><input type="radio" name="ans_${q.id}" value="${j}" data-question="${q.id}" ${result.answers?.[q.id]===j?'checked':''}>${'ABCD'[j]}. ${html(choice)}</label>`).join('')}<span id="saved_${q.id}" class="notice"></span></div>`).join('');
  document.querySelectorAll('[data-question]').forEach(input=>input.onchange=()=>on(async()=>{const r=await api('/student/answer','POST',{questionId:input.dataset.question,choice:Number(input.value)},users.student.token);el(`saved_${input.dataset.question}`).textContent=r.saved?'Đã lưu':'Chưa lưu';}));
}
el('load-attempt').onclick=()=>on(async()=>{if(!users.student)throw Error('Hãy đăng nhập sinh viên');renderAttempt(await api('/student/attempt','GET',undefined,users.student.token));});
el('submit-exam').onclick=()=>on(async()=>{if(!users.student)throw Error('Chưa đăng nhập');if(!confirm('Nộp bài thi? Bạn sẽ không thể xem hoặc sửa lại câu trả lời.'))return;const r=await api('/student/submit','POST',{},users.student.token);renderAttempt({status:r.status});});
el('room-start').onclick=()=>on(async()=>{if(!users.proctor)throw Error('Hãy đăng nhập giám thị');if(!confirm('Xác nhận máy và thí sinh đã ổn định để bắt đầu thi?'))return;await api('/room/start','POST',{},users.proctor.token);notice('Đã mở phiên thi');await refreshRoom('proctor');});
el('extend-form').addEventListener('submit',e=>{e.preventDefault();on(async()=>{if(!users.operator)throw Error('Hãy đăng nhập cán bộ vận hành');const f=new FormData(e.currentTarget);const result=await api('/operator/extend','POST',{studentCode:f.get('studentCode'),minutes:Number(f.get('minutes')),reason:f.get('reason')},users.operator.token);notice(`Đã cộng giờ cho ${result.studentCode}; hạn mới: ${date(result.deadline)}`);await refreshRoom('operator');});});
el('incident-form').addEventListener('submit',e=>{e.preventDefault();on(async()=>{if(!users.proctor)throw Error('Hãy đăng nhập giám thị');const f=new FormData(e.currentTarget),file=el('incident-file').files[0];let attachment=null;if(file){if(file.size>1_000_000)throw Error('Minh chứng vượt 1 MB');const raw=new Uint8Array(await file.arrayBuffer());let binary='';for(const byte of raw)binary+=String.fromCharCode(byte);attachment={name:file.name,mime:file.type,data:btoa(binary)};}const result=await api('/proctor/incident','POST',{category:f.get('category'),studentCode:f.get('studentCode'),message:f.get('message'),attachment},users.proctor.token);notice(`Đã báo sự cố ${result.id}`);e.currentTarget.reset();await refreshRoom('proctor');});});
el('admin-status').onclick=()=>on(refreshAdminStatus);
el('import-package').onclick=()=>on(async()=>{const b=await readSelectedFile('package-file');if(!confirm('Nhập gói thi vào máy này? Phòng chỉ nhận một gói trước khi bàn giao.'))return;const s=await api('/admin/import','POST',b,adminToken());notice(`Đã nhận ${s.campaign.name} · ${s.room.code} với ${s.studentCount} sinh viên`);el('room-headline').textContent=`${s.campaign.name} · ${s.room.code}`;el('admin-status').click();});
el('export-result').onclick=()=>on(async()=>{const r=await api('/admin/export-results','POST',{},adminToken());download(`ket-qua-${r.exportId}.json`,r.envelope);notice('Đã xuất file kết quả.');el('admin-status').click();});
el('import-receipt').onclick=()=>on(async()=>{const b=await readSelectedFile('receipt-file'),r=await api('/admin/receipt','POST',b,adminToken());notice(`Đã xác nhận biên nhận ${r.exportId}`);el('admin-status').click();});
el('purge').onclick=()=>on(async()=>{if(!confirm('Xóa vĩnh viễn đề thi, danh sách sinh viên, câu trả lời và sự cố trên máy này?'))return;const r=await api('/admin/purge','POST',{confirm:el('purge-confirm').value},adminToken());notice(r.purged?'Đã dọn sạch dữ liệu phòng sau khi nhận biên nhận':'Không thể xóa');el('admin-status').click();});
el('refresh').onclick=()=>on(async()=>{if(selectedView==='proctor')await refreshRoom('proctor');else if(selectedView==='operator')await refreshRoom('operator');else if(selectedView==='student'&&users.student)renderAttempt(await api('/student/attempt','GET',undefined,users.student.token));else if(selectedView==='admin')await refreshAdminStatus();else if(selectedView==='help')await checkServer();notice('Đã cập nhật');});
async function checkServer(){try{const h=await api('/health');const ok=h.app==='thi'&&h.ok===true;el('connection-dot').classList.toggle('online',ok);el('connection-state').textContent=ok?'Máy chủ hoạt động':'Chưa xác định máy chủ';el('login-connection-dot').classList.toggle('online',ok);el('login-connection-state').textContent=ok?(h.hasBundle?'Sẵn sàng':'Chưa có gói thi'):'Máy chủ không xác định';}catch{el('connection-dot').classList.remove('online');el('connection-state').textContent='Mất kết nối máy chủ';el('login-connection-dot').classList.remove('online');el('login-connection-state').textContent='Mất kết nối máy chủ';}}
void checkServer();
window.setInterval(()=>{if(!document.hidden)void checkServer();},30_000);

