import { stopTestServersAndRemoveTemp } from './process-cleanup.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import net from 'node:net';
import { randomBytes } from 'node:crypto';
const root = resolve(import.meta.dirname, '..');
async function freePort() { const server = net.createServer(); await new Promise((ok, bad)=>server.listen(0,'127.0.0.1',ok).once('error',bad)); const port=server.address().port; await new Promise(ok=>server.close(ok)); return port; }
async function wait(url, child) { for(let i=0;i<100;i++) { if(child.exitCode!==null)throw Error('Server died'); try { const r=await fetch(`${url}/api/health`);if(r.ok)return; }catch{} await new Promise(r=>setTimeout(r,50)); }throw Error('Server did not start'); }
test('office scoped seed and cleanup: preview, delete, export protection', {timeout:30_000}, async()=>{
 const dir=mkdtempSync(join(tmpdir(),'office-cleanup-'));
 const port=await freePort(),token=randomBytes(32).toString('hex'),key=randomBytes(48).toString('hex'),url=`http://127.0.0.1:${port}`;
 const child=spawn(process.execPath,[join(root,'khao-thi/server.mjs')],{cwd:root,stdio:'ignore',env:{...process.env,KHAO_THI_PORT:String(port),KHAO_THI_HOST:'127.0.0.1',KHAO_THI_DATA_DIR:dir,OFFICE_ADMIN_TOKEN:token,EXAM_TRANSFER_KEY:key}});
 const req=async(path,method='GET',body)=>{const r=await fetch(`${url}/api${path}`,{method,headers:{Authorization:`Bearer ${token}`,...(body!==undefined?{'Content-Type':'application/json'}:{})},body:body!==undefined?JSON.stringify(body):undefined});return {status:r.status,data:await r.json()};};
 try {
  await wait(url,child);
  const initial=await req('/state'); assert.equal(initial.data.campaigns.length,0);
  const seeded=await req('/demo/seed','POST',{}); assert.equal(seeded.status,200);
  const id=seeded.data.campaignId;
  const preview=await req(`/demo/cleanup/preview?campaignId=${id}`);
  assert.equal(preview.data.canDelete,true); assert.equal(preview.data.questions,36);assert.equal(preview.data.subjects,2);
  assert.equal((await req('/demo/cleanup','POST',{campaignId:id,confirm:'WRONG'})).status,400);
  const deleted=await req('/demo/cleanup','POST',{campaignId:id,confirm:'DELETE_OFFICE_DEMO'});
  assert.equal(deleted.status,200);assert.equal(deleted.data.deleted,true);
  const after=await req('/state');
  assert.equal(after.data.campaigns.length,0);assert.equal(after.data.subjects.length,0);assert.equal(after.data.questions.length,0);assert.equal(after.data.papers.length,0);
  const again=await req('/demo/seed','POST',{});assert.equal(again.status,200);
  const id2=again.data.campaignId;
  const snapshot=await req('/state'); const room=snapshot.data.campaigns.find(c=>c.id===id2).rooms[0];
  assert.equal((await req(`/export/${id2}/${room.id}`,'POST',{})).status,200);
  const protectedPreview=await req(`/demo/cleanup/preview?campaignId=${id2}`);
  assert.equal(protectedPreview.data.canDelete,false);
  assert.equal((await req('/demo/cleanup','POST',{campaignId:id2,confirm:'DELETE_OFFICE_DEMO'})).status,400);
 }finally {await stopTestServersAndRemoveTemp(child,dir);}
});
