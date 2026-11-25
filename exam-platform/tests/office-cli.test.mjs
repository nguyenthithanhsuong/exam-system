import { stopTestServersAndRemoveTemp } from './process-cleanup.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import net from 'node:net';
import { randomBytes } from 'node:crypto';
const root=resolve(import.meta.dirname,'..');
const exec=(file,args,env,cwd=root)=>new Promise((done,bad)=>{
 const child=spawn(process.execPath,[file,...args],{cwd,env:{...process.env,...env},stdio:['ignore','pipe','pipe']});
 let output='',error='';child.stdout.on('data',x=>output+=x);child.stderr.on('data',x=>error+=x);
 child.on('error',bad);child.on('close',exit=>done({exit,output,error}));
});
async function freePort(){const s=net.createServer();await new Promise((ok,bad)=>s.listen(0,'127.0.0.1',ok).once('error',bad));const port=s.address().port;await new Promise(ok=>s.close(ok));return port;}
test('command line demo workflow: preview -> seed -> cleanup preview -> cleanup', {timeout:30_000},async()=>{
 const dir=mkdtempSync(join(tmpdir(),'exam-office-cli-'));
 const port=await freePort(),token=randomBytes(32).toString('hex');
 const env={OFFICE_ADMIN_TOKEN:token,EXAM_TRANSFER_KEY:randomBytes(48).toString('hex'),KHAO_THI_HOST:'127.0.0.1',KHAO_THI_PORT:String(port),KHAO_THI_DATA_DIR:dir};
 const server=spawn(process.execPath,[join(root,'khao-thi/server.mjs')],{cwd:root,env:{...process.env,...env},stdio:'ignore'});
 const cli=(...args)=>exec(join(root,'scripts/demo-office.mjs'),args,env);
 try{
  let ready=false;for(let i=0;i<100;i++){try{const r=await fetch(`http://127.0.0.1:${port}/api/health`);if(r.ok){ready=true;break;}}catch{}await new Promise(r=>setTimeout(r,50));}
  assert.equal(ready,true);
  let run=await cli('--preview'); assert.equal(run.exit,0,run.error);assert.match(run.output,/DRY-RUN/);
  run=await cli('--list');assert.equal(run.exit,0);assert.doesNotMatch(run.output,/DEMO-OFFLINE-/);
  const file=join(dir,'seed-credentials.json');
  run=await cli('--apply','--confirm=SEED_OFFICE_DEMO',`--output=${file}`);assert.equal(run.exit,0,run.error);
  const credentials=JSON.parse(readFileSync(file,'utf8'));assert.equal(credentials.status,'CREATED');assert.equal(credentials.students.length,18);
  run=await cli('--cleanup',`--campaign-id=${credentials.campaignId}`);assert.equal(run.exit,0,run.error);assert.match(run.output,/CLEANUP PREVIEW/);
  run=await cli('--cleanup',`--campaign-id=${credentials.campaignId}`,'--apply','--confirm=DELETE_OFFICE_DEMO');assert.equal(run.exit,0,run.error);assert.match(run.output,/DELETED/);
  run=await cli('--list');assert.equal(run.exit,0);assert.doesNotMatch(run.output,/DEMO-OFFLINE-/);
 }finally{await stopTestServersAndRemoveTemp(server,dir);}
});
