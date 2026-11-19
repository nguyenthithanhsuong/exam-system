import test from 'node:test';
import assert from 'node:assert/strict';
import { parseRoster, createPlan, campaignFromRegistration, selectedRegistration, validatePreflight, answerForQuestion, ensureLocalApi, shuffleRolesSummary } from '../demo-exam/core.mjs';
const roster = Array.from({ length: 50 }, (_, i) => `sv${String(i+1).padStart(3,'0')}@example.test`);
const now = Date.parse('2026-11-02T07:00:00.000Z');
const registration = { id: 'reg', status: 'REGISTERED', exam_attempts_registration_id_rel: null, session_room_id_relation: {
  id: 'room', status: 'OPEN', opened_at: '2026-11-02T06:50:00Z', released_at: '2026-11-02T06:50:00Z',
  session_subject_id_relation: { end_time: '2026-11-02T09:00:00Z', paper_id_relation: { id: 'paper', status: 'LOCKED' },
    session_id_relation: { campaign_id: 'aaa', start_time: '2026-11-02T06:55:00Z', campaign_id_relation: { name: 'Demo' } } } } };
test('50 identities and exact 45/2/3 split', () => {
  assert.deepEqual(shuffleRolesSummary(createPlan(parseRoster('email\n'+roster.join('\n')))), { ANSWERED:45, BLANK:2, ABSENT:3 });
  assert.throws(() => parseRoster(roster.slice(1).join('\n')), /exactly 50/);
  assert.throws(() => parseRoster([...roster.slice(0,49),roster[0]].join('\n')), /Duplicate/);
});
test('select one campaign; never choose another one implicitly', () => {
  assert.equal(selectedRegistration([registration], 'aaa').registrationId, 'reg');
  assert.throws(() => selectedRegistration([registration], 'bbb'), /found 0/);
  assert.throws(() => selectedRegistration([registration,registration], 'aaa'), /found 2/);
});
test('reject early entry, closed room, existing attempts and expired campaigns', () => {
  const item = { mode:'ANSWERED', assignment: campaignFromRegistration(registration) };
  assert.doesNotThrow(() => validatePreflight(item,now,10,true));
  assert.throws(() => validatePreflight(item, Date.parse('2026-11-02T06:00:00Z'),10,true), /not started/);
  assert.throws(() => validatePreflight({...item, assignment:{...item.assignment, existingAttempt:{id:'x'}}},now,10,true), /Existing attempt/);
  assert.throws(() => validatePreflight(item, Date.parse('2026-11-02T09:00:00Z'),10,true), /ended/);
  assert.throws(() => validatePreflight({...item,assignment:{...item.assignment,room:{...item.assignment.room, released_at:null}}},now,10,true), /opened\/released/);
});
test('validate local safety',()=>{
  assert.equal(ensureLocalApi('http://localhost:4001/api/prototype'), 'http://localhost:4001/api/prototype');
  assert.throws(()=>ensureLocalApi('https://example.org/api/prototype'),/only accepts localhost/);
});
test('only valid MCQ choices; all essays nonempty and varied',()=>{
  for (const type of ['MCQ_SINGLE','MCQ_MULTI']) for (let i=0;i<100;i++){
    const r=answerForQuestion({id:`${type}-${i}`,type,options:['A','B','C','D'].map(key=>({key}))},roster[i%50],i,'test');
    assert(r.selected.every(k=>['A','B','C','D'].includes(k)));
    assert(new Set(r.selected).size===r.selected.length);
    if (type==='MCQ_SINGLE') assert(r.selected.length<=1);
  }
  const a=answerForQuestion({id:'1',type:'ESSAY',content:'Write a short essay'},roster[0],0);
  const b=answerForQuestion({id:'2',type:'ESSAY',content:'Giải thích'},roster[1],1);
  assert(a.essay.length>70 && b.essay.length>70 && a.essay!==b.essay);
});
