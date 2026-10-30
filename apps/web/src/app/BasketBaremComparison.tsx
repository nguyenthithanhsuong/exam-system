"use client";
import type { D } from "./ExamUI";

type Props = {
  questions: D[];
  chosenIds: string[];
  campaignSubjects: D[];
  rules: D[];
  sharedRuleId: string;
  selectedRuleId: string;
  compositeRuleIds: Record<string,string>;
  compositeMode: boolean;
  selectedCampaignSubjectId: string;
};
const TYPES = [
  {id:'MCQ_SINGLE',name:'Trắc nghiệm một đáp án'},
  {id:'MCQ_MULTI',name:'Trắc nghiệm nhiều đáp án'},
  {id:'ESSAY',name:'Tự luận'}
];
const percent = (count:number,total:number) => total ? `${(100*count/total).toFixed(1)}%` : '0.0%';

export function BasketBaremComparison({questions,chosenIds,campaignSubjects,rules,sharedRuleId,selectedRuleId,compositeRuleIds,compositeMode,selectedCampaignSubjectId}:Props){
  const selected=chosenIds.map(id=>questions.find(q=>q.id===id)).filter((q):q is D=>Boolean(q));
  const rulesById=new Map(rules.map(r=>[r.id,r]));
  const applicable:D[] = sharedRuleId ? [rulesById.get(sharedRuleId)].filter(Boolean) as D[]
    : compositeMode ? campaignSubjects.map(cs=>rulesById.get(compositeRuleIds[cs.id])).filter(Boolean) as D[]
    : [rulesById.get(selectedRuleId)].filter(Boolean) as D[];
  const shared=sharedRuleId ? rulesById.get(sharedRuleId) : null;
  const expectedTotal=applicable.reduce((n,r)=>n+(r.selection_rule_items_rule_id_rel||[]).reduce((s:number,item:D)=>s+Number(item.quantity||0),0),0);
  const difficultyExpected=[1,2,3,4,5].map(level=>applicable.reduce((sum,r)=>sum+(r.selection_rule_items_rule_id_rel||[]).filter((x:D)=>x.difficulty_level===level).reduce((a:number,x:D)=>a+Number(x.quantity||0),0),0));
  const typeExpected=TYPES.map(t=>applicable.reduce((sum,r)=>sum+Number(r.question_type_counts?.[t.id]||0),0));
  const difficultyActual=[1,2,3,4,5].map(level=>selected.filter(q=>Number(q.difficulty_level)===level).length);
  const typeActual=TYPES.map(t=>selected.filter(q=>q.type===t.id).length);
  const subjectExpected=new Map<string,number>();
  if(shared && Array.isArray(shared.subject_allocations)){
    for(const alloc of shared.subject_allocations) {
      const cs=campaignSubjects.find(x=>x.id===alloc.campaignSubjectId);
      if(cs)subjectExpected.set(cs.subject_id,Number(alloc.count||0));
    }
  }else{
    for(const cs of campaignSubjects) {
      const rule=rulesById.get(compositeRuleIds[cs.id]) || (!compositeMode && (selectedCampaignSubjectId||campaignSubjects[0]?.id)===cs.id ? rulesById.get(selectedRuleId):null);
      if(rule)subjectExpected.set(cs.subject_id,(rule.selection_rule_items_rule_id_rel||[]).reduce((n:number,x:D)=>n+Number(x.quantity||0),0));
    }
  }
  const columns=(rows:{name:string;expected:number;actual:number}[])=>
    <div className="overflow-x-auto"><table className="w-full min-w-[330px] text-xs border-collapse">
      <thead><tr className="border-b text-left"><th className="px-2 py-2">Tiêu chí</th><th className="px-2 py-2 text-right">Barem (%)</th><th className="px-2 py-2 text-right">Đang chọn (%)</th></tr></thead>
      <tbody>{rows.map(row=><tr key={row.name} className="border-b border-slate-100"><td className="px-2 py-2">{row.name}</td>
        <td className="px-2 py-2 text-right">{expectedTotal>0?percent(row.expected,expectedTotal):'—'}</td>
        <td className="px-2 py-2 text-right font-medium">{percent(row.actual,selected.length)}</td>
      </tr>)}</tbody>
    </table></div>;
  const subjectsToShow=compositeMode?campaignSubjects:campaignSubjects.filter(cs=>cs.id===(selectedCampaignSubjectId||campaignSubjects[0]?.id));
  return <section className="space-y-4 bg-slate-50 rounded-xl p-3 border" aria-label="Đối chiếu Barem và giỏ câu hỏi">
    <div className="flex flex-wrap justify-between gap-2 items-center"><h4 className="font-semibold">Đối chiếu Barem và giỏ câu hỏi</h4>
      <span className="text-sm text-slate-700">Giỏ: <b>{selected.length}</b> câu{expectedTotal>0?` · Barem dự kiến: ${expectedTotal} câu`:''}</span></div>
    {!applicable.length&&<p className="text-sm text-amber-800">Chưa chọn Barem. Các tỷ lệ hiện tại vẫn được hiển thị để bạn tham khảo.</p>}
    {columns(subjectsToShow.map(cs=>({name:String(cs.subject_id_relation?.name||'Môn'),expected:subjectExpected.get(cs.subject_id)||0,
      actual:selected.filter(q=>q.pool_id_relation?.subject_id===cs.subject_id).length})))}
    <h5 className="font-semibold text-sm">Phân bố độ khó</h5>
    {columns(difficultyExpected.map((n,i)=>({name:`Mức ${i+1}`,expected:n,actual:difficultyActual[i]})))}
    {compositeMode && subjectsToShow.length>1 && <div className="space-y-2">
      <h5 className="font-semibold text-sm">Số câu theo độ khó ở từng môn (đang chọn)</h5>
      <div className="overflow-x-auto"><table className="w-full min-w-[480px] text-xs border-collapse">
        <thead><tr className="border-b text-left"><th className="px-2 py-2">Môn học</th>{[1,2,3,4,5].map(d=><th key={d} className="px-2 py-2 text-right">Mức {d}</th>)}<th className="px-2 py-2 text-right">Tổng</th></tr></thead>
        <tbody>{subjectsToShow.map(cs=>{
          const mine=selected.filter(q=>q.pool_id_relation?.subject_id===cs.subject_id);
          return <tr key={cs.id} className="border-b border-slate-100">
            <td className="px-2 py-2 font-medium">{cs.subject_id_relation?.name||cs.subject_id}</td>
            {[1,2,3,4,5].map(d=><td key={d} className="px-2 py-2 text-right">{mine.filter(q=>Number(q.difficulty_level)===d).length}</td>)}
            <td className="px-2 py-2 text-right font-semibold">{mine.length}</td>
          </tr>;
        })}</tbody>
      </table></div>
      <p className="text-xs text-slate-600">Bảng này giúp phát hiện trường hợp câu khó tập trung vào một môn. Hệ thống tự chọn sẽ cố gắng rải độ khó theo tỷ lệ số câu từng môn khi ngân hàng đủ nguồn.</p>
    </div>}
    <h5 className="font-semibold text-sm">Phân bố loại câu</h5>
    {columns(TYPES.map((t,i)=>({name:t.name,expected:typeExpected[i],actual:typeActual[i]})))}
    <p className="text-xs text-slate-600">Barem là tỷ lệ mục tiêu để tham khảo. Bạn được thay/xóa câu và xác nhận đề ngay cả khi tỷ lệ thực tế khác Barem; hệ thống không tự ép hai tỷ lệ phải trùng nhau. Chỉ xác nhận khi bạn đã xem kỹ nội dung đề.</p>
  </section>;
}
