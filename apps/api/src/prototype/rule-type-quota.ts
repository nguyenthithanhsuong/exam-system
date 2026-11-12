/** Rule engine: difficulty/pool constraints and question-type counts are independent marginals. */
import { QUESTION_TYPE_IDS } from './question-type-registry.js';
export const QUESTION_TYPES = QUESTION_TYPE_IDS;
export type ExamQuestionType = (typeof QUESTION_TYPES)[number];
export type TypeCounts = Record<ExamQuestionType, number>;

const isRecord = (v: unknown): v is Record<string, unknown> => v !== null && typeof v === 'object' && !Array.isArray(v);

export function resolveTypeCounts(input: unknown, total: number): TypeCounts {
  if (!isRecord(input)) throw Error('Chưa cấu hình tỷ lệ/số câu cho từng loại câu hỏi');
  const mode = input.mode;
  const values = input.values;
  if ((mode !== 'PERCENT' && mode !== 'COUNT') || !isRecord(values)) throw Error('Chọn chế độ tỷ lệ % hoặc số câu và nhập đủ ba loại');
  const numbers = QUESTION_TYPES.map(type => {
    const n = values[type];
    if (typeof n !== 'number' || !Number.isFinite(n) || n < 0) throw Error(`Số lượng/tỷ lệ ${type} phải là số không âm`);
    return n;
  });
  const sum = numbers.reduce((a,b) => a+b,0);
  if (mode === 'COUNT') {
    if (numbers.some(n=>!Number.isInteger(n))) throw Error('Số câu của từng loại phải là số nguyên');
    if (sum !== total) throw Error(`Tổng số câu theo loại (${sum}) phải bằng tổng câu theo độ khó (${total})`);
    return Object.fromEntries(QUESTION_TYPES.map((t,i)=>[t,numbers[i]])) as TypeCounts;
  }
  if (numbers.some(n=>n>100) || Math.abs(sum-100)>0.000001) throw Error(`Tổng tỷ lệ 3 loại câu phải bằng 100% (hiện ${sum}%)`);
  // Largest-remainder allocation: deterministic tie breaking in SINGLE → MULTI → ESSAY order.
  const raw = numbers.map(n=>total*n/100);
  const counts = raw.map(Math.floor);
  const extras = total-counts.reduce((a,b)=>a+b,0);
  const order = QUESTION_TYPES.map((_,i)=>i).sort((a,b)=>(raw[b]-counts[b])-(raw[a]-counts[a]) || a-b);
  for(let i=0;i<extras;i++) counts[order[i]]++;
  return Object.fromEntries(QUESTION_TYPES.map((t,i)=>[t,counts[i]])) as TypeCounts;
}

export function storedTypeCounts(raw: unknown, total: number): TypeCounts | null {
  if (raw === null || raw === undefined) return null; // Historic rules without type quotas.
  if (!isRecord(raw)) throw Error('Phân bổ loại câu trong cấu trúc đề không hợp lệ');
  const vals = QUESTION_TYPES.map(t=>raw[t]);
  if (vals.some(v=>typeof v!=='number' || !Number.isInteger(v) || v<0) || vals.reduce<number>((s,v)=>s+Number(v),0)!==total)
    throw Error('Cấu trúc đề có phân bổ loại câu không khớp tổng số câu');
  return Object.fromEntries(QUESTION_TYPES.map((t,i)=>[t,Number(vals[i])])) as TypeCounts;
}

type QuestionLike = { id: string; type: string; difficulty_level: number; pool_id: string };
type RuleRow = { quantity: number; difficulty_level: number | null; question_type: string | null; pool_id: string | null; score_each?: unknown };
type Edge = { to:number; rev:number; cap:number };

/** Find a distinct set of questions satisfying ALL rule rows AND type quotas.
 * A max-flow is used to avoid greedy failures with overlapping difficulty/type conditions.
 * `exact` enforces that all supplied manual question IDs are used, no extras.
 */
