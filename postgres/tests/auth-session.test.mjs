import test from 'node:test';import assert from 'node:assert/strict';import {createSessionRegistry} from '../auth-session.mjs';
const key='a'.repeat(48);
test('JWT access expiration, rotation, revocation, app isolation and refresh replay',()=>{
 let now=1_800_000_000_000;const opts={clock:()=>now,accessMs:60000,sessionMs:600000};const office=createSessionRegistry('khao-thi',key,opts),lan=createSessionRegistry('thi',key,opts);
 const first=office.create({code:'admin',role:'ADMIN'});assert.equal(first.token.split('.').length,3);assert.equal(office.access(first.token).code,'admin');assert.equal(lan.access(first.token),null);assert.equal(office.access(first.token+'x'),null);assert.notEqual(first.session.refreshHash,first.refreshToken);
 now+=61000;assert.equal(office.access(first.token),null);const second=office.rotate(first.refreshToken);assert.equal(office.access(second.token).sid,first.session.sid);assert.throws(()=>office.rotate(first.refreshToken));office.revoke(second.token);assert.equal(office.access(second.token),null);assert.throws(()=>office.rotate(second.refreshToken));
});
test('student refresh policy blocks released session and registry does not prolong absolute expiry',()=>{let now=1_800_000_000_000;const r=createSessionRegistry('thi',key,{clock:()=>now,accessMs:30000,sessionMs:60000});const a=r.create({code:'SV1',role:'STUDENT',bundleId:'b'});assert.throws(()=>r.rotate(a.refreshToken,()=>false));now+=45000;const b=r.rotate(a.refreshToken,()=>true);now+=16000;assert.equal(r.access(b.token),null);assert.throws(()=>r.rotate(b.refreshToken));});
