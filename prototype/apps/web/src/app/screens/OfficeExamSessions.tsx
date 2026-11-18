"use client";
import { useState } from "react";
import type { ScreenModel } from '../ExamApp';
import type { D } from '../ExamUI';
import { Heading, Chip, CampaignDetail, I, B, C } from '../ExamUI';
import { RefreshAction } from '../RefreshAction';
import { campaignPapers, eligibleForPaper, eligibleForAssignment, startedCampaign } from '../campaign-eligibility';

function paperStatus(c: D): string {
  const subjectItems: D[] = c.campaign_subjects_campaign_id_rel || [];
  if (subjectItems.some(x => x.exam_paper_subjects_campaign_subject_id_rel?.some((link: D) => link.paper_id_relation?.status === 'LOCKED'))) return 'Đề đã khóa';
  if (subjectItems.some(x => x.exam_paper_subjects_campaign_subject_id_rel?.length)) return 'Đề chưa khóa';
  return 'Chưa có đề';
}

function draftPaperId(campaign: D): string {
  for (const cs of campaign.campaign_subjects_campaign_id_rel || []) {
    const paper = cs.exam_paper_subjects_campaign_subject_id_rel?.find((link: D) => link.paper_id_relation?.status === 'DRAFT')?.paper_id_relation;
    if (paper?.id && paper.status === 'DRAFT') return String(paper.id);
  }
  return '';
}

