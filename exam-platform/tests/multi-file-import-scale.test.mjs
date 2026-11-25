import test from 'node:test';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdtempSync,readdirSync,readFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {randomBytes} from 'node:crypto';
import net from 'node:net';
import {readSubjectsWorkbook} from '../khao-thi/subject-xlsx.mjs';
import {stopTestServersAndRemoveTemp} from './process-cleanup.mjs';
const root=resolve(fileURLToPath(new URL('../',import.meta.url)));
const secret=()=>randomBytes(38).toString('hex');
async function freePort(){const server=net.createServer();await new Promise(r=>server.listen(0,'127.0.0.1',r));const port=server.address().port;await new Promise(r=>server.close(r));return port;}
test('150 McMIX Word files can be staged by source then committed together (8,992 questions)', {timeout:180_000},async()=>{
 const dir=mkdtempSync(join(tmpdir(),'uhs-batch-150-')),port=await freePort(),token=secret();let server;
 const base=`http://127.0.0.1:${port}/api`;
 const api=async(path,method='GET',body)=>{const r=await fetch(base+path,{method,headers:{Authorization:`Bearer ${token}`,...(body===undefined?{}:{'Content-Type':'application/json'})},body:body===undefined?undefined:JSON.stringify(body)});const json=await r.json();assert.equal(r.status,200,JSON.stringify(json).slice(0,500));return json;};
 try{
  server=spawn(process.execPath,[join(root,'khao-thi/server.mjs')],{cwd:root,env:{...process.env,KHAO_THI_DATA_DIR:dir,KHAO_THI_PORT:String(port),OFFICE_ADMIN_TOKEN:token,EXAM_TRANSFER_KEY:secret()},stdio:'ignore'});
  for(let i=0;i<100;i++){try{if((await fetch(base+'/health')).ok)break;}catch{}await new Promise(r=>setTimeout(r,60));}
  const rows=readSubjectsWorkbook(readFileSync(join(root,'examples','Mock Data','MonHoc_CDR.xlsx'))),subjects=new Map();
  for(const [code,name,outcome,title] of rows){if(!subjects.has(code))subjects.set(code,{code,name,outcomes:[]});subjects.get(code).outcomes.push({code:outcome,title});}
  for(const subject of subjects.values())await api('/subjects','POST',subject);
  const all=[];
  for(const code of subjects.keys())for(const name of readdirSync(join(root,'examples','Mock Data','CauHoi',code)).filter(x=>x.endsWith('.docx'))){all.push({name:`${code}_${name}`,data:readFileSync(join(root,'examples','Mock Data','CauHoi',code,name)).toString('base64')});}
  assert.equal(all.length,150);
  const preview=await api('/questions/import/batch','POST',{mode:'append',updatedAt:null,files:all});
  assert.equal(preview.files.length,150);assert.equal(preview.items.length,8992);assert.equal(new Set(preview.items.map(x=>x.sourceId)).size,150);
  assert(preview.files.every(x=>x.count>=50&&x.count<=70));
  assert.equal((await api('/state')).questions.length,0);
  const stage=await api('/questions/import/draft');assert.equal(stage.items.length,8992);
  assert.equal(stage.items.find(x=>x.sourceFile===all[4].name).sourceId,preview.files[4].sourceId);
  const committed=await api('/questions/import/draft/commit','POST',{updatedAt:stage.updatedAt});assert.equal(committed.imported,8992);assert.equal(committed.duplicates,0);
  assert.equal((await api('/state')).questions.length,8992);
 }finally{await stopTestServersAndRemoveTemp(server?[server]:[],dir);}
});
