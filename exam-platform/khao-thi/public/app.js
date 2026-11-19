const el=id=>document.getElementById(id), html=(s)=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let state={subjects:[],questions:[],campaigns:[],papers:[],imports:[],archivedCampaigns:[]};
let suggested=[],matrixCache=[],view='dashboard',activePaper=null,activeCampaign=null,editingQuestion=null,activeAttachment=null,attachmentUrl=null;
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
  el('stats').innerHTML=[['Môn học',state.subjects.length],['Câu hỏi',state.questions.length],['Đề thi',state.papers.length],['Kỳ thi',state.campaigns.length],['Phòng',state.campaigns.reduce((n,c)=>n+c.rooms.length,0)],['Phòng đã nhận kết quả',state.imports.length]].map(([name,n])=>`<div class="stat"><strong>${n}</strong><small>${name}</small></div>`).join('');
  el('dash-campaigns').innerHTML=table(['Kỳ thi','Đề','Phòng','Giờ dự kiến'],state.campaigns.slice(-8).reverse().map(c=>row([html(c.code+' · '+c.name),html(state.papers.find(p=>p.campaignId===c.id)?.status||'Chưa có'),c.rooms.length,fmt(c.plannedStart)])));
  el('list-subjects').innerHTML=table(['Mã','Tên môn','Chuẩn đầu ra'],state.subjects.map(s=>row([html(s.code),html(s.name),s.outcomes.map(o=>`<span class="pill">${html(o.code)} · ${html(o.title)}</span>`).join(' ')])));
  putSelect('question-subject',state.subjects,s=>`${s.code} · ${s.name}`,val('question-subject'));
  renderOutcomes();
  putSelect('qfilter',[{id:'ALL',name:'Tất cả'},...state.subjects],s=>s.name,el('qfilter').value||'ALL');
  drawQuestions();
  if(!activeCampaign) el('campaign-subjects').innerHTML=options(state.subjects,s=>`${s.code} · ${s.name}`);
  el('list-campaigns').innerHTML=table(['Mã kỳ thi','Tên','Môn','Đề','Phòng','Trạng thái','Thao tác'],state.campaigns.map(c=>row([html(c.code),html(c.name),c.subjectIds.map(nameOf).map(html).join(', '),html(state.papers.find(p=>p.campaignId===c.id)?.status||'Chưa có'),c.rooms.length,c.exportedAt?'Đã xuất':'Đang chuẩn bị',c.exportedAt?'Đã khóa':`<button class="btn secondary" data-campaign-edit="${html(c.id)}">Sửa</button>`])));
  putSelect('paper-campaign',state.campaigns,c=>`${c.code} · ${c.name}`,val('paper-campaign'));
  putSelect('room-campaign',state.campaigns,c=>`${c.code} · ${c.name}`,val('room-campaign'));
  putSelect('result-campaign',[...state.campaigns,...(state.archivedCampaigns||[]).filter(c=>!state.campaigns.some(x=>x.id===c.id))],c=>`${c.code} · ${c.name}`,val('result-campaign'));
  drawPapers();drawRoom();drawExport();drawManual();
}
function renderOutcomes(){const subject=byId(state.subjects,val('question-subject'));el('question-outcome').innerHTML=(subject?.outcomes||[]).map(o=>`<option value="${html(o.code)}">${html(o.code)} · ${html(o.title)}</option>`).join('');}
function drawQuestions(){const q=val('qsearch').toLocaleLowerCase('vi'),filter=val('qfilter');el('list-questions').innerHTML=table(['Môn','CĐR','Độ khó','Nội dung','Đúng','Thao tác'],state.questions.filter(x=>(filter==='ALL'||x.subjectId===filter)&&`${x.stem} ${x.outcomeCode}`.toLocaleLowerCase('vi').includes(q)).slice(0,250).map(x=>row([html(nameOf(x.subjectId)),html(x.outcomeCode),x.difficulty,html(x.stem), 'ABCD'[x.correctIndex],`<button class="btn secondary" data-question-edit="${x.id}">Sửa</button> <button class="btn secondary" data-question-delete="${x.id}">Xóa</button>`])));}
function drawPapers(){const q=val('paper-search').toLocaleLowerCase('vi'),status=val('paper-status');el('list-papers').innerHTML=table(['Đề thi','Kỳ thi','Trạng thái','Số câu','Thao tác'],state.papers.filter(p=>(status==='ALL'||p.status===status)&&`${p.title} ${state.campaigns.find(c=>c.id===p.campaignId)?.name}`.toLocaleLowerCase('vi').includes(q)).map(p=>row([html(p.title),html(state.campaigns.find(c=>c.id===p.campaignId)?.name||''),`<span class="tag">${p.status}</span>`,p.selectedIds.length,`<button class="btn secondary" data-paper="${p.id}">Xem / chỉnh</button> ${p.status==='DRAFT'?`<button class="btn" data-lock="${p.id}">Khóa đề</button>`:''}`])));
}
function drawManual(){const c=byId(state.campaigns,val('paper-campaign'));if(!c){el('manual-questions').textContent='Chưa chọn kỳ thi';return;}el('manual-questions').innerHTML=state.questions.filter(q=>c.subjectIds.includes(q.subjectId)).map(q=>`<label class="qchoice"><input type="checkbox" class="manual-choice" value="${q.id}" ${suggested.includes(q.id)?'checked':''}><span>${html(nameOf(q.subjectId))} · ${html(q.outcomeCode)} · mức ${q.difficulty} — ${html(q.stem)}</span></label>`).join('');}
function drawRoom(){const c=byId(state.campaigns,val('room-campaign'));el('list-rooms').innerHTML=c?table(['Phòng logic','Phòng máy','Số sinh viên','Giám thị','Gói'],c.rooms.map(r=>row([html(r.code),html(r.physicalCode),r.students.length,html(r.proctorCodes.join(', ')),r.exports?.length?'Đã xuất':'Chưa xuất']))):'Chưa có kỳ thi';}
function drawExport(){el('export-rooms').innerHTML=state.campaigns.map(c=>`<div class="list-item"><strong>${html(c.code)} — ${html(c.name)}</strong><div class="actions">${c.rooms.map(r=>`<button class="btn secondary" data-export="${c.id}:${r.id}" ${r.exports?.length?'disabled':''}>Xuất ${html(r.code)} · ${html(r.physicalCode)}</button>`).join('')||'<small>Chưa phân phòng</small>'}</div></div>`).join('')||'Chưa có kỳ thi';}
async function refresh(){state=await api('/state');render();authenticated(true);}
function matrixFromInput(){const c=byId(state.campaigns,val('paper-campaign'));if(!c)throw Error('Chưa chọn kỳ thi');const lines=val('matrix').split(/\r?\n/).map(s=>s.trim()).filter(Boolean);const matrix=lines.map(line=>{const [code,outcomeCode,difficulty,count]=line.split(',').map(x=>x?.trim());const subject=state.subjects.find(s=>s.code===code);if(!subject)throw Error(`Không tìm thấy môn ${code}`);return {subjectId:subject.id,outcomeCode,difficulty:Number(difficulty),count:Number(count)};});return {campaignId:c.id,matrix};}
async function onForm(id,fn){el(id).addEventListener('submit',e=>{e.preventDefault();run(()=>fn(new FormData(e.currentTarget)));});}
onForm('form-subject',async f=>{const outcomes=String(f.get('outcomes')).split(/\r?\n/).filter(Boolean).map(line=>{const [code,title]=line.split('|').map(x=>x.trim());return {code,title};});await api('/subjects','POST',{code:f.get('code'),name:f.get('name'),outcomes});notice('Đã thêm môn học');await refresh();});
onForm('form-question',async f=>{const body={subjectId:f.get('subjectId'),outcomeCode:f.get('outcomeCode'),difficulty:Number(f.get('difficulty')),stem:f.get('stem'),choices:['a','b','c','d'].map(x=>f.get(x)),correctIndex:Number(f.get('correctIndex')),author:f.get('author')};await api(editingQuestion?`/questions/${editingQuestion}`:'/questions',editingQuestion?'PATCH':'POST',body);notice(editingQuestion?'Đã sửa câu hỏi':'Đã thêm câu hỏi');editingQuestion=null;el('form-question').reset();await refresh();});
onForm('form-campaign',async f=>{const subjectIds=[...el('campaign-subjects').selectedOptions].map(x=>x.value);const body={code:f.get('code'),name:f.get('name'),instructorName:f.get('instructorName'),plannedStart:f.get('plannedStart')?new Date(f.get('plannedStart')).toISOString():null,durationMinutes:Number(f.get('durationMinutes')),subjectIds};await api(activeCampaign?`/campaigns/${activeCampaign}`:'/campaigns',activeCampaign?'PATCH':'POST',body);notice(activeCampaign?'Đã cập nhật kỳ thi':'Đã tạo kỳ thi');activeCampaign=null;el('form-campaign').reset();el('campaign-form-heading').textContent='Tạo kỳ thi';el('form-campaign').elements.code.disabled=false;el('campaign-subjects').disabled=false;await refresh();});
el('form-paper').addEventListener('submit',e=>{e.preventDefault();run(async()=>{const input=matrixFromInput(),manual=[...document.querySelectorAll('.manual-choice:checked')].map(e=>e.value);const ids=manual.length?manual:suggested;let p;if(activePaper){p=await api(`/papers/${activePaper}`,'PATCH',{...input,title:el('form-paper').elements.title.value,selectedIds:ids});}else{p=await api('/papers','POST',{...input,title:el('form-paper').elements.title.value,selectedIds:ids});activePaper=p.id;}notice(`Đã lưu đề nháp ${p.title}`);await refresh();});});
el('preview').onclick=()=>run(async()=>{const input=matrixFromInput(),p=await api('/papers/preview','POST',input);suggested=p.selectedIds;matrixCache=input.matrix;el('matrix-preview').innerHTML=`<div class="status">Đã gợi ý ${p.selectedIds.length} câu. Thiếu: ${p.shortages.length} ô ma trận.</div>${table(['Môn','CĐR','Mức','Mục tiêu','Thực tế'],p.stats.map(s=>row([html(nameOf(s.subjectId)),html(s.outcomeCode),s.difficulty,s.count,s.actual])))}`;drawManual();});
function openPaper(id){const p=byId(state.papers,id);activePaper=id;view='papers';showView();el('paper-campaign').value=p.campaignId;el('form-paper').elements.title.value=p.title;el('matrix').value=p.matrix.map(x=>[state.subjects.find(s=>s.id===x.subjectId)?.code,x.outcomeCode,x.difficulty,x.count].join(',')).join('\n');suggested=p.selectedIds;drawManual();el('matrix-preview').innerHTML=`<div class="status">${p.status} · ${p.selectedIds.length} câu. ${p.status==='LOCKED'?'Đề đã khóa, không thể sửa.':''}</div>`;window.scrollTo({top:0,behavior:'smooth'});}
function showView(){document.querySelectorAll('[data-page]').forEach(s=>s.classList.toggle('hidden',s.dataset.page!==view));document.querySelectorAll('[data-view]').forEach(b=>{b.classList.toggle('active',b.dataset.view===view);if(b.dataset.view===view)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});el('headline').textContent={dashboard:'Tổng quan',subjects:'Môn & Chuẩn đầu ra',questions:'Ngân hàng câu hỏi',campaigns:'Kỳ thi',papers:'Soạn đề',rooms:'Phân phòng',handoff:'Xuất / nhận kết quả',results:'Kết quả thô'}[view];closeNav();}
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
el('cancel-question-edit').onclick=()=>{editingQuestion=null;el('form-question').reset();renderOutcomes();};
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
el('question-subject').onchange=renderOutcomes;
['qsearch','qfilter'].forEach(id=>el(id).addEventListener('input',drawQuestions));
['paper-search','paper-status'].forEach(id=>el(id).addEventListener('input',drawPapers));
el('paper-campaign').onchange=()=>{activePaper=null;suggested=[];drawManual();};el('room-campaign').onchange=drawRoom;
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
el('auto-rooms').onclick=()=>run(async()=>{const c=val('room-campaign'),physicalCodes=val('physical-codes').split(',').map(x=>x.trim()).filter(Boolean);const r=await api(`/campaigns/${c}/rooms/auto`,'POST',{count:Number(val('room-count')),proctorsPerRoom:Number(val('proctors-per-room')),physicalCodes});notice(`Đã phân ${r.rooms.length} phòng`);await refresh();});
el('import-results').onclick=()=>run(async()=>{const file=el('result-file').files[0];if(!file)throw Error('Hãy chọn file kết quả');const x=JSON.parse(await file.text());const r=await api('/results/import','POST',x);download(`xac-nhan-${r.summary.exportId}.json`,r.receipt);notice(`Đã nhận kết quả ${r.summary.room}: ${r.summary.received} bài. Tệp biên nhận vừa được tải về.`);await refresh();});
el('show-results').onclick=()=>run(async()=>{const result=await api(`/reports/${val('result-campaign')}`);el('result-display').innerHTML=result.rooms.map(r=>`<div class="list-item"><h3>${html(r.code)} · ${html(r.physicalCode)}</h3>${table(['Sinh viên','Trạng thái','Đúng','Sai','Tổng câu'],r.results.map(s=>row([html(s.studentCode),html(s.status),s.correct,s.wrong,s.total])))}<h3 style="margin-top:16px">Sự cố phòng (${r.incidents.length})</h3>${table(['Thời gian','Sinh viên','Loại','Nội dung','Minh chứng'],r.incidents.map(i=>row([fmt(i.at),html(i.studentCode||'Toàn phòng'),html(i.category),html(i.message),i.attachment?`<button class="btn secondary" data-evidence="${html(i.id)}">Xem file</button>`:'—'])))}</div>`).join('');});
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