export function OfficeExamSessions({ model }: { model: ScreenModel }) {
  const [query,setQuery]=useState('');
  const [phase,setPhase]=useState('ALL');
  const [sort,setSort]=useState('NEWEST');
  const [pageSize,setPageSize]=useState(10);
  const [page,setPage]=useState(1);
  const { data, now, busy, api, run, refresh, setInfo, campaignName, setCampaignName,
    editingCampaignId, setEditingCampaignId, newCampaignSubjectIds, setNewCampaignSubjectIds,
    selectedCampaign, setSelectedCampaign, setSelectedQuestions,
    setDraftPaperId, setBaremPlans, detail, setDetail, viewCampaign, goTo, resumeDraftPaper } = model;
  const examPhase = (campaign:D):string => {
    const windows = (campaign.exam_sessions_campaign_id_rel||[]).flatMap((session:D)=>(session.session_subjects_session_id_rel||[]).map((ss:D)=>({start:Date.parse(session.start_time),end:Date.parse(ss.end_time)})));
    const timestamp = now;
    if(!windows.length)return 'UNSCHEDULED';
    if(campaign.status!=='CLOSED'&&windows.some((w:{start:number;end:number})=>w.start<=timestamp&&timestamp<w.end))return 'LIVE';
    if(campaign.status!=='CLOSED'&&windows.some((w:{start:number})=>w.start>timestamp))return 'UPCOMING';
    return 'ENDED';
  };
  const statuses:Record<string,string>={LIVE:'Đang diễn ra',UPCOMING:'Sắp diễn ra',ENDED:'Đã kết thúc',UNSCHEDULED:'Chưa lên lịch'};
  const matching: D[] = (data.campaigns||[]).filter((c:D)=>
    (phase==='ALL'||examPhase(c)===phase)&&`${c.name} ${c.code}`.toLocaleLowerCase('vi').includes(query.trim().toLocaleLowerCase('vi')))
    .sort((a:D,b:D)=>sort==='NAME'?String(a.name).localeCompare(String(b.name),'vi'):sort==='OLDEST'?Date.parse(a.created_at)-Date.parse(b.created_at):Date.parse(b.created_at)-Date.parse(a.created_at));
  const pageCount = Math.max(1,Math.ceil(matching.length/pageSize));
  const safePage=Math.min(page,pageCount);
  const visible=matching.slice((safePage-1)*pageSize,safePage*pageSize);
  const save = () => void run(async () => {
    if (editingCampaignId) {
      await api(`/campaigns/${editingCampaignId}`, 'PATCH', { name: campaignName.trim() });
      setInfo('Đã cập nhật đợt thi.');
    } else {
      const c = await api('/campaigns', 'POST', { name: campaignName.trim(), subjectIds: newCampaignSubjectIds });
      setSelectedCampaign(c.id); setNewCampaignSubjectIds([]); setSelectedQuestions([]); setDraftPaperId(''); setBaremPlans({});
      setInfo('Đã tạo đợt thi. Chuyển sang mục Đề thi để soạn đề.');
    }
    setEditingCampaignId(''); setCampaignName(''); await refresh();
  });
  return <>
    <Heading title="Kỳ thi / Đợt thi" action={<RefreshAction disabled={busy} onClick={() => void run(refresh)}/>} />
    <div className="grid gap-5 lg:grid-cols-[minmax(280px,380px)_minmax(0,1fr)] items-start">
      <section className={`${C} space-y-3`}>
        <h3 className="font-bold">{editingCampaignId ? 'Sửa tên đợt thi' : 'Tạo đợt thi'}</h3>
        <input className={I} aria-label="Tên đợt thi" placeholder="Tên đợt thi" value={campaignName} onChange={e => setCampaignName(e.target.value)} />
        {!editingCampaignId && <div className="rounded-xl border p-3 space-y-2 max-h-56 overflow-auto">
          <p className="font-semibold text-sm">Môn thuộc đợt (có thể chọn nhiều)</p>
          {(data.subjects || []).map((s: D) => <label key={s.id} className="flex gap-2 items-center text-sm">
            <input type="checkbox" checked={newCampaignSubjectIds.includes(s.id)} onChange={e => setNewCampaignSubjectIds(old => e.target.checked ? [...old, s.id] : old.filter(id => id !== s.id))} />
            {s.code} — {s.name}
          </label>)}
        </div>}
        <button className={`${B} w-full`} disabled={busy || !campaignName.trim() || (!editingCampaignId && !newCampaignSubjectIds.length)} onClick={save}>{editingCampaignId ? 'Lưu thay đổi' : 'Tạo đợt thi'}</button>
        {editingCampaignId && <button className="w-full border rounded-xl px-4 py-2 text-sm" onClick={() => { setEditingCampaignId(''); setCampaignName(''); }}>Hủy sửa</button>}

      </section>
      <section className={`${C} space-y-3`}>
        <div className="flex flex-wrap items-center justify-between gap-3"><h3 className="font-bold">Các đợt thi ({matching.length}/{(data.campaigns||[]).length})</h3>
          <span className="text-xs text-slate-500">{(data.campaigns||[]).filter((c:D)=>examPhase(c)==='LIVE').length} đang thi · {(data.campaigns||[]).filter((c:D)=>examPhase(c)==='UPCOMING').length} sắp thi</span></div>
        <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
          <input type="search" aria-label="Tìm kỳ thi" className={I} placeholder="Tìm kỳ thi, mã..." value={query} onChange={e=>{setQuery(e.target.value);setPage(1)}}/>
          <select aria-label="Lọc trạng thái kỳ thi" className={I} value={phase} onChange={e=>{setPhase(e.target.value);setPage(1)}}><option value="ALL">Tất cả trạng thái</option>{Object.entries(statuses).map(([id,label])=><option key={id} value={id}>{label}</option>)}</select>
          <select aria-label="Sắp xếp kỳ thi" className={I} value={sort} onChange={e=>setSort(e.target.value)}><option value="NEWEST">Mới tạo trước</option><option value="OLDEST">Cũ trước</option><option value="NAME">Tên A–Z</option></select>
          <select aria-label="Số kỳ thi mỗi trang" className={I} value={pageSize} onChange={e=>{setPageSize(Number(e.target.value));setPage(1)}}><option value={5}>5 / trang</option><option value={10}>10 / trang</option><option value={20}>20 / trang</option><option value={50}>50 / trang</option></select>
        </div>
        {!(data.campaigns || []).length && <p className="text-sm text-slate-500">Chưa tạo đợt thi nào.</p>}
        {visible.map((c: D) => <article key={c.id} className="border-t py-3 space-y-2">
          <div className="flex flex-wrap justify-between gap-2"><div><h4 className="font-semibold">{c.name}</h4>
            <p className="text-xs text-slate-600">Môn: {(c.campaign_subjects_campaign_id_rel || []).map((cs: D) => cs.subject_id_relation?.name || cs.subject_id).join(' · ')}</p></div>
            <div className="flex flex-wrap gap-2 items-center"><Chip tone={examPhase(c)==='LIVE'?'green':examPhase(c)==='UPCOMING'?'blue':'gray'}>{statuses[examPhase(c)]}</Chip><Chip tone={paperStatus(c) === 'Đề đã khóa' ? 'green' : 'amber'}>{paperStatus(c)}</Chip></div></div>
          <div className="flex flex-wrap gap-3 text-sm font-semibold">
            <button className="text-indigo-700" disabled={busy} onClick={() => void viewCampaign(c.id)}>Xem chi tiết</button>
            {eligibleForPaper(c, now) && <button className="text-blue-700" disabled={busy} onClick={() => {
              setSelectedCampaign(c.id); setSelectedQuestions([]); setDraftPaperId(''); setBaremPlans({}); goTo('papers');
            }}>Soạn đề nhanh</button>}
            {!startedCampaign(c,now) && c.status !== 'CLOSED' && campaignPapers(c).some(p => p.status === 'DRAFT') && <button className="text-blue-700" disabled={busy} onClick={() => {
              goTo('papers'); void resumeDraftPaper(c.id);
            }}>Tiếp tục đề nháp</button>}
            {campaignPapers(c).some(p => p.status === 'LOCKED') && <button className="text-blue-700" disabled={busy} onClick={() => void viewCampaign(c.id)}>Xem đề thi</button>}
            {eligibleForAssignment(c, now) && <button className="text-slate-700" disabled={busy} onClick={() => { setSelectedCampaign(c.id); goTo('assignment'); }}>Phân phòng</button>}
            <button className="text-blue-700" disabled={busy} onClick={() => { setEditingCampaignId(c.id); setCampaignName(c.name); }}>Sửa tên</button>
            {draftPaperId(c) && <button className="text-rose-700" disabled={busy} onClick={() => {
              if (!window.confirm('Xóa đề nháp của đợt này? Toàn bộ câu đã lưu trong đề nháp sẽ bị bỏ. Câu trong ngân hàng vẫn giữ nguyên.')) return;
              void run(async () => {
                await api(`/campaigns/${c.id}/papers/${draftPaperId(c)}`, 'DELETE');
                setSelectedQuestions([]); setDraftPaperId(''); setBaremPlans({}); await refresh();
                setInfo('Đã xóa đề nháp. Barem và ngân hàng câu hỏi không thay đổi.');
              });
            }}>Xóa đề nháp</button>}
            {!campaignPapers(c).length && !(c.exam_sessions_campaign_id_rel||[]).length && <button className="text-rose-700" disabled={busy} onClick={() => {
              if (!window.confirm('Xóa kỳ thi chưa có đề/phiên? Các quy tắc chọn câu cũ thuộc riêng kỳ thi cũng sẽ bị xóa. Barem thư viện và ngân hàng câu hỏi được giữ nguyên.')) return;
              void run(async () => { await api(`/campaigns/${c.id}`, 'DELETE'); if (selectedCampaign === c.id) setSelectedCampaign('');
                if (editingCampaignId === c.id) { setEditingCampaignId(''); setCampaignName(''); } await refresh(); setInfo('Đã xóa đợt thi.'); });
            }}>Xóa</button>}
          </div>
        </article>)}
        {!visible.length&&<p className="text-sm text-slate-500">Không có kỳ thi phù hợp.</p>}
        {pageCount>1&&<div className="flex flex-wrap items-center justify-end gap-2 text-sm"><button className="rounded-lg border px-3 py-2" disabled={safePage===1} onClick={()=>setPage(x=>Math.max(1,x-1))}>Trước</button><span>Trang {safePage}/{pageCount}</span><button className="rounded-lg border px-3 py-2" disabled={safePage===pageCount} onClick={()=>setPage(x=>Math.min(pageCount,x+1))}>Sau</button></div>}
      </section>
    </div>
    {detail && <CampaignDetail key={detail.campaignId} campaign={(data.campaigns || []).find((c: D) => c.id === detail.campaignId)} paper={detail.paper} onClose={() => setDetail(null)} />}
  </>;
}
