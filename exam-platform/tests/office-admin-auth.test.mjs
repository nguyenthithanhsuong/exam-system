import { stopTestServersAndRemoveTemp } from './process-cleanup.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { createServer } from 'node:net';
import { encodeOfficePassword, verifyOfficePassword, createOfficeSession, verifyOfficeSession } from '../khao-thi/office-auth.mjs';

const root=resolve(import.meta.dirname,'..');
const rand=()=>randomBytes(32).toString('hex');
async function freePort(){const s=createServer();await new Promise(r=>s.listen(0,'127.0.0.1',r));const port=s.address().port;await new Promise(r=>s.close(r));return port;}
function cli(args,cwd){return new Promise((resolveResult,reject)=>{
 const child=spawn(process.execPath,[join(root,'scripts/seed-office-admin.mjs'),...args],{cwd,stdio:['ignore','pipe','pipe']});
 let out='',err='';child.stdout.on('data',b=>out+=b);child.stderr.on('data',b=>err+=b);
 child.on('error',reject);child.on('close',code=>resolveResult({code,out,err}));
});}

test('scrypt password hash and signed sessions reject wrong password, tampering and expiration',()=>{
 const hash=encodeOfficePassword('A_good_random_password_1234');
 assert.equal(verifyOfficePassword('A_good_random_password_1234',hash),true);
 assert.equal(verifyOfficePassword('bad-password',hash),false);
 assert(!hash.includes('A_good_random_password_1234'));
 const secret=rand(),now=Date.now();const session=createOfficeSession('khaothi',secret,now);
 assert(verifyOfficeSession(session.token,'khaothi',secret,now));
 assert(!verifyOfficeSession(session.token,'another',secret,now));
 assert(!verifyOfficeSession(session.token,'khaothi',secret,now+8*60*60*1000+1));
 assert(!verifyOfficeSession(session.token+'a','khaothi',secret,now));
 assert(!verifyOfficeSession(session.token,'khaothi',rand(),now));
});

test('admin seed is preview-first, preserves existing secrets, does not store cleartext, blocks accidental overwrite', {timeout:20000},async()=>{
 const dir=mkdtempSync(join(tmpdir(),'exam-office-admin-seed-'));
 try{
  mkdirSync(join(dir,'khao-thi'));
  const original=`KHAO_THI_PORT=3000\nOFFICE_ADMIN_TOKEN=${rand()}\nEXAM_TRANSFER_KEY=${rand()}\n`;
  writeFileSync(join(dir,'khao-thi/.env'),original);
  let r=await cli([],dir);assert.equal(r.code,0);assert.equal(readFileSync(join(dir,'khao-thi/.env'),'utf8'),original);
  r=await cli(['--apply','--confirm=SEED_OFFICE_ADMIN'],dir);assert.equal(r.code,0,r.err);
  const match=r.out.match(/Password: ([^\r\n ]+)/);assert(match,'password displayed once');
  const contents=readFileSync(join(dir,'khao-thi/.env'),'utf8');
  assert(contents.includes('OFFICE_ADMIN_USERNAME=khaothi'));
  assert(contents.includes('OFFICE_ADMIN_PASSWORD_HASH=scrypt:'));
  assert(!contents.includes(match[1]));assert(contents.includes(original.trim()));
  r=await cli(['--apply','--confirm=SEED_OFFICE_ADMIN'],dir);assert.notEqual(r.code,0);
  assert.equal(readFileSync(join(dir,'khao-thi/.env'),'utf8'),contents,'no changes on rejected reseed');
  r=await cli(['--rotate','--apply','--confirm=ROTATE_OFFICE_ADMIN'],dir);assert.equal(r.code,0,r.err);
  assert.notEqual(readFileSync(join(dir,'khao-thi/.env'),'utf8'),contents);
 }finally{rmSync(dir,{force:true,recursive:true});}
});

test('live office login supports seeded user session and legacy private CLI token only', {timeout:20000}, async()=>{
 const temp=mkdtempSync(join(tmpdir(),'exam-office-auth-http-'));
 const port=await freePort(),secret=rand(),pwd='LocalOfficePassword@2026',hash=encodeOfficePassword(pwd);
 const env={...process.env,OFFICE_ADMIN_USERNAME:'khaothi',OFFICE_ADMIN_PASSWORD_HASH:hash,OFFICE_ADMIN_TOKEN:secret,EXAM_TRANSFER_KEY:rand(),KHAO_THI_HOST:'127.0.0.1',KHAO_THI_PORT:String(port),KHAO_THI_DATA_DIR:temp};
 const child=spawn(process.execPath,[join(root,'khao-thi/server.mjs')],{cwd:root,env,stdio:'ignore'});
 const url=`http://127.0.0.1:${port}/api`;
 async function req(path,method='GET',body,token){const res=await fetch(url+path,{method,headers:{...(token?{Authorization:`Bearer ${token}`}:{ }),...(body?{'Content-Type':'application/json'}:{})},body:body?JSON.stringify(body):undefined});return {status:res.status,body:await res.json()};}
 try{
  let started=false;for(let i=0;i<100;i++){try{const r=await req('/health');if(r.status===200){started=true;break;}}catch{}await new Promise(r=>setTimeout(r,50));}assert(started,'office server started');
  assert.equal((await req('/state')).status,401);
  assert.equal((await req('/auth/login','POST',{username:'khaothi',password:'bad'})).status,401);
  assert.equal((await req('/auth/login','POST',{username:'bad',password:pwd})).status,401);
  const auth=await req('/auth/login','POST',{username:'khaothi',password:pwd});assert.equal(auth.status,200);assert.equal(auth.body.username,'khaothi');
  assert.equal((await req('/state','GET',null,auth.body.token)).status,200);
  assert.equal((await req('/state','GET',null,secret)).status,200);
  assert.equal((await req('/state','GET',null,auth.body.token+'wrong')).status,401);
 }finally{await stopTestServersAndRemoveTemp(child,temp);}
});
