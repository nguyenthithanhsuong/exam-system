import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync, existsSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { randomBytes } from 'node:crypto';
import net from 'node:net';

const root = resolve(import.meta.dirname, '..');
const randomSecret = () => randomBytes(40).toString('hex');
async function freePort() {
  const server = net.createServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const port = server.address().port;
  await new Promise(resolve => server.close(resolve));
  return port;
}
async function waitFor(port){
  for(let i=0;i<100;i++){
    try{const response=await fetch(`http://127.0.0.1:${port}/api/health`);if(response.ok)return;}catch{}
    await new Promise(resolve=>setTimeout(resolve,40));
  }
  throw Error('Office server did not start');
}
test('faculty: authenticated editing drafts survive restart, exclude private roster data, and do not modify exams', {timeout:30_000},async()=>{
 const directory=mkdtempSync(join(tmpdir(),'exam-faculty-drafts-'));
 const port=await freePort(),secret=randomSecret(),key=randomSecret();
 const env={...process.env,KHAO_THI_DATA_DIR:directory,KHAO_THI_PORT:String(port),KHAO_THI_HOST:'127.0.0.1',OFFICE_ADMIN_TOKEN:secret,EXAM_TRANSFER_KEY:key};
 let child;
 const start=async()=>{child=spawn(process.execPath,[join(root,'khao-thi/server.mjs')],{cwd:root,env,stdio:'ignore'});await waitFor(port);};
 const stop=async()=>{if(child){child.kill();await new Promise(resolve=>child.once('exit',resolve));child=null;}};
 const req=async(path,method='GET',payload,authenticated=true)=>{
   const r=await fetch(`http://127.0.0.1:${port}/api${path}`,{method,headers:{...(authenticated?{Authorization:`Bearer ${secret}`}:{}) ,...(payload!==undefined?{'Content-Type':'application/json'}:{})},body:payload!==undefined?JSON.stringify(payload):undefined});
   return {status:r.status,data:await r.json()};
 };
 try{
  await start();
  assert.equal((await req('/ui-drafts')).status,200);
  assert.equal((await req('/ui-drafts','GET',undefined,false)).status,401);
  const payload={form:{name:'Đề kiểm tra'},paperCampaign:'c1',templateId:'m1',selectedIds:['q1','q2']};
  assert.equal((await req('/ui-drafts','PUT',{section:'papers',payload})).status,200);
  assert.deepEqual((await req('/ui-drafts')).data.papers.payload,payload);
  assert(existsSync(join(directory,'khao-thi.sqlite')));
  const snapshotDb=new DatabaseSync(join(directory,'khao-thi.sqlite'),{readOnly:true});
  assert(JSON.parse(snapshotDb.prepare(`SELECT value FROM AppMeta WHERE key='ui-drafts'`).get().value).sections.papers);snapshotDb.close();
  assert.equal(existsSync(join(directory,'question-bank.json')),false,'draft write must not persist entire bank');
  assert.equal((await req('/ui-drafts','PUT',{section:'rooms',payload:{students:[{code:'SV1',pin:'123456'}]}})).status,400,'never persist roster secrets');
  assert.equal((await req('/ui-drafts','PUT',{section:'papers',payload:{email:'example@example.test'}})).status,400,'email forbidden');
  assert.equal((await req('/ui-drafts','PUT',{section:'danger',payload:{name:'X'}})).status,400,'only allowed draft sections');
  assert.equal((await req('/ui-drafts','PUT',{section:'papers',payload:{text:'x'.repeat(65000)}})).status,400,'draft size limited');
  await stop();await start();
  assert.deepEqual((await req('/ui-drafts')).data.papers.payload,payload,'persisted across server restart');
  assert.equal((await req('/ui-drafts?section=papers','DELETE')).status,200);
  assert.equal((await req('/ui-drafts')).data.papers,undefined);
  const db=new DatabaseSync(join(directory,'khao-thi.sqlite'),{readOnly:true});
  assert(!db.prepare(`SELECT value FROM AppMeta WHERE key='ui-drafts'`).get().value.includes('q1'),'deleted draft no longer persisted');db.close();
 }finally{await stop();rmSync(directory,{recursive:true,force:true});}
});
