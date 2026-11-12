import { allocateQuestions, resolveTypeCounts, storedTypeCounts } from './rule-type-quota.js';

const quota = { MCQ_SINGLE: 70, MCQ_MULTI: 20, ESSAY: 10 };
const example = Array.from({length:5},(_,i)=>i+1).flatMap(d =>
  ([['MCQ_SINGLE',7],['MCQ_MULTI',2],['ESSAY',1]] as const).flatMap(([type,count])=>
    Array.from({length:count},(_,n)=>({id:`${d}-${type}-${n}`,type,difficulty_level:d,pool_id:'pool'}))));
const rows = [1,2,3,4,5].map(d=>({quantity:10,difficulty_level:d,question_type:null,pool_id:null,score_each:d}));

describe('Cấu trúc đề – phân bố độ khó và loại câu',()=>{
  it('70/20/10% của 50 câu tạo ra 35/10/5',()=>{
    expect(resolveTypeCounts({mode:'PERCENT',values:quota},50)).toEqual({MCQ_SINGLE:35,MCQ_MULTI:10,ESSAY:5});
  });
  it('dùng phần dư lớn nhất để quy đổi % có số lẻ',()=>{
    expect(resolveTypeCounts({mode:'PERCENT',values:{MCQ_SINGLE:33.3,MCQ_MULTI:33.3,ESSAY:33.4}},3))
      .toEqual({MCQ_SINGLE:1,MCQ_MULTI:1,ESSAY:1});
  });
  it('số câu theo loại phải đúng bằng tổng theo độ khó',()=>{
    expect(()=>resolveTypeCounts({mode:'COUNT',values:quota},50)).toThrow();
    expect(resolveTypeCounts({mode:'COUNT',values:{MCQ_SINGLE:35,MCQ_MULTI:10,ESSAY:5}},50))
      .toEqual({MCQ_SINGLE:35,MCQ_MULTI:10,ESSAY:5});
  });
  it('từ chối tổng % khác 100%',()=>{
    expect(()=>resolveTypeCounts({mode:'PERCENT',values:{MCQ_SINGLE:60,MCQ_MULTI:20,ESSAY:10}},50)).toThrow();
  });
  it('chọn tự động đúng cả 5 độ khó và 3 loại câu',()=>{
    const selected=allocateQuestions(example,rows,resolveTypeCounts({mode:'PERCENT',values:quota},50));
    expect(selected.questions).toHaveLength(50);
    for(const d of [1,2,3,4,5]) expect(selected.questions.filter(q=>q.difficulty_level===d)).toHaveLength(10);
    expect(selected.questions.filter(q=>q.type==='MCQ_SINGLE')).toHaveLength(35);
    expect(selected.questions.filter(q=>q.type==='MCQ_MULTI')).toHaveLength(10);
    expect(selected.questions.filter(q=>q.type==='ESSAY')).toHaveLength(5);
  });
  it('giỏ thủ công bắt buộc chọn đúng số câu, đúng loại',()=>{
    expect(allocateQuestions(example,rows,{MCQ_SINGLE:35,MCQ_MULTI:10,ESSAY:5},true).questions).toHaveLength(50);
    expect(()=>allocateQuestions(example.slice(1),rows,{MCQ_SINGLE:35,MCQ_MULTI:10,ESSAY:5},true)).toThrow();
  });
  it('điều kiện chồng lấn không bị chọn tham lam sai',()=>{
    const questions=[
      {id:'a',type:'MCQ_MULTI',difficulty_level:1,pool_id:'pool'},
      {id:'b',type:'MCQ_SINGLE',difficulty_level:1,pool_id:'pool'},
    ];
    const criteria=[
      {quantity:1,difficulty_level:1,question_type:null,pool_id:null,score_each:1},
      {quantity:1,difficulty_level:1,question_type:'MCQ_MULTI',pool_id:null,score_each:2},
    ];
    const result=allocateQuestions(questions,criteria,{MCQ_SINGLE:1,MCQ_MULTI:1,ESSAY:0});
    expect(result.questions).toHaveLength(2);
    expect(result.scoreById.get('a')).toBe(2);
    expect(result.scoreById.get('b')).toBe(1);
  });
  it('báo thiếu nguồn khi một loại câu không đủ',()=>{
    expect(()=>allocateQuestions(example,rows,{MCQ_SINGLE:30,MCQ_MULTI:15,ESSAY:5})).toThrow(/MCQ_MULTI: cần 15, có 10/);
  });
  it('báo rõ khi mức độ khó thiếu nhiều câu, dù tổng ngân hàng đủ',()=>{
    const need=[{quantity:70,difficulty_level:1,question_type:null,pool_id:null},
      {quantity:20,difficulty_level:3,question_type:null,pool_id:null},
      {quantity:1,difficulty_level:5,question_type:null,pool_id:null}];
    expect(()=>allocateQuestions(example,need,{MCQ_SINGLE:64,MCQ_MULTI:18,ESSAY:9})).toThrow(/Độ khó 1: cần 70, có 10/);
  });
  it('không ghi đè điểm câu hỏi nếu rule không có điểm/câu',()=>{
    const noScore=rows.map(({score_each: _score_each,...rest})=>rest);
    expect(allocateQuestions(example,noScore,resolveTypeCounts({mode:'PERCENT',values:quota},50)).scoreById.size).toBe(0);
  });
  it('không gán lại barem cũ một cách tự động',()=>{
    expect(storedTypeCounts(null,50)).toBeNull();
  });
});
