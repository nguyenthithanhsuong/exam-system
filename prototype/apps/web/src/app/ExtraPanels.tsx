"use client";
import { RefreshAction } from "./RefreshAction";
import { GradingAuditModal } from "./GradingAudit";
import { questionTypes, type ExamQuestionType } from "./question-types";
import { MathText } from "./MathText";
import { incidentHistory } from "./incident-history";
import { GradingIssueReport } from "./screens/GradingIssueReport";
import { IncidentEvidence } from "./IncidentEvidence";
import { prepareIncidentFile, type IncidentFile } from "./incident-files";
import { B, C, I, MetricTile } from "./ExamUI";
import type { D } from "./ExamUI";
import type { ScreenModel } from "./ExamApp";
import { useCallback, useEffect, useState } from "react";

type Item = D;
type Fetcher = (path: string, method?: string, body?: unknown) => ReturnType<ScreenModel["api"]>;
const input = I;
const btn = B;
const panel = `${C} space-y-4`;
const message = (error: unknown) => error instanceof Error ? error.message : String(error);

type ExamType = ExamQuestionType;
type QuotaMode = 'PERCENT' | 'COUNT';
type QuotaValues = Record<ExamType,number>;
const countTypes = (mode: QuotaMode, values: QuotaValues, total: number): QuotaValues | null => {
  const entries=questionTypes.map(({id})=>values[id]);
  if (!Number.isInteger(total) || total<1 || total>100 || entries.some(n=>!Number.isFinite(n)||n<0)) return null;
  const sum=entries.reduce((a,b)=>a+b,0);
  if(mode==='COUNT'){
    if(entries.some(n=>!Number.isInteger(n))||sum!==total)return null;
    return {...values};
  }
  if(entries.some(n=>n>100)||Math.abs(sum-100)>0.000001)return null;
  const raw=entries.map(v=>v*total/100);
  const counts=raw.map(Math.floor);
  const remainder=total-counts.reduce((a,b)=>a+b,0);
  const order=[0,1,2].sort((a,b)=>(raw[b]-counts[b])-(raw[a]-counts[a])||a-b);
  for(let i=0;i<remainder;i++)counts[order[i]]++;
  return {MCQ_SINGLE:counts[0],MCQ_MULTI:counts[1],ESSAY:counts[2]};
};

type DifficultyMode = 'COUNT' | 'PERCENT';
const validDifficultyCounts = (mode: DifficultyMode, values: number[], total: number): number[] | null => {
  if (!Number.isInteger(total) || total < 1 || total > 100 || values.length !== 5 ||
      values.some(v => !Number.isFinite(v) || v < 0)) return null;
  if (mode === 'COUNT') {
    if (values.some(v => !Number.isInteger(v)) || values.reduce((a,b)=>a+b,0) !== total) return null;
    return [...values];
  }
  if (values.some(v => v > 100) || Math.abs(values.reduce((a,b)=>a+b,0)-100) > 0.0001) return null;
  const raw=values.map(v=>v*total/100);
  const result=raw.map(Math.floor);
  const rest=total-result.reduce((a,b)=>a+b,0);
  const order=values.map((_,i)=>i).sort((a,b)=>(raw[b]-result[b])-(raw[a]-result[a])||a-b);
  for(let i=0;i<rest;i++) result[order[i]]++;
  return result;
};

const evenlySplitSubjects = (units:Item[]):Record<string,number>=>{
  if(!units.length)return {};
  const unit=Math.floor(1000/units.length)/10;
  return Object.fromEntries(units.map((cs,i)=>[cs.id,i===units.length-1?Number((100-unit*(units.length-1)).toFixed(1)):unit]));
};

const subjectPercentToCounts = (units:Item[], rates:Record<string,number>, total:number):Record<string,number>|null=>{
  if(!units.length||total<units.length||!Number.isInteger(total))return null;
  const numbers=units.map(cs=>rates[cs.id]);
  if(numbers.some(n=>!Number.isFinite(n)||n<=0||n>100)||Math.abs(numbers.reduce((a,b)=>a+b,0)-100)>0.00001)return null;
  const raw=numbers.map(n=>n*total/100),values=raw.map(Math.floor);
  const missing=total-values.reduce((a,b)=>a+b,0);
  const order=units.map((_,i)=>i).sort((a,b)=>(raw[b]-values[b])-(raw[a]-values[a])||a-b);
  for(const i of order.slice(0,missing))values[i]++;
  return values.every(v=>v>=1)?Object.fromEntries(units.map((cs,i)=>[cs.id,values[i]])):null;
};

