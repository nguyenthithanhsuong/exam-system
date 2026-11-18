import { randomInt } from 'node:crypto';
import { QUESTION_TYPES, type TypeCounts } from './rule-type-quota.js';

export type SubjectShare = { campaignSubjectId: string; count: number };
type Question = {id:string; type:string; difficulty_level:number; pool_id_relation:{subject_id:string}};
export type DifficultyRow = {difficulty_level:number|null;quantity:number};

// Unbiased Fisher–Yates draws: selecting different questions must not depend on DB order.
export function secureShuffle<T>(source: readonly T[]): T[] {
  const result = [...source];
  for (let i = result.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/** Convert a percentage for every campaign_subject to exact question counts with largest remainder. */
export function resolveSubjectShares(
  input:unknown, subjects:readonly {id:string}[], total:number,
): SubjectShare[] {
  if(!input || typeof input!=='object' || Array.isArray(input)) throw Error('Phải nhập phần trăm cho từng môn');
  const v=input as Record<string,unknown>;
  if(v.mode!=='PERCENT'||!v.values||typeof v.values!=='object'||Array.isArray(v.values))
    throw Error('Phân bổ các môn phải dùng tỷ lệ phần trăm');
  const values=v.values as Record<string,unknown>;
  if(subjects.length<2 || subjects.length>20||total<subjects.length) throw Error('Đề đa môn cần ít nhất một câu cho từng môn');
  const ids=subjects.map(s=>s.id);
  if(Object.keys(values).some(id=>!ids.includes(id)))throw Error('Có môn không thuộc đợt thi');
  const rates=ids.map(id=>values[id]);
  if(rates.some(x=>typeof x!=='number'||!Number.isFinite(x)||x<=0||x>100))
    throw Error('Mỗi môn phải có tỷ lệ lớn hơn 0 và không quá 100%');
  const sum=rates.reduce<number>((a,x)=>a+Number(x),0);
  if(Math.abs(sum-100)>0.00001) throw Error(`Tổng tỷ lệ các môn phải bằng 100% (hiện ${sum.toFixed(2)}%)`);
  const raw=rates.map(x=>Number(x)*total/100);
  const counts=raw.map(Math.floor);
  const order=ids.map((_,i)=>i).sort((a,b)=>(raw[b]-counts[b])-(raw[a]-counts[a])||a-b);
  const remainder=total-counts.reduce((a,b)=>a+b,0);
  for(const i of order.slice(0,remainder))counts[i]++;
  if(counts.some(x=>x<1))throw Error('Có môn được phân 0 câu sau quy đổi; hãy tăng tỷ lệ hoặc tổng số câu');
  return ids.map((campaignSubjectId,i)=>({campaignSubjectId,count:counts[i]}));
}

export function parseStoredShares(raw:unknown, subjects:readonly {id:string}[], total:number):SubjectShare[]{
  if(!Array.isArray(raw)||raw.length!==subjects.length)throw Error('Cấu trúc chia môn không khớp đợt thi');
  const shares=raw as SubjectShare[];
  if(shares.some(x=>!x||typeof x.campaignSubjectId!=='string'||!Number.isInteger(x.count)||x.count<1)
    ||new Set(shares.map(x=>x.campaignSubjectId)).size!==shares.length
    ||shares.reduce((s,x)=>s+x.count,0)!==total
    ||subjects.some(s=>!shares.some(x=>x.campaignSubjectId===s.id)))throw Error('Số câu phân bổ theo môn không hợp lệ');
  return shares;
}

/** Select questions satisfying the three *simultaneous* marginals: subject, difficulty and question type.
 * Exact bounded search over subject × difficulty × type cells; no silent fallback to a nonconforming paper.
 * Fails explicitly if the search bound is reached.
 */
export function allocateSharedQuestions<Q extends Question>(
  questions:readonly Q[], shares:readonly {subjectId:string;count:number}[], rows:readonly DifficultyRow[], types:TypeCounts,
  exact=false,
):Q[]{
  const total=shares.reduce((s,x)=>s+x.count,0);
  if(total<1||total>200||rows.reduce((s,x)=>s+x.quantity,0)!==total||QUESTION_TYPES.reduce((s,t)=>s+types[t],0)!==total)
    throw Error('Tổng theo môn, độ khó và loại câu phải trùng nhau');
  const subjects=shares.map(s=>s.subjectId), difficulties=[1,2,3,4,5];
  if(new Set(subjects).size!==subjects.length)throw Error('Môn lặp trong phân bổ');
  const sDemand=shares.map(s=>s.count);
  const dDemand=difficulties.map(d=>rows.find(r=>r.difficulty_level===d)?.quantity||0);
  const tDemand=QUESTION_TYPES.map(t=>types[t]);
  const originalSDemand=[...sDemand], originalDDemand=[...dDemand], originalTDemand=[...tDemand];
  const targetDifficulty=originalSDemand.map(s=>originalDDemand.map(d=>s*d/total));
  const targetTypes=originalSDemand.map(s=>originalTDemand.map(t=>s*t/total));
  const usedDifficulty=originalSDemand.map(()=>[0,0,0,0,0]);
  const usedTypes=originalSDemand.map(()=>[0,0,0]);
  const cells:{s:number;d:number;t:number;questions:Q[]}[]=[];
  for(let s=0;s<subjects.length;s++)for(let d=0;d<5;d++)for(let t=0;t<3;t++){
    const group=questions.filter(q=>q.pool_id_relation.subject_id===subjects[s]&&q.difficulty_level===d+1&&q.type===QUESTION_TYPES[t]);
    if(group.length)cells.push({s,d,t,questions:secureShuffle(group)});
  }
  if(exact && questions.length!==total)throw Error(`Giỏ có ${questions.length} câu nhưng barem yêu cầu ${total}`);
  const missing:string[]=[];
  const lines:[number[],number,string][] = [];
  sDemand.forEach((v,i)=>lines.push([cells.filter(c=>c.s===i).map(c=>c.questions.length),v,`Môn ${subjects[i]}`]));
  dDemand.forEach((v,i)=>lines.push([cells.filter(c=>c.d===i).map(c=>c.questions.length),v,`Độ khó ${i+1}`]));
  tDemand.forEach((v,i)=>lines.push([cells.filter(c=>c.t===i).map(c=>c.questions.length),v,`${QUESTION_TYPES[i]}`]));
  for(const [caps,required,label] of lines){const available=caps.reduce((a,b)=>a+b,0);if(available<required)missing.push(`${label}: cần ${required}, có ${available}`);}
  if(missing.length)throw Error(`Không đủ câu: ${missing.slice(0,8).join('; ')}`);
  const capacity=cells.map(c=>c.questions.length);
  const supply=[...capacity], picked=Array(cells.length).fill(0) as number[];
  const marginalCost=(c:{s:number;d:number;t:number})=>{
    // Quadratic penalty: filling an underrepresented subject/difficulty is preferred.
    // Type distribution per subject is a softer objective (the Barem only fixes global totals).
    const dGap=usedDifficulty[c.s][c.d]-targetDifficulty[c.s][c.d];
    const tGap=usedTypes[c.s][c.t]-targetTypes[c.s][c.t];
    return 2*dGap+1 + 0.25*(2*tGap+1);
  };
  // Do not call randomInt *inside* a sort comparator: it would violate sort ordering.
  const randomTie=cells.map(()=>randomInt(0x7fffffff));
  const failed=new Set<string>();let visits=0;const LIMIT=250000;
  function solve(left:number):boolean{
    if(left===0)return true;
    if(++visits>LIMIT)throw Error('Bộ lọc ba chiều quá phức tạp; hãy điều chỉnh barem hoặc giảm số tổ hợp môn/độ khó/loại câu');
    const signature=[...sDemand,...dDemand,...tDemand,...supply].join(',');
    if(failed.has(signature))return false;
    // Check demand can still be met in currently compatible cells.
    const dims=[
      ...sDemand.map((n,i)=>({n,cells:cells.map((c,j)=>c.s===i?j:-1).filter(j=>j>=0),key:`S${i}`})),
      ...dDemand.map((n,i)=>({n,cells:cells.map((c,j)=>c.d===i?j:-1).filter(j=>j>=0),key:`D${i}`})),
      ...tDemand.map((n,i)=>({n,cells:cells.map((c,j)=>c.t===i?j:-1).filter(j=>j>=0),key:`T${i}`})),
    ].filter(x=>x.n>0).map(x=>({ ...x,eligible:x.cells.filter(j=>supply[j]>0&&sDemand[cells[j].s]>0&&dDemand[cells[j].d]>0&&tDemand[cells[j].t]>0)}));
    for(const dim of dims)if(dim.eligible.reduce((sum,j)=>sum+supply[j],0)<dim.n){failed.add(signature);return false;}
    // Most-constrained marginal first; one question at a time, without duplicating IDs.
    dims.sort((a,b)=>(a.eligible.reduce((v,j)=>v+supply[j],0)-a.n)-(b.eligible.reduce((v,j)=>v+supply[j],0)-b.n)
      ||a.eligible.length-b.eligible.length||a.key.localeCompare(b.key));
    const target=dims[0];if(!target){failed.add(signature);return false;}
    const options=[...target.eligible].sort((a,b)=>{
      const x=cells[a],y=cells[b];
      // First prefer a balanced subject/difficulty mix; randomize equally good choices.
      // Backtracking still enforces every hard subject/difficulty/type quota.
      return marginalCost(x)-marginalCost(y) || supply[a]-supply[b] || randomTie[a]-randomTie[b];
    });
    for(const j of options){const c=cells[j];
      supply[j]--;picked[j]++;sDemand[c.s]--;dDemand[c.d]--;tDemand[c.t]--;
      usedDifficulty[c.s][c.d]++;usedTypes[c.s][c.t]++;
      if(solve(left-1))return true;
      supply[j]++;picked[j]--;sDemand[c.s]++;dDemand[c.d]++;tDemand[c.t]++;
      usedDifficulty[c.s][c.d]--;usedTypes[c.s][c.t]--;
    }
    failed.add(signature);return false;
  }
  if(!solve(total))throw Error('Không có cách chọn câu thỏa đồng thời tỷ lệ các môn, độ khó và loại câu. Hãy điều chỉnh barem hoặc bổ sung câu phù hợp.');
  if(!exact){
    // Local 2×2 exchanges redistribute difficult questions among subjects without
    // changing ANY hard marginal, and never selecting a question that does not exist.
    // Swapping (s1,d1,t1),(s2,d2,t2) into (s1,d2,t2),(s2,d1,t1)
    // preserves both subjects, both difficulties and both types.
    const index=new Map(cells.map((c,i)=>[`${c.s}/${c.d}/${c.t}`,i]));
    const cost=(s:number,d:number,value:number)=>{
      const delta=value-targetDifficulty[s][d];
      return delta*delta;
    };
    for(let pass=0;pass<Math.min(total*2,300);pass++){
      let bestGain=1e-8;let swap: [number,number,number,number]|undefined;
      for(let a=0;a<cells.length;a++){
        if(!picked[a])continue;
        const x=cells[a];
        for(let b=a+1;b<cells.length;b++){
          if(!picked[b])continue;
          const y=cells[b];
          if(x.s===y.s||x.d===y.d)continue;
          const c=index.get(`${x.s}/${y.d}/${y.t}`);
          const d=index.get(`${y.s}/${x.d}/${x.t}`);
          if(c===undefined||d===undefined||picked[c]>=capacity[c]||picked[d]>=capacity[d])continue;
          const before=cost(x.s,x.d,usedDifficulty[x.s][x.d])+cost(x.s,y.d,usedDifficulty[x.s][y.d])
            +cost(y.s,x.d,usedDifficulty[y.s][x.d])+cost(y.s,y.d,usedDifficulty[y.s][y.d]);
          const after=cost(x.s,x.d,usedDifficulty[x.s][x.d]-1)+cost(x.s,y.d,usedDifficulty[x.s][y.d]+1)
            +cost(y.s,x.d,usedDifficulty[y.s][x.d]+1)+cost(y.s,y.d,usedDifficulty[y.s][y.d]-1);
          const gain=before-after;
          if(gain>bestGain){bestGain=gain;swap=[a,b,c,d];}
        }
      }
      if(!swap)break;
      const [a,b,c,d]=swap;const x=cells[a],y=cells[b];
      picked[a]--;picked[b]--;picked[c]++;picked[d]++;
      usedDifficulty[x.s][x.d]--;usedDifficulty[x.s][y.d]++;
      usedDifficulty[y.s][y.d]--;usedDifficulty[y.s][x.d]++;
    }
  }
  const result=cells.flatMap((c,i)=>c.questions.slice(0,picked[i]));
  if(exact&&result.length!==questions.length)throw Error('Giỏ chưa tuân thủ barem chung');
  // The visual order is randomized as well, not grouped by subject or difficulty.
  return exact?result:secureShuffle(result);
}
