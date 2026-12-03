import test from 'node:test';
import assert from 'node:assert/strict';
import {readRuntimeSnapshot,replaceRuntimeTables,lanTables,model,keyFor} from '../tables.mjs';
import {openLanStore} from '../stores.mjs';
import {encodeLan,decodeLan,emptyRoomState,normalizeLanSnapshot} from '../lan-codec.mjs';
import {createLoginThrottle} from '../../shared/login-throttle.mjs';
// Simulates transactional revision increments, not actual PostgreSQL locking/trigger execution.
function fakeRevisionDb(tables,initial={}){
 let version=0n,rows=Object.fromEntries(tables.map(t=>[t,structuredClone(initial[t]||[])])),reads={},fail='';
 return {get rows(){return rows;},get reads(){return reads;},failOn(t){fail=t;},external(t,row){rows[t].push(row);version++;},async $disconnect(){},async $transaction(fn){
  const next=structuredClone(rows);let rev=version;
  const tx={storeRevision:{findUnique:async()=>({revision:rev})}};
  for(const t of tables){const k=keyFor(t);const mutate=()=>{if(fail===t)throw Error('injected write failure');rev++;};tx[t[0].toLowerCase()+t.slice(1)]={
   findMany:async()=>{reads[t]=(reads[t]||0)+1;return structuredClone(next[t]);},
   createMany:async({data})=>{mutate();next[t].push(...structuredClone(data));},
   deleteMany:async({where})=>{mutate();next[t]=next[t].filter(r=>!where[k].in.includes(r[k]));},
   update:async({where,data})=>{mutate();Object.assign(next[t].find(r=>r[k]===where[k]),data);}
  };}
  const result=await fn(tx);rows=next;version=rev;return result;
 }};
}
test('revision cache reads table contents once, skips unchanged reads, reloads external edits, rejects stale mutation',async()=>{
 const db=fakeRevisionDb(['Subject'],{Subject:[{id:'x',name:'old'}]});const t=['Subject'];
 const first=await readRuntimeSnapshot(db,t);assert.equal(db.reads.Subject,1);assert.equal(await readRuntimeSnapshot(db,t,first),first);assert.equal(db.reads.Subject,1);
 const next=await replaceRuntimeTables(db,t,first,{Subject:[{id:'x',name:'new'}]});assert.equal(next.version,1n);assert.equal(db.reads.Subject,1);
 db.external('Subject',{id:'y',name:'external'});await assert.rejects(replaceRuntimeTables(db,t,next,{Subject:[]}),/Database changed/);
 const loaded=await readRuntimeSnapshot(db,t,next);assert.equal(loaded.rows.Subject.length,2);assert.equal(db.reads.Subject,2);
});
test('LAN hot path never fetches historical archives; close appends archive and clears attempts atomically',async()=>{
 const state=emptyRoomState();state.bundle={bundleId:'b',campaign:{id:'c'},room:{code:'P1'}};state.attempts.s={status:'SUBMITTED',answers:{q:2}};state.exports=[{exportId:'e'}];
 const db=fakeRevisionDb(lanTables,{...encodeLan(state),CanceledPackage:[{id:'old',data:'historic'}]});const store=await openLanStore(db);
 await store.refresh();assert.equal(db.reads.CanceledPackage,undefined);assert.deepEqual(store.state.attempts.s.answers,{q:2});
 db.failOn('CanceledPackage');await assert.rejects(store.closeBundle('test close','CLOSE_P1'),/injected/);assert.equal(db.rows.StudentAttempt.length,1);assert.equal(db.rows.AttemptAnswer.length,1);assert.equal(db.rows.CanceledPackage.length,1);
 db.failOn('');await store.closeBundle('test close','CLOSE_P1');assert.equal(db.rows.CanceledPackage.length,2);assert.equal(db.rows.StudentAttempt.length,0);assert.equal(db.rows.AttemptAnswer.length,0);assert.deepEqual(JSON.parse(db.rows.CanceledPackage[1].data).attempts.s.answers,{q:2});assert.equal(db.reads.CanceledPackage,undefined);
});
test('answers normalize old snapshot with Unicode identifiers, preserve original indices and reject invalid values',()=>{
 const state=emptyRoomState();state.attempts['SV:é']={status:'IN_PROGRESS',answers:{'q:中':0,q2:3},marked:['q2']};const current=encodeLan(state);
 assert.equal(current.AttemptAnswer.length,2);assert(!Object.hasOwn(JSON.parse(current.StudentAttempt[0].data),'answers'));assert.deepEqual(decodeLan(current).attempts['SV:é'].answers,{'q:中':0,q2:3});
 const old={...current,StudentAttempt:[{...current.StudentAttempt[0],data:JSON.stringify(state.attempts['SV:é'])}]};delete old.AttemptAnswer;
 assert.deepEqual(normalizeLanSnapshot(old).AttemptAnswer,current.AttemptAnswer);assert.deepEqual(decodeLan(old).attempts['SV:é'].marked,['q2']);
 state.attempts['SV:é'].answers.q2=4;assert.throws(()=>encodeLan(state),/Invalid original answer index/);
});
test('login throttle expires, resets on success, and bounds tracking',()=>{
 let now=0;const t=createLoginThrottle({limit:2,windowMs:100,maxKeys:2,clock:()=>now});t.failure('a');t.failure('a');assert(t.blocked('a'));now=100;assert(!t.blocked('a'));t.failure('a');assert(!t.blocked('a'));t.failure('a');t.success('a');assert(!t.blocked('a'));t.failure('b');t.failure('c');t.failure('d');assert(!t.blocked('b'));
});
