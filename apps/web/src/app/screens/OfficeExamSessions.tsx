"use client";
import type { ScreenModel } from '../ExamApp';
import type { D } from '../ExamUI';
import { Heading, Chip, CampaignDetail, I, B, C } from '../ExamUI';

function paperStatus(c: D): string {
  const subjectItems: D[] = c.campaign_subjects_campaign_id_rel || [];
  if (subjectItems.some(x => x.exam_papers_campaign_subject_id_rel?.status === 'LOCKED' || x.exam_paper_subjects_campaign_subject_id_rel?.some((link: D) => link.paper_id_relation?.status === 'LOCKED'))) return 'Đề đã khóa';
  if (subjectItems.some(x => x.exam_papers_campaign_subject_id_rel || x.exam_paper_subjects_campaign_subject_id_rel?.length)) return 'Đề chưa khóa';
  return 'Chưa có đề';
}

function draftPaperId(campaign: D): string {
  for (const cs of campaign.campaign_subjects_campaign_id_rel || []) {
    const paper = cs.exam_paper_subjects_campaign_subject_id_rel?.find((link: D) => link.paper_id_relation?.status === 'DRAFT')?.paper_id_relation
      || cs.exam_papers_campaign_subject_id_rel;
    if (paper?.id && paper.status === 'DRAFT') return String(paper.id);
  }
  return '';
}

export function OfficeExamSessions({ model }: { model: ScreenModel }) {
  const { data, busy, api, run, refresh, setInfo, campaignName, setCampaignName,
    editingCampaignId, setEditingCampaignId, newCampaignSubjectIds, setNewCampaignSubjectIds,
    selectedCampaign, setSelectedCampaign, setSelectedQuestions,
    setDraftPaperId, setBaremPlans, detail, setDetail, viewCampaign, goTo } = model;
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
    <Heading title="Kỳ thi / Đợt thi" />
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
        <p className="text-xs text-slate-500">Không dùng “môn đại diện” khi phân phòng. Các phòng trong cùng đợt dùng đề tổng hợp đã khóa.</p>
      </section>
      <section className={`${C} space-y-3`}>
        <h3 className="font-bold">Các đợt thi</h3>
        {!(data.campaigns || []).length && <p className="text-sm text-slate-500">Chưa tạo đợt thi nào.</p>}
        {(data.campaigns || []).map((c: D) => <article key={c.id} className="border-t py-3 space-y-2">
          <div className="flex flex-wrap justify-between gap-2"><div><h4 className="font-semibold">{c.name}</h4>
            <p className="text-xs text-slate-600">Môn: {(c.campaign_subjects_campaign_id_rel || []).map((cs: D) => cs.subject_id_relation?.name || cs.subject_id).join(' · ')}</p></div>
            <Chip tone={paperStatus(c) === 'Đề đã khóa' ? 'green' : 'amber'}>{paperStatus(c)}</Chip></div>
          <div className="flex flex-wrap gap-3 text-sm font-semibold">
            <button className="text-indigo-700" disabled={busy} onClick={() => void viewCampaign(c.id)}>Xem chi tiết</button>
            <button className="text-blue-700" disabled={busy} onClick={() => { setSelectedCampaign(c.id); setSelectedQuestions([]); setDraftPaperId(''); setBaremPlans({}); goTo('papers'); }}>Soạn đề</button>
            <button className="text-slate-700" disabled={busy} onClick={() => { setSelectedCampaign(c.id); goTo('assignment'); }}>Phân phòng</button>
            <button className="text-blue-700" disabled={busy} onClick={() => { setEditingCampaignId(c.id); setCampaignName(c.name); }}>Sửa tên</button>
            {draftPaperId(c) && <button className="text-rose-700" disabled={busy} onClick={() => {
              if (!window.confirm('Xóa đề nháp của đợt này? Toàn bộ câu đã lưu trong đề nháp sẽ bị bỏ. Câu trong ngân hàng vẫn giữ nguyên.')) return;
              void run(async () => {
                await api(`/campaigns/${c.id}/papers/${draftPaperId(c)}`, 'DELETE');
                setSelectedQuestions([]); setDraftPaperId(''); setBaremPlans({}); await refresh();
                setInfo('Đã xóa đề nháp. Barem và ngân hàng câu hỏi không thay đổi.');
              });
            }}>Xóa đề nháp</button>}
            <button className="text-rose-700" disabled={busy} onClick={() => {
              if (!window.confirm('Xóa đợt thi? Chỉ đợt chưa có đề hoặc phiên thi mới được xóa.')) return;
              void run(async () => { await api(`/campaigns/${c.id}`, 'DELETE'); if (selectedCampaign === c.id) setSelectedCampaign('');
                if (editingCampaignId === c.id) { setEditingCampaignId(''); setCampaignName(''); } await refresh(); setInfo('Đã xóa đợt thi.'); });
            }}>Xóa</button>
          </div>
        </article>)}
      </section>
    </div>
    {detail && <CampaignDetail key={detail.campaignId} campaign={(data.campaigns || []).find((c: D) => c.id === detail.campaignId)} paper={detail.paper} onClose={() => setDetail(null)} />}
  </>;
}