export function allocateQuestions<Q extends QuestionLike>(
  questions: readonly Q[], rows: readonly RuleRow[], typeCounts: TypeCounts | null, exact=false,
): { questions: Q[]; scoreById: Map<string,number> } {
  const needed = rows.reduce((s,r)=>s+r.quantity,0);
  if (!needed || !Number.isInteger(needed) || needed>200 || rows.some(r=>!Number.isInteger(r.quantity)||r.quantity<1))
    throw Error('Tổng số câu theo cấu trúc phải từ 1 đến 200; mỗi dòng có ít nhất 1 câu');
  if (exact && questions.length!==needed) throw Error(`Giỏ câu hỏi có ${questions.length} câu nhưng cấu trúc yêu cầu ${needed}`);
  const source=0, firstRow=1, firstQuestion=firstRow+rows.length, firstType=firstQuestion+questions.length;
  const sink=firstType+QUESTION_TYPES.length;
  const graph: Edge[][]=Array.from({length:sink+1},()=>[]);
  const addEdge=(a:number,b:number,cap:number):Edge=>{
    const f:Edge={to:b,rev:graph[b].length,cap};
    const r:Edge={to:a,rev:graph[a].length,cap:0};
    graph[a].push(f);graph[b].push(r);return f;
  };
  const links: {row:number;question:number;edge:Edge}[]=[];
  rows.forEach((r,i)=>addEdge(source,firstRow+i,r.quantity));
  rows.forEach((r,i)=>questions.forEach((q,j)=>{
    if ((r.difficulty_level===null || r.difficulty_level===q.difficulty_level)
      && (r.question_type===null || r.question_type===q.type)
      && (r.pool_id===null || r.pool_id===q.pool_id)) {
      const edge=addEdge(firstRow+i,firstQuestion+j,1);
      links.push({row:i,question:j,edge});
    }
  }));
  questions.forEach((q,j)=>{
    const index=QUESTION_TYPES.indexOf(q.type as ExamQuestionType);
    if(index>=0) addEdge(firstQuestion+j,firstType+index,1);
  });
  QUESTION_TYPES.forEach((t,i)=>addEdge(firstType+i,sink,typeCounts?typeCounts[t]:needed));
  let flow=0;
  while(flow<needed){
    const level=new Int32Array(sink+1).fill(-1);level[source]=0;
    const queue=[source];
    for(let p=0;p<queue.length;p++)for(const e of graph[queue[p]])if(e.cap>0&&level[e.to]<0){level[e.to]=level[queue[p]]+1;queue.push(e.to)}
    if(level[sink]<0)break;
    const next=new Int32Array(sink+1);
    const dfs=(node:number,cap:number):number=>{
      if(node===sink)return cap;
      for(;next[node]<graph[node].length;next[node]++){
        const e=graph[node][next[node]];
        if(e.cap<=0||level[e.to]!==level[node]+1)continue;
        const pushed=dfs(e.to,Math.min(cap,e.cap));
        if(pushed){e.cap-=pushed;graph[e.to][e.rev].cap+=pushed;return pushed;}
      }
      return 0;
    };
    let pushed:number;
    while((pushed=dfs(source,needed-flow))>0)flow+=pushed;
  }
  if(flow!==needed){
    const shortages:string[]=[];
    for (let d=1;d<=5;d++) {
      const required=rows.filter(r=>r.difficulty_level===d).reduce((a,r)=>a+r.quantity,0);
      const found=questions.filter(q=>q.difficulty_level===d).length;
      if(required>found)shortages.push(`Độ khó ${d}: cần ${required}, có ${found} (thiếu ${required-found})`);
    }
    if(typeCounts)for(const type of QUESTION_TYPES){
      const required=typeCounts[type];
      const found=questions.filter(q=>q.type===type).length;
      if(required>found)shortages.push(`${type}: cần ${required}, có ${found} (thiếu ${required-found})`);
    }
    for(const r of rows){
      if(!r.pool_id && !r.question_type)continue;
      const found=questions.filter(q=>(r.difficulty_level===null||q.difficulty_level===r.difficulty_level)
        &&(r.question_type===null||q.type===r.question_type)
        &&(r.pool_id===null||q.pool_id===r.pool_id)).length;
      if(found<r.quantity)shortages.push(`Nhóm điều kiện mức ${r.difficulty_level??'tất cả'}, loại ${r.question_type??'tất cả'}: cần ${r.quantity}, có ${found}`);
    }
    const reason=shortages.length?shortages.slice(0,9).join('; '):
      'Đủ số câu riêng lẻ nhưng không có cách kết hợp cùng lúc độ khó, loại câu và kho câu. Hãy điều chỉnh phân bổ hoặc bổ sung câu đúng tổ hợp.';
    throw Error(`Không đủ câu phù hợp: chỉ ghép được ${flow}/${needed} câu. ${reason}.`);
  }
  const selected:Q[]=[];
  const scoreById=new Map<string,number>();
  for(const link of links)if(link.edge.cap===0){
    const q=questions[link.question];selected.push(q);
    const score=rows[link.row].score_each;
    if(score!==null&&score!==undefined)scoreById.set(q.id,Number(score));
  }
  if(exact&&selected.length!==questions.length)throw Error('Giỏ câu có câu không đáp ứng cấu trúc đề');
  return {questions:selected,scoreById};
}
