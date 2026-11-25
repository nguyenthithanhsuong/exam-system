import { stopTestServersAndRemoveTemp } from './process-cleanup.mjs';
import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { randomBytes } from 'node:crypto';
import net from 'node:net';
const root=resolve(import.meta.dirname,'..');
const rand=()=>randomBytes(36).toString('hex');
async function port(){const s=net.createServer();await new Promise(r=>s.listen(0,'127.0.0.1',r));const p=s.address().port;await new Promise(r=>s.close(r));return p;}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
test('faculty matrix library: CDR/chapter + difficulty, CRUD, reusable snapshot, separate storage', {timeout:30_000},async()=>{
  const dir=mkdtempSync(join(tmpdir(),'faculty-matrix-')),p=await port(),auth=rand(),key=rand();
  const child=spawn(process.execPath,[join(root,'khao-thi/server.mjs')],{cwd:root,env:{...globalThis.process.env,OFFICE_ADMIN_TOKEN:auth,EXAM_TRANSFER_KEY:key,KHAO_THI_DATA_DIR:dir,KHAO_THI_PORT:String(p),KHAO_THI_HOST:'127.0.0.1'},stdio:'ignore'});
  const req=async(path,method='GET',payload)=>{
    const r=await fetch(`http://127.0.0.1:${p}/api${path}`,{method,headers:{Authorization:`Bearer ${auth}`,...(payload!==undefined?{'Content-Type':'application/json'}:{})},body:payload!==undefined?JSON.stringify(payload):undefined});return {status:r.status,data:await r.json()};
  };
  try{
    let ready=false;for(let i=0;i<100;i++){try{ready=(await fetch(`http://127.0.0.1:${p}/api/health`)).ok;if(ready)break;}catch{}await sleep(40);}
    assert(ready,'server listening');
    let r=await req('/subjects','POST',{code:'PRG',name:'Kỹ thuật lập trình',outcomes:[{code:'CH1',title:'Chương I'},{code:'CH2',title:'Chương II'}]});assert.equal(r.status,200,JSON.stringify(r.data));const subject=r.data;
    r=await req(`/subjects/${subject.id}`,'PATCH',{name:'Nhập môn lập trình',outcomes:[{code:'CH1',title:'Cơ bản'},{code:'CH2',title:'Nâng cao'},{code:'CH3',title:'Thuật toán'}]});assert.equal(r.status,200);assert.equal(r.data.outcomes.length,3);
    r=await req('/questions','POST',{subjectId:subject.id,outcomeCode:'CH1',difficulty:3,stem:'1+1 bằng?',choices:['1','2','3','4'],correctIndex:1});assert.equal(r.status,200);const question=r.data;
    r=await req('/subjects/'+subject.id,'PATCH',{outcomes:[{code:'CH2',title:'Nâng cao'}]});assert.equal(r.status,400,'cannot remove an in-use outcome');
    r=await req('/matrices','POST',{code:'MATRIX1',name:'Ma trận chuẩn đầu ra',rows:[{subjectId:subject.id,outcomeCode:'CH1',difficulty:3,count:1}]});assert.equal(r.status,200,JSON.stringify(r.data));const template=r.data;
    assert.equal((await req('/state')).data.matrices.length,1);
    assert.equal((await req('/matrices')).data.matrices[0].id,template.id);
    assert.equal((await req('/matrices/'+template.id)).data.code,'MATRIX1');
    r=await req('/matrices','POST',{code:'MATRIX1',name:'Trùng',rows:template.rows});assert.equal(r.status,400);
    r=await req('/matrices','POST',{code:'INVALID',name:'Sai CĐR',rows:[{subjectId:subject.id,outcomeCode:'FAKE',difficulty:1,count:1}]});assert.equal(r.status,400);
    r=await req('/matrices','POST',{code:'DUP',name:'Ô trùng',rows:[template.rows[0],template.rows[0]]});assert.equal(r.status,400);
    r=await req('/campaigns','POST',{code:'TERM1',name:'Kỳ thi thử',subjectIds:[subject.id],durationMinutes:30});assert.equal(r.status,200);const campaign=r.data;
    r=await req('/papers/preview','POST',{campaignId:campaign.id,templateId:template.id});assert.equal(r.status,200);assert.deepEqual(r.data.selectedIds,[question.id]);assert.equal(r.data.shortages.length,0);
    const extra=await req('/subjects','POST',{code:'ENG',name:'Tiếng Anh',outcomes:[{code:'ENG1',title:'Ngữ pháp'}]});
    assert.equal(extra.status,200);
    const foreign=await req('/matrices','POST',{code:'MT-ENG',name:'Ma trận Anh văn',rows:[{subjectId:extra.data.id,outcomeCode:'ENG1',difficulty:1,count:1}]});
    assert.equal(foreign.status,200);
    assert.equal((await req('/papers/preview','POST',{campaignId:campaign.id,templateId:foreign.data.id})).status,400,'template subject must belong to campaign');
    r=await req('/papers','POST',{campaignId:campaign.id,templateId:template.id,title:'Đề từ ma trận'});assert.equal(r.status,200,JSON.stringify(r.data));const paper=r.data;
    assert.equal(paper.templateId,template.id);assert.deepEqual(paper.selectedIds,[question.id]);assert.equal(paper.matrix[0].count,1);
    r=await req(`/matrices/${template.id}`,'PATCH',{name:'Đổi tên ma trận',rows:[{subjectId:subject.id,outcomeCode:'CH1',difficulty:3,count:2}]});assert.equal(r.status,200);
    const after=(await req('/state')).data;assert.equal(after.papers[0].matrix[0].count,1,'paper stores immutable snapshot of source matrix');assert.equal(after.matrices[0].rows[0].count,2);
    r=await req(`/matrices/${template.id}/clone`,'POST',{code:'MATRIX2',name:'Ma trận sao chép'});assert.equal(r.status,200);assert.notEqual(r.data.id,template.id);
    r=await req(`/matrices/${template.id}/archive`,'POST',{});assert.equal(r.status,200);assert(r.data.archivedAt);
    r=await req('/papers/preview','POST',{campaignId:campaign.id,templateId:template.id});assert.equal(r.status,400,'cannot use archived matrix for new paper');
    r=await req(`/papers/${paper.id}/lock`,'POST',{});assert.equal(r.status,200,'can lock paper using its saved matrix snapshot');
    r=await req('/subjects/'+subject.id,'PATCH',{outcomes:[{code:'CH2',title:'x'}]});assert.equal(r.status,400,'matrix or paper references prevent deleting CDR');
    const db=new DatabaseSync(join(dir,'khao-thi.sqlite'),{readOnly:true});
    assert.equal(db.prepare('SELECT COUNT(*) AS n FROM "ExamMatrix"').get().n,3);
    assert.equal(db.prepare('SELECT COUNT(*) AS n FROM "Question"').get().n,1);
    assert.equal(db.prepare('SELECT COUNT(*) AS n FROM "Subject"').get().n,2);
    db.close();
  }finally{await stopTestServersAndRemoveTemp(child,dir);}
});
