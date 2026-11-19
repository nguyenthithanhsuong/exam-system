import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const file=relative=>readFileSync(new URL('../'+relative,import.meta.url),'utf8');
test('default ports and separate runtime configs',()=>{
 assert.match(file('khao-thi/server.mjs'),/KHAO_THI_PORT \|\| 3000/);
 assert.match(file('thi/server.mjs'),/THI_PORT \|\| 3001/);
 assert.match(file('khao-thi/.env.example'),/^KHAO_THI_PORT=3000$/m);
 assert.match(file('thi/.env.example'),/^THI_PORT=3001$/m);
 assert.doesNotMatch(file('khao-thi/server.mjs'),/from ['"].*prototype/);
 assert.doesNotMatch(file('thi/server.mjs'),/from ['"].*prototype/);
});
