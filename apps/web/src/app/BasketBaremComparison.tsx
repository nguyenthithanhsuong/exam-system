"use client";
import type { D } from './ExamUI';

type Plan = { baremId: string; questionCount: number };
type Props = { questions: D[]; chosenIds: string[]; campaignSubjects: D[];
  barems: D[]; baremPlans: Record<string, Plan>; compositeMode: boolean; selectedCampaignSubjectId: string };
const levels = [1, 2, 3, 4, 5];
const types = [{ id: 'MCQ_SINGLE', label: 'Single' }, { id: 'MCQ_MULTI', label: 'Multiple' }, { id: 'ESSAY', label: 'Tự luận' }];
const percentage = (count: number, total: number) => total ? 100 * count / total : null;
const display = (value: number | null) => value === null ? '—' : `${value.toLocaleString('vi-VN', { maximumFractionDigits: 1 })}%`;
const delta = (actual: number | null, target: number | null) => actual === null || target === null ? '—' :
  `${actual > target ? '+' : ''}${(actual - target).toLocaleString('vi-VN', { maximumFractionDigits: 1 })}`;

export function BasketBaremComparison({ questions, chosenIds, campaignSubjects, barems, baremPlans, compositeMode, selectedCampaignSubjectId }: Props) {
  const questionMap = new Map(questions.map(q => [String(q.id), q]));
  const selected = chosenIds.map(id => questionMap.get(id)).filter((q): q is D => Boolean(q));
  const subjects = compositeMode ? campaignSubjects : campaignSubjects.filter(cs => cs.id === (selectedCampaignSubjectId || campaignSubjects[0]?.id));
  const validSubjects = new Set(subjects.map(cs => cs.subject_id));
  const unknown = chosenIds.length - selected.length + selected.filter(q => !validSubjects.has(q.pool_id_relation?.subject_id)).length;
  const configured = subjects.map(cs => ({ cs, plan: baremPlans[cs.id], barem: barems.find(b => b.id === baremPlans[cs.id]?.baremId) }));
  const planned = configured.every(entry => entry.barem?.status === 'PUBLISHED' && Number.isInteger(entry.plan?.questionCount) && entry.plan.questionCount > 0);
  const targetTotal = planned ? configured.reduce((sum, entry) => sum + entry.plan.questionCount, 0) : null;
  return <section className="space-y-3 rounded-xl border bg-slate-50 p-4" aria-label="Đối chiếu Barem và giỏ câu hỏi">
    <div className="flex flex-wrap justify-between gap-2"><h4 className="font-semibold">Báo cáo soát lại Barem</h4><p className="text-sm">Giỏ: <b>{chosenIds.length}</b> câu · Mục tiêu: <b>{targetTotal ?? '—'}</b> câu</p></div>
    <p className="text-xs text-slate-600">Mục tiêu % lấy từ thư viện Barem; số câu mục tiêu được nhập theo từng môn khi soạn đề. Chênh lệch tính theo điểm phần trăm (đpt). Sai lệch không tự động sửa giỏ.</p>
    {unknown > 0 && <p className="text-sm text-amber-800" role="alert">Có {unknown} câu không tìm thấy hoặc không thuộc môn đang thiết kế đề.</p>}
    {!planned && <p className="text-sm text-amber-800" role="alert">Chưa nhập đầy đủ số câu và Barem đã ban hành cho các môn.</p>}
    {configured.map(({ cs, plan, barem }) => {
      const mine = selected.filter(q => q.pool_id_relation?.subject_id === cs.subject_id);
      const name = cs.subject_id_relation?.name || cs.subject_id || 'Chưa rõ môn';
      const actualN = mine.length;
      const targetN = Number.isInteger(plan?.questionCount) && plan.questionCount > 0 ? plan.questionCount : null;
      const diffTargets = barem?.status === 'PUBLISHED' ? barem.difficulty_percentages : null;
      const typeTargets = barem?.status === 'PUBLISHED' ? barem.type_percentages : null;
      const haveDifficulty = mine.every(q => levels.includes(q.difficulty_level));
      const haveTypes = mine.every(q => types.some(t => t.id === q.type));
      return <section key={cs.id} className="rounded-xl border bg-white p-3 space-y-2">
        <div className="flex flex-wrap justify-between gap-2"><div><h5 className="font-semibold">{name}</h5><p className="text-xs text-slate-500">Barem: {barem?.name || 'Chưa chọn'}</p></div>
          <p className={`text-sm ${targetN !== null && targetN !== actualN ? 'text-amber-700' : 'text-slate-600'}`}>Thực tế: {actualN} / {targetN ?? '—'} câu {targetN !== null && targetN !== actualN ? '(lệch số câu)' : ''}</p></div>
        <div className="overflow-x-auto"><table className="w-full min-w-[380px] text-xs text-left"><thead><tr className="border-b"><th className="py-2">Tiêu chí</th><th className="text-right">Mục tiêu</th><th className="text-right">Thực tế</th><th className="text-right">Chênh lệch (đpt)</th></tr></thead>
          <tbody><tr><th colSpan={4} className="pt-2 pb-1">Độ khó</th></tr>{levels.map(level => {
            const target = diffTargets && Number.isFinite(diffTargets[level]) ? Number(diffTargets[level]) : null;
            const actual = actualN && haveDifficulty ? percentage(mine.filter(q => q.difficulty_level === level).length, actualN) : null;
            return <tr key={level} className="border-b border-slate-100"><th className="py-1.5 font-normal">Mức {level}</th><td className="text-right">{display(target)}</td><td className="text-right">{display(actual)}</td><td className="text-right">{delta(actual, target)}</td></tr>;
          })}
          <tr><th colSpan={4} className="pt-3 pb-1">Loại câu</th></tr>{types.map(type => {
            const target = typeTargets && Number.isFinite(typeTargets[type.id]) ? Number(typeTargets[type.id]) : null;
            const actual = actualN && haveTypes ? percentage(mine.filter(q => q.type === type.id).length, actualN) : null;
            return <tr key={type.id} className="border-b border-slate-100"><th className="py-1.5 font-normal">{type.label}</th><td className="text-right">{display(target)}</td><td className="text-right">{display(actual)}</td><td className="text-right">{delta(actual, target)}</td></tr>;
          })}</tbody></table></div>
      </section>;
    })}
    <p className="text-xs text-slate-500">Nếu giỏ khác mục tiêu, người soạn phải tự xem lại và xác nhận chấp nhận sai lệch trước khi khóa. Sau khi khóa không thể sửa đề.</p>
  </section>;
}