export function RulesPanel({api, campaigns, onChange}: {api: Fetcher; campaigns: Item[]; onChange?:()=>void}) {
  const [campaignId,setCampaignId]=useState('');
  const [campaignSubjectId,setCampaignSubjectId]=useState('');
  const [shared,setShared]=useState(false);
  const [subjectPercent,setSubjectPercent]=useState<Record<string,number>>({});
  const [name,setName]=useState('');
  const [nameCustomized,setNameCustomized]=useState(false);
  const [expectedTotal,setExpectedTotal]=useState(50);
  const [difficultyMode,setDifficultyMode]=useState<DifficultyMode>('COUNT');
  const [difficultyValues,setDifficultyValues]=useState<number[]>([10,10,10,10,10]);
  const [typeMode,setTypeMode]=useState<QuotaMode>('PERCENT');
  const [typeValues,setTypeValues]=useState<QuotaValues>({MCQ_SINGLE:70,MCQ_MULTI:20,ESSAY:10});
  const [rules,setRules]=useState<Item[]>([]);
  const [editingId,setEditingId]=useState<string|null>(null);
  const [notice,setNotice]=useState('');
  const [busy,setBusy]=useState(false);
  const selected=campaigns.find(c=>c.id===campaignId);
  const units:Item[]=selected?.campaign_subjects_campaign_id_rel||[];
  const multi=units.length>1;
  const scopeId=multi&&!shared?campaignSubjectId:null;
  const unit=multi&&!shared?units.find(x=>x.id===scopeId):units[0];
  const scopeName=selected&&unit?`${String(selected.name||'').trim()}${multi?` / ${shared?'Tất cả môn':String(unit.subject_id_relation?.name||unit.subject_id||'').trim()}`:''}`:'';
  // The scope is the default; an explicitly edited name takes precedence.
  const baremName=nameCustomized?name:scopeName;
  const reload=()=>{void api('/selection-rules').then(setRules).catch(e=>setNotice(message(e)))};
  useEffect(()=>{void api('/selection-rules').then(setRules).catch(e=>setNotice(message(e)))},[api]);
  const scoped=rules.filter(r=>r.campaign_id===campaignId && (multi
    ?shared?Boolean(r.subject_allocations):r.campaign_subject_id===scopeId&&!r.subject_allocations
    :r.campaign_subject_id===null));
  const counts=validDifficultyCounts(difficultyMode,difficultyValues,expectedTotal);
  const allocated=counts?.reduce((a,b)=>a+b,0)??0;
  const typeCounts=counts?countTypes(typeMode,typeValues,expectedTotal):null;
  const percentages=units.map(cs=>subjectPercent[cs.id]??0);
  const shareCounts=shared&&multi?subjectPercentToCounts(units,subjectPercent,expectedTotal):null;
  const sharesValid=!shared||Boolean(shareCounts);
  const canSave=Boolean(baremName.trim()&&unit&&counts&&typeCounts&&sharesValid&&!busy);
  const setDifficultyUnit=(mode:DifficultyMode)=>{
    if(mode===difficultyMode)return;
    if(mode==='PERCENT') setDifficultyValues(counts ? counts.map(n=>100*n/expectedTotal) : [0,0,0,0,0]);
    else setDifficultyValues(counts||difficultyValues.map(n=>Math.round(n*expectedTotal/100)));
    setDifficultyMode(mode);
  };
  const setTypeUnit=(mode:QuotaMode)=>{
    if(mode===typeMode)return;
    if(mode==='COUNT')setTypeValues(countTypes('PERCENT',typeValues,expectedTotal)||{MCQ_SINGLE:0,MCQ_MULTI:0,ESSAY:0});
    else if(expectedTotal>0)setTypeValues({MCQ_SINGLE:typeValues.MCQ_SINGLE*100/expectedTotal,
      MCQ_MULTI:typeValues.MCQ_MULTI*100/expectedTotal, ESSAY:typeValues.ESSAY*100/expectedTotal});
    setTypeMode(mode);
  };
  const clearEdit=()=>{
    setEditingId(null);setName('');setNameCustomized(false);setExpectedTotal(50);setDifficultyMode('COUNT');
    setDifficultyValues([10,10,10,10,10]);setTypeMode('PERCENT');
    setTypeValues({MCQ_SINGLE:70,MCQ_MULTI:20,ESSAY:10});
  };
  const startEdit=(rule:Item)=>{
    const rows:Item[]=rule.selection_rule_items_rule_id_rel||[];
    if(rows.some(r=>!Number.isInteger(r.difficulty_level)||r.difficulty_level<1||r.difficulty_level>5)||
       new Set(rows.map(r=>r.difficulty_level)).size!==rows.length||rows.some(r=>r.question_type||r.pool_id||r.knowledge_unit_id)){
      setNotice('Cấu trúc cũ có điều kiện nâng cao không thể biểu diễn đầy đủ trên form này; chưa chỉnh để tránh mất dữ liệu.');return;
    }
    const arr=[1,2,3,4,5].map(d=>Number(rows.find(r=>r.difficulty_level===d)?.quantity||0));
    const n=arr.reduce((a,b)=>a+b,0);
    const isShared=Array.isArray(rule.subject_allocations)&&rule.subject_allocations.length>0;
    const ruleUnits=(campaigns.find(c=>c.id===rule.campaign_id)?.campaign_subjects_campaign_id_rel||[]) as Item[];
    setShared(isShared);
    setSubjectPercent(isShared?Object.fromEntries(rule.subject_allocations.map((a:Item)=>[a.campaignSubjectId,Number(a.count)*100/n])):evenlySplitSubjects(ruleUnits));
    setEditingId(rule.id);setName(String(rule.name||''));setNameCustomized(true);setCampaignId(rule.campaign_id||'');
    setCampaignSubjectId(rule.campaign_subject_id||'');setExpectedTotal(n);setDifficultyValues(arr);setDifficultyMode('COUNT');
    setTypeMode('COUNT');setTypeValues(rule.question_type_counts||{MCQ_SINGLE:n,MCQ_MULTI:0,ESSAY:0});
    setNotice('Đang chỉnh sửa cấu trúc chưa ban hành. Hãy kiểm tra các tỷ lệ, sau đó bấm Lưu thay đổi.');
  };
  const save=async()=>{
    if(!canSave||!counts||!typeCounts)return;
    setBusy(true);setNotice('');
    try{
      const payload={name:baremName.trim(), campaignId,
        shared:multi&&shared,subjectDistribution:multi&&shared?{mode:'PERCENT',values:subjectPercent}:undefined,
        campaignSubjectId:multi&&!shared?unit?.id:undefined,
        expectedTotal, items:counts.map((quantity,i)=>({difficulty:i+1,quantity})).filter(x=>x.quantity>0),
        typeDistribution:{mode:typeMode,values:typeValues}};
      if(editingId)await api(`/selection-rules/${editingId}`,'PATCH',payload);
      else await api('/selection-rules','POST',payload);
      setNotice(editingId?'Đã lưu thay đổi cấu trúc chưa ban hành. Bạn có thể kiểm tra nguồn và ban hành.':'Đã tạo cấu trúc đề chưa ban hành.');
      clearEdit();reload();onChange?.();
    }catch(e){setNotice(message(e));}finally{setBusy(false)}
  };
  const applyRemaining=async(rule:Item)=>{
    if(!window.confirm(`Áp dụng cấu trúc \"${rule.name}\" cho các môn chưa có Barem trong đợt này? Các bản sao chưa được ban hành và có thể sửa riêng.`))return;
    setBusy(true);setNotice('');try{
      const result=await api(`/selection-rules/${rule.id}/apply-remaining`,'POST');
      setNotice(result.notice||`Đã tạo ${result.created?.length||0} cấu trúc chưa ban hành cho các môn còn lại.`);
      reload();onChange?.();
    }catch(e){setNotice(message(e));}finally{setBusy(false)}
  };
  const remove=async(rule:Item)=>{
    if(!window.confirm(`Xóa cấu trúc chưa ban hành "${rule.name}"? Thao tác này không thể hoàn tác.`))return;
    setBusy(true);setNotice('');
    try{
      await api(`/selection-rules/${rule.id}`,'DELETE');
      if(editingId===rule.id)clearEdit();
      setNotice('Đã xóa cấu trúc chưa ban hành.');reload();onChange?.();
    }catch(e){setNotice(message(e));}finally{setBusy(false)}
  };
  return <div className="space-y-4 border-t pt-4">
    <p className="text-sm text-slate-700">Cấu trúc đề gắn với <b>đợt thi</b>; đợt nhiều môn có thể dùng một Barem chung theo % hoặc Barem riêng từng môn. Có thể chỉnh sửa và xóa khi <b>chưa ban hành</b>; cấu trúc đã ban hành chỉ được xem.</p>
    <label className="block text-sm font-semibold">Đợt thi
      <select disabled={Boolean(editingId)||busy} className={`${input} mt-1`} value={campaignId} onChange={e=>{const id=e.target.value;setCampaignId(id);setCampaignSubjectId('');setShared(false);setSubjectPercent(evenlySplitSubjects((campaigns.find(c=>c.id===id)?.campaign_subjects_campaign_id_rel||[]) as Item[]));setName('');setNameCustomized(false)}}>
        <option value="">-- Chọn đợt thi đã tạo --</option>{campaigns.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}
      </select>
    </label>
    {multi&&<label className="flex items-center gap-3 rounded-xl border p-3 text-sm font-semibold">
      <input type="checkbox" disabled={Boolean(editingId)||busy} checked={shared}
        onChange={e=>{setShared(e.target.checked);setName('');setNameCustomized(false);setCampaignSubjectId('');if(e.target.checked)setSubjectPercent(evenlySplitSubjects(units));}}/>
      <span>Phân hết cho các môn — dùng chung một Barem theo tỷ lệ % số câu</span>
    </label>}
    {multi&&shared&&<div className={panel}>
      <h4 className="font-bold">Phân bổ số câu theo môn trong đợt thi</h4>
      {units.map(cs=><label key={cs.id} className="grid grid-cols-[minmax(0,1fr)_110px] gap-2 items-center text-sm">
        <span>{cs.subject_id_relation?.name||cs.subject_id}</span>
        <span className="flex items-center gap-1"><input type="number" className={input} step="0.1" min="0.1" max="100" value={subjectPercent[cs.id]??0}
          onChange={e=>setSubjectPercent(old=>({...old,[cs.id]:Number(e.target.value)}))} disabled={busy}/>%</span>
      </label>)}
      <p className={`text-sm ${sharesValid?'text-emerald-700':'text-rose-700'}`}>
        {sharesValid?'Phân bố hợp lệ':'Tổng tỷ lệ phải bằng 100%; mỗi môn cần ít nhất 1 câu.'}
        {' '}({percentages.reduce((a,b)=>a+b,0).toFixed(1)}%)
      </p>
      {shareCounts&&<p className="text-xs text-emerald-700">Quy đổi: {units.map(cs=>`${cs.subject_id_relation?.name||cs.subject_id}: ${shareCounts[cs.id]} câu`).join(' · ')}</p>}
    </div>}
    {multi&&!shared&&<label className="block text-sm font-semibold">Môn thuộc đợt
      <select disabled={Boolean(editingId)||busy} className={`${input} mt-1`} value={campaignSubjectId} onChange={e=>{setCampaignSubjectId(e.target.value);setName('');setNameCustomized(false)}}>
        <option value="">-- Chọn môn --</option>{units.map(cs=><option value={cs.id} key={cs.id}>{cs.subject_id_relation?.name||cs.subject_id}</option>)}
      </select>
    </label>}
    {unit&&<div className={panel}>
      <p className="text-sm">Phạm vi: <b>{scopeName}</b></p>
      {editingId&&<p className="font-semibold text-blue-700 text-sm">Đang chỉnh sửa cấu trúc chưa ban hành</p>}
      <label htmlFor="selection-rule-name" className="block text-sm font-semibold">Tên Barem</label>
      <input id="selection-rule-name" className={input} placeholder="Tên Barem (có thể sửa)" value={baremName}
        onChange={e=>{setName(e.target.value);setNameCustomized(true)}} />
      <div className="rounded-lg border bg-slate-50 p-3">
        <label className="flex flex-wrap items-center justify-between gap-3 text-sm font-semibold">
          <span>Tổng số câu dự kiến</span>
          <input type="number" min="1" max="100" step="1" className={`${input} !w-28`} value={expectedTotal}
            onChange={e=>setExpectedTotal(Number(e.target.value))} aria-label="Tổng số câu dự kiến" />
        </label>
      </div>
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="font-semibold text-sm">A. Phân bố câu theo độ khó (1–5)</h4>
          <div className="inline-flex border rounded-lg overflow-hidden" role="group" aria-label="Cách nhập phân bố độ khó">
            <button type="button" aria-pressed={difficultyMode==='COUNT'} onClick={()=>setDifficultyUnit('COUNT')} className={`px-3 py-1.5 text-xs ${difficultyMode==='COUNT'?'bg-blue-700 text-white':'bg-white'}`}>Theo số câu</button>
            <button type="button" aria-pressed={difficultyMode==='PERCENT'} onClick={()=>setDifficultyUnit('PERCENT')} className={`px-3 py-1.5 text-xs ${difficultyMode==='PERCENT'?'bg-blue-700 text-white':'bg-white'}`}>Theo %</button>
          </div>
        </div>
        <div className="overflow-x-auto"><table className="w-full min-w-[360px] text-sm"><thead><tr className="text-left border-b"><th className="p-2">Độ khó</th><th className="p-2">Số câu</th><th className="p-2">Tỷ lệ số câu (%)</th></tr></thead>
          <tbody>{[1,2,3,4,5].map((d,i)=><tr key={d} className="border-t">
            <td className="p-2">Mức {d}</td>
            <td className="p-1"><input type="number" min="0" max={expectedTotal} step="1" className={`${input} ${difficultyMode!=='COUNT'?'bg-slate-100':''}`}
              aria-label={`Số câu mức ${d}`} readOnly={difficultyMode!=='COUNT'} value={difficultyMode==='COUNT'?difficultyValues[i]:(counts?.[i]??'')}
              onChange={e=>setDifficultyValues(old=>old.map((v,j)=>j===i?Number(e.target.value):v))}/></td>
            <td className="p-1"><input type="number" min="0" max="100" step="0.1" className={`${input} ${difficultyMode!=='PERCENT'?'bg-slate-100':''}`}
              aria-label={`Tỷ lệ mức ${d} (%)`} readOnly={difficultyMode!=='PERCENT'} value={difficultyMode==='PERCENT'?difficultyValues[i]:(expectedTotal?(difficultyValues[i]*100/expectedTotal).toFixed(1):'0')}
              onChange={e=>setDifficultyValues(old=>old.map((v,j)=>j===i?Number(e.target.value):v))}/></td>
          </tr>)}</tbody></table></div>
        <p className={`text-sm ${counts?'text-emerald-700':'text-rose-700'}`} role="status">
          {counts?`Hợp lệ: ${allocated}/${expectedTotal} câu.`:difficultyMode==='COUNT'
            ?`Tổng số câu theo độ khó phải bằng ${expectedTotal} (hiện ${difficultyValues.reduce((a,b)=>a+b,0)} câu).`
            :`Tổng phần trăm theo độ khó phải bằng 100% (hiện ${difficultyValues.reduce((a,b)=>a+b,0).toFixed(1)}%).`}
        </p>
        {difficultyMode==='PERCENT'&&<p className="text-xs text-slate-500">Tỷ lệ được quy đổi thành số nguyên bằng phương pháp phần dư lớn nhất.</p>}
      </div>
      <div className="border-t pt-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2"><h4 className="font-semibold text-sm">B. Phân bố theo loại câu hỏi</h4>
          <div className="inline-flex border rounded-lg overflow-hidden" role="group" aria-label="Đơn vị cấu trúc loại câu">
            <button type="button" aria-pressed={typeMode==='PERCENT'} className={`px-3 py-1.5 text-sm ${typeMode==='PERCENT'?'bg-blue-700 text-white':'bg-white'}`} onClick={()=>setTypeUnit('PERCENT')}>Theo %</button>
            <button type="button" aria-pressed={typeMode==='COUNT'} className={`px-3 py-1.5 text-sm ${typeMode==='COUNT'?'bg-blue-700 text-white':'bg-white'}`} onClick={()=>setTypeUnit('COUNT')}>Theo số câu</button>
          </div>
        </div>
        <div className="grid gap-2">{questionTypes.map(({id,label})=><label key={id} className="grid grid-cols-[minmax(0,1fr)_110px] sm:grid-cols-[minmax(0,1fr)_130px_110px] gap-2 items-center text-sm">
          <span className="min-w-0">{label} <span className="text-xs text-slate-500">({id})</span></span>
          <input type="number" min="0" max={typeMode==='PERCENT'?100:expectedTotal} step={typeMode==='PERCENT'?'0.1':'1'}
            aria-label={`${label} theo ${typeMode==='PERCENT'?'phần trăm':'số câu'}`} className={input} value={typeValues[id]}
            onChange={e=>setTypeValues(old=>({...old,[id]:Number(e.target.value)}))}/>
          <span className="text-xs text-slate-600 sm:text-right col-span-2 sm:col-span-1">{typeCounts?`${typeCounts[id]} câu (${expectedTotal?(100*typeCounts[id]/expectedTotal).toFixed(1):'0'}%)`:'Chưa hợp lệ'}</span>
        </label>)}</div>
        <p className={`text-sm ${typeCounts?'text-emerald-800':'text-rose-700'}`} role="status">{typeCounts
          ?`Hợp lệ: ${typeCounts.MCQ_SINGLE} MCQ_SINGLE + ${typeCounts.MCQ_MULTI} MCQ_MULTI + ${typeCounts.ESSAY} ESSAY = ${expectedTotal} câu.`
          :`Tổng phân bố loại câu phải bằng ${typeMode==='PERCENT'?'100%':expectedTotal+' câu'} và độ khó phải hợp lệ.`}</p>
      </div>
      <div className="flex flex-wrap gap-2 items-center">
        <button type="button" className={btn} disabled={!canSave} onClick={()=>void save()}>{busy?'Đang xử lý...':editingId?'Lưu thay đổi':'Tạo cấu trúc chưa ban hành'}</button>
        {editingId&&<button type="button" className={`${btn} !bg-slate-600`} disabled={busy} onClick={()=>{clearEdit();setNotice('Đã hủy chỉnh sửa.')}}>Hủy chỉnh sửa</button>}
      </div>
    </div>}
    {!!campaignId&&<div className={panel}><h3 className="font-bold">Cấu trúc đề thuộc phạm vi đã chọn</h3>
      {scoped.map(rule=><div key={rule.id} className="flex flex-wrap justify-between items-center gap-3 border-t pt-3">
        <div className="min-w-0"><b>{rule.name}</b> <span className="text-xs">({rule.status==='DRAFT'?'Chưa ban hành':'Đã ban hành'})</span>
          <p className="text-xs">{rule.selection_rule_items_rule_id_rel?.map((v:Item)=>`Mức ${v.difficulty_level}: ${v.quantity} câu`).join(' • ')}</p>
          <p className="text-xs">Loại: {rule.question_type_counts?questionTypes.map(({id})=>`${id}: ${rule.question_type_counts[id]||0}`).join(' · '):'Chưa giới hạn (barem cũ)'}</p>
          {Array.isArray(rule.subject_allocations)&&<p className="text-xs text-blue-700">Barem chung: {rule.subject_allocations.map((a:Item)=>{
            const cs=units.find(u=>u.id===a.campaignSubjectId);return `${cs?.subject_id_relation?.name||a.campaignSubjectId}: ${a.count} câu`;
          }).join(' · ')}</p>}
        </div>
        <div className="flex flex-wrap gap-2">
          {multi&&!rule.subject_allocations&&<button type="button" className={`${btn} !bg-indigo-700`} disabled={busy}
            onClick={()=>void applyRemaining(rule)}>Áp dụng Barem cho các môn khác còn trong đợt thi</button>}
          {rule.status==='DRAFT'&&<>
          <button type="button" className={`${btn} !bg-slate-700`} disabled={busy} onClick={()=>startEdit(rule)}>Chỉnh sửa</button>
          <button type="button" className={`${btn} !bg-rose-700`} disabled={busy} onClick={()=>void remove(rule)}>Xóa</button>
          <button type="button" className={btn} disabled={busy} onClick={()=>{setBusy(true);setNotice('');void api(`/selection-rules/${rule.id}/publish`,'POST')
            .then(()=>{setNotice('Đã ban hành cấu trúc đề.');reload();onChange?.()}).catch(e=>setNotice(message(e))).finally(()=>setBusy(false))}}>Ban hành</button>
          </>}
        </div>
      </div>)}
      {!scoped.length&&<p className="text-sm text-slate-500">Chưa có cấu trúc đề trong phạm vi này.</p>}
    </div>}
    {notice&&<p role="status" className="text-sm text-blue-800 whitespace-pre-wrap">{notice}</p>}
  </div>;
}

