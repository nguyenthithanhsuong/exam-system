// Run after npm ci: node --test tests/monitoring-and-incidents.test.cjs
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');
const root = path.join(__dirname, '..', 'apps', 'web', 'src', 'app');
function loadPure(relative) {
  const source = fs.readFileSync(path.join(root, relative), 'utf8');
  const js = ts.transpileModule(source, { fileName: relative, compilerOptions: { module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022 } }).outputText;
  const module = {exports:{}};
  vm.runInNewContext(js,{module,exports:module.exports,Date,Map,Set,JSON,Number,Array,Object,String}, {filename:relative});
  return module.exports;
}
const {phaseOfRoom,filterMonitoringRooms,monitoringSummary} = loadPure('monitoring-utils.ts');
const {incidentHistory} = loadPure('incident-history.ts');
const {routeFor,viewFromPath} = loadPure('route-map.ts');
const t = Date.parse('2026-11-12T03:00:00Z');
function room(id, startOffsetMinutes, endOffsetMinutes, options={}) {
  const iso = offset => new Date(t+offset*60_000).toISOString();
  return { id, status:options.status || 'READY', opened_at:options.opened ?? iso(startOffsetMinutes), released_at:options.released ?? iso(startOffsetMinutes),
    room_id_relation:{code:'P-'+id,name:'Máy '+id},room_proctors_session_room_id_rel:options.proctor?[{status:'ACTIVE'}]:[],
    session_subject_id_relation:{end_time:iso(endOffsetMinutes), paper_id_relation:{title:'Đề chung'},session_id_relation:{start_time:iso(startOffsetMinutes),campaign_id_relation:{id:options.campaign || 'A',name:'Đợt A'}}},
  };
}
test('phase distinguishes scheduled, live, ended, and unready rooms',()=>{
  assert.equal(phaseOfRoom(room('future',60,120),t),'UPCOMING');
  assert.equal(phaseOfRoom(room('live',-10,40),t),'LIVE');
  assert.equal(phaseOfRoom(room('ended',-100,-10),t),'ENDED');
  assert.equal(phaseOfRoom(room('closed',-10,40,{status:'CLOSED'}),t),'ENDED');
  assert.equal(phaseOfRoom(room('unready',-10,40,{released:new Date(t+1000).toISOString()}),t),'NEEDS_ATTENTION');
});
test('filters by exact campaign, phase and room search without leaking other campaigns',()=>{
  const rows=[room('a',-10,40,{campaign:'A'}),room('b',-10,40,{campaign:'B'}),room('c',60,120,{campaign:'A'})];
  assert.deepEqual(Array.from(filterMonitoringRooms(rows,{campaignId:'A',phase:'LIVE',search:'P-A'},t), x=>x.id),['a']);
  assert.equal(filterMonitoringRooms(rows,{campaignId:'ALL',phase:'ALL',search:'no such room'},t).length,0);
});
test('summary never counts an ended room as missing active proctor',()=>{
  const rows=[room('a',-10,40,{proctor:true}),room('b',60,120),room('c',-200,-100)];
  assert.deepEqual(JSON.parse(JSON.stringify(monitoringSummary(rows,t))),{total:3,live:1,upcoming:1,ended:1,needsAttention:0,withoutProctor:1});
});
test('legacy incident notes survive later history events and duplicates are removed',()=>{
  const older={actorId:'kt',actorName:'A',at:'2026-11-01T00:00:00Z',note:'Báo cáo đã nhận'};
  const newer={actorId:'kt',actorName:'A',at:'2026-11-02T00:00:00Z',note:'Đã kết thúc',fromStatus:'REVIEWING',toStatus:'RESOLVED'};
  const events=incidentHistory({officeNotes:[older,newer],officeHistory:[newer]});
  assert.equal(events.length,2);
  assert.deepEqual(Array.from(events,x=>x.note),['Báo cáo đã nhận','Đã kết thúc']);
  assert.equal(events[0].toStatus,null);
  assert.equal(events[1].toStatus,'RESOLVED');
});
test('status-only transition is retained without inventing a note',()=>{
  const events=incidentHistory({officeHistory:[{fromStatus:'NEW',toStatus:'REVIEWING',at:'2026-11-12T00:00:00Z',note:null}]});
  assert.equal(events.length,1);
  assert.equal(events[0].note,null);
});
test('office monitoring has a distinct canonical URL',()=>{
  assert.equal(routeFor('KT','monitoring'),'/office/monitoring');
  assert.equal(viewFromPath('/office/monitoring').view,'monitoring');
});
