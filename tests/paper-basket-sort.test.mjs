import test from 'node:test';
import assert from 'node:assert/strict';
import { sortBasketIds } from '../apps/web/src/app/paper-basket-sort.ts';
const q=(type,difficulty)=>({type,difficulty_level:difficulty});
test('basket order: type first, then difficulty ascending within subject',()=>{
 const map = new Map([['a',q('ESSAY',1)],['b',q('MCQ_MULTI',3)],['c',q('MCQ_SINGLE',5)],
 ['d',q('MCQ_SINGLE',2)],['e',q('MCQ_MULTI',1)],['f',q('ESSAY',3)]]);
 assert.deepEqual(sortBasketIds(['a','b','c','d','e','f'],map),['d','c','e','b','a','f']);
});
test('sorting does not mutate selected question IDs',()=>{
 const ids=['2','1'];const map=new Map([['2',q('ESSAY',1)],['1',q('MCQ_SINGLE',1)]]);
 assert.deepEqual(sortBasketIds(ids,map),['1','2']); assert.deepEqual(ids,['2','1']);
});