export function AccountsPanel({api,isAdmin=false}: {api:Fetcher; isAdmin?:boolean}) {
  const [accounts,setAccounts]=useState<Item[]>([]);
  const [accountQuery,setAccountQuery]=useState('');
  const [accountStatus,setAccountStatus]=useState('ALL');
  const [accountSort,setAccountSort]=useState('name');
  const [accountPage,setAccountPage]=useState(0);
  const [accountPageSize,setAccountPageSize]=useState(10);
  const [choices,setChoices]=useState<Record<string,string[]>>({});
  const [error,setError]=useState('');
  const [notice,setNotice]=useState('');
  const [creating,setCreating]=useState(false);
  const [form,setForm]=useState({email:'',fullName:'',role:'SV',phone:'',studentCode:'',className:'DEMO01'});
  const [editing,setEditing]=useState<string|null>(null);
  const [editingForm,setEditingForm]=useState({email:'',fullName:'',phone:''});
  const saveEdit=async()=>{if(!editing)return;setError('');setNotice('');try{
    await api(`/accounts/${editing}`,'PATCH',editingForm);
    setEditing(null);setNotice('Đã cập nhật tài khoản.');reload();
  }catch(e){setError(message(e));}};
  const disable=async(a:Item)=>{if(!window.confirm(`Khóa tài khoản ${a.email||a.username}? Tài khoản không thể đăng nhập nhưng lịch sử thi được giữ.`))return;
    setError('');try{await api(`/accounts/${a.id}`,'DELETE');setNotice('Đã khóa tài khoản, lưu hồ sơ bài thi.');reload()}catch(e){setError(message(e));}};
  const enable=async(a:Item)=>{setError('');try{await api(`/accounts/${a.id}/enable`,'POST');setNotice('Đã mở lại tài khoản.');reload()}catch(e){setError(message(e));}};
  const reload=()=>{void api('/accounts').then((rows:Item[])=>{setAccounts(rows);setChoices(Object.fromEntries(rows.map(a=>[a.id,(a.user_roles_user_id_rel||[]).map((r:Item)=>r.role_id_relation.code)])))}).catch(e=>setError(message(e)))};
  useEffect(reload,[api]);
  const ordinary=isAdmin?['SV','GT','GV','QLD','TK','KT','ADM']:['SV','GT','GV','QLD','TK'];
  const createDemo = async () => {
    setError('');setNotice('');setCreating(true);
    try {
      const created = await api('/accounts/demo','POST',form);
      setNotice(`${created.notice}${created.studentCode?` MSSV: ${created.studentCode}.`:''}`);
      setForm({email:'',fullName:'',role:'SV',phone:'',studentCode:'',className:'DEMO01'});
      reload();
    } catch(e) { setError(message(e)); } finally { setCreating(false); }
  };
  const visibleAccounts=accounts.filter(a=>{
    const text=[a.full_name,a.username,a.email,a.phone,...(a.user_roles_user_id_rel||[]).map((r:Item)=>r.role_id_relation.code)].join(' ').toLocaleLowerCase('vi-VN');
    return (accountStatus==='ALL'||a.status===accountStatus) && text.includes(accountQuery.trim().toLocaleLowerCase('vi-VN'));
  }).sort((a,b)=>accountSort==='email'?String(a.email||a.username).localeCompare(String(b.email||b.username),'vi'):
    accountSort==='status'?String(a.status).localeCompare(String(b.status)):
    String(a.full_name||'').localeCompare(String(b.full_name||''),'vi'));
  const accountPages=Math.max(1,Math.ceil(visibleAccounts.length/accountPageSize));
  const listedAccounts=visibleAccounts.slice(accountPage*accountPageSize,(accountPage+1)*accountPageSize);
  return <div className="space-y-5">
    <div className={panel}>
      <h2 className="text-xl font-bold">{isAdmin?'Quản lý tài khoản — Admin':'Quản lý tài khoản — Khảo thí'}</h2>
      <div className="border rounded-xl bg-slate-50 p-4 space-y-3">
        <h3 className="font-semibold">Tạo tài khoản demo mới</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="text-sm space-y-1">Email <input className={input} type="email" placeholder="demo@email.com" value={form.email} onChange={e=>setForm(v=>({...v,email:e.target.value}))}/></label>
          <label className="text-sm space-y-1">Họ và tên <input className={input} placeholder="Nguyễn Văn A" value={form.fullName} onChange={e=>setForm(v=>({...v,fullName:e.target.value}))}/></label>
          <label className="text-sm space-y-1">Vai trò <select className={input} value={form.role} onChange={e=>setForm(v=>({...v,role:e.target.value}))}>{ordinary.map(code=><option key={code} value={code}>{code}</option>)}</select></label>
          <label className="text-sm space-y-1">Số điện thoại (không bắt buộc) <input className={input} type="tel" placeholder="0900000000" value={form.phone} onChange={e=>setForm(v=>({...v,phone:e.target.value}))}/></label>
          {form.role==='SV'&&<>
            <label className="text-sm space-y-1">MSSV (để trống sẽ tự tạo) <input className={input} value={form.studentCode} onChange={e=>setForm(v=>({...v,studentCode:e.target.value}))}/></label>
            <label className="text-sm space-y-1">Lớp demo <input className={input} value={form.className} onChange={e=>setForm(v=>({...v,className:e.target.value}))}/></label>
          </>}
        </div>
        <p className="text-xs text-amber-700">Mật khẩu mặc định của tài khoản vừa tạo: <b>password</b>. Chức năng này chỉ khả dụng trong môi trường development/demo, không dùng cho production.</p>
        <button type="button" className={btn} disabled={creating||!form.email.trim()||!form.fullName.trim()} onClick={createDemo}>{creating?'Đang tạo...':'Tạo tài khoản demo'}</button>
      </div>
      {error&&<p role="alert" className="text-rose-700 text-sm">{error}</p>}
      {notice&&<p role="status" className="text-emerald-800 text-sm">{notice}</p>}
      <div className="flex flex-wrap justify-between items-center gap-2"><h3 className="font-semibold">Danh sách tài khoản ({visibleAccounts.length})</h3><RefreshAction onClick={reload}/></div>
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
        <input className={`${input} col-span-2`} aria-label="Tìm tài khoản" placeholder="Tên, email, mã vai trò…" value={accountQuery} onChange={e=>{setAccountQuery(e.target.value);setAccountPage(0)}} />
        <select className={input} aria-label="Lọc trạng thái tài khoản" value={accountStatus} onChange={e=>{setAccountStatus(e.target.value);setAccountPage(0)}}><option value="ALL">Mọi trạng thái</option><option value="ACTIVE">Đang hoạt động</option><option value="LOCKED">Đã khóa</option></select>
        <select className={input} aria-label="Sắp xếp tài khoản" value={accountSort} onChange={e=>setAccountSort(e.target.value)}><option value="name">Theo tên</option><option value="email">Theo email</option><option value="status">Theo trạng thái</option></select>
      </div>
      <div className="overflow-x-auto border rounded-xl"><table className="w-full min-w-[800px] text-sm text-left">
        <thead className="bg-slate-50"><tr><th className="p-3">Họ và tên / Email</th><th className="p-3">Trạng thái</th><th className="p-3">Vai trò</th><th className="p-3">Thao tác</th></tr></thead>
        <tbody>{listedAccounts.map(a=>{const privileged=a.user_roles_user_id_rel?.some((r:Item)=>['KT','ADM'].includes(r.role_id_relation.code));return <tr key={a.id} className="border-t align-top">
          <td className="p-3"><b>{a.full_name||'—'}</b><p className="text-xs text-slate-500 break-all">{a.email||a.username}</p></td>
          <td className="p-3"><span className={`rounded-lg px-2 py-1 text-xs font-medium ${a.status==='ACTIVE'?'bg-emerald-50 text-emerald-800':'bg-slate-100 text-slate-700'}`}>{a.status}</span></td>
          <td className="p-3"><div className="flex flex-wrap gap-x-3 gap-y-2">{ordinary.map(code=><label key={code} className="text-xs flex items-center gap-1 whitespace-nowrap"><input type="checkbox" disabled={privileged&&!isAdmin} checked={(choices[a.id]||[]).includes(code)} onChange={e=>setChoices(old=>({...old,[a.id]:e.target.checked?[...(old[a.id]||[]),code]:(old[a.id]||[]).filter(x=>x!==code)}))}/>{code}</label>)}</div></td>
          <td className="p-3">{(!privileged||isAdmin)?<div className="flex flex-wrap gap-2">
            <button type="button" className={btn} onClick={()=>{setError('');void api(`/accounts/${a.id}/roles`,'PATCH',{roles:choices[a.id]}).then(()=>{setNotice('Đã cập nhật quyền và ghi audit.');reload()}).catch(e=>setError(message(e)))}}>Lưu quyền</button>
            <button type="button" className={`${btn} !bg-slate-600`} onClick={()=>{setEditing(editing===a.id?null:a.id);setEditingForm({email:a.email||'',fullName:a.full_name||'',phone:a.phone||''})}}>Sửa</button>
            <button type="button" className={`${btn} !bg-rose-700`} disabled={a.status==='LOCKED'} onClick={()=>void disable(a)}>Khóa</button>
            {a.status==='LOCKED'&&<button type="button" className={btn} onClick={()=>void enable(a)}>Mở lại</button>}
          </div>:<span className="text-xs text-slate-600">Chỉ Admin được thao tác</span>}
          {editing===a.id&&<div className="mt-3 rounded-lg border p-3 bg-slate-50 space-y-2">
            <label className="block text-xs">Email<input type="email" className={input} value={editingForm.email} onChange={e=>setEditingForm(x=>({...x,email:e.target.value}))}/></label>
            <label className="block text-xs">Họ tên<input className={input} value={editingForm.fullName} onChange={e=>setEditingForm(x=>({...x,fullName:e.target.value}))}/></label>
            <label className="block text-xs">Số điện thoại<input className={input} value={editingForm.phone} onChange={e=>setEditingForm(x=>({...x,phone:e.target.value}))}/></label>
            <div className="flex gap-2"><button className={btn} onClick={()=>void saveEdit()}>Lưu</button><button className={`${btn} !bg-slate-500`} onClick={()=>setEditing(null)}>Hủy</button></div>
          </div>}
          </td></tr>})}</tbody>
        </table></div>
      {!listedAccounts.length&&<p className="text-sm text-slate-500">Không có tài khoản phù hợp bộ lọc.</p>}
      <div className="flex flex-wrap justify-between items-center gap-2 text-xs">
        <label>Số dòng <select className="border rounded-lg p-1" value={accountPageSize} onChange={e=>{setAccountPageSize(Number(e.target.value));setAccountPage(0)}}>{[10,20,50,100].map(n=><option key={n} value={n}>{n}</option>)}</select></label>
        <div className="flex gap-2 items-center"><button className="border rounded-lg px-3 py-2" disabled={accountPage===0} onClick={()=>setAccountPage(p=>p-1)}>Trước</button><span>Trang {Math.min(accountPage+1,accountPages)}/{accountPages}</span><button className="border rounded-lg px-3 py-2" disabled={accountPage+1>=accountPages} onClick={()=>setAccountPage(p=>p+1)}>Sau</button></div>
      </div>
    </div>
  </div>;
}

