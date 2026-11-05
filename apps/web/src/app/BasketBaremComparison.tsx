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
const LEVELS = [1,2,3,4,5];
const isId = (value: unknown): value is string => typeof value === 'string' && Boolean(value.trim());
const isCount = (value: unknown): value is number => typeof value === 'number' && Number.isInteger(value) && value >= 0;
const format = (value: number) => value.toLocaleString('vi-VN', { maximumFractionDigits: 1 });
const rate = (quantity: number | undefined, total: number | null) =>
  quantity !== undefined && total !== null && total > 0 ? 100 * quantity / total : null;
const percent = (value: number | null) => value === null ? '—' : `${format(value)}%`;

// Existing rules store integer quotas, not the original percentages of a reusable template.
function readQuota(rule: D | undefined) {
  const rows: D[] = Array.isArray(rule?.selection_rule_items_rule_id_rel) ? rule.selection_rule_items_rule_id_rel : [];
  const total = rows.length && rows.every(row => isCount(row.quantity) && row.quantity > 0)
    ? rows.reduce((sum, row) => sum + row.quantity, 0) : null;
  const difficulty = total !== null && rows.every(row => LEVELS.includes(row.difficulty_level))
    ? LEVELS.map(level => rows.filter(row => row.difficulty_level === level).reduce((sum, row) => sum + row.quantity, 0)) : null;
  const quotas = rule?.question_type_counts;
  const types = total !== null && quotas && TYPES.every(t => isCount(quotas[t.id])) &&
    TYPES.reduce((sum, t) => sum + quotas[t.id], 0) === total
    ? TYPES.map(t => quotas[t.id] as number) : null;
  return { total, difficulty, types };
}

