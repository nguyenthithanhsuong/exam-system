import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const read=f=>readFileSync(new URL('../'+f,import.meta.url),'utf8');
const office=read('khao-thi/public/app.js'),server=read('khao-thi/server.mjs');
test('past campaigns use the last scheduled subject deadline; unscheduled exams stay active',()=>{
 const code=office.slice(office.indexOf('const campaignEnded='),office.indexOf('const activeCampaigns='));
 const ended=vm.runInNewContext(code+'\ncampaignEnded');
 const now=Date.parse('2026-11-26T10:00:00Z'),old={plannedStart:'2026-11-26T08:00:00Z',durationMinutes:60},ongoing={plannedStart:'2026-11-26T09:30:00Z',durationMinutes:60};
 assert.equal(ended({subjectExams:[old]},now),true);assert.equal(ended({subjectExams:[old,ongoing]},now),false);assert.equal(ended({subjectExams:[old,{...old,plannedStart:null}]},now),false);assert.equal(ended({subjectIds:['a'],...old},now),true);
 assert.equal(ended({subjectExams:[{plannedStart:'2026-11-26T09:00:00Z',durationMinutes:60}]},now),true);
});
test('random matrix picker produces diverse distinct samples, exact counts and explicit shortages',()=>{
 const questions=Array.from({length:40},(_,i)=>({id:String(i),subjectId:'S',outcomeCode:i<20?'A':'B',difficulty:1}));
 const {randomInt}=requireCrypto;
 const code=server.slice(server.indexOf('function matrixStats('),server.indexOf('function validateSelected('));
 const pick=vm.runInNewContext(code+'\npickMatrix',{data:{questions},randomInt,find:(list,id)=>list.find(q=>q.id===id)});
 const matrix=['A','B'].map(outcomeCode=>({subjectId:'S',outcomeCode,difficulty:1,count:5}));const samples=new Set();
 for(let i=0;i<40;i++){const p=pick(matrix);assert.equal(p.selectedIds.length,10);assert.equal(new Set(p.selectedIds).size,10);assert(p.stats.every(x=>x.meets));samples.add([...p.selectedIds].sort().join(','));}
 assert(samples.size>1);const shortage=pick([{...matrix[0],count:25}]);assert.equal(shortage.selectedIds.length,20);assert.equal(shortage.shortages[0].short,5);
});
import * as requireCrypto from 'node:crypto';
test('notice is contained in banner and new confirmation controls exist',()=>{
 for(const app of ['khao-thi','thi']){const html=read(`${app}/public/index.html`),css=read(`${app}/public/styles.css`);assert.match(html,/id="notice"[^>]*><span id="notice-text"><\/span><button[^>]*id="notice-dismiss"[^>]*>×<\/button><\/div>/);assert.match(css,/#notice \.notice-dismiss\{position:static/);}
 const html=read('khao-thi/public/index.html');assert.match(html,/id="result-file" multiple/);assert.match(html,/id="paper-review-clear"/);assert.match(html,/id="past-campaigns"/);assert.doesNotMatch(office,/\bprompt\(/);assert.match(office,/Xác nhận lưu chính thức và khóa đề/);
});
function batchHarness({invalid='',duplicate=false,cancel=false,failWrite=''}={}){
 const files=['first','second'].map(name=>({name,size:10})),events=[],notices=[];
 const input={files,value:'selected'},receipts={replaceChildren(){}};
 const source=office.slice(office.indexOf('let resultImportBusy=false;'),office.indexOf('\ninitializeUi();'));
 const run=vm.runInNewContext(source+'\nprepareResultImport',{
  el:id=>id==='result-file'?input:receipts,readResultExchange:async file=>({name:file.name}),
  api:async (path,method,payload)=>{events.push(`${path}:${payload.name}`);if(path.endsWith('/preview')){if(payload.name===invalid)throw Error('invalid');return {campaignId:'C',roomId:duplicate?'R':payload.name,roomCode:'P1',received:2};}if(payload.name===failWrite)throw Error('write failed');return {summary:{received:2}};},
  html:x=>x,resultPreviewMarkup:()=>'',confirmHandoff:async()=>{events.push('confirm');return !cancel;},refresh:async()=>{events.push('refresh');},notice:(message,error)=>notices.push({message,error})
 });return {run,events,notices,input};
}
test('batch result import previews every file before confirmation and performs no writes on bad preview, duplicate or cancellation',async()=>{
 for(const opts of [{invalid:'second'},{duplicate:true},{cancel:true}]){const h=batchHarness(opts);if(opts.cancel)await h.run();else await assert.rejects(h.run(),/Chưa nhập file nào/);assert.equal(h.events.filter(e=>e.includes('/preview:')).length,2);assert(!h.events.some(e=>e.startsWith('/results/import:')));}
});
test('batch result import accepts same room code with distinct identities and reports partial write failure',async()=>{
 const h=batchHarness({failWrite:'second'});await h.run();assert.deepEqual(h.events,['/results/import/preview:first','/results/import/preview:second','confirm','/results/import:first','/results/import:second','refresh']);assert.match(h.notices[0].message,/1\/2 file/);assert.equal(h.notices[0].error,true);assert.equal(h.input.value,'selected');
 const success=batchHarness();await success.run();assert.equal(success.input.value,'');assert.match(success.notices[0].message,/2\/2 file/);
});
