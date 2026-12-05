// V2 business model: one campaign contains subject sessions; each paper contains exactly one subject.
export function normalizeSessions(subjects,source,fallback={}) {
  if(!Array.isArray(subjects)||!subjects.length||subjects.length>50||new Set(subjects).size!==subjects.length)scheduleError('Cần chọn 1–50 môn duy nhất');
  const raw=Array.isArray(source)?source:subjects.map(subjectId=>({subjectId,plannedStart:fallback.plannedStart||null,durationMinutes:fallback.durationMinutes||45}));
  if(raw.length!==subjects.length||new Set(raw.map(x=>x.subjectId)).size!==subjects.length||raw.some(s=>!subjects.includes(s.subjectId)))scheduleError('Lịch môn thi không khớp các môn kỳ thi');
  return raw.map(s=>{
    const d=Number(s.durationMinutes);if(!Number.isInteger(d)||d<1||d>240)scheduleError('Thời lượng từng môn phải từ 1–240 phút');
    if(s.plannedStart&&!Number.isFinite(Date.parse(s.plannedStart)))scheduleError('Giờ thi của môn không hợp lệ');
    if(s.plannedEnd!=null&&(!s.plannedStart||Date.parse(s.plannedEnd)!==Date.parse(s.plannedStart)+d*60000))scheduleError('Giờ kết thúc không khớp thời lượng môn thi');
    return {subjectId:s.subjectId,plannedStart:s.plannedStart||null,durationMinutes:d};
  });
}
export function upgradeCampaignModel(data,createId){
 let changed=false,warnings=[];
 for(const c of data.campaigns){
  const ids=Array.isArray(c.subjectIds)?c.subjectIds:[];
  if(!Array.isArray(c.subjectExams)||c.subjectExams.length!==ids.length){c.subjectExams=normalizeSessions(ids,null,c);changed=true;}
  const papers=data.papers.filter(p=>p.campaignId===c.id);
  for(const r of c.rooms||[]){const sid=data.papers.find(p=>p.id===(r.paperId||r.exports?.[0]?.paperId))?.subjectId||(ids.length===1?ids[0]:null);if(sid&&!r.subjectId){r.subjectId=sid;changed=true;}}
  for(const p of [...papers]){
   const subjects=[...new Set((p.matrix||[]).map(r=>r.subjectId))];
   if(subjects.length===1&&!p.subjectId){p.subjectId=subjects[0];changed=true;}
   if(subjects.length<=1)continue;
   const frozen=(c.rooms||[]).some(r=>(r.exports||[]).some(e=>e.paperId===p.id)||r.paperId===p.id&&(r.lockedAt||r.exports?.length));
   if(frozen||p.status==='LOCKED'){
    if(!p.legacyMultiSubject){p.legacyMultiSubject=true;changed=true;}
    warnings.push(`${c.code} / ${p.title}: đề tổng hợp lịch sử đã khóa; lưu trữ nguyên trạng, không phát hành lại`);
    continue;
   }
   const partitions=subjects.map(subjectId=>({subjectId,matrix:p.matrix.filter(r=>r.subjectId===subjectId),selectedIds:p.selectedIds.filter(id=>data.questions.some(q=>q.id===id&&q.subjectId===subjectId))}));
   for(const [i,part] of partitions.entries()){
    const next={...p,...part,id:i===0?p.id:createId(),title:`${p.title} · ${data.subjects.find(s=>s.id===part.subjectId)?.name||part.subjectId}`,legacySplitFrom:p.id};
    if(i===0)Object.assign(p,next);else data.papers.push(next);
   }
   for(const r of c.rooms||[])if(r.paperId===p.id&&!r.lockedAt&&!(r.exports||[]).length)r.paperId=null;
   changed=true;
  }
 }
 return {changed,warnings};
}
export function sessionFor(c,subjectId){return c.subjectExams?.find(s=>s.subjectId===subjectId)||null;}

// Campaign calendar dates are administrative bounds, not an exam timer.
// School dates are interpreted in Asia/Ho_Chi_Minh (UTC+07:00).
const scheduleError=message=>{const e=new Error(message);e.status=400;throw e;};
const schoolDate=ms=>new Date(ms+7*3600000).toISOString().slice(0,10);
function validDate(value){
 if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value))return false;
 const ms=Date.parse(value+'T00:00:00Z');return Number.isFinite(ms)&&new Date(ms).toISOString().slice(0,10)===value;
}
export function campaignCalendar(body,sessions,current={}){
 const explicit=body.plannedStartDate!==undefined||body.plannedEndDate!==undefined;
 if(!explicit&&current.plannedStartDate==null&&current.plannedEndDate==null)return {};
 const plannedStartDate=body.plannedStartDate!==undefined?body.plannedStartDate:current.plannedStartDate;
 const plannedEndDate=body.plannedEndDate!==undefined?body.plannedEndDate:current.plannedEndDate;
 if(!validDate(plannedStartDate)||!validDate(plannedEndDate)||plannedEndDate<plannedStartDate)scheduleError('Khoảng ngày dự kiến kỳ thi không hợp lệ');
 for(const session of sessions){
  const start=Date.parse(session.plannedStart||''),minutes=Number(session.durationMinutes);
  if(!Number.isFinite(start)||!Number.isInteger(minutes)||minutes<1||minutes>240)scheduleError('Cần đặt lịch và thời lượng hợp lệ cho từng môn thi');
  if(schoolDate(start)<plannedStartDate||schoolDate(start+minutes*60000)>plannedEndDate)scheduleError('Lịch môn thi phải nằm trong khoảng ngày dự kiến của kỳ thi');
 }
 return {plannedStartDate,plannedEndDate};
}
