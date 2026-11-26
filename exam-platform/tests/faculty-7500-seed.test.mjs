import { stopTestServersAndRemoveTemp } from './process-cleanup.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { randomBytes } from 'node:crypto';
import net from 'node:net';
import { fileURLToPath } from 'node:url';
import {readOfficeWorkbook} from '../khao-thi/subject-xlsx.mjs';
const root=resolve(fileURLToPath(new URL('../',import.meta.url)));
const samples=join(root,'scripts/legacy-fixtures/faculty-7500');
const manifest=JSON.parse(readFileSync(join(samples,'manifest.json'),'utf8'));
const uiHtml=readFileSync(join(root,'khao-thi/public/index.html'),'utf8');
const uiJs=readFileSync(join(root,'khao-thi/public/app.js'),'utf8');
const questionHeaders=['Mã môn','CĐR','Độ khó','Nội dung câu hỏi','Phương án A','Phương án B','Phương án C','Phương án D','Đáp án đúng','Giảng viên'];
const matrixHeaders=['Mã ma trận','Tên ma trận','Mã môn','CĐR','Độ khó','Số câu'];
const load=file=>{
 const rows=readOfficeWorkbook(readFileSync(join(samples,file)),file.startsWith('questions/')?questionHeaders:matrixHeaders);
 if(file.startsWith('questions/'))return {subjectCode:rows[0]?.[0],questions:rows.map(r=>({subjectCode:r[0],outcomeCode:r[1],difficulty:Number(r[2]),stem:r[3],choices:r.slice(4,8),correctIndex:'ABCD'.indexOf(r[8]),type:'MCQ_SINGLE'}))};
 const grouped=new Map();for(const r of rows){if(!grouped.has(r[0]))grouped.set(r[0],{code:r[0],name:r[1],rows:[]});grouped.get(r[0]).rows.push({subjectCode:r[2],outcomeCode:r[3],difficulty:Number(r[4]),count:Number(r[5])});}return {matrices:[...grouped.values()]};
};
async function randomPort(){const s=net.createServer();await new Promise(r=>s.listen(0,'127.0.0.1',r));const port=s.address().port;await new Promise(r=>s.close(r));return port;}
const rand=()=>randomBytes(36).toString('hex');
function runScript(args,env){return new Promise((resolvePromise,reject)=>{
  const proc=spawn(process.execPath,[join(root,'scripts/seed-faculty-7500.mjs'),...args],{cwd:root,env,stdio:['ignore','pipe','pipe']});
  let output='';proc.stdout.on('data',b=>output+=b);proc.stderr.on('data',b=>output+=b);
  proc.on('error',reject);proc.on('close',code=>resolvePromise({code,output}));
});}
test('fixtures: 25 chapter files × 300 = 7500 MCQ_SINGLE; uneven 6 difficulty buckets; 50 valid reusable matrices',()=>{
  assert.equal(manifest.subjects.length,5);
  const stems=new Set(), matrixCodes=new Set();
  let questionFiles=0,questionCount=0,matrices=0;
  for(const subject of manifest.subjects){
    assert.equal(subject.outcomes.length,5);
    assert.equal(subject.questionFiles.length,5);
    for(const file of subject.questionFiles){
      const payload=load(file);questionFiles++;
      assert.equal(payload.questions.length,300);
      assert.equal(payload.subjectCode,subject.code);
      for(const level of [1,2,3,4,5,6])assert.ok(payload.questions.filter(q=>q.difficulty===level).length>=5);
      for(const q of payload.questions){
        assert.equal(q.subjectCode,subject.code);
        assert.equal(q.type,'MCQ_SINGLE');
        assert.equal(q.choices.length,4);
        assert.equal(new Set(q.choices).size,4);
        assert.equal(typeof q.choices[q.correctIndex],'string');
        assert.ok(!stems.has(q.stem),`Duplicated: ${q.stem}`);
        stems.add(q.stem);questionCount++;
      }
    }
    const templates=load(subject.matricesFile).matrices;
    assert.equal(templates.length,10);
    for(const m of templates){
      assert.ok(!matrixCodes.has(m.code));matrixCodes.add(m.code);matrices++;
      assert.ok(m.rows.length<=100);
      for(const row of m.rows){
        assert.ok(row.difficulty>=1&&row.difficulty<=6);
        assert.ok(row.count<=50&&row.count>=5);
        assert.ok(subject.outcomes.some(x=>x.code===row.outcomeCode));
      }
    }
  }
  assert.equal(questionFiles,25);
  assert.equal(questionCount,7500);
  assert.equal(matrices,50);
  assert.match(uiHtml,/id=\"question-prev\"/);
  assert.match(uiHtml,/id=\"question-next\"/);
  assert.match(uiJs,/questionPageSize=20/);assert.match(uiHtml,/id="question-page-size"/);
});

test('full seed via actual HTTP API: 7500/50, idempotent rerun, invalid levels rejected', {timeout: 180_000},async()=>{
  const dir=mkdtempSync(join(tmpdir(),'faculty-7500-'));
  const port=await randomPort(), token=rand(), key=rand();
  const env={...process.env,OFFICE_ADMIN_TOKEN:token,EXAM_TRANSFER_KEY:key,KHAO_THI_PORT:String(port),KHAO_THI_HOST:'127.0.0.1',KHAO_THI_DATA_DIR:dir};
  const server=spawn(process.execPath,[join(root,'khao-thi/server.mjs')],{cwd:root,env,stdio:['ignore','pipe','pipe']});
  let serverLogs='';server.stderr.on('data',b=>serverLogs+=b);server.stdout.on('data',b=>serverLogs+=b);
  const api=async(path,method='GET',body)=>{
    const resp=await fetch(`http://127.0.0.1:${port}/api${path}`,{method,headers:{Authorization:`Bearer ${token}`,...(body===undefined?{}:{'Content-Type':'application/json'})},body:body===undefined?undefined:JSON.stringify(body)});
    return {status:resp.status,body:await resp.json()};
  };
  try{
    let ok=false;
    for(let i=0;i<100;i++){
      if(server.exitCode!==null)break;
      try{const r=await fetch(`http://127.0.0.1:${port}/api/health`);if(r.ok){ok=true;break;}}catch{}
      await new Promise(r=>setTimeout(r,60));
    }
    assert.ok(ok,`Server did not start: ${serverLogs}`);
    const preview=await runScript(['--preview'],env);
    assert.equal(preview.code,0,preview.output);
    const first=await runScript(['--apply','--confirm=SEED_FACULTY_7500'],env);
    assert.equal(first.code,0,first.output.slice(-3500));
    const state=(await api('/state')).body;
    assert.equal(state.subjects.length,5);
    assert.equal(state.questions.length,7500);
    assert.equal(state.matrices.length,50);
    for(const sub of state.subjects){
      assert.equal(sub.outcomes.length,5);
      for(const out of sub.outcomes)for(let level=1;level<=6;level++){
        assert.ok(state.questions.filter(q=>q.subjectId===sub.id&&q.outcomeCode===out.code&&q.difficulty===level).length>=5);
      }
    }
    const second=await runScript(['--apply','--confirm=SEED_FACULTY_7500'],env);
    assert.equal(second.code,0,second.output.slice(-2500));
    assert.match(second.output,/"questionsImported": 0/);
    assert.match(second.output,/"matricesCreated": 0/);
    const verify=await runScript(['--verify'],env);
    assert.equal(verify.code,0,verify.output.slice(-2500));
    for(const level of [0,7,2.5]){
      const invalid=await api('/questions/import','POST',{questions:[{
        subjectId:state.subjects[0].id, outcomeCode:'CH01',difficulty:level,type:'MCQ_SINGLE',stem:'Invalid test',
        choices:['A','B','C','D'],correctIndex:0,
      }]});
      assert.equal(invalid.status,400,`Difficulty ${level} must be rejected`);
    }
    const badMatrix=await api('/matrices','POST',{code:'INVALID-LEVEL-TEST',name:'Test',rows:[{
      subjectId:state.subjects[0].id,outcomeCode:'CH01',difficulty:7,count:1,
    }]});
    assert.equal(badMatrix.status,400);
    const final=(await api('/summary')).body;
    assert.equal(final.questions,7500);
    assert.equal(final.matrices,50);
  } finally{
    await stopTestServersAndRemoveTemp(server,dir);
  }
});
