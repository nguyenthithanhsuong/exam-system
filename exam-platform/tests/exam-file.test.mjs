import test from 'node:test';
import assert from 'node:assert/strict';
import {encodeExamFile,decodeExamFile} from '../shared/exam-file.mjs';
import {randomBytes} from 'node:crypto';
test('exam file round trip, unique nonce, tamper, wrong kind and key rejection',()=>{
 const old=process.env.EXAM_TRANSFER_KEY;try{
 process.env.EXAM_TRANSFER_KEY=randomBytes(32).toString('hex'); const value={id:'fixture',name:'Kết quả',answers:[1,2]};
 const a=encodeExamFile('exam-result',value), b=encodeExamFile('exam-result',value);
 assert.deepEqual(decodeExamFile('exam-result',a),value);assert.notDeepEqual(a,b);
 const damaged=Buffer.from(a);damaged[damaged.length-1]^=1;
 for(const bad of [damaged,a.subarray(0,10)])assert.throws(()=>decodeExamFile('exam-result',bad));
 assert.throws(()=>decodeExamFile('exam-package',a));process.env.EXAM_TRANSFER_KEY=randomBytes(32).toString('hex');assert.throws(()=>decodeExamFile('exam-result',a));
 }finally{if(old===undefined)delete process.env.EXAM_TRANSFER_KEY;else process.env.EXAM_TRANSFER_KEY=old;}
});

import { seal, unseal, digestEnvelope } from '../thi/secure.mjs';
test('result container preserves original envelope checksum used by receipt',()=>{
 const old=process.env.EXAM_TRANSFER_KEY;try{
 process.env.EXAM_TRANSFER_KEY=randomBytes(32).toString('hex');const original=seal('exam-result',{exportId:'fixture'});
 const file=encodeExamFile('exam-result',original);const imported=decodeExamFile('exam-result',file);
 assert.equal(digestEnvelope(imported),digestEnvelope(original));assert.deepEqual(unseal('exam-result',imported),{exportId:'fixture'});
 }finally{if(old===undefined)delete process.env.EXAM_TRANSFER_KEY;else process.env.EXAM_TRANSFER_KEY=old;}
});
