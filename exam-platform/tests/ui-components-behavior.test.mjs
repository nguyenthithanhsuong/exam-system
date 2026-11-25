import test from 'node:test';
import assert from 'node:assert/strict';
import { indexQuestionBank } from '../ui/question-tree.js';
import { bar, allocationStatus } from '../ui/components.js';
import { serveUiAsset, uiPolicy } from '../shared/ui-static.mjs';

test('allocation balance stays nonnegative, reports shortages and does not consume question-bank records',()=>{
 assert.deepEqual(allocationStatus(60,10),{total:60,selected:10,remaining:50,shortage:0});
 assert.deepEqual(allocationStatus(3,5),{total:3,selected:5,remaining:0,shortage:2});
 assert.deepEqual(allocationStatus(0,0),{total:0,selected:0,remaining:0,shortage:0});
 assert.deepEqual(allocationStatus(NaN,-1),{total:0,selected:0,remaining:0,shortage:0});
});

test('question tree isolates repeated CLO codes by subject, keeps empty CLOs and all difficulty groups',()=>{
 const subjects=[{id:'b',code:'M10',name:'Môn B',outcomes:[{code:'CLO1',title:'B1'}]},{id:'a',code:'M2',name:'Môn A',outcomes:[{code:'CLO1',title:'A1'},{code:'CLO2',title:'Trống'}]}];
 const questions=[{subjectId:'a',outcomeCode:'CLO1',difficulty:1},{subjectId:'a',outcomeCode:'CLO1',difficulty:'6'},{subjectId:'b',outcomeCode:'CLO1',difficulty:1}];
 const snapshot=structuredClone({subjects,questions}),groups=indexQuestionBank(subjects,questions);
 assert.deepEqual(groups.map(g=>g.subject.id),['a','b']);
 assert.equal(groups[0].count,2);assert.equal(groups[1].count,1);
 assert.equal(groups[0].outcomes.get('CLO1').levels.get(6),1);
 assert.equal(groups[1].outcomes.get('CLO1').levels.get(6),undefined);
 assert.equal(groups[0].outcomes.get('CLO2').count,0);
 assert.deepEqual({subjects,questions},snapshot,'indexing must not mutate the bank');
});
test('tree keeps questions whose older CLO metadata is missing and handles an empty bank',()=>{
 const groups=indexQuestionBank([{id:'a',code:'A',outcomes:[]}],[{subjectId:'a',outcomeCode:'LEGACY',difficulty:2}]);
 assert.equal(groups[0].outcomes.get('LEGACY').count,1);
 assert.deepEqual(indexQuestionBank([],[]),[]);
});
test('progress clamps invalid input and escapes labels instead of creating inline styles',()=>{
 assert.match(bar(140,100,'<img src=x onerror=alert(1)>'),/value="100"/);
 assert.match(bar(-1),/value="0"/);assert.match(bar(NaN),/value="0"/);
 assert.match(bar(1,2,'"<&'),/aria-label="&quot;&lt;&amp;"/);
 assert.doesNotMatch(bar(10),/style=|<script|<img/);
});
const response=()=>({status:null,headers:null,bytes:null,writeHead(status,headers){this.status=status;this.headers=headers;},end(bytes){this.bytes=bytes;}});
test('shared assets are restricted to explicit public files with MIME, HEAD and method handling',()=>{
 for(const [url,mime] of [['/ui/tokens.css','text/css'],['/ui/question-tree.js','text/javascript'],['/ui/assets/uhs-emblem.png','image/png'],['/ui/assets/InterVariable.woff2','font/woff2']]){
  const res=response();assert.equal(serveUiAsset(url,{method:'GET'},res),true);assert.equal(res.status,200);assert.ok(res.headers['Content-Type'].startsWith(mime));assert.ok(res.bytes.length>0);assert.equal(res.headers['X-Content-Type-Options'],'nosniff');
  const head=response();serveUiAsset(url,{method:'HEAD'},head);assert.equal(head.status,200);assert.equal(head.bytes,undefined);
 }
 for(const path of ['/ui/../khao-thi/.env','/ui/%2e%2e/.env','/ui/assets/../../thi/data/thi-lan.sqlite','/ui/components.js/extra','/ui/.env','/shared/ui-static.mjs']){
  const res=response();assert.equal(serveUiAsset(path,{method:'GET'},res),false);assert.equal(res.status,null);
 }
 const post=response();serveUiAsset('/ui/components.js',{method:'POST'},post);assert.equal(post.status,405);
 assert.doesNotMatch(uiPolicy,/unsafe-inline|unsafe-eval|https?:/);
});
