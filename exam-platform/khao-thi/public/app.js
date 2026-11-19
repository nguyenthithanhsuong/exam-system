const el=id=>document.getElementById(id), html=(s)=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let state={subjects:[],questions:[],matrices:[],campaigns:[],papers:[],imports:[],archivedCampaigns:[]};
let suggested=[],view='dashboard',activePaper=null,activeCampaign=null,editingSubject=null,editingMatrix=null,matrixRows=[],activeAttachment=null,attachmentUrl=null;
let questionPage=0;const questionPageSize=100;
const token=()=>sessionStorage.getItem('office_token')||'';
const notice=(s,error=false)=>{const x=el('notice');x.classList.remove('hidden');x.classList.toggle('error',error);x.textContent=s;const authError=el('auth-error');if(error&&authError&&!el('auth-gate').classList.contains('hidden')){authError.textContent=s;authError.classList.remove('hidden');}};
let pending=0;
function loading(active){pending=Math.max(0,pending+(active?1:-1));el('loading-strip').classList.toggle('hidden',pending===0);}
function authenticated(yes){const shell=el('app-shell');shell.inert=!yes;shell.classList.toggle('is-locked',!yes);el('auth-gate').classList.toggle('hidden',yes);el('connection-dot').classList.toggle('online',yes);el('connection-state').textContent=yes?'Đã kết nối máy chủ':'Chưa kết nối';if(yes){el('auth-error').classList.add('hidden');}}
function closeNav(){el('app-shell').classList.remove('sidebar-open');el('sidebar-toggle').setAttribute('aria-expanded','false');}
el('sidebar-toggle').onclick=()=>{const open=el('app-shell').classList.toggle('sidebar-open');el('sidebar-toggle').setAttribute('aria-expanded',String(open));};
el('sidebar-scrim').onclick=closeNav;
el('office-logout').onclick=()=>{sessionStorage.removeItem('office_token');location.reload();};
el('office-login').addEventListener('submit',e=>{e.preventDefault();el('connect').click();});
async function api(path,method='GET',body){const r=await fetch('/api'+path,{method,headers:{Authorization:`Bearer ${token()}`, ...(body!==undefined?{'Content-Type':'application/json'}:{})},body:body!==undefined?JSON.stringify(body):undefined});const j=await r.json();if(!r.ok)throw Error(j.error||`HTTP ${r.status}`);return j;}
async function run(action){loading(true);try{await action();}catch(e){notice(e.message,true);}finally{loading(false);}}
const download=(name,object)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(object,null,2)],{type:'application/json'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);};
const val=id=>el(id).value;
const nameOf=(id)=>state.subjects.find(s=>s.id===id)?.name||id;
function options(list,label,selected){return list.map(x=>`<option value="${html(x.id)}" ${x.id===selected?'selected':''}>${html(label(x))}</option>`).join('');}
const table=(headers,rows)=>`<div class="tablewrap"><table><thead><tr>${headers.map(x=>`<th>${html(x)}</th>`).join('')}</tr></thead><tbody>${rows.join('')||`<tr><td colspan="${headers.length}">Chưa có dữ liệu</td></tr>`}</tbody></table></div>`;
const row=items=>`<tr>${items.map(v=>`<td>${v}</td>`).join('')}</tr>`;
const byId=(c,id)=>c.find(x=>x.id===id);
const fmt=t=>t?new Date(t).toLocaleString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh'}):'—';
function putSelect(id,arr,label,selected){el(id).innerHTML=options(arr,label,selected);}
function render(){
  const difficulties=[1,2,3,4,5,6].map(level=>({label:`Mức ${level}`,count:state.questions.filter(q=>Number(q.difficulty)===level).length}));
  const paperGroups=[{label:'Đang soạn',count:state.papers.filter(p=>p.status==='DRAFT').length},{label:'Đã khóa',count:state.papers.filter(p=>p.status==='LOCKED').length}];
  const bars=items=>{const max=Math.max(1,...items.map(i=>i.count));return items.some(i=>i.count)?items.map(i=>`<div class="chart-item"><span>${html(i.label)}</span><div class="bar-track" role="meter" aria-label="${html(i.label)}" aria-valuemin="0" aria-valuemax="${max}" aria-valuenow="${i.count}"><div class="bar-fill" style="--percent:${(i.count/max*100).toFixed(1)}%"></div></div><strong>${i.count}</strong></div>`).join(''):'<div class="chart-empty">Chưa có dữ liệu để hiển thị.</div>';};
  el('difficulty-chart').innerHTML=bars(difficulties);
  el('paper-chart').innerHTML=bars(paperGroups);
  el('stats').innerHTML=[['Môn học',state.subjects.length],['Câu hỏi',state.questions.length],['Ma trận đề',state.matrices.filter(m=>!m.archivedAt).length],['Đề thi',state.papers.length],['Kỳ thi',state.campaigns.length],['Phòng',state.campaigns.reduce((n,c)=>n+c.rooms.length,0)],['Phòng đã nhận kết quả',state.imports.length]].map(([name,n])=>`<div class="stat"><strong>${n}</strong><small>${name}</small></div>`).join('');
  el('dash-campaigns').innerHTML=table(['Kỳ thi','Đề','Phòng','Giờ dự kiến'],state.campaigns.slice(-8).reverse().map(c=>row([html(c.code+' · '+c.name),html(state.papers.find(p=>p.campaignId===c.id)?.status||'Chưa có'),c.rooms.length,fmt(c.plannedStart)])));renderDashboardExtras();
  el('list-subjects').innerHTML=table(['Mã','Tên môn','CĐR / Chương','Thao tác'],state.subjects.map(s=>row([html(s.code),html(s.name),s.outcomes.map(o=>`<span class="pill">${html(o.code)} · ${html(o.title)}</span>`).join(' '),`<button class="btn secondary" data-subject-edit="${html(s.id)}">Sửa / thêm CĐR</button>`])));
  putSelect('question-subject',state.subjects,s=>`${s.code} · ${s.name}`,val('question-subject'));
  renderOutcomes();
  putSelect('qfilter',[{id:'ALL',name:'Tất cả'},...state.subjects],s=>s.name,el('qfilter').value||'ALL');
  drawOutcomeFilter();renderMatrixLibrary();drawQuestions();
  if(!activeCampaign) el('campaign-subjects').innerHTML=options(state.subjects,s=>`${s.code} · ${s.name}`);
  el('list-campaigns').innerHTML=table(['Mã kỳ thi','Tên','Môn','Đề','Phòng','Trạng thái','Thao tác'],state.campaigns.map(c=>row([html(c.code),html(c.name),c.subjectIds.map(nameOf).map(html).join(', '),html(state.papers.find(p=>p.campaignId===c.id)?.status||'Chưa có'),c.rooms.length,c.exportedAt?'Đã xuất':'Đang chuẩn bị',c.exportedAt?'Đã khóa':`<button class="btn secondary" data-campaign-edit="${html(c.id)}">Sửa</button>`])));
  putSelect('paper-campaign',state.campaigns,c=>`${c.code} · ${c.name}`,val('paper-campaign'));
  putSelect('room-campaign',state.campaigns,c=>`${c.code} · ${c.name}`,val('room-campaign'));
  putSelect('result-campaign',[...state.campaigns,...(state.archivedCampaigns||[]).filter(c=>!state.campaigns.some(x=>x.id===c.id))],c=>`${c.code} · ${c.name}`,val('result-campaign'));
  renderCampaignSubjectChoices();renderMatrixSelect();drawPapers();drawRoom();drawExport();drawManual();
}
function renderOutcomes(){const subject=byId(state.subjects,val('question-subject'));el('question-outcome').innerHTML=(subject?.outcomes||[]).map(o=>`<option value="${html(o.code)}">${html(o.code)} · ${html(o.title)}</option>`).join('');}
const collator=new Intl.Collator('vi',{numeric:true,sensitivity:'base'});
function drawQuestions(){
  const q=val('qsearch').toLocaleLowerCase('vi'),filter=val('qfilter'),outcome=val('qoutcome-filter'),difficulty=val('qdifficulty-filter');
  const items=state.questions.filter(x=>(filter==='ALL'||x.subjectId===filter)&&(outcome==='ALL'||x.outcomeCode===outcome)&&(difficulty==='ALL'||String(x.difficulty)===difficulty)&&`${x.stem} ${x.outcomeCode}`.toLocaleLowerCase('vi').includes(q))
    .sort((a,b)=>collator.compare(state.subjects.find(s=>s.id===a.subjectId)?.code||'',state.subjects.find(s=>s.id===b.subjectId)?.code||'')||collator.compare(a.outcomeCode,b.outcomeCode)||a.difficulty-b.difficulty||collator.compare(a.stem,b.stem));
  const pageCount=Math.max(1,Math.ceil(items.length/questionPageSize));
  questionPage=Math.max(0,Math.min(questionPage,pageCount-1));
  const start=questionPage*questionPageSize,end=Math.min(start+questionPageSize,items.length);
  el('list-questions').innerHTML=table(['Môn','CĐR / Chương','Độ khó','Nội dung','Đúng','Thao tác'],items.slice(start,end).map(x=>row([html(nameOf(x.subjectId)),html(x.outcomeCode),x.difficulty,html(x.stem),'ABCD'[x.correctIndex],`<button class="btn secondary" data-question-edit="${html(x.id)}">Sửa</button> <button class="btn secondary" data-question-delete="${html(x.id)}">Xóa</button>`])));
  el('question-page-info').textContent=items.length?`${start+1}–${end} / ${items.length} câu · Trang ${questionPage+1}/${pageCount}`:'0 câu';
  el('question-prev').disabled=questionPage===0;
  el('question-next').disabled=questionPage>=pageCount-1;
}
const matrixFormat=rows=>rows.map(r=>[state.subjects.find(s=>s.id===r.subjectId)?.code||r.subjectId,r.outcomeCode,r.difficulty,r.count].join(',')).join('\n');
function renderMatrixOutcome(){
  const subject=byId(state.subjects,val('matrix-subject'));
  el('matrix-outcome').innerHTML=(subject?.outcomes||[]).map(o=>`<option value="${html(o.code)}">${html(o.code)} · ${html(o.title)}</option>`).join('');
}
function matrixAvailability(row){return state.questions.filter(q=>q.subjectId===row.subjectId&&q.outcomeCode===row.outcomeCode&&Number(q.difficulty)===Number(row.difficulty)).length;}
function renderMatrixLibrary(){
  putSelect('matrix-subject',state.subjects,s=>`${s.code} · ${s.name}`,val('matrix-subject'));renderMatrixOutcome();
  const keyword=val('matrix-search').toLocaleLowerCase('vi'),filter=val('matrix-filter');
  const items=state.matrices.filter(m=>`${m.code} ${m.name}`.toLocaleLowerCase('vi').includes(keyword)&&(filter==='ALL'||(filter==='ARCHIVED'?!!m.archivedAt:!m.archivedAt)))
    .sort((a,b)=>collator.compare(a.code,b.code));
  el('matrix-library-count').textContent=`${items.length} ma trận`;
  el('list-matrices').innerHTML=items.map(m=>`<div class="matrix-card"><div class="matrix-card-header"><div><strong>${html(m.code)} · ${html(m.name)}</strong><div class="matrix-card-meta">${m.rows.reduce((n,r)=>n+r.count,0)} câu · ${m.rows.length} ô · ${m.archivedAt?'Đã lưu trữ':'Đang sử dụng'}</div></div><div class="actions"><button class="btn secondary" data-matrix-view="${html(m.id)}">Xem</button>${m.archivedAt?'':`<button class="btn secondary" data-matrix-edit="${html(m.id)}">Sửa</button><button class="btn secondary" data-matrix-apply="${html(m.id)}">Áp dụng</button><button class="btn secondary" data-matrix-clone="${html(m.id)}">Nhân bản</button><button class="btn secondary" data-matrix-archive="${html(m.id)}">Lưu trữ</button>`}</div></div><div class="matrix-card-body" id="matrix-detail-${html(m.id)}" hidden>${matrixRowsDisplay(m.rows)}</div></div>`).join('')||'<div class="chart-empty">Chưa có ma trận đề.</div>';
  renderMatrixEditor();
}
function drawPapers(){const q=val('paper-search').toLocaleLowerCase('vi'),status=val('paper-status');el('list-papers').innerHTML=table(['Đề thi','Kỳ thi','Trạng thái','Số câu','Thao tác'],state.papers.filter(p=>(status==='ALL'||p.status===status)&&`${p.title} ${state.campaigns.find(c=>c.id===p.campaignId)?.name}`.toLocaleLowerCase('vi').includes(q)).map(p=>row([html(p.title),html(state.campaigns.find(c=>c.id===p.campaignId)?.name||''),`<span class="tag">${p.status}</span>`,p.selectedIds.length,`<button class="btn secondary" data-paper="${p.id}">Xem / chỉnh</button> ${p.status==='DRAFT'?`<button class="btn" data-lock="${p.id}">Khóa đề</button>`:''}`])));
}
function drawRoom(){const c=byId(state.campaigns,val('room-campaign'));el('list-rooms').innerHTML=c?table(['Phòng logic','Phòng máy','Số sinh viên','Giám thị','Gói'],c.rooms.map(r=>row([html(r.code),html(r.physicalCode),r.students.length,html(r.proctorCodes.join(', ')),r.exports?.length?'Đã xuất':'Chưa xuất']))):'Chưa có kỳ thi';}
function drawExport(){el('export-rooms').innerHTML=state.campaigns.map(c=>`<div class="list-item"><strong>${html(c.code)} — ${html(c.name)}</strong><div class="actions">${c.rooms.map(r=>`<button class="btn secondary" data-export="${c.id}:${r.id}" ${r.exports?.length?'disabled':''}>Xuất ${html(r.code)} · ${html(r.physicalCode)}</button>`).join('')||'<small>Chưa phân phòng</small>'}</div></div>`).join('')||'Chưa có kỳ thi';}
async function refresh(){state=await api('/state');render();authenticated(true);if(!draftLoaded){await restoreDrafts();draftLoaded=true;}}
function matrixFromInput(){
  const c=byId(state.campaigns,val('paper-campaign'));if(!c)throw Error('Chưa chọn kỳ thi');
  const templateId=val('paper-template');if(templateId)return {campaignId:c.id,templateId};
  if(!activePaper || !byId(state.papers,activePaper)?.matrix?.length)throw Error('Chọn một ma trận đề thi đã lưu');
  const lines=val('matrix').split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
  if(!lines.length)throw Error('Chọn ma trận đề đã lưu hoặc nhập ma trận riêng');
  const matrix=lines.map(line=>{const [code,outcomeCode,difficulty,count]=line.split(',').map(x=>x?.trim());const subject=state.subjects.find(s=>s.code===code);if(!subject)throw Error(`Không tìm thấy môn ${code}`);return {subjectId:subject.id,outcomeCode,difficulty:Number(difficulty),count:Number(count)};});return {campaignId:c.id,matrix};
}
async function onForm(id,fn){el(id).addEventListener('submit',e=>{e.preventDefault();run(()=>fn(new FormData(e.currentTarget)));});}
onForm('form-subject',async f=>{const outcomes=readSubjectRows();await api(editingSubject?`/subjects/${editingSubject}`:'/subjects',editingSubject?'PATCH':'POST',{code:f.get('code'),name:f.get('name'),outcomes});notice(editingSubject?'Đã cập nhật môn/CĐR':'Đã tạo môn học');await clearDraft('subjects');editingSubject=null;el('form-subject').reset();renderSubjectRows([{code:'',title:''}]);el('subject-form-title').textContent='Tạo môn học';await refresh();});
el('subject-new').onclick=()=>{editingSubject=null;el('form-subject').reset();renderSubjectRows([{code:'',title:''}]);el('subject-form-title').textContent='Tạo môn học';document.querySelector('[data-page=subjects] .editor-fold').open=true;};
onForm('form-matrix',async f=>{
  if(!matrixRows.length)throw Error('Cần ít nhất một ô ma trận');
  const body={code:f.get('code'),name:f.get('name'),rows:matrixRows};
  await api(editingMatrix?`/matrices/${editingMatrix}`:'/matrices',editingMatrix?'PATCH':'POST',body);
  notice(editingMatrix?'Đã cập nhật ma trận đề':'Đã lưu ma trận đề');await clearDraft('matrices');editingMatrix=null;matrixRows=[];el('form-matrix').reset();el('matrix-form-title').textContent='Tạo ma trận đề';await refresh();
});
el('matrix-new').onclick=()=>{editingMatrix=null;matrixRows=[];el('form-matrix').reset();el('matrix-form-title').textContent='Tạo ma trận đề';renderMatrixEditor();};
el('matrix-subject').onchange=renderMatrixOutcome;
el('matrix-add-row').onclick=()=>{
  const subjectId=val('matrix-subject'),outcomeCode=val('matrix-outcome'),difficulty=Number(val('matrix-difficulty')),count=Number(val('matrix-count'));
  if(!subjectId||!outcomeCode||!Number.isInteger(count)||count<1||count>200){notice('Chọn môn, CĐR và số câu hợp lệ',true);return;}
  if(matrixRows.some(r=>r.subjectId===subjectId&&r.outcomeCode===outcomeCode&&r.difficulty===difficulty)){notice('Ô ma trận đã tồn tại. Xóa dòng cũ để thay số câu.',true);return;}
  matrixRows.push({subjectId,outcomeCode,difficulty,count});renderMatrixEditor();
};

