/** Additional regression tests for question-bank improvements. Writes disposable test data. */
import { api, assert, login, uid, options1, makeQuestion, forbidden } from '../tests/helpers.mjs';

const results=[];
async function check(name, fn) {
  try { await fn(); results.push({name,ok:true}); console.log('PASS',name); }
  catch (err) { results.push({name,ok:false,error:err.message}); console.error('FAIL',name,err.message); }
}
const kt=await login('khaothi'), sv=await login('sv001'), gt=await login('giamthi');
let subject, q1, q2;
await check('Create subject with question pool', async () => {
  const code=`TS${uid().replace(/[^A-Za-z0-9]/g,'').slice(-16)}`.toUpperCase();
  subject=(await api(kt,'/subjects',{method:'POST',body:{code,name:`Kiểm thử ${code}`}})).data;
  assert.equal(subject.code,code);
  assert.ok((await api(kt,'/subjects')).data.some(x=>x.id===subject.id));
});
await check('Duplicate subject code rejected', async () => {
  await api(kt,'/subjects',{method:'POST',body:{code:subject.code,name:'Another subject'},allowed:[400]});
});
await check('Student and proctor cannot create subjects', async () => {
  await forbidden(sv,'/subjects','POST',{code:'NOACCESS',name:'Denied'});
  await forbidden(gt,'/subjects','POST',{code:'NOACCESS',name:'Denied'});
});
await check('Create valid questions in new subject', async () => {
  q1=await makeQuestion(kt,subject.id,'MCQ_SINGLE',`DUP ${uid()}`,options1);
  q2=await makeQuestion(kt,subject.id,'MCQ_SINGLE',`SEARCH ${uid()}`,options1);
  assert.ok(q1.id&&q2.id);
});
await check('Exact duplicate question rejected (manual creation)', async () => {
  await api(kt,'/questions',{method:'POST',body:{subjectId:subject.id,type:'MCQ_SINGLE',content:q1.question_versions_question_id_rel[0].content,options:options1,score:1,difficulty:1},allowed:[400]});
});
await check('Whitespace/case-normalized duplicate detected at import preview', async () => {
  const item={type:'MCQ_SINGLE',content:`  ${q1.question_versions_question_id_rel[0].content.toUpperCase()}  `,options:options1.map(o=>({...o,text:` ${o.text} `}))};
  const r=(await api(kt,'/questions/import/preview',{method:'POST',body:{subjectId:subject.id,items:[item]}})).data;
  assert.equal(r.errorCount,1);assert.match(r.rows[0].issues.join(' '),/Trùng/);
});
await check('Duplicate within the same import detected',async()=>{
  const item={type:'MCQ_SINGLE',content:`TEST ${uid()}`,options:options1};
  const r=(await api(kt,'/questions/import/preview',{method:'POST',body:{subjectId:subject.id,items:[item,item]}})).data;
  assert.equal(r.errorCount,1);assert.equal(r.validCount,1);
  await api(kt,'/questions/import',{method:'POST',body:{subjectId:subject.id,items:[item,item]},allowed:[400]});
});
await check('Invalid correct answers reported in preview',async()=>{
  const item={type:'MCQ_SINGLE',content:'Invalid',options:options1.map(o=>({...o,correct:false}))};
  const r=(await api(kt,'/questions/import/preview',{method:'POST',body:{subjectId:subject.id,items:[item]}})).data;
  assert.equal(r.errorCount,1);assert.match(r.rows[0].issues.join(' '),/Đáp án/);
});
await check('Empty import rejected',async()=>{
  await api(kt,'/questions/import/preview',{method:'POST',body:{subjectId:subject.id,items:[]},allowed:[400]});
});
await check('Batch archive and restore',async()=>{
  const ids=[q1.id,q2.id];
  assert.equal((await api(kt,'/questions/batch',{method:'POST',body:{ids,action:'archive'}})).data.updated,2);
  let qs=(await api(kt,`/questions?subjectId=${subject.id}`)).data;
  assert.ok(qs.filter(x=>ids.includes(x.id)).every(x=>x.status==='ARCHIVED'));
  assert.equal((await api(kt,'/questions/batch',{method:'POST',body:{ids,action:'restore'}})).data.updated,2);
  qs=(await api(kt,`/questions?subjectId=${subject.id}`)).data;
  assert.ok(qs.filter(x=>ids.includes(x.id)).every(x=>x.status==='ACTIVE'));
});
await check('Invalid bulk action or IDs rejected',async()=>{
  await api(kt,'/questions/batch',{method:'POST',body:{ids:[q1.id],action:'destroy'},allowed:[400]});
  await api(kt,'/questions/batch',{method:'POST',body:{ids:[],action:'archive'},allowed:[400]});
});
await check('Student forbidden from bulk operations and preview',async()=>{
  await forbidden(sv,'/questions/batch','POST',{ids:[q1.id],action:'archive'});
  await forbidden(sv,'/questions/import/preview','POST',{subjectId:subject.id,items:[]});
});
const failed=results.filter(r=>!r.ok);
console.log(`\nQuestion improvements: ${results.length-failed.length}/${results.length} PASS`);
if(failed.length)process.exitCode=1;
