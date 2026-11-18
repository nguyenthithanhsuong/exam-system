"use client";
import type { D } from "./ExamUI";
import { allocatePercentages } from "./barem-analysis";
import { questionTypes } from "./question-types";

type Plan = {baremId:string;questionCount:number};
type Props = {campaignSubjects:D[]; baremPlans:Record<string,Plan>; barems:D[]; questions:D[]; selectedQuestions:string[]};
const levels=[1,2,3,4,5];
export function PaperBaremPreview({campaignSubjects,baremPlans,barems,questions,selectedQuestions}:Props) {
  const selected = new Set(selectedQuestions);
  return <div className="space-y-2" aria-label="Chỉ số Barem theo môn">
    {campaignSubjects.map(cs=>{
      const plan=baremPlans[cs.id];
      const barem=barems.find(b=>b.id===plan?.baremId);
      const n=Number.isInteger(plan?.questionCount)&&Number(plan?.questionCount)>0?Number(plan?.questionCount):0;
      const mine=questions.filter(q=>selected.has(q.id)&&q.pool_id_relation?.subject_id===cs.subject_id);
      const diff=barem&&n?allocatePercentages(levels.map(String),barem.difficulty_percentages,n):null;
      const type=barem&&n?allocatePercentages(questionTypes.map(t=>t.id),barem.type_percentages,n):null;
      const diffOK=Boolean(diff)&&levels.every(l=>mine.filter(q=>q.difficulty_level===l).length===diff?.[String(l)]);
      const typeOK=Boolean(type)&&questionTypes.every(t=>mine.filter(q=>q.type===t.id).length===type?.[t.id]);
      const passed=n>0&&mine.length===n&&diffOK&&typeOK;
      return <details key={cs.id} className="rounded-lg border border-slate-200 bg-white px-3 py-2" open>
        <summary className="cursor-pointer text-sm font-semibold text-slate-800">
          {cs.subject_id_relation?.name||cs.subject_id} · {mine.length}/{n||'—'} câu <span className={`ml-2 text-xs ${passed?'text-emerald-700':'text-amber-700'}`}>{passed?'Đạt Barem':'Cần đối chiếu'}</span>
        </summary>
        <p className="mt-1 text-xs text-slate-500">{barem?.name||'Chưa chọn Barem'}</p>
        <div className="mt-2 grid gap-2 sm:grid-cols-2 text-xs">
          <div><b>Loại câu</b>{questionTypes.map(t=><div key={t.id} className="flex justify-between gap-2 border-b border-slate-100 py-1"><span>{t.label}</span><span className="tabular-nums">{mine.filter(q=>q.type===t.id).length}/{type?.[t.id]??'—'}</span></div>)}</div>
          <div><b>Độ khó</b>{levels.map(l=><div key={l} className="flex justify-between gap-2 border-b border-slate-100 py-1"><span>Mức {l}</span><span className="tabular-nums">{mine.filter(q=>q.difficulty_level===l).length}/{diff?.[String(l)]??'—'}</span></div>)}</div>
        </div>
      </details>;
    })}
  </div>;
}