// Filter only the loaded campaign's candidates; no global cross-campaign merge.
const gradingText = (value: unknown) => String(value ?? '').normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase();

export function GradingAdminPanel({api}: {api:Fetcher}) {
  const [data,setData]=useState<Item>({campaigns:[],attempts:[],graders:[]});
  const [campaignId,setCampaignId]=useState('');
  const [selected,setSelected]=useState<Record<string,string[]>>({});
  const [notice,setNotice]=useState('');
  const [working,setWorking]=useState(false);
  const [loading,setLoading]=useState(true);
  const [limit,setLimit]=useState('0');
  const [showStudents,setShowStudents]=useState(true);
  const [auditAttemptId,setAuditAttemptId]=useState('');
  const [expanded,setExpanded]=useState<Record<string,boolean>>({});
  const [query,setQuery]=useState('');
  const [statusFilter,setStatusFilter]=useState('ALL');
  const [sort,setSort]=useState('NAME_ASC');
  const [page,setPage]=useState(1);
  const [pageSize,setPageSize]=useState(20);
  const fetchCandidates=useCallback(async(id:string,signal?:{cancelled:boolean})=>{
    const url=`/grading/candidates${id?`?campaignId=${encodeURIComponent(id)}`:''}`;
    const result=await api(url);
    if(!signal?.cancelled)setData(result);
  },[api]);
  const reload=()=>{void fetchCandidates(campaignId).catch(e=>setNotice(message(e)))};
  useEffect(()=>{
    const signal={cancelled:false};
    const timer=window.setTimeout(()=>{
      setLoading(true);
      setData(old=>({...old,attempts:[],graders:[]}));
      void fetchCandidates(campaignId,signal)
        .catch(e=>{if(!signal.cancelled)setNotice(message(e))})
        .finally(()=>{if(!signal.cancelled)setLoading(false)});
    },0);
    return()=>{signal.cancelled=true;window.clearTimeout(timer)};
  },[fetchCandidates,campaignId]);
  const attempts:Item[]=data.attempts||[];
  const pending=attempts.filter(a=>!a.assigned);
  const graders:Item[]=data.graders||[];
  const recommended=graders.length>=2?Math.ceil(pending.length*2/graders.length):0;
  const normalizedQuery=gradingText(query).trim();
  const filtered=attempts.filter(a=>{
    if(normalizedQuery&&!gradingText(`${a.student} ${a.studentCode||''}`).includes(normalizedQuery))return false;
    if(statusFilter==='PENDING')return !a.assigned;
    if(statusFilter==='ASSIGNED')return !!a.assigned;
    if(statusFilter==='REVIEW')return a.review?.status==='NEED_REGRADE';
    return true;
  }).sort((a,b)=>{
    const cmp=String(a.student||'').localeCompare(String(b.student||''),'vi');
    return sort==='NAME_DESC'?-cmp:sort==='PENDING_FIRST'?Number(a.assigned)-Number(b.assigned)||cmp:cmp;
  });
  const pageCount=Math.max(1,Math.ceil(filtered.length/pageSize));
  const safePage=Math.min(page,pageCount);
  const visible=filtered.slice((safePage-1)*pageSize,safePage*pageSize);
  const autoAssign=async()=>{
    if(working||!campaignId||!pending.length)return;
    const name=(data.campaigns||[]).find((c:Item)=>c.id===campaignId)?.name||campaignId;
    if(!confirm(`Tự phân ${pending.length} bài thuộc đợt "${name}" cho hai giảng viên/bài? Các phân công hiện tại được giữ nguyên.`))return;
    setWorking(true);
    try{
      const result=await api('/grading/auto-assign','POST',{campaignId,maxPerGrader:Number(limit)});
      setNotice(`Đợt ${name}: Đã phân ${result.assignedAttempts} bài, tương ứng ${result.totalGradingSlots} lượt chấm.`);
      reload();
    }catch(e){setNotice(message(e))}finally{setWorking(false)}
  };
  return <div className={panel}>
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h2 className="text-xl font-bold tracking-tight text-slate-900">Phân chấm tự luận</h2>
      <RefreshAction loading={loading} disabled={working} onClick={() => {
        setLoading(true);
        void fetchCandidates(campaignId).catch(e => setNotice(message(e))).finally(() => setLoading(false));
      }}/>
    </div>
    <label className="block text-sm font-semibold">Đợt thi cần phân chấm
      <select aria-label="Chọn đợt thi phân chấm" className={`${input} mt-2`} disabled={working} value={campaignId} onChange={e=>{
        setLoading(true);setData(old=>({...old,attempts:[],graders:[]}));setCampaignId(e.target.value);setSelected({});setExpanded({});setPage(1);setQuery('');setStatusFilter('ALL');setNotice('');
      }}>
        <option value="">-- Chọn một đợt thi --</option>
        {(data.campaigns||[]).map((c:Item)=><option key={c.id} value={c.id}>{c.name} ({c.code})</option>)}
      </select>
    </label>

    {campaignId&&<>
      <div className="grid sm:grid-cols-3 gap-3">
        <MetricTile label="Bài chưa phân" value={loading?'…':pending.length}/>
        <MetricTile label="Giảng viên hợp lệ" value={loading?'…':graders.length}/>
        <MetricTile label="Lượt chấm/GV dự kiến" value={loading?'…':recommended}/>
      </div>
      <div className="grid gap-3 rounded-xl border border-slate-200 bg-slate-50/50 p-4 sm:grid-cols-[minmax(0,1fr)_200px_auto] sm:items-end">
        <h3 className="font-semibold text-sm">Tự động phân chấm</h3>
        <label className="text-xs font-medium">Giới hạn lượt chấm/GV trong đợt (0 = không giới hạn)
          <input className={`${input} mt-1`} type="number" min="0" step="1" max="10000" value={limit} onChange={e=>setLimit(e.target.value)}/>
        </label>
        <button className={btn} disabled={working||loading||!pending.length||graders.length<2||!Number.isInteger(Number(limit))||Number(limit)<0} onClick={()=>void autoAssign()}>{working?'Đang phân...':'Tự phân 2 GV/bài'}</button>
      </div>
      <div className="overflow-x-auto rounded-xl border border-slate-200"><table className="w-full text-sm text-left"><thead className="bg-slate-50"><tr><th className="p-2">Giảng viên</th><th className="p-2">Đã phân trong đợt</th><th className="p-2">Chưa chốt</th></tr></thead><tbody>{graders.map((g:Item)=><tr className="border-t" key={g.id}><td className="p-2">{g.user_id_relation?.full_name} <span className="text-xs text-slate-500">{g.user_id_relation?.email}</span></td><td className="p-2 font-medium">{g.assignedCount}</td><td className="p-2">{g.pendingCount}</td></tr>)}</tbody></table></div>
      <section className="space-y-3 rounded-xl border border-slate-200 p-3 sm:p-4">
        <button type="button" className="flex w-full justify-between items-center gap-3 text-left" aria-expanded={showStudents} onClick={()=>setShowStudents(v=>!v)}>
          <span className="font-bold">Danh sách sinh viên / bài tự luận <span className="text-sm font-normal text-slate-500">({attempts.length} bài hợp lệ)</span></span>
          <span className="text-sm text-blue-700 font-semibold">{showStudents?'Thu gọn ▲':'Mở rộng ▼'}</span>
        </button>
        {showStudents&&<>
          <div className="grid sm:grid-cols-[minmax(180px,1fr)_180px_180px_100px] gap-2">
            <input type="search" aria-label="Tìm sinh viên" placeholder="Tìm tên hoặc mã sinh viên..." className={input} value={query} onChange={e=>{setQuery(e.target.value);setPage(1)}} />
            <select className={input} aria-label="Lọc bài phân chấm" value={statusFilter} onChange={e=>{setStatusFilter(e.target.value);setPage(1)}}>
              <option value="ALL">Tất cả bài hợp lệ</option><option value="PENDING">Chưa phân</option><option value="ASSIGNED">Đã phân</option><option value="REVIEW">Cần chấm lại</option>
            </select>
            <select className={input} aria-label="Sắp xếp sinh viên" value={sort} onChange={e=>{setSort(e.target.value);setPage(1)}}>
              <option value="NAME_ASC">Tên A → Z</option><option value="NAME_DESC">Tên Z → A</option><option value="PENDING_FIRST">Chưa phân trước</option>
            </select>
            <select className={input} aria-label="Số sinh viên mỗi trang" value={pageSize} onChange={e=>{setPageSize(Number(e.target.value));setPage(1)}}>
              <option value={10}>10 / trang</option><option value={20}>20 / trang</option><option value={50}>50 / trang</option><option value={100}>100 / trang</option>
            </select>
          </div>
          <div className="text-xs text-slate-500">{visible.length} / {filtered.length} bài</div>
          <div className="space-y-2">
            {visible.map((a:Item)=>{
              const isOpen=!!expanded[a.id];
              return <div className="rounded-xl border" key={a.id}>
                <button type="button" aria-expanded={isOpen} onClick={()=>setExpanded(old=>({...old,[a.id]:!old[a.id]}))} className="w-full text-left px-3 py-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold text-sm">{a.student} <span className="font-normal text-slate-500">{a.studentCode?`· ${a.studentCode}`:''}</span></span>
                  <span className="flex gap-2 items-center text-xs">
                    {a.review?.status==='NEED_REGRADE'&&<span className="rounded-md bg-red-50 text-red-800 px-2 py-1 font-semibold">⚠ Cần chấm lại · chênh {a.review.gap} điểm</span>}
                    <span className={a.assigned?'text-slate-600':'font-semibold text-amber-700'}>{a.assigned?'Đã phân chấm':'Chưa phân'}</span>
                    <span className="text-blue-700">{isOpen?'▲':'▼'}</span>
                  </span>
                </button>
                {isOpen&&<div className="border-t p-3 space-y-2">
                  {a.review?.status==='ACCEPTED'&&<p className="text-xs text-emerald-700">✓ Đã đối soát — chênh {a.review.gap} điểm</p>}
                  {a.assigned && <button type="button" className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-700" onClick={()=>setAuditAttemptId(a.id)}>Xem chi tiết chấm từng câu / lượt</button>}
                  {a.assigned&&<p className="text-xs text-slate-600">{(a.assignments||[]).map((ass:Item)=>`${graders.find((g:Item)=>g.id===ass.graderId)?.user_id_relation?.full_name||ass.graderId}: ${ass.status==='LOCKED'?'Đã chốt':'Chưa chốt'} (lượt ${ass.round})`).join(' · ')}</p>}
                  {!a.assigned&&<div className="flex gap-2 flex-wrap items-center">{[0,1].map(i=><select key={i} aria-label={`Giảng viên ${i+1}`} className={`${input} max-w-72`} value={selected[a.id]?.[i]||''} onChange={e=>setSelected(old=>({...old,[a.id]:[0,1].map(j=>j===i?e.target.value:(old[a.id]?.[j]||''))}))}>
                    <option value="">-- GV chấm {i+1} --</option>{graders.filter((g:Item)=>!g.classIds?.includes(a.classId)).map((g:Item)=><option key={g.id} value={g.id}>{g.user_id_relation?.full_name} ({g.assignedCount} lượt trong đợt)</option>)}
                  </select>)}
                  <button className={btn} disabled={working||loading||!selected[a.id]?.[0]||!selected[a.id]?.[1]||selected[a.id]?.[0]===selected[a.id]?.[1]} onClick={()=>{
                    setWorking(true);void api(`/grading/assign/${a.id}`,'POST',{campaignId,graderIds:selected[a.id]}).then(()=>{setNotice('Đã phân hai giảng viên trong đợt đang chọn');reload()}).catch(e=>setNotice(message(e))).finally(()=>setWorking(false))
                  }}>Phân chấm thủ công</button></div>}
                </div>}
              </div>;
            })}
          </div>
          {!filtered.length&&<p className="text-sm text-slate-500">{loading?'Đang tải danh sách...':'Không có bài tự luận hợp lệ với bộ lọc hiện tại.'}</p>}
          {pageCount>1&&<div className="flex flex-wrap justify-end items-center gap-3 text-sm"><button type="button" className="border rounded-lg px-3 py-2 disabled:opacity-40" disabled={safePage<=1} onClick={()=>setPage(p=>Math.max(1,p-1))}>Trang trước</button><span>Trang {safePage}/{pageCount}</span><button type="button" className="border rounded-lg px-3 py-2 disabled:opacity-40" disabled={safePage>=pageCount} onClick={()=>setPage(p=>Math.min(pageCount,p+1))}>Trang sau</button></div>}
        </>}
      </section>
    </>}
    {notice&&<p role="status" className="rounded-lg bg-blue-50 text-blue-900 p-3 text-sm">{notice}</p>}
    {auditAttemptId && <GradingAuditModal key={auditAttemptId} api={api} attemptId={auditAttemptId} onClose={()=>setAuditAttemptId('')} />}
  </div>;
}

export function GradingWorkspace({api}: {api:Fetcher}) {
  const [rows,setRows]=useState<Item[]>([]);
  const [selectedId,setSelectedId]=useState('');
  const [values,setValues]=useState<Record<string,{score:string;comment:string}>>({});
  const [notice,setNotice]=useState('');
  const [working,setWorking]=useState(false);
  const [listOpen,setListOpen]=useState(true);
  const [studentSearch,setStudentSearch]=useState('');
  const [roundFilter,setRoundFilter]=useState('ALL');
  const reload=()=>{void api('/grading/mine').then((all:Item[])=>setRows(all)).catch(e=>setNotice(message(e)))};
  useEffect(()=>{void api('/grading/mine').then((all:Item[])=>setRows(all)).catch(e=>setNotice(message(e)))},[api]);
  const active=rows.filter(a=>a.status!=='LOCKED');
  const visibleActive=active.filter(a=>{
    if(studentSearch.trim() && !gradingText(a.student).includes(gradingText(studentSearch.trim())))return false;
    return roundFilter==='ALL'||(roundFilter==='REGRADE'?a.round>1:a.round===1);
  });
  const selected=active.find(a=>a.id===selectedId) || active[0];
  const grades:Item[]=selected?.questions||[];
  const getScore=(q:Item)=>values[`${selected?.id}:${q.answerId}`]?.score??(q.myGrade==null?'':String(q.myGrade));
  const getComment=(q:Item)=>values[`${selected?.id}:${q.answerId}`]?.comment??'';
  const completed=grades.length>0&&grades.every(q=>{
    const score=getScore(q); const n=Number(score);
    return score!==''&&q.answerId&&Number.isFinite(n)&&n>=0&&n<=Number(q.maxScore)&&Math.abs(n*4-Math.round(n*4))<1e-8;
  });
  const total=grades.reduce((sum,q)=>sum+Number(getScore(q)||0),0);
  const finish=async()=>{
    if(!selected||!completed||working)return;
    if(!confirm(`Chốt tổng ${total} điểm cho ${selected.student}? Sau khi chốt, không thể sửa lượt chấm này.`))return;
    setWorking(true);
    try {
      const result=await api(`/grading/${selected.id}/finish`,'POST',{grades:grades.map(q=>({answerId:q.answerId,score:Number(getScore(q)),comment:getComment(q)}))});
      const explanation=result.status==='NEED_REGRADE'?'⚠ Điểm hai GV chênh quá 1. Hệ thống tạo lượt chấm lại.':
        result.status==='WAITING_FOR_OTHER_GRADER'?'Đã chốt. Đang chờ giảng viên thứ hai.':
        result.status==='ACCEPTED'?'✓ Hai lượt chấm đã được đối soát và chấp nhận.':'Đã chốt lượt chấm.';
      setNotice(explanation);setSelectedId('');reload();
    }catch(e){setNotice(message(e))}finally{setWorking(false)}
  };
  return <div className="space-y-4">
    <h2 className="font-bold text-xl">Chấm tự luận được phân công</h2>
    {notice&&<div role="status" className={`rounded-xl p-3 text-sm ${notice.includes('⚠')?'border border-red-300 bg-red-50 text-red-900':'bg-blue-50 text-blue-900'}`}>{notice}</div>}
    <div className="grid grid-cols-1 lg:grid-cols-[minmax(220px,3fr)_minmax(0,7fr)] gap-4 items-start">
      <aside className="rounded-2xl border bg-white p-3 min-w-0 space-y-3 lg:sticky lg:top-4">
        <button type="button" className="w-full flex flex-wrap items-center justify-between gap-2 text-left" aria-expanded={listOpen} onClick={()=>setListOpen(v=>!v)}>
          <span className="font-semibold">Danh sách sinh viên <span className="text-xs font-normal text-slate-500">({active.length} cần chấm)</span></span>
          <span className="text-sm font-semibold text-blue-700">{listOpen?'Thu gọn ▲':'Mở rộng ▼'}</span>
        </button>
        {listOpen&&<>
          <input type="search" aria-label="Tìm sinh viên được phân chấm" className={input} placeholder="Tìm tên sinh viên..." value={studentSearch} onChange={e=>setStudentSearch(e.target.value)}/>
          <select aria-label="Lọc lượt chấm" className={input} value={roundFilter} onChange={e=>setRoundFilter(e.target.value)}>
            <option value="ALL">Tất cả lượt cần chấm</option><option value="FIRST">Chấm lần đầu</option><option value="REGRADE">Chấm lại</option>
          </select>
          <p className="text-xs text-slate-500">Hiển thị {visibleActive.length}/{active.length} lượt cần chấm</p>
          <div className="max-h-[58vh] overflow-y-auto space-y-2">{visibleActive.map(a=><button type="button" key={a.id} onClick={()=>setSelectedId(a.id)} className={`w-full text-left border p-3 rounded-xl text-sm ${selected?.id===a.id?'border-blue-500 bg-blue-50':'border-slate-200 hover:bg-slate-50'}`}>
            <b>{a.student}</b><div className="text-xs text-slate-500 mt-1">Lượt chấm {a.round} · {a.status==='IN_PROGRESS'?'Đang chấm':'Chưa chấm'}</div>
            {a.round>1&&<span className="text-xs font-semibold text-red-700">⚠ Chấm lại do chênh lệch &gt; 1 điểm</span>}
          </button>)}</div>
          {!visibleActive.length&&<p className="text-sm text-slate-500">Không có sinh viên phù hợp bộ lọc.</p>}
          {!active.length&&<p className="text-sm text-emerald-700">Không còn bài nào cần chấm. <RefreshAction onClick={reload}/></p>}
          <p className="text-xs text-slate-500">Đã chốt: {rows.filter(a=>a.status==='LOCKED').length}. Bài đã chốt tự đóng khỏi danh sách trên.</p>
        </>}
      </aside>
      <main className="rounded-2xl border bg-white p-4 md:p-6 min-w-0 space-y-4">
        {!selected?<p className="text-slate-500">Chưa có bài tự luận cần chấm.</p>:<>
          <div className="flex flex-wrap items-center justify-between gap-3"><div><h3 className="font-bold text-lg">{selected.student}</h3><p className="text-sm text-slate-500">Lượt {selected.round} · {grades.length} câu tự luận</p></div><div className="font-bold">{total} điểm tạm tính</div></div>
          {selected.round>1&&<div className="rounded-xl border border-amber-400 bg-amber-50 p-3 text-amber-900 text-sm font-medium">⚠ Đây là lượt chấm lại. Tổng điểm của hai GV ở vòng trước chênh nhau hơn 1. Hãy chấm độc lập toàn bộ câu.</div>}
          {grades.map((q:Item,index:number)=><div key={q.answerId||index} className="rounded-xl border p-4 space-y-3">
            <div className="flex justify-between gap-3 text-sm font-semibold"><span>Câu {index+1}</span><span>Tối đa {q.maxScore} điểm</span></div>
            <div className="font-medium"><MathText text={q.content}/></div>
            <div className="rounded-lg bg-slate-50 border p-3 text-sm whitespace-pre-wrap break-words"><MathText text={q.response||'(Sinh viên không trả lời)'}/></div>
            <div className="grid sm:grid-cols-[minmax(125px,170px)_1fr] gap-3 items-end">
              <label className="text-sm font-semibold">Điểm (bước 0,25)<input className={`${input} mt-1`} type="number" min="0" max={q.maxScore} step="0.25" value={getScore(q)} onChange={e=>setValues(old=>({...old,[`${selected.id}:${q.answerId}`]:{score:e.target.value,comment:getComment(q)}}))}/></label>
              <label className="text-sm font-semibold">Nhận xét (không bắt buộc)<textarea className={`${input} mt-1`} rows={2} value={getComment(q)} onChange={e=>setValues(old=>({...old,[`${selected.id}:${q.answerId}`]:{score:getScore(q),comment:e.target.value}}))}/></label>
            </div>
          </div>)}
          <div className="flex flex-wrap justify-end items-center gap-3 border-t pt-4"><span className="text-sm text-slate-500">{grades.filter(q=>getScore(q)!=='').length}/{grades.length} câu đã nhập điểm</span><button className={btn} disabled={!completed||working} onClick={()=>void finish()}>{working?'Đang chốt...':'Chốt toàn bộ bài và đóng'}</button></div>
        </>}
      </main>
    </div>
    {selected && <GradingIssueReport api={api} assignmentId={selected.id} floating />}
  </div>;
}

export function RoomEventPanel({api,roomId,students,initialRegistrationId,onSaved}: {api:Fetcher; roomId:string; students:Item[]; initialRegistrationId?:string; onSaved?:()=>void}) {
 const [registrationId,setRegistrationId]=useState(initialRegistrationId||'');
 const [kind,setKind]=useState('NOTE');
 const [note,setNote]=useState('');
 const [notice,setNotice]=useState('');
 const [pending,setPending]=useState(false);
 const [categories,setCategories]=useState<Item[]>([]);
 const [categoryId,setCategoryId]=useState('');
 const [attachment,setAttachment]=useState<IncidentFile|null>(null);
 const [readingFile,setReadingFile]=useState(false);
 useEffect(()=>{let alive=true;void api('/incident-categories').then((list:Item[])=>{if(alive)setCategories(list.filter(c=>c.status==='ACTIVE'));}).catch(()=>{if(alive)setCategories([])});return()=>{alive=false};},[api]);
 const selectedStudent=students.find(s=>s.registrationId===registrationId);
 const save=async()=>{
   if(!registrationId || !note.trim() || pending || readingFile)return;
   if(kind==='EXPEL'&&!confirm('Đình chỉ sẽ khóa bài thi của thí sinh. Xác nhận?'))return;
   setPending(true);
   try {
     await api(`/rooms/${roomId}/events`,'POST',{registrationId,type:kind,note, ...(kind==='INCIDENT'&&categoryId?{categoryId}:{}), ...(attachment?{attachment}:{})});
     setNotice('Đã lưu sự kiện; Khảo thí có thể xem trong mục Quản lý sự cố.');
     setNote(''); setAttachment(null);
     onSaved?.();
   } catch(e) {setNotice(message(e));} finally {setPending(false);}
 };
 return <div className="space-y-4">
   <h3 className="font-bold">Ghi nhận sự cố</h3>
   {initialRegistrationId ? <div className="rounded-xl bg-slate-50 border p-3 text-sm"><b>{selectedStudent?.studentCode}</b> — {selectedStudent?.name}</div> :
     <select aria-label="Chọn thí sinh" className={input} value={registrationId} onChange={e=>setRegistrationId(e.target.value)}><option value="">-- Chọn thí sinh --</option>{students.map(s=><option value={s.registrationId} key={s.registrationId}>{s.studentCode} — {s.name}</option>)}</select>}
   <label className="block text-sm font-semibold">Hành động
     <select className={`${input} mt-1`} value={kind} onChange={e=>setKind(e.target.value)}><option value="NOTE">Ghi chú</option><option value="INCIDENT">Báo sự cố</option><option value="CHEATING">Nghi ngờ gian lận</option><option value="EXPEL">Đình chỉ làm bài</option></select>
   </label>
   {kind==='INCIDENT' && <label className="block text-sm font-semibold">Danh mục sự cố
     <select className={`${input} mt-1`} value={categoryId} onChange={e=>setCategoryId(e.target.value)}><option value="">Sự cố khác / Chưa phân loại</option>{categories.map(c=><option key={c.id} value={c.id}>{c.name} ({c.severity})</option>)}</select>
   </label>}
   <label className="block text-sm font-semibold">Nội dung / lý do<textarea rows={3} className={`${input} mt-1`} value={note} onChange={e=>setNote(e.target.value)} placeholder="Mô tả sự việc và hướng xử lý"/></label>
   <label className="block text-sm font-semibold">Minh chứng (PDF, PNG, JPG, TXT · tối đa 2 MB)
     <input aria-label="Đính kèm minh chứng sự cố" type="file" className="mt-2 block w-full text-sm text-slate-700 file:mr-3 file:rounded-lg file:border-0 file:bg-blue-50 file:px-3 file:py-2 file:text-sm file:font-semibold file:text-blue-700" accept=".pdf,.png,.jpg,.jpeg,.txt" onChange={e=>{
       const target=e.currentTarget;
       const file=target.files?.[0]; target.value=''; setAttachment(null); setNotice('');
       if(!file)return;
       setReadingFile(true);
       void prepareIncidentFile(file).then(setAttachment).catch(error=>setNotice(message(error))).finally(()=>setReadingFile(false));
     }}/>
   </label>
   {readingFile && <p role="status" className="text-sm text-slate-600">Đang đọc file…</p>}
   {attachment && <div className="flex items-center gap-3 text-sm"><span className="truncate">{attachment.filename}</span><button type="button" className="text-blue-700 font-semibold" onClick={()=>setAttachment(null)}>Bỏ file</button></div>}
   <button className={btn} disabled={!registrationId||!note.trim()||pending||readingFile} onClick={()=>void save()}>{pending?'Đang lưu...':'Xác nhận hành động'}</button>
   {notice&&<p role="status" className="text-sm text-blue-700">{notice}</p>}
 </div>;
}

export function IncidentDashboard({api}: {api:Fetcher}) {
  const [rows,setRows]=useState<Item[]>([]);
  const [selectedId,setSelectedId]=useState('');
  const [filterStatus,setFilterStatus]=useState('ALL');
  const [filterType,setFilterType]=useState('ALL');
  const [filterText,setFilterText]=useState('');
  const [note,setNote]=useState('');
  const [status,setStatus]=useState('REVIEWING');
  const [notice,setNotice]=useState('');
  const [saving,setSaving]=useState(false);
  const load=useCallback(()=>{void api('/room-events').then(setRows).catch(e=>setNotice(message(e)))},[api]);
  useEffect(()=>{
    const initial=window.setTimeout(load,0);
    const timer=window.setInterval(load,5000);
    return()=>{window.clearTimeout(initial);window.clearInterval(timer)};
  },[load]);
  const selected=rows.find(e=>e.id===selectedId);
  const filteredRows=rows.filter(e=>{
    if(filterStatus!=='ALL' && (e.detail?.officeStatus || 'NEW')!==filterStatus)return false;
    if(filterType!=='ALL' && e.type!==filterType)return false;
    const target=[e.type,e.detail?.note,e.registration_id_relation?.student_id_relation?.student_code,
      e.registration_id_relation?.student_id_relation?.user_id_relation?.full_name,
      e.session_room_id_relation?.room_id_relation?.code,e.session_room_id_relation?.room_id_relation?.name].filter(Boolean).join(' ').toLocaleLowerCase('vi-VN');
    return target.includes(filterText.trim().toLocaleLowerCase('vi-VN'));
  });
  const counts={ total:rows.length, NEW:rows.filter(e=>(e.detail?.officeStatus||'NEW')==='NEW').length,
    REVIEWING:rows.filter(e=>e.detail?.officeStatus==='REVIEWING').length,
    RESOLVED:rows.filter(e=>e.detail?.officeStatus==='RESOLVED').length };

  const open=(event:Item)=>{setSelectedId(event.id);setNote('');setStatus(event.detail?.officeStatus||'REVIEWING')};
  const save=async()=>{
    if(!selected||saving||(!note.trim() && status===(selected.detail?.officeStatus||'NEW')))return;
    setSaving(true);
    try {await api(`/room-events/${selected.id}/review`,'PATCH',{note,status});setNotice('Đã lưu xử lý sự cố.');setNote('');load();}
    catch(e){setNotice(message(e))}finally{setSaving(false)}
  };
  return <div className="space-y-5">
    <div className="flex flex-wrap justify-between gap-2 items-center"><h2 className="font-bold text-xl">Sự cố</h2><RefreshAction onClick={load}/></div>
    <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">{([['Tất cả',counts.total,'ALL'],['Mới',counts.NEW,'NEW'],['Đang xử lý',counts.REVIEWING,'REVIEWING'],['Đã xử lý',counts.RESOLVED,'RESOLVED']] as const).map(([label,total,key])=><MetricTile key={key} label={label} value={total} selected={filterStatus===key} onClick={()=>setFilterStatus(key)}/>)}</div>
    <section className={`${C} space-y-4`}>
      <h3 className="text-base font-bold text-slate-900">Tỷ lệ xử lý</h3>
    <div className="grid gap-3 sm:grid-cols-3" aria-label="Biểu đồ tỷ lệ xử lý sự cố">
      {([['Mới', counts.NEW, 'bg-rose-500'],['Đang xử lý', counts.REVIEWING, 'bg-amber-500'],['Đã xử lý', counts.RESOLVED, 'bg-emerald-500']] as const).map(([name,count,color])=><div className="rounded-xl border p-3" key={name}>
        <div className="flex justify-between text-sm mb-2"><span>{name}</span><b>{counts.total?Math.round(count/counts.total*100):0}%</b></div>
        <div className="h-2 rounded-full bg-slate-100 overflow-hidden"><div className={`h-full ${color} rounded-full`} style={{width:`${counts.total?count/counts.total*100:0}%`}} /></div>
      </div>)}
    </div>
    <div className="grid sm:grid-cols-3 gap-3">
      <label className="text-sm font-semibold">Trạng thái<select className={`${input} mt-1`} value={filterStatus} onChange={e=>setFilterStatus(e.target.value)}><option value="ALL">Tất cả</option><option value="NEW">Mới</option><option value="REVIEWING">Đang xử lý</option><option value="RESOLVED">Đã xử lý</option></select></label>
      <label className="text-sm font-semibold">Loại sự cố<select className={`${input} mt-1`} value={filterType} onChange={e=>setFilterType(e.target.value)}><option value="ALL">Tất cả</option>{['NOTE','INCIDENT','CHEATING','EXPEL'].map(type=><option key={type} value={type}>{type}</option>)}</select></label>
      <label className="text-sm font-semibold">Tìm thí sinh / phòng<input className={`${input} mt-1`} value={filterText} onChange={e=>setFilterText(e.target.value)} placeholder="Mã SV, tên, phòng, nội dung..." /></label>
    </div>
    <div className="overflow-x-auto"><table className="min-w-[720px] w-full text-sm text-left"><thead className="bg-slate-50"><tr>{['Loại','Thí sinh','Phòng','Nội dung báo cáo','Trạng thái','Thời điểm',''].map(x=><th key={x} className="p-2">{x}</th>)}</tr></thead><tbody>{filteredRows.map(e=><tr className="border-t" key={e.id}>
      <td className="p-2 font-semibold">{e.detail?.category?.name || (e.detail?.source==='GRADING'?'Báo cáo GV chấm':e.type)}</td><td className="p-2">{e.registration_id_relation?.student_id_relation?.user_id_relation?.full_name||'—'}</td>
      <td className="p-2">{e.session_room_id_relation?.room_id_relation?.name||e.session_room_id_relation?.room_id_relation?.code||'—'}</td>
      <td className="p-2 max-w-[260px] truncate" title={e.detail?.note}>{e.detail?.note||'—'}</td>
      <td className="p-2"><span className={`rounded px-2 py-1 text-xs ${e.detail?.officeStatus==='RESOLVED'?'bg-emerald-100 text-emerald-800':e.detail?.officeStatus==='REVIEWING'?'bg-amber-100 text-amber-900':'bg-slate-100'}`}>{e.detail?.officeStatus==='RESOLVED'?'Đã xử lý':e.detail?.officeStatus==='REVIEWING'?'Đang xử lý':'Mới'}</span></td>
      <td className="p-2 whitespace-nowrap">{new Date(e.created_at).toLocaleString('vi-VN')}</td>
      <td className="p-2"><button type="button" className={`${btn} whitespace-nowrap`} onClick={()=>open(e)}>Xem chi tiết</button></td>
    </tr>)}</tbody></table></div>
    {!rows.length&&<p className="text-sm text-slate-500">Chưa có sự cố được ghi nhận.</p>}
    {rows.length>0 && !filteredRows.length && <p className="text-sm text-slate-500">Không có sự cố phù hợp bộ lọc.</p>}
    {notice&&<p role="status" className="rounded-lg bg-blue-50 p-3 text-sm text-blue-900">{notice}</p>}
    </section>
    {selected&&<div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-3 md:p-8" onClick={event=>{if(event.target===event.currentTarget)setSelectedId('');}} role="presentation">
      <div role="dialog" aria-modal="true" aria-label="Chi tiết sự cố" className="bg-white rounded-2xl shadow-xl w-full max-w-4xl max-h-[92vh] overflow-y-auto p-4 md:p-6 space-y-4" onClick={e=>e.stopPropagation()}>
        <div className="flex items-center justify-between gap-3"><h3 className="text-xl font-bold">Chi tiết sự cố — {selected.type}</h3><button onClick={()=>setSelectedId('')} className="border rounded-lg px-3 py-1" aria-label="Đóng">✕</button></div>
        <div className="grid sm:grid-cols-2 gap-3 text-sm rounded-xl bg-slate-50 border p-3">
          <div><span className="text-slate-500">Thí sinh:</span> <b>{selected.registration_id_relation?.student_id_relation?.user_id_relation?.full_name||'—'}</b> ({selected.registration_id_relation?.student_id_relation?.student_code||'—'})</div>
          <div><span className="text-slate-500">Phòng:</span> {selected.session_room_id_relation?.room_id_relation?.name||selected.session_room_id_relation?.room_id_relation?.code||'—'}</div>
          <div><span className="text-slate-500">Người báo:</span> {selected.proctor_id_relation?.user_id_relation?.full_name || selected.detail?.actorName || '—'}</div>
          <div><span className="text-slate-500">Báo lúc:</span> {new Date(selected.created_at).toLocaleString('vi-VN')}</div>
        </div>
        <div><h4 className="font-semibold">Nội dung báo cáo</h4><div className="border bg-slate-50 rounded-lg p-3 whitespace-pre-wrap break-words text-sm">{selected.detail?.note||'Không có nội dung'}</div></div>
        {selected.detail?.attachment?.fileId && <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
          <IncidentEvidence api={api} eventId={selected.id} filename={selected.detail.attachment.filename}
            kind={selected.detail?.source==='GRADING'?'grading':'proctor'}/>
        </div>}
        <div><h4 className="font-semibold">Nhật ký xử lý</h4><div className="border rounded-lg p-3 space-y-2 max-h-52 overflow-y-auto">
          {incidentHistory(selected.detail).map((entry,i)=><div className="text-sm border-b last:border-b-0 pb-2" key={i}>
              <b>{entry.actorName||'Khảo thí'}</b> <span className="text-slate-500">{entry.at?new Date(entry.at).toLocaleString('vi-VN'):''}</span>
              {entry.toStatus && <span className="block text-xs text-blue-700">{entry.fromStatus==='RESOLVED'?'Đã xử lý':entry.fromStatus==='REVIEWING'?'Đang xử lý':'Mới'} → {entry.toStatus==='RESOLVED'?'Đã xử lý':entry.toStatus==='REVIEWING'?'Đang xử lý':'Mới'}</span>}
              {entry.note && <p className="whitespace-pre-wrap break-words">{entry.note}</p>}
            </div>)}
          {!selected.detail?.officeHistory?.length&&!selected.detail?.officeNotes?.length&&<p className="text-sm text-slate-500">Chưa có lần xử lý nào.</p>}
        </div></div>
        <div className="grid sm:grid-cols-[190px_1fr] gap-3 items-start"><label className="font-semibold text-sm">Trạng thái<select className={`${input} mt-1`} value={status} onChange={e=>setStatus(e.target.value)}><option value="NEW">Mới</option><option value="REVIEWING">Đang xử lý</option><option value="RESOLVED">Đã xử lý</option></select></label>
        <label className="font-semibold text-sm">Ghi chú mới<textarea className={`${input} mt-1`} rows={3} maxLength={2000} value={note} onChange={e=>setNote(e.target.value)} placeholder="Bước xử lý, kết luận hoặc thông tin cần bổ sung"/></label></div>
        <div className="flex flex-wrap justify-end gap-3"><button className={`${btn} !bg-slate-500`} onClick={()=>setSelectedId('')}>Đóng</button><button className={btn} disabled={saving||(!note.trim()&&status===(selected.detail?.officeStatus||'NEW'))} onClick={()=>void save()}>{saving?'Đang lưu...':'Lưu xử lý'}</button></div>

      </div>
    </div>}
  </div>;
}

export function SettingsPanel() {
 return <div className={panel}><h2 className="font-bold text-xl">Cài đặt — Quy trình vận hành (tạm)</h2>
 <ol className="list-decimal pl-5 text-sm space-y-2"><li>Nhập hoặc import câu hỏi; kiểm tra nội dung, độ khó và điểm.</li><li>Tạo đợt thi, môn thi, barem và khóa đề gốc.</li><li>Phân phòng, phân công giám thị và chuẩn bị tài khoản.</li><li>Giám thị mở phòng; sinh viên nhận đề cố định và làm bài.</li><li>Thu bài, chấm trắc nghiệm/tự luận, tổng hợp kết quả, lưu hồ sơ.</li></ol>
 <p className="text-xs text-amber-700">Offline, kiosk/khóa tab và session/device exclusivity ngoài phạm vi prototype lần này. Phát đề tự động đúng giờ; người dùng không phát thủ công.</p></div>;
}