export function BasketBaremComparison({questions,chosenIds,campaignSubjects,rules,sharedRuleId,selectedRuleId,compositeRuleIds,compositeMode,selectedCampaignSubjectId}:Props){
  const questionById = new Map(questions.map(q => [q.id, q]));
  const selected = chosenIds.map(id => questionById.get(id)).filter((q): q is D => Boolean(q));
  const rulesById = new Map(rules.map(r => [r.id, r]));
  const subjects = compositeMode ? campaignSubjects : campaignSubjects.filter(cs => cs.id === (selectedCampaignSubjectId || campaignSubjects[0]?.id));
  const subjectIds = new Set(subjects.map(cs => cs.subject_id).filter(isId));
  const unknownQuestions = chosenIds.length - selected.length + selected.filter(q => !subjectIds.has(q.pool_id_relation?.subject_id)).length;
  const reviews = subjects.map(cs => {
    const mine = isId(cs.subject_id) ? selected.filter(q => q.pool_id_relation?.subject_id === cs.subject_id) : [];
    const ruleId = compositeMode ? compositeRuleIds[cs.id] || (campaignSubjects.length === 1 ? selectedRuleId : '') : selectedRuleId;
    const candidate = rulesById.get(ruleId);
    const rule = !sharedRuleId && isId(cs.subject_id) && isId(cs.campaign_id) && candidate?.status === 'PUBLISHED' &&
      candidate.subject_id === cs.subject_id && candidate.campaign_id === cs.campaign_id && !candidate.subject_allocations &&
      (campaignSubjects.length > 1 ? candidate.campaign_subject_id === cs.id : candidate.campaign_subject_id === null)
      ? candidate : undefined;
    const target = readQuota(rule);
    const actualTotal = isId(cs.subject_id) && !unknownQuestions ? mine.length : null;
    const actualDifficulty = actualTotal !== null && mine.every(q => LEVELS.includes(q.difficulty_level))
      ? LEVELS.map(level => mine.filter(q => q.difficulty_level === level).length) : null;
    const actualTypes = actualTotal !== null && mine.every(q => TYPES.some(t => t.id === q.type))
      ? TYPES.map(t => mine.filter(q => q.type === t.id).length) : null;
    return { cs, rule, target, actualTotal, actualDifficulty, actualTypes };
  });
  const expectedTotal = reviews.length && reviews.every(r => r.target.total !== null)
    ? reviews.reduce((sum, r) => sum + (r.target.total as number), 0) : null;

  return <section className="space-y-4 bg-slate-50 rounded-xl p-3 border" aria-label="Đối chiếu Barem và giỏ câu hỏi">
    <div className="flex flex-wrap justify-between gap-2 items-center">
      <h4 className="font-semibold">Đối chiếu Barem và giỏ câu hỏi</h4>
      <span className="text-sm text-slate-700">Giỏ: <b>{chosenIds.length}</b> câu · Mục tiêu cộng các môn: {expectedTotal ?? '—'} câu</span>
    </div>
    <p className="text-xs text-slate-600">Mục tiêu được tính từ số câu đã lưu trong Barem hiện hành. Chênh lệch = thực tế − mục tiêu; đpt là điểm phần trăm.</p>
    {sharedRuleId && <p className="text-sm text-amber-800">Đang chọn Barem chung toàn đề. Không suy ra mục tiêu độ khó hoặc loại câu riêng cho từng môn.</p>}
    {unknownQuestions > 0 && <p className="text-sm text-amber-800">Có {unknownQuestions} câu thiếu dữ liệu hoặc chưa xác định được môn trong phạm vi đối chiếu. Chưa đủ dữ liệu để tính chính xác tỷ lệ từng môn.</p>}
    {!reviews.length && <p className="text-sm text-slate-600">Chưa có thông tin môn để đối chiếu.</p>}
    {reviews.map(({ cs, rule, target, actualTotal, actualDifficulty, actualTypes }) => {
      const name = cs.subject_id_relation?.name || cs.subject_id_relation?.code || 'Môn chưa có tên';
      const difference = actualTotal !== null && target.total !== null ? actualTotal - target.total : null;
      return <section key={cs.id} className="rounded-xl border bg-white p-3 space-y-3" aria-label={`Đối chiếu môn ${name}`}>
        <div className="flex flex-wrap justify-between items-start gap-2">
          <h5 className="font-semibold break-words">{name}</h5>
          <div className="text-sm text-right">
            <p className="font-semibold">{actualTotal ?? '—'} / {target.total ?? '—'} câu <span className="font-normal text-xs">(thực tế / mục tiêu)</span></p>
            <p>{difference === null ? 'Chênh lệch: —' : difference > 0 ? `Thừa ${difference} câu` : difference < 0 ? `Thiếu ${-difference} câu` : 'Đủ số câu'}</p>
          </div>
        </div>
        <p className="text-xs text-slate-500">{rule ? `Barem hiện hành: ${rule.name}` : 'Chưa có Barem riêng đúng phạm vi môn để đối chiếu mục tiêu.'}</p>
        {actualTotal === 0 && <p className="text-xs text-slate-500">Chưa chọn câu của môn này; chưa tính tỷ lệ thực tế.</p>}
        <table className="w-full table-fixed text-xs border-collapse">
          <colgroup><col className="w-[37%]"/><col className="w-[21%]"/><col className="w-[21%]"/><col className="w-[21%]"/></colgroup>
          <thead><tr className="border-b text-left">
            <th scope="col" className="py-2 pr-1">Tiêu chí</th>
            <th scope="col" className="py-2 px-1 text-right break-words">Mục tiêu</th>
            <th scope="col" className="py-2 px-1 text-right break-words">Thực tế</th>
            <th scope="col" className="py-2 pl-1 text-right break-words">Chênh lệch (đpt)</th>
          </tr></thead>
          {[
            { label: 'Độ khó', names: LEVELS.map(level => `Mức ${level}`), expected: target.difficulty, actual: actualDifficulty },
            { label: 'Loại câu hỏi', names: TYPES.map(t => t.name), expected: target.types, actual: actualTypes },
          ].map(group => <tbody key={group.label}>
            <tr><th scope="rowgroup" colSpan={4} className="text-left py-2 font-semibold">{group.label}</th></tr>
            {group.names.map((label, index) => {
              const expected = rate(group.expected?.[index], target.total);
              const actual = rate(group.actual?.[index], actualTotal);
              const delta = expected !== null && actual !== null ? actual - expected : null;
              return <tr key={label} className="border-b border-slate-100">
                <th scope="row" className="py-2 pr-1 text-left font-normal break-words">{label}</th>
                <td className="py-2 px-1 text-right">{percent(expected)}</td>
                <td className="py-2 px-1 text-right font-medium">{percent(actual)}</td>
                <td className="py-2 pl-1 text-right">{delta === null ? '—' : `${delta > 0 ? '+' : ''}${format(delta)}`}</td>
              </tr>;
            })}
          </tbody>)}
        </table>
      </section>;
    })}
    <p className="text-xs text-slate-600">Đủ số câu chưa đồng nghĩa khớp phân bố độ khó và loại câu. Các chênh lệch chỉ để đối chiếu, không tự chặn thao tác xác nhận đề hoặc thay đổi cách chọn câu.</p>
  </section>;
}
