import type { D } from "./ExamUI";

const typeOrder = ['MCQ_SINGLE', 'MCQ_MULTI', 'ESSAY'];
export function sortBasketIds(ids: string[], questionById: Map<string, D>): string[] {
  return [...ids].sort((a,b)=>{
    const x=questionById.get(a),y=questionById.get(b);
    const rank=(type:string)=>{const i=typeOrder.indexOf(type);return i>=0?i:typeOrder.length;};
    return rank(String(x?.type))-rank(String(y?.type))
      || Number(x?.difficulty_level||0)-Number(y?.difficulty_level||0)
      || String(x?.question_versions_question_id_rel?.[0]?.content||'').localeCompare(String(y?.question_versions_question_id_rel?.[0]?.content||''),'vi')
      || a.localeCompare(b);
  });
}