onForm('form-question',async f=>{const body={subjectId:f.get('subjectId'),outcomeCode:f.get('outcomeCode'),difficulty:Number(f.get('difficulty')),stem:f.get('stem'),choices:['a','b','c','d'].map(x=>f.get(x)),correctIndex:Number(f.get('correctIndex')),author:f.get('author')};await api(editingQuestion?`/questions/${editingQuestion}`:'/questions',editingQuestion?'PATCH':'POST',body);notice(editingQuestion?'Đã sửa câu hỏi':'Đã thêm câu hỏi');await clearDraft('questions');editingQuestion=null;el('form-question').reset();await refresh();});
onForm('form-campaign',async f=>{const subjectIds=[...el('campaign-subjects').selectedOptions].map(x=>x.value);const body={code:f.get('code'),name:f.get('name'),instructorName:f.get('instructorName'),plannedStart:f.get('plannedStart')?new Date(f.get('plannedStart')).toISOString():null,durationMinutes:Number(f.get('durationMinutes')),subjectIds};await api(activeCampaign?`/campaigns/${activeCampaign}`:'/campaigns',activeCampaign?'PATCH':'POST',body);notice(activeCampaign?'Đã cập nhật kỳ thi':'Đã tạo kỳ thi');await clearDraft('campaigns');activeCampaign=null;el('form-campaign').reset();el('campaign-planned-end').value='';el('campaign-form-heading').textContent='Tạo kỳ thi';el('form-campaign').elements.code.disabled=false;el('campaign-subjects').disabled=false;await refresh();});
el('form-paper').addEventListener('submit',e=>{e.preventDefault();run(async()=>{const input=matrixFromInput(),ids=[...paperChosen];let p;if(activePaper){p=await api(`/papers/${activePaper}`,'PATCH',{...input,title:el('form-paper').elements.title.value,selectedIds:ids});}else{p=await api('/papers','POST',{...input,title:el('form-paper').elements.title.value,selectedIds:ids});activePaper=p.id;}notice(`Đã lưu đề nháp ${p.title}`);await clearDraft('papers');await refresh();});});
el('preview').onclick=()=>run(async()=>{const input=matrixFromInput(),p=await api('/papers/preview','POST',input);if(paperChosen.size&&!confirm('Thay giỏ câu hiện tại bằng danh sách gợi ý từ ma trận?'))return;paperChosen=new Set(p.selectedIds);suggested=p.selectedIds;el('matrix-preview').textContent=`Gợi ý ${p.selectedIds.length} câu · Thiếu ${p.shortages.length} ô ma trận`;markDraft('papers');drawManual();});
function showView(){document.querySelectorAll('[data-page]').forEach(s=>s.classList.toggle('hidden',s.dataset.page!==view));document.querySelectorAll('[data-view]').forEach(b=>{b.classList.toggle('active',b.dataset.view===view);if(b.dataset.view===view)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});el('headline').textContent={dashboard:'Tổng quan',subjects:'Môn học & CĐR',matrices:'Ma trận đề thi',questions:'Ngân hàng câu hỏi',campaigns:'Kỳ thi',papers:'Soạn đề thi',rooms:'Phân phòng',handoff:'Xuất / nhận kết quả',results:'Kết quả thi',help:'Trợ giúp'}[view];closeNav();}
document.querySelectorAll('[data-view]').forEach(x=>x.onclick=()=>{view=x.dataset.view;showView();window.scrollTo({top:0,behavior:'smooth'});});
el('connect').onclick=()=>run(async()=>{
  const res=await fetch('/api/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({username:val('office-user'),password:val('office-password')})});
  const result=await res.json();el('office-password').value='';
  if(!res.ok)throw Error(result.error||`HTTP ${res.status}`);
  sessionStorage.setItem('office_token',result.token);
  try{await refresh();notice('Đăng nhập Khảo thí thành công');}
  catch(e){sessionStorage.removeItem('office_token');authenticated(false);throw e;}
});
el('refresh').onclick=()=>run(async()=>{await refresh();notice('Dữ liệu đã được làm mới');});
el('seed-demo').onclick=()=>run(async()=>{if(!confirm('Tạo kỳ thi demo và tài khoản thử nghiệm trong database Khảo thí?'))return;const x=await api('/demo/seed','POST',{});download(`taikhoan-${x.code}.json`,x);notice('Đã tạo bộ dữ liệu demo. Tệp tài khoản vừa được tải về; bảo quản an toàn.');await refresh();});
el('question-import').onclick=()=>run(async()=>{
  const f=el('question-import-file').files[0];if(!f)throw Error('Chưa chọn file câu hỏi JSON');
  if(f.size>2_000_000)throw Error('File tối đa 2 MB');
  const contents=JSON.parse(await f.text());const questions=Array.isArray(contents)?contents:contents.questions;
  const r=await api('/questions/import','POST',{questions});notice(`Đã nhập ${r.imported} câu hỏi`);await refresh();
});
el('cancel-question-edit').onclick=()=>{editingQuestion=null;el('form-question').reset();renderOutcomes();void clearDraft('questions');};
el('campaign-new').onclick=()=>{activeCampaign=null;el('form-campaign').reset();el('campaign-form-heading').textContent='Tạo kỳ thi';el('form-campaign').elements.code.disabled=false;el('campaign-subjects').disabled=false;refresh().catch(e=>notice(e.message,true));};
el('download-roster').onclick=()=>run(async()=>{
  const c=byId(state.campaigns,val('room-campaign'));if(!c)throw Error('Chưa chọn kỳ thi');
  const data=await api(`/campaigns/${c.id}/roster`);
  const escapeCsv=v=>'"'+String(v??'').replaceAll('"','""')+'"';
  const rows=[data.columns.map(escapeCsv).join(','),...data.rows.map(r=>[r.campaignCode,r.roomCode,r.physicalCode,r.studentCode,r.studentName,r.className,r.proctors].map(escapeCsv).join(','))];
  const blob=new Blob(['\uFEFF'+rows.join('\r\n')],{type:'text/csv;charset=utf-8'}),url=URL.createObjectURL(blob);
  const a=document.createElement('a');a.href=url;a.download=`danh-sach-thi-${c.code}.csv`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);
  notice(`Đã xuất danh sách ${data.rows.length} sinh viên.`);
});
el('reset-rooms').onclick=()=>run(async()=>{const c=val('room-campaign');if(!c||!confirm('Hủy toàn bộ phân phòng chưa xuất gói để nhập/chỉnh danh sách?'))return;await api(`/campaigns/${c}/rooms/reset`,'POST',{});notice('Đã hủy phân phòng. Có thể nhập lại danh sách và chia lại.');await refresh();});
el('archive-campaign').onclick=()=>run(async()=>{const c=byId(state.campaigns,val('result-campaign'));if(!c)throw Error('Kỳ thi đã lưu trữ hoặc chưa chọn');if(!confirm(`Chỉ lưu kết quả, xóa thông tin đăng nhập tạm của ${c.code}?`))return;await api(`/campaigns/${c.id}/archive`,'POST',{confirm:`ARCHIVE_${c.code}`});notice('Đã lưu trữ kết quả và dọn hồ sơ kỳ thi tạm');await refresh();});
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.questionEdit){const q=byId(state.questions,b.dataset.questionEdit);if(!q)return;editingQuestion=q.id;view='questions';showView();const f=el('form-question').elements;el('question-subject').value=q.subjectId;renderOutcomes();el('question-outcome').value=q.outcomeCode;f.difficulty.value=q.difficulty;f.author.value=q.author||'';f.stem.value=q.stem;['a','b','c','d'].forEach((x,i)=>f[x].value=q.choices[i]);f.correctIndex.value=q.correctIndex;window.scrollTo({top:0,behavior:'smooth'});}
  if(b.dataset.questionDelete)run(async()=>{if(!confirm('Xóa câu hỏi chưa được dùng trong đề?'))return;await api(`/questions/${b.dataset.questionDelete}`,'DELETE');notice('Đã xóa câu hỏi');await refresh();});
  if(b.dataset.campaignEdit){const c=byId(state.campaigns,b.dataset.campaignEdit);activeCampaign=c.id;view='campaigns';showView();const f=el('form-campaign').elements;f.code.value=c.code;f.code.disabled=true;f.name.value=c.name;f.instructorName.value=c.instructorName||'';f.durationMinutes.value=c.durationMinutes;f.plannedStart.value=c.plannedStart?new Date(new Date(c.plannedStart).getTime()-new Date().getTimezoneOffset()*60_000).toISOString().slice(0,16):'';Array.from(el('campaign-subjects').options).forEach(o=>o.selected=c.subjectIds.includes(o.value));el('campaign-subjects').disabled=true;el('campaign-form-heading').textContent=`Chỉnh kỳ thi ${c.code}`;window.scrollTo({top:0,behavior:'smooth'});}
});
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.subjectEdit){const subject=byId(state.subjects,b.dataset.subjectEdit);if(!subject)return;editingSubject=subject.id;view='subjects';showView();const f=el('form-subject').elements;f.code.value=subject.code;f.name.value=subject.name;renderSubjectRows(subject.outcomes);document.querySelector('[data-page=subjects] .editor-fold').open=true;el('subject-form-title').textContent=`Sửa môn ${subject.code}`;window.scrollTo(0,0);}
  if(b.dataset.matrixRowRemove!==undefined){matrixRows.splice(Number(b.dataset.matrixRowRemove),1);renderMatrixEditor();}
  if(b.dataset.matrixView){const detail=el('matrix-detail-'+b.dataset.matrixView);detail.hidden=!detail.hidden;}
  if(b.dataset.matrixEdit){const m=byId(state.matrices,b.dataset.matrixEdit);editingMatrix=m.id;matrixRows=m.rows.map(r=>({...r}));const f=el('form-matrix').elements;f.code.value=m.code;f.name.value=m.name;el('matrix-form-title').textContent=`Sửa ma trận ${m.code}`;renderMatrixEditor();window.scrollTo(0,0);}
  if(b.dataset.matrixApply){const m=byId(state.matrices,b.dataset.matrixApply);const compatible=state.campaigns.filter(c=>m.rows.every(r=>c.subjectIds.includes(r.subjectId)));if(!compatible.length){notice(`Chưa có kỳ thi chứa tất cả các môn trong ma trận ${m.code}. Tạo kỳ thi trước khi áp dụng.`,true);return;}view='papers';showView();if(!compatible.some(c=>c.id===val('paper-campaign')))el('paper-campaign').value=compatible[0].id;renderMatrixSelect();el('paper-template').value=m.id;el('matrix').value=matrixFormat(m.rows);el('paper-manual-matrix').open=false;suggested=[];drawManual();window.scrollTo(0,0);notice(`Đã chọn ${m.code}. Xem gợi ý câu trước khi lưu đề.`);}
  if(b.dataset.matrixClone)run(async()=>{const m=byId(state.matrices,b.dataset.matrixClone);const code=prompt('Mã ma trận mới',m.code+'-COPY');if(!code)return;await api(`/matrices/${m.id}/clone`,'POST',{code,name:m.name+' (bản sao)'});notice('Đã nhân bản ma trận');await refresh();});
  if(b.dataset.matrixArchive)run(async()=>{if(!confirm('Lưu trữ ma trận? Đề đã soạn vẫn giữ nguyên bản chụp.'))return;await api(`/matrices/${b.dataset.matrixArchive}/archive`,'POST',{});notice('Đã lưu trữ ma trận');await refresh();});
});
el('question-subject').onchange=renderOutcomes;
el('qfilter').onchange=()=>{questionPage=0;drawOutcomeFilter();drawQuestions();};
['qsearch','qoutcome-filter','qdifficulty-filter'].forEach(id=>el(id).addEventListener('input',()=>{questionPage=0;drawQuestions();}));
el('question-prev').onclick=()=>{questionPage=Math.max(0,questionPage-1);drawQuestions();};
el('question-next').onclick=()=>{questionPage++;drawQuestions();};
['matrix-search','matrix-filter'].forEach(id=>el(id).addEventListener('input',renderMatrixLibrary));
['paper-search','paper-status'].forEach(id=>el(id).addEventListener('input',drawPapers));
el('paper-campaign').onchange=()=>{activePaper=null;suggested=[];renderMatrixSelect();drawManual();};
el('paper-template').onchange=()=>{const m=byId(state.matrices,val('paper-template'));suggested=[];if(m){el('matrix').value=matrixFormat(m.rows);el('paper-manual-matrix').open=false;}else{el('paper-manual-matrix').open=true;}drawManual();};el('room-campaign').onchange=drawRoom;
document.addEventListener('click',e=>{const btn=e.target.closest('button');if(!btn)return;const p=btn.dataset.paper,lock=btn.dataset.lock,x=btn.dataset.export;if(p)return openPaper(p);if(lock)return run(async()=>{if(!confirm('Khóa đề? Sau khi khóa không thể sửa.'))return;await api(`/papers/${lock}/lock`,'POST',{});notice('Đã khóa đề');await refresh();});if(x)return run(async()=>{const [campaignId,roomId]=x.split(':'),r=await api(`/export/${campaignId}/${roomId}`,'POST',{});download(`exam-${r.campaignCode}-${r.roomCode}-${r.bundleId}.json`,r.envelope);notice(`Đã xuất gói ${r.roomCode}. Hãy chuyển file vào máy chủ Thi của phòng.`);await refresh();});});
function csvLines(source){
  const s=source.replace(/^\uFEFF/,''); const delimiter=s.split(/\r?\n/,1)[0].includes(';')?';':',';
  const result=[];let row=[],cell='',quoted=false;
  for(let i=0;i<s.length;i++){const c=s[i];
    if(c==='"'){if(quoted&&s[i+1]==='"'){cell+='"';i++;}else quoted=!quoted;}
    else if(!quoted&&c===delimiter){row.push(cell.trim());cell='';}
    else if(!quoted&&(c==='\n'||c==='\r')){if(c==='\r'&&s[i+1]==='\n')i++;row.push(cell.trim());if(row.some(Boolean))result.push(row);row=[];cell='';}
    else cell+=c;
  }
  if(quoted)throw Error('CSV có dấu nháy kép chưa đóng');row.push(cell.trim());if(row.some(Boolean))result.push(row);
  return result.filter((r,i)=>!(i===0&&/^(mã|ma|code|student)/i.test(r[0])));
}
async function rosterInput(textarea,fileId){const file=el(fileId).files[0];if(!file)return csvLines(val(textarea));if(file.size>1_000_000)throw Error('CSV tối đa 1MB');return csvLines(await file.text());}
el('load-csv').onclick=()=>run(async()=>{const c=val('room-campaign'),rows=await rosterInput('students-csv','students-file');if(!rows.length)throw Error('Cần danh sách sinh viên');const students=rows.map(([code,name,className])=>({code,name,className}));const r=await api(`/campaigns/${c}/students`,'POST',{students});download('ma-thi-sinh.json',r);el('roster-output').innerHTML=`<p>Đã nhập ${r.count} sinh viên. Danh sách PIN đã tải xuống.</p>`;await refresh();});
el('load-proctors').onclick=()=>run(async()=>{const c=val('room-campaign'),rows=await rosterInput('proctors-csv','proctors-file'),proctors=rows.map(([code,name])=>({code,name}));const r=await api(`/campaigns/${c}/proctors`,'POST',{proctors});download('ma-giam-thi.json',r);notice(`Đã nhập ${r.count} giám thị. PIN được tải xuống.`);await refresh();});
el('save-operator').onclick=()=>run(async()=>{const r=await api(`/campaigns/${val('room-campaign')}/operator`,'POST',{code:val('operator-code'),name:val('operator-name')});download('ma-can-bo-van-hanh.json',r);notice('Đã cấp tài khoản vận hành; mã đăng nhập được tải xuống.');await refresh();});
el('auto-rooms').onclick=()=>run(async()=>{const c=val('room-campaign'),physicalCodes=val('physical-codes').split(',').map(x=>x.trim()).filter(Boolean);const r=await api(`/campaigns/${c}/rooms/auto`,'POST',{count:Number(val('room-count')),proctorsPerRoom:Number(val('proctors-per-room')),physicalCodes});notice(`Đã phân ${r.rooms.length} phòng`);await clearDraft('rooms');await refresh();});
el('import-results').onclick=()=>run(async()=>{const file=el('result-file').files[0];if(!file)throw Error('Hãy chọn file kết quả');const x=JSON.parse(await file.text());const r=await api('/results/import','POST',x);download(`xac-nhan-${r.summary.exportId}.json`,r.receipt);notice(`Đã nhận kết quả ${r.summary.room}: ${r.summary.received} bài. Tệp biên nhận vừa được tải về.`);await refresh();});
el('show-results').onclick=()=>run(async()=>{const result=await api(`/reports/${val('result-campaign')}`);el('result-display').innerHTML=result.rooms.map(r=>`<div class="list-item"><h3>${html(r.code)} · ${html(r.physicalCode)}</h3>${table(['Sinh viên','Trạng thái','Đúng','Sai','Tổng câu'],r.results.map(s=>row([html(s.studentCode),html(s.status),s.correct,s.wrong,s.total])))}<h3 style="margin-top:16px">Sự cố phòng (${r.incidents.length})</h3>${table(['Thời gian','Sinh viên','Loại','Nội dung','Trạng thái','Kết quả xử lý','Minh chứng'],r.incidents.map(i=>row([fmt(i.at),html(i.studentCode||'Toàn phòng'),html(i.category),html(i.message),html(({NEW:'Chưa tiếp nhận',ACKNOWLEDGED:'Đang xử lý',RESOLVED:'Đã xử lý'})[i.status]||'Chưa tiếp nhận'),html(i.resolution||'—'),i.attachment?`<button class="btn secondary" data-evidence="${html(i.id)}">Xem file</button>`:'—'])))}</div>`).join('');});
// Faculty workspace controls. These helpers extend the existing API workflow;
// editing drafts are not published until an operator explicitly saves them.
let paperChosen = new Set();
let manualPage = 0;
const manualPageSize = 40;
let draftLoaded = false;
const dirtySections = new Set();
const sectionForForm = { 'form-subject':'subjects', 'form-matrix':'matrices', 'form-question':'questions', 'form-campaign':'campaigns', 'form-paper':'papers' };
const formattedNumber = value => Number(value || 0).toLocaleString('vi-VN');
function markDraft(section){if(!token())return;dirtySections.add(section);el('draft-indicator').textContent='Có thay đổi chưa lưu';el('draft-indicator').classList.add('unsaved');}
async function clearDraft(section){dirtySections.delete(section);try{await api(`/ui-drafts?section=${encodeURIComponent(section)}`,'DELETE');}catch{}el('draft-indicator').textContent='Đã lưu bản chính';el('draft-indicator').classList.remove('unsaved');}
function renderSubjectRows(rows){
  const wrap=el('subject-outcome-rows');wrap.replaceChildren();
  for(const entry of rows.length?rows:[{code:'',title:''}]){
    const r=document.createElement('div');r.className='outcome-row';
    r.innerHTML=`<input class="outcome-code" aria-label="Mã CĐR" placeholder="CĐR / Chương" value="${html(entry.code)}"/><input class="outcome-title" aria-label="Tên CĐR" placeholder="Tên chuẩn đầu ra" value="${html(entry.title)}"/><button type="button" class="btn secondary outcome-remove" aria-label="Xóa dòng">×</button>`;
    wrap.append(r);
  }
}
function readSubjectRows(){
 const rows=[...document.querySelectorAll('#subject-outcome-rows .outcome-row')].map(r=>({code:r.querySelector('.outcome-code').value.trim(),title:r.querySelector('.outcome-title').value.trim()}));
 if(!rows.length||rows.some(r=>!r.code||!r.title))throw Error('Nhập đầy đủ mã và tên cho từng dòng CĐR');
 if(new Set(rows.map(r=>r.code.toUpperCase())).size!==rows.length)throw Error('Mã CĐR không được trùng');
 return rows;
}
renderSubjectRows([{code:'',title:''}]);
el('subject-add-outcome').onclick=()=>{if(document.querySelectorAll('#subject-outcome-rows .outcome-row').length>=100){notice('Tối đa 100 CĐR',true);return;}const rows=readSubjectRowsLoose();rows.push({code:'',title:''});renderSubjectRows(rows);document.querySelector('#subject-outcome-rows .outcome-row:last-child .outcome-code').focus();markDraft('subjects');};
function readSubjectRowsLoose(){return [...document.querySelectorAll('#subject-outcome-rows .outcome-row')].map(r=>({code:r.querySelector('.outcome-code').value,title:r.querySelector('.outcome-title').value}));}
el('subject-outcome-rows').addEventListener('click',e=>{if(!e.target.closest('.outcome-remove'))return;const row=e.target.closest('.outcome-row');if(document.querySelectorAll('#subject-outcome-rows .outcome-row').length<=1){row.querySelectorAll('input').forEach(i=>i.value='');}else row.remove();markDraft('subjects');});
function renderDashboardExtras(){
 const now=Date.now();
 const underway=[],upcoming=[];
 for(const c of state.campaigns){
  if(!c.plannedStart)continue;
  const start=Date.parse(c.plannedStart),end=start+Number(c.durationMinutes||0)*60_000;
  if(!Number.isFinite(start))continue;
  if(now>=start&&now<end)underway.push(c);
  else if(start>now)upcoming.push(c);
 }
 upcoming.sort((a,b)=>Date.parse(a.plannedStart)-Date.parse(b.plannedStart));
 const card=c=>{
  const p=state.papers.find(p=>p.campaignId===c.id);
  const exported=c.rooms.filter(r=>r.exports?.length).length;
  const imported=c.rooms.filter(r=>r.exports?.length&&r.exports.every(e=>e.importedAt)).length;
  return `<article class="live-campaign"><div><strong>${html(c.name)}</strong><div class="field-help">${html(c.code)} · ${fmt(c.plannedStart)} · ${c.durationMinutes} phút</div><div class="live-meta"><span class="tag">Đề: ${html(p?.status||'Chưa có')}</span><span class="tag">${exported}/${c.rooms.length} phòng đã xuất</span><span class="tag">${imported}/${c.rooms.length} phòng trả kết quả</span></div></div><button type="button" class="btn secondary" data-dashboard-campaign="${html(c.id)}">Xem kỳ thi</button></article>`;
 };
 el('live-campaigns').innerHTML=underway.length?`<div class="live-caption">Đang trong khung giờ dự kiến · ${underway.length} kỳ thi</div>${underway.map(card).join('')}`: '<div class="chart-empty">Không có kỳ thi trong khung giờ dự kiến.</div>';
 if(upcoming.length)el('live-campaigns').innerHTML+=`<div class="live-caption">Sắp diễn ra</div>${upcoming.slice(0,3).map(card).join('')}`;
 el('dashboard-updated').textContent='Theo lịch dự kiến · không phải tín hiệu trực tiếp từ LAN';
 const max=Math.max(1,...state.subjects.map(s=>state.questions.filter(q=>q.subjectId===s.id).length));
 el('subject-chart').innerHTML=state.subjects.length?state.subjects.slice(0,8).map(s=>{const n=state.questions.filter(q=>q.subjectId===s.id).length;return `<div class="chart-item"><span title="${html(s.name)}">${html(s.code)}</span><div class="bar-track"><div class="bar-fill" style="--percent:${(n/max*100).toFixed(2)}%"></div></div><strong>${formattedNumber(n)}</strong></div>`;}).join(''):'<div class="chart-empty">Chưa có môn.</div>';
 const count=state.campaigns.reduce((a,c)=>a+c.rooms.filter(r=>r.exports?.length).length,0),got=state.campaigns.reduce((a,c)=>a+c.rooms.filter(r=>r.exports?.length&&r.exports.every(e=>e.importedAt)).length,0);
 el('result-progress').innerHTML=`<div class="progress-summary"><strong>${got}/${count}</strong><span>phòng đã gửi kết quả trong số phòng đã xuất gói</span></div><div class="bar-track"><div class="bar-fill" style="--percent:${count?got/count*100:0}%"></div></div>`;
}
// One subject per new matrix, fixed 6 difficulty columns; historic multi-subject matrices remain readable.
function matrixRowsDisplay(rows){
 const subjects=[...new Set(rows.map(r=>r.subjectId))];
 return subjects.map(sid=>{
  const sub=byId(state.subjects,sid),codes=[...new Set(rows.filter(r=>r.subjectId===sid).map(r=>r.outcomeCode))];
  return `<div class="matrix-read-group"><h4>${html(sub?.code||'')} · ${html(sub?.name||'')}</h4><div class="tablewrap"><table class="matrix-grid-table"><thead><tr><th scope="col">CĐR / Chương</th>${[1,2,3,4,5,6].map(d=>`<th scope="col">M${d}</th>`).join('')}<th>Tổng</th></tr></thead><tbody>${codes.map(code=>{const cells=[1,2,3,4,5,6].map(d=>rows.find(r=>r.subjectId===sid&&r.outcomeCode===code&&r.difficulty===d)?.count||0);return `<tr><th scope="row">${html(code)}</th>${cells.map(n=>`<td>${n||'–'}</td>`).join('')}<td><strong>${cells.reduce((a,b)=>a+b,0)}</strong></td></tr>`;}).join('')}</tbody></table></div></div>`;
 }).join('');
}
function renderMatrixEditor(){
 const sid=val('matrix-subject'),subject=byId(state.subjects,sid),outcomes=subject?.outcomes||[];
 const output=el('matrix-edit-rows');
 if(!outcomes.length){output.innerHTML='<div class="chart-empty">Chọn môn đã khai báo CĐR để tạo ma trận.</div>';el('matrix-grid-count').textContent='0 câu';return;}
 const heading='<thead><tr><th scope="col">Chuẩn đầu ra / Chương</th>'+[1,2,3,4,5,6].map(d=>`<th scope="col">Mức ${d}</th>`).join('')+'<th>Tổng</th></tr></thead>';
 const tbody=outcomes.map(o=>{
  const cells=[1,2,3,4,5,6].map(d=>{
   const old=matrixRows.find(r=>r.subjectId===sid&&r.outcomeCode===o.code&&r.difficulty===d);const available=matrixAvailability({subjectId:sid,outcomeCode:o.code,difficulty:d,count:0});
   return `<td><input class="matrix-cell" type="number" min="0" max="200" step="1" value="${old?.count||0}" data-outcome="${html(o.code)}" data-difficulty="${d}" aria-label="${html(o.code)} mức ${d}"/><small class="${old?.count>available?'matrix-shortage':'field-help'}">Có ${available}</small></td>`;
  });
  const total=matrixRows.filter(r=>r.subjectId===sid&&r.outcomeCode===o.code).reduce((n,r)=>n+r.count,0);
  return `<tr><th scope="row"><strong>${html(o.code)}</strong><small>${html(o.title)}</small></th>${cells.join('')}<td class="matrix-row-sum" data-row="${html(o.code)}">${total}</td></tr>`;
 }).join('');
 output.innerHTML=`<div class="tablewrap"><table class="matrix-grid-table">${heading}<tbody>${tbody}</tbody></table></div>`;
 updateMatrixTotals();
}
function updateMatrixTotals(){
 const sid=val('matrix-subject');
 for(const elrow of document.querySelectorAll('.matrix-row-sum'))elrow.textContent=matrixRows.filter(r=>r.subjectId===sid&&r.outcomeCode===elrow.dataset.row).reduce((n,r)=>n+r.count,0);
 const all=matrixRows.reduce((n,r)=>n+r.count,0);
 el('matrix-grid-count').textContent=`${all} câu · ${matrixRows.length} ô`;
 el('matrix-edit-total').textContent=`Tổng ${all} câu hỏi`;
}
el('matrix-edit-rows').addEventListener('input',e=>{
 const input=e.target.closest('.matrix-cell');if(!input)return;
 const count=Number(input.value),sid=val('matrix-subject'),code=input.dataset.outcome,difficulty=Number(input.dataset.difficulty);
 if(!Number.isInteger(count)||count<0||count>200){input.setCustomValidity('Nhập từ 0 đến 200');input.reportValidity();return;}
 input.setCustomValidity('');matrixRows=matrixRows.filter(r=>!(r.subjectId===sid&&r.outcomeCode===code&&r.difficulty===difficulty));
 if(count>0)matrixRows.push({subjectId:sid,outcomeCode:code,difficulty,count});
 const available=matrixAvailability({subjectId:sid,outcomeCode:code,difficulty,count});
 const subline=input.nextElementSibling;subline.className=count>available?'matrix-shortage':'field-help';
 updateMatrixTotals();markDraft('matrices');
});
el('matrix-subject').onchange=()=>{if(editingMatrix && matrixRows.length && matrixRows.some(r=>r.subjectId!==val('matrix-subject')))notice('Ma trận hiện có ô thuộc môn khác; các ô đó vẫn được giữ khi lưu.');renderMatrixEditor();markDraft('matrices');};
function drawOutcomeFilter(){
 const subject=byId(state.subjects,val('qfilter')),input=el('qoutcome-filter'),previous=input.value;
 el('qoutcome-field').classList.toggle('hidden',!subject);input.disabled=!subject;
 const codes=subject?(subject.outcomes||[]):[];
 input.innerHTML='<option value="ALL">Tất cả CĐR</option>'+codes.map(o=>`<option value="${html(o.code)}">${html(o.code)} · ${html(o.title)}</option>`).join('');
 input.value=codes.some(o=>o.code===previous)?previous:'ALL';
}
function renderCampaignSubjectChoices(){
 const select=el('campaign-subjects'),wrap=el('campaign-subject-checkboxes');
 const choices=[...select.options];
 wrap.innerHTML=choices.map(o=>`<label class="subject-option"><input type="checkbox" value="${html(o.value)}" ${o.selected?'checked':''} ${select.disabled?'disabled':''}/><span>${html(o.textContent)}</span></label>`).join('');
 const count=choices.filter(x=>x.selected).length;
 el('campaign-subject-summary').textContent=count?`${count} môn đã chọn`:'Chọn môn trong kỳ thi';
}
el('campaign-subject-checkboxes').addEventListener('change',e=>{
 if(!e.target.matches('input[type="checkbox"]'))return;
 const opt=[...el('campaign-subjects').options].find(o=>o.value===e.target.value);
 if(opt)opt.selected=e.target.checked;
 el('campaign-subject-summary').textContent=`${[...el('campaign-subjects').selectedOptions].length} môn đã chọn`;
 markDraft('campaigns');
});
const dateForm=el('form-campaign').elements,plannedEnd=el('campaign-planned-end');
function localDatetime(ms){const d=new Date(ms);if(!Number.isFinite(d.getTime()))return '';return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}T${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`;}
function syncEndFromStart(){plannedEnd.setCustomValidity('');if(dateForm.plannedStart.value){const start=new Date(dateForm.plannedStart.value);plannedEnd.value=localDatetime(start.getTime()+Number(dateForm.durationMinutes.value||45)*60_000);}else plannedEnd.value='';}
function syncDurationFromEnd(){if(!plannedEnd.value||!dateForm.plannedStart.value)return;const mins=Math.round((new Date(plannedEnd.value)-new Date(dateForm.plannedStart.value))/60_000);if(mins<1||mins>240){notice('Thời gian kỳ thi cần trong khoảng 1–240 phút',true);plannedEnd.setCustomValidity('Thời lượng 1–240 phút');return;}plannedEnd.setCustomValidity('');dateForm.durationMinutes.value=mins;markDraft('campaigns');}
dateForm.plannedStart.addEventListener('change',()=>{syncEndFromStart();markDraft('campaigns');});dateForm.durationMinutes.addEventListener('change',()=>{syncEndFromStart();markDraft('campaigns');});plannedEnd.addEventListener('change',syncDurationFromEnd);
const originalCampaignNew=el('campaign-new').onclick;el('campaign-new').onclick=()=>{originalCampaignNew();plannedEnd.value='';renderCampaignSubjectChoices();document.querySelector('[data-page=campaigns] .editor-fold').open=true;};
// Search the 50 stored matrices without changing their source records.
function renderMatrixSelect(){
 const selected=val('paper-template'),keyword=val('paper-template-search').toLocaleLowerCase('vi').trim(),campaign=byId(state.campaigns,val('paper-campaign'));
 const allowed=state.matrices.filter(m=>!m.archivedAt&&(!campaign||m.rows.every(r=>campaign.subjectIds.includes(r.subjectId)))&&`${m.code} ${m.name}`.toLocaleLowerCase('vi').includes(keyword));
 el('paper-template').innerHTML='<option value="">Chọn ma trận đã lưu</option>'+options(allowed,m=>`${m.code} · ${m.name} (${m.rows.reduce((n,r)=>n+r.count,0)} câu)`);
 el('paper-template').value=allowed.some(x=>x.id===selected)?selected:'';
}
function matrixForPaper(){const m=byId(state.matrices,val('paper-template'));return m?.rows||byId(state.papers,activePaper)?.matrix||[];}
function renderPaperComparison(){
 const rows=matrixForPaper(),sel=[...paperChosen].map(id=>byId(state.questions,id)).filter(Boolean);
 el('paper-basket-count').textContent=`${formattedNumber(sel.length)} câu`;
 const sum=rows.reduce((n,r)=>n+r.count,0);let matches=0;
 if(!rows.length){el('paper-matrix-comparison').innerHTML='<div class="chart-empty">Chọn ma trận đề thi để xem chỉ tiêu.</div>';}
 else{
  const grouped=new Map();
  for(const r of rows){const key=`${r.subjectId}:${r.outcomeCode}`;if(!grouped.has(key))grouped.set(key,{sid:r.subjectId,code:r.outcomeCode,cells:[]});grouped.get(key).cells.push(r);}
  const items=[...grouped.values()].map(g=>{
    const cells=g.cells.map(r=>{const actual=sel.filter(q=>q.subjectId===r.subjectId&&q.outcomeCode===r.outcomeCode&&q.difficulty===r.difficulty).length;if(actual===r.count)matches++;return `<span class="compare-cell ${actual===r.count?'match':'mismatch'}" title="Mức ${r.difficulty}">M${r.difficulty} ${actual}/${r.count}</span>`;}).join('');
    return `<div class="compare-row"><strong>${html(nameOf(g.sid))} · ${html(g.code)}</strong><div class="compare-cells">${cells}</div></div>`;
  });
  el('paper-matrix-comparison').innerHTML=`<div class="paper-progress"><strong>${sel.length}/${sum} câu</strong><span>${matches}/${rows.length} ô khớp</span></div><div class="bar-track"><div class="bar-fill" style="--percent:${sum?Math.min(100,sel.length/sum*100):0}%"></div></div>${items.join('')}`;
 }
 const basket=sel.slice(0,80);
 el('paper-basket').innerHTML=basket.length?basket.map((q,i)=>`<div class="basket-entry"><span>${i+1}. ${html(q.stem)}</span><button class="basket-remove" type="button" data-basket-remove="${html(q.id)}" aria-label="Bỏ câu khỏi giỏ">×</button></div>`).join('')+(sel.length>80?`<small>+ ${sel.length-80} câu khác · Mở Rà soát để xem toàn bộ</small>`:''):'<div class="chart-empty">Chưa chọn câu nào.</div>';
}
function drawManual(){
 const c=byId(state.campaigns,val('paper-campaign'));
 const available=c?state.questions.filter(q=>c.subjectIds.includes(q.subjectId)):[];
 const subjectSel=el('manual-subject'),old=subjectSel.value;
 subjectSel.innerHTML='<option value="ALL">Tất cả môn</option>'+(c?options(state.subjects.filter(s=>c.subjectIds.includes(s.id)),s=>`${s.code} · ${s.name}`):'');
 subjectSel.value=[...subjectSel.options].some(x=>x.value===old)?old:'ALL';
 const outcomeSelect=el('manual-outcome'),prior=outcomeSelect.value,selectedSub=subjectSel.value;
 const out=[...new Set(available.filter(q=>selectedSub==='ALL'||q.subjectId===selectedSub).map(q=>q.outcomeCode))].sort(collator.compare);
 outcomeSelect.innerHTML='<option value="ALL">Tất cả CĐR</option>'+out.map(code=>`<option value="${html(code)}">${html(code)}</option>`).join('');
 outcomeSelect.value=out.includes(prior)?prior:'ALL';
 const keyword=val('manual-search').toLocaleLowerCase('vi').trim(),level=val('manual-difficulty'),outcome=outcomeSelect.value;
 const filtered=available.filter(q=>(selectedSub==='ALL'||q.subjectId===selectedSub)&&(outcome==='ALL'||q.outcomeCode===outcome)&&(level==='ALL'||String(q.difficulty)===level)&&`${q.stem} ${q.outcomeCode}`.toLocaleLowerCase('vi').includes(keyword));
 filtered.sort((a,b)=>collator.compare(nameOf(a.subjectId),nameOf(b.subjectId))||collator.compare(a.outcomeCode,b.outcomeCode)||a.difficulty-b.difficulty||collator.compare(a.stem,b.stem));
 const pageCount=Math.max(1,Math.ceil(filtered.length/manualPageSize));manualPage=Math.min(Math.max(0,manualPage),pageCount-1);
 const subset=filtered.slice(manualPage*manualPageSize,(manualPage+1)*manualPageSize);
 el('paper-bank-count').textContent=`${formattedNumber(filtered.length)} câu`;
 const isLocked=byId(state.papers,activePaper)?.status==='LOCKED';
 el('manual-questions').innerHTML=subset.map(q=>`<label class="paper-question"><input type="checkbox" class="manual-choice" value="${html(q.id)}" ${paperChosen.has(q.id)?'checked':''} ${isLocked?'disabled':''}/><div class="paper-question-body"><div class="paper-question-tags"><span>${html(nameOf(q.subjectId))}</span><span>${html(q.outcomeCode)}</span><span>Mức ${q.difficulty}</span></div><p>${html(q.stem)}</p></div></label>`).join('')||'<div class="chart-empty">Không có câu hỏi phù hợp với bộ lọc.</div>';
 el('manual-page-info').textContent=`${formattedNumber(filtered.length)} câu · Trang ${manualPage+1}/${pageCount}`;
 el('manual-prev').disabled=manualPage===0;el('manual-next').disabled=manualPage===pageCount-1;
 renderPaperComparison();
}
function openPaper(id){
 const p=byId(state.papers,id);if(!p)return;activePaper=id;view='papers';showView();el('paper-campaign').value=p.campaignId;el('form-paper').elements.title.value=p.title;el('paper-template-search').value='';renderMatrixSelect();
 el('paper-template').value=p.templateId&&state.matrices.some(m=>m.id===p.templateId&&!m.archivedAt)?p.templateId:'';
 el('matrix').value=matrixFormat(p.matrix);paperChosen=new Set(p.selectedIds);suggested=[...p.selectedIds];manualPage=0;drawManual();
 el('save-paper').disabled=p.status!=='DRAFT';el('preview').disabled=p.status!=='DRAFT';
 el('matrix-preview').textContent=p.status==='LOCKED'?'Đề đã khóa · Chỉ xem, không chỉnh sửa':`Đang soạn · ${p.selectedIds.length} câu`;window.scrollTo({top:0,behavior:'smooth'});
}
for(const id of ['manual-search','manual-subject','manual-outcome','manual-difficulty'])el(id).addEventListener(id==='manual-search'?'input':'change',()=>{manualPage=0;drawManual();});
el('manual-prev').onclick=()=>{manualPage=Math.max(0,manualPage-1);drawManual();};el('manual-next').onclick=()=>{manualPage++;drawManual();};
el('manual-questions').addEventListener('change',e=>{
 if(!e.target.classList.contains('manual-choice'))return;
 if(e.target.checked){if(paperChosen.size>=500){notice('Giỏ tối đa 500 câu',true);e.target.checked=false;return;}paperChosen.add(e.target.value);}else paperChosen.delete(e.target.value);
 markDraft('papers');renderPaperComparison();
});
el('paper-basket').addEventListener('click',e=>{const b=e.target.closest('[data-basket-remove]');if(!b)return;if(byId(state.papers,activePaper)?.status==='LOCKED')return;paperChosen.delete(b.dataset.basketRemove);markDraft('papers');drawManual();});
el('paper-template-search').addEventListener('input',()=>renderMatrixSelect());
el('paper-template').onchange=()=>{suggested=[];paperChosen.clear();renderPaperComparison();markDraft('papers');};
el('paper-campaign').onchange=()=>{activePaper=null;suggested=[];paperChosen.clear();manualPage=0;el('save-paper').disabled=false;el('preview').disabled=false;renderMatrixSelect();drawManual();markDraft('papers');};
el('paper-review-open').onclick=()=>{
 const rows=matrixForPaper(),chosen=[...paperChosen].map(id=>byId(state.questions,id)).filter(Boolean),stats=rows.map(r=>({...r,actual:chosen.filter(q=>q.subjectId===r.subjectId&&q.outcomeCode===r.outcomeCode&&q.difficulty===r.difficulty).length}));
 const total=rows.reduce((n,r)=>n+r.count,0),matched=stats.every(r=>r.count===r.actual)&&chosen.length===total;
 const diff=table(['Môn','CĐR','Mức','Mục tiêu','Đã chọn','Đối chiếu'],stats.map(r=>row([html(nameOf(r.subjectId)),html(r.outcomeCode),r.difficulty,r.count,r.actual,r.count===r.actual?'<span class="matrix-ok">Khớp</span>':'<span class="matrix-shortage">Chưa khớp</span>'])));
 const details=chosen.map((q,i)=>`<div class="review-question"><strong>${i+1}. ${html(q.stem)}</strong><small>${html(nameOf(q.subjectId))} · ${html(q.outcomeCode)} · Mức ${q.difficulty}</small><ol type="A">${q.choices.map((x,j)=>`<li class="${q.correctIndex===j?'correct':''}">${html(x)} ${q.correctIndex===j?'✓':''}</li>`).join('')}</ol></div>`).join('');
 el('paper-review-body').innerHTML=`<div class="status ${matched?'':'error'}">${chosen.length}/${total} câu · ${matched?'Khớp ma trận':'Chưa khớp ma trận'}. ${matched?'Có thể lưu và khóa sau khi kiểm tra.':'Tiếp tục điều chỉnh giỏ trước khi khóa đề.'}</div>${diff}<h3>Danh sách câu đã chọn</h3><div class="review-list">${details||'Chưa chọn câu nào'}</div>`;
 el('paper-review-dialog').showModal();
};el('paper-review-close').onclick=()=>el('paper-review-dialog').close();
el('qfilter').addEventListener('change',drawOutcomeFilter);
el('campaign-planned-end').addEventListener('input',()=>markDraft('campaigns'));
// Restore the selected matrix when opening an existing template from the library.
document.addEventListener('click',e=>{
 const edit=e.target.closest('[data-matrix-edit]');if(edit){const m=byId(state.matrices,edit.dataset.matrixEdit);if(m){el('matrix-subject').value=m.rows[0]?.subjectId||'';renderMatrixEditor();document.querySelector('[data-page=matrices] .editor-fold').open=true;}}
 const apply=e.target.closest('[data-matrix-apply]');if(apply){paperChosen.clear();renderPaperComparison();}
 const c=e.target.closest('[data-campaign-edit]');if(c){const campaign=byId(state.campaigns,c.dataset.campaignEdit);if(campaign){renderCampaignSubjectChoices();syncEndFromStart();document.querySelector('[data-page=campaigns] .editor-fold').open=true;}}
 const visit=e.target.closest('[data-help-view]');if(visit){view=visit.dataset.helpView;showView();window.scrollTo(0,0);}
 const active=e.target.closest('[data-dashboard-campaign]');if(active){view='campaigns';showView();}
});
// 20-second server draft saves. Saved drafts are editing progress, not final records.
function snapshotForm(id){const form=el(id);return Object.fromEntries([...new FormData(form)].filter(([k])=>k!=='pin'&&k!=='password'&&k!=='email'));}
function captureDraft(section){
 if(section==='subjects')return {form:snapshotForm('form-subject'),outcomes:readSubjectRowsLoose(),editingSubject};
 if(section==='matrices')return {form:snapshotForm('form-matrix'),matrixRows,editingMatrix,subjectId:val('matrix-subject')};
 if(section==='questions')return {form:snapshotForm('form-question'),editingQuestion};
 if(section==='campaigns')return {form:snapshotForm('form-campaign'),subjectIds:[...el('campaign-subjects').selectedOptions].map(o=>o.value),plannedEnd:plannedEnd.value,activeCampaign};
 if(section==='papers')return {form:snapshotForm('form-paper'),templateId:val('paper-template'),paperCampaign:val('paper-campaign'),selectedIds:[...paperChosen],activePaper};
 if(section==='rooms')return {roomCampaign:val('room-campaign'),roomCount:val('room-count'),physicalCodes:val('physical-codes'),proctorsPerRoom:val('proctors-per-room')};
 return {};
}
async function saveDrafts(){
 if(!token()||!dirtySections.size)return;
 for(const section of [...dirtySections]){
  try{const result=await api('/ui-drafts','PUT',{section,payload:captureDraft(section)});dirtySections.delete(section);el('draft-indicator').textContent=`Đã lưu nháp ${new Date(result.savedAt).toLocaleTimeString('vi-VN')}`;el('draft-indicator').classList.remove('unsaved');}
  catch(e){el('draft-indicator').textContent=`Lỗi lưu nháp: ${e.message}`;el('draft-indicator').classList.add('unsaved');break;}
 }
}
function applyDraftForm(id,values){for(const [k,v] of Object.entries(values||{})){const item=el(id).elements.namedItem(k);if(item&&'value'in item)item.value=v;}}
async function restoreDrafts(){
 try{
 const sections=await api('/ui-drafts');const active=Object.keys(sections);
 if(!active.length)return;
 const s=sections.subjects?.payload;if(s){applyDraftForm('form-subject',s.form);renderSubjectRows(s.outcomes||[{code:'',title:''}]);editingSubject=s.editingSubject||null;}
 const m=sections.matrices?.payload;if(m){applyDraftForm('form-matrix',m.form);matrixRows=m.matrixRows||[];editingMatrix=m.editingMatrix||null;el('matrix-subject').value=m.subjectId||'';renderMatrixEditor();}
 const q=sections.questions?.payload;if(q){applyDraftForm('form-question',q.form);renderOutcomes();if(q.form?.outcomeCode)el('question-outcome').value=q.form.outcomeCode;editingQuestion=q.editingQuestion||null;}
 const c=sections.campaigns?.payload;if(c){applyDraftForm('form-campaign',c.form);activeCampaign=c.activeCampaign||null;for(const o of el('campaign-subjects').options)o.selected=(c.subjectIds||[]).includes(o.value);plannedEnd.value=c.plannedEnd||'';renderCampaignSubjectChoices();}
 const paper=sections.papers?.payload;if(paper){applyDraftForm('form-paper',paper.form);activePaper=paper.activePaper||null;el('paper-campaign').value=paper.paperCampaign||'';renderMatrixSelect();el('paper-template').value=paper.templateId||'';paperChosen=new Set(paper.selectedIds||[]);drawManual();}
 const r=sections.rooms?.payload;if(r)for(const [id,key] of [['room-campaign','roomCampaign'],['room-count','roomCount'],['physical-codes','physicalCodes'],['proctors-per-room','proctorsPerRoom']])if(r[key]!==undefined)el(id).value=r[key];
 el('draft-indicator').textContent=`Đã khôi phục ${active.length} bản nháp`;
 }catch(e){el('draft-indicator').textContent='Không tải được bản nháp';}
}
document.querySelectorAll('form').forEach(form=>{const section=sectionForForm[form.id];if(!section)return;form.addEventListener('input',()=>markDraft(section));form.addEventListener('change',()=>markDraft(section));});
for(const id of ['room-count','physical-codes','proctors-per-room','room-campaign'])el(id).addEventListener('change',()=>markDraft('rooms'));
setInterval(()=>{if(!document.hidden)void saveDrafts();},20_000);
setInterval(()=>{if(token()&&view==='dashboard')renderDashboardExtras();},30_000);
document.addEventListener('visibilitychange',()=>{if(document.hidden)void saveDrafts();});

if(token()){run(async()=>{try{await refresh();}catch(e){sessionStorage.removeItem('office_token');authenticated(false);throw e;}});}showView();

function closeEvidence(){el('incident-dialog').close();if(attachmentUrl){URL.revokeObjectURL(attachmentUrl);attachmentUrl=null;}activeAttachment=null;}
el('incident-close').onclick=closeEvidence;
el('incident-dialog').addEventListener('close',()=>{if(attachmentUrl){URL.revokeObjectURL(attachmentUrl);attachmentUrl=null;}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-evidence]');if(!b)return;run(async()=>{
  const x=await api(`/incidents/${encodeURIComponent(b.dataset.evidence)}/attachment`),binary=atob(x.data),bytes=Uint8Array.from(binary,c=>c.charCodeAt(0));
  const blob=new Blob([bytes],{type:x.mime}),url=URL.createObjectURL(blob);attachmentUrl=url;activeAttachment={name:x.name,url};
  el('incident-heading').textContent=x.name;const container=el('incident-preview');container.replaceChildren();
  if(x.mime.startsWith('image/')){const img=document.createElement('img');img.src=url;img.alt=x.name;container.append(img);}
  else if(x.mime==='text/plain'){const pre=document.createElement('pre');pre.textContent=new TextDecoder().decode(bytes);container.append(pre);}
  else {const frame=document.createElement('iframe');frame.src=url;frame.title=x.name;frame.setAttribute('sandbox','');container.append(frame);}
  el('incident-dialog').showModal();
});});
el('incident-download').onclick=()=>{if(!activeAttachment)return;const a=document.createElement('a');a.href=activeAttachment.url;a.download=activeAttachment.name;a.click();};
