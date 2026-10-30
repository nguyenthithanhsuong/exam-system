import {resolveSubjectShares,parseStoredShares,allocateSharedQuestions} from './rule-shared-allocation.js';

const subjects=['math','english','literature'].map(id=>({id}));
const questions=subjects.flatMap(s=>Array.from({length:5},(_,n)=>n+1).flatMap(d=>
  (['MCQ_SINGLE','MCQ_MULTI','ESSAY'] as const).flatMap(t=>Array.from({length:12},(_,i)=>({
    id:`${s.id}-${d}-${t}-${i}`,difficulty_level:d,type:t,pool_id_relation:{subject_id:s.id}
  })))));
const levels=[1,2,3,4,5].map(d=>({difficulty_level:d,quantity:20}));
const quotas={MCQ_SINGLE:60,MCQ_MULTI:30,ESSAY:10};

describe('Barem chung nhiều môn',()=>{
  it('đổi phần trăm ra đúng số câu bằng phần dư lớn nhất',()=>{
    const r=resolveSubjectShares({mode:'PERCENT',values:{math:40,english:35,literature:25}},subjects,100);
    expect(r.map(x=>x.count)).toEqual([40,35,25]);
    expect(parseStoredShares(r,subjects,100)).toEqual(r);
  });
  it('không chấp nhận tổng phần trăm khác 100',()=>{
    expect(()=>resolveSubjectShares({mode:'PERCENT',values:{math:40,english:30,literature:20}},subjects,100)).toThrow(/100%/);
  });
  it('chọn được 100 câu đúng ba chiều đồng thời',()=>{
    const selected=allocateSharedQuestions(questions,[{subjectId:'math',count:40},{subjectId:'english',count:35},{subjectId:'literature',count:25}],levels,quotas);
    expect(selected).toHaveLength(100);
    for(const [id,n] of [['math',40],['english',35],['literature',25]] as const)
      expect(selected.filter(q=>q.pool_id_relation.subject_id===id)).toHaveLength(n);
    for(const d of [1,2,3,4,5])expect(selected.filter(q=>q.difficulty_level===d)).toHaveLength(20);
    for(const [type,n] of Object.entries(quotas))expect(selected.filter(q=>q.type===type)).toHaveLength(n);
  });
  it('rải câu độ khó cao sang các môn khi ngân hàng đều có đủ nguồn',()=>{
    for(let repeat=0;repeat<5;repeat++){
      const selected=allocateSharedQuestions(questions,[{subjectId:'math',count:40},{subjectId:'english',count:35},{subjectId:'literature',count:25}],levels,quotas);
      for(const [subject,expected] of [['math',8],['english',7],['literature',5]] as const){
        const actual=selected.filter(q=>q.pool_id_relation.subject_id===subject&&q.difficulty_level===5).length;
        expect(Math.abs(actual-expected)).toBeLessThanOrEqual(2);
      }
    }
  });
  it('hai lượt tự chọn có thể cho các bộ câu hỏi khác nhau, không chỉ đổi thứ tự',()=>{
    const selected=Array.from({length:3},()=>allocateSharedQuestions(questions,[{subjectId:'math',count:40},{subjectId:'english',count:35},{subjectId:'literature',count:25}],levels,quotas)
      .map(q=>q.id).sort().join('|'));
    expect(new Set(selected).size).toBeGreaterThan(1);
  });
  it('khi một môn không có câu khó thì không tự gán câu khó không tồn tại',()=>{
    const limited=questions.filter(q=>q.pool_id_relation.subject_id!=='english'||q.difficulty_level!==5);
    const selected=allocateSharedQuestions(limited,[{subjectId:'math',count:40},{subjectId:'english',count:35},{subjectId:'literature',count:25}],levels,quotas);
    expect(selected.filter(q=>q.pool_id_relation.subject_id==='english'&&q.difficulty_level===5)).toHaveLength(0);
    expect(selected.filter(q=>q.difficulty_level===5)).toHaveLength(20);
  });
  it('chặn giỏ không đủ câu và môn thiếu nguồn',()=>{
    expect(()=>allocateSharedQuestions(questions.slice(0,99),[{subjectId:'math',count:40},{subjectId:'english',count:35},{subjectId:'literature',count:25}],levels,quotas,true)).toThrow();
    expect(()=>allocateSharedQuestions(questions.filter(q=>q.pool_id_relation.subject_id!=='english'),[{subjectId:'math',count:40},{subjectId:'english',count:35},{subjectId:'literature',count:25}],levels,quotas)).toThrow(/Môn english/);
  });
});
