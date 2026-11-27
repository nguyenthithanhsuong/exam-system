import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const read=p=>readFileSync(new URL('../../khao-thi/public/'+p,import.meta.url),'utf8');
const source=read('app.js');
// Exercise the actual rendering functions with an isolated state and minimal DOM doubles.
function fixture(){
 const room=(id,subjectId,paperId,lockedAt=null,exports=[])=>({id,subjectId,paperId,lockedAt,exports,code:id,physicalCode:'LAB1',students:['SV1'],proctorCodes:[]});
 const c={id:'c1',code:'KY1',name:'Kỳ 1',durationMinutes:90,subjectIds:['s1','s2','s3'],subjectExams:['s1','s2','s3'].map(subjectId=>({subjectId})),rooms:[room('r1','s1','p1'),room('r2',null,'p2','locked',[{}])],proctors:[]};
 const c2={...c,id:'c2',code:'KY2',rooms:[]};
 const state={campaigns:[c,c2],papers:[{id:'p1',campaignId:'c1',subjectId:'s1',status:'LOCKED',title:'Đề 1'},{id:'p2',campaignId:'c1',subjectId:'s2',status:'LOCKED',title:'Đề 2'}]};
 const elements={'room-campaign':{value:'c1'},'room-subject':{value:'s1'},'auto-rooms':{},'list-rooms':{innerHTML:'',folds:[],querySelectorAll(){return this.folds;}},'export-rooms':{innerHTML:'',folds:[],querySelectorAll(){return this.folds;}},'handoff-search':{value:''}};
 const html=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const context=vm.createContext({state,el:id=>elements[id],val:id=>elements[id].value,html,byId:(xs,id)=>xs.find(x=>x.id===id),nameOf:id=>id,fmt:String,sortItems:xs=>xs});
 vm.runInContext(source.slice(source.indexOf('function roomSubjectId('),source.indexOf("document.addEventListener('click',e=>{",source.indexOf('function drawExport('))),context);
 const call=(fn,...args)=>context[fn](...args);
 return {c,c2,elements,call};
}
test('assigned subjects are hidden from the allocation picker; reset and switching campaigns restore eligible subjects',()=>{
 const {c,elements,call}=fixture(),picker=elements['room-subject'];
 call('renderRoomSubjects','s1');assert.match(picker.innerHTML,/value="s3"/);assert.doesNotMatch(picker.innerHTML,/value="s[12]"/);assert.equal(picker.disabled,false);
 c.rooms.push({...c.rooms[0],id:'r3',subjectId:'s3'});call('renderRoomSubjects','s3');assert.equal(picker.disabled,true);assert.equal(elements['auto-rooms'].disabled,true);
 c.rooms=c.rooms.filter(r=>r.id!=='r1');call('renderRoomSubjects');assert.match(picker.innerHTML,/value="s1"/);assert.equal(elements['auto-rooms'].disabled,false);
 elements['room-campaign'].value='c2';call('renderRoomSubjects');for(const id of ['s1','s2','s3'])assert(picker.innerHTML.includes(`value="${id}"`));
});
test('assigned room sections preserve collapse state and expose reset only for unlocked subject groups',()=>{
 const {elements,call}=fixture(),list=elements['list-rooms'];call('drawRoom');assert.equal((list.innerHTML.match(/class="room-session-group assigned-room-fold"/g)||[]).length,2);
 assert.match(list.innerHTML,/data-reset-subject-rooms="c1:s1"\s*>/);assert.match(list.innerHTML,/data-reset-subject-rooms="c1:s2" disabled/);assert.match(list.innerHTML,/data-lock-subject-rooms="c1:s1"/);
 list.folds=[{dataset:{roomFold:JSON.stringify(['assigned','c1','s1'])},open:false}];call('drawRoom');assert.match(list.innerHTML,/data-room-fold="\[&quot;assigned&quot;,&quot;c1&quot;,&quot;s1&quot;\]"\s*>/);
});
test('handoff groups by campaign and subject with one non-wrapping scroll row and unchanged export controls',()=>{
 const {elements,call}=fixture();call('drawExport');const markup=elements['export-rooms'].innerHTML;
 assert.equal((markup.match(/class="export-campaign-fold"/g)||[]).length,2);assert.equal((markup.match(/class="room-session-group export-subject-fold"/g)||[]).length,6);assert.equal((markup.match(/class="room-export-row"/g)||[]).length,2);
 assert.match(markup,/data-export="c1:r1"/);assert.match(markup,/data-export="c1:r2"\s*>Xuất lại gói thi<\/button>/);assert.match(markup,/data-export-pins="c1:r2"/);
 assert.doesNotMatch(read('index.html'),/Một kỳ thi có thể xuất nhiều gói trong nhiều ngày/);assert.match(read('styles.css'),/\.room-export-row\{[^}]*flex-flow:row nowrap;[^}]*overflow-x:auto/);
});
