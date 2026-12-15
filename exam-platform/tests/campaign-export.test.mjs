import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { eligibleCampaignRooms, buildCampaignExport } from '../khao-thi/campaign-export.mjs';
import { unzipOffice } from '../shared/office-xlsx.mjs';

function fixture() {
  const makePaper = (id, subjectId, status = 'LOCKED') => ({id, subjectId, campaignId:'exam', status, matrix:[{subjectId}]});
  const papers = [makePaper('a','A'), makePaper('b','B','DRAFT'), makePaper('c','C')];
  const makeRoom = (id, subjectId, paperId) => ({id,code:'P1',subjectId,paperId,students:['SV1'],proctorCodes:['GT1','GT2'],exports:[]});
  const campaign = {id:'exam',code:'HK1',subjectIds:['A','B','C','D'],subjectExams:['A','B','C','D'].map(subjectId=>({subjectId,plannedStart:'2027-01-01T00:00:00Z'})),students:[{code:'SV1',pinHash:'original'}],rooms:[makeRoom('one','A','a'),makeRoom('two','B','b'),makeRoom('three','C','c'),makeRoom('four','D',null)]};
  campaign.rooms[0].exports.push({bundleId:'old',paperId:'a',at:'2026-01-01',packageEnvelope:{payload:'original'}});
  const audits = [{action:'EXISTING'}]; let saves = 0;
  const resolvePaper = (c,r) => { const matches = papers.filter(p=>p.campaignId===c.id && p.subjectId===r.subjectId && (r.paperId ? p.id===r.paperId : !p.legacyMultiSubject)); if(matches.length!==1) throw Object.assign(Error('no unique paper'),{status:409}); return matches[0]; };
  const exportRoom = async (c,r,a) => { if(r.exports.length){a.push({action:'REEXPORT',roomId:r.id});return {bundleId:r.exports[0].bundleId,envelope:r.exports[0].packageEnvelope};} const envelope={payload:r.id}; r.lockedAt='now';r.exports.push({bundleId:r.id,paperId:r.paperId,packageEnvelope:envelope});c.exportedAt='now';c.students[0].pinVault='new';a.push({action:'EXPORT',roomId:r.id});return {bundleId:r.id,envelope}; };
  const options = {campaign,papers,resolvePaper,exportRoom,audits,persist:async()=>{saves++;}};
  return {options,campaign,papers,audits,resolvePaper,saves:()=>saves};
}
test('only released or eligible locked subject rooms enter campaign ZIP',()=>{const f=fixture();assert.deepEqual(eligibleCampaignRooms(f.campaign,f.papers,f.resolvePaper).map(r=>r.id),['one','three']);});
test('explicit draft, wrong subject, no schedule, incomplete roster and ambiguous paper are not eligible',()=>{const f=fixture();f.campaign.rooms[0].exports=[];f.campaign.rooms[0].proctorCodes=[];f.campaign.rooms[2].paperId=null;f.papers.push({...f.papers[2],id:'c2'});assert.equal(eligibleCampaignRooms(f.campaign,f.papers,f.resolvePaper).length,0);f.campaign.rooms[2].paperId='c';f.campaign.subjectExams[2].plannedStart=null;assert.equal(eligibleCampaignRooms(f.campaign,f.papers,f.resolvePaper).length,0);});
test('ZIP contains separate packages even when room codes repeat; retry preserves envelope and PIN',async()=>{const f=fixture();const zip=await buildCampaignExport(f.options);const parts=unzipOffice(zip);assert.equal(parts.size,2);assert.deepEqual(JSON.parse(parts.get('goi-thi-HK1-P1-old.json')),{payload:'original'});assert.deepEqual(JSON.parse(parts.get('goi-thi-HK1-P1-three.json')),{payload:'three'});assert.equal(f.saves(),1);assert.equal(f.campaign.rooms[1].exports.length,0);assert.equal(f.campaign.rooms[3].exports.length,0);assert.equal(f.campaign.students[0].pinHash,'original');assert.deepEqual(await buildCampaignExport(f.options),zip);assert.equal(f.campaign.rooms[2].exports.length,1);assert.equal(f.saves(),2);});
test('room failure aborts whole batch without publishing new state or audits',async()=>{const f=fixture(),before=structuredClone(f.campaign),auditBefore=structuredClone(f.audits);const original=f.options.exportRoom;f.options.exportRoom=async(...args)=>{const result=await original(...args);if(args[1].id==='three')throw Error('invalid room');return result;};await assert.rejects(buildCampaignExport(f.options),/invalid room/);assert.deepEqual(f.campaign,before);assert.deepEqual(f.audits,auditBefore);assert.equal(f.saves(),0);});
test('size and count limits never publish packages',async()=>{for(const limits of [{maxBytes:1},{maxRooms:1}]){const f=fixture(),before=structuredClone(f.campaign);await assert.rejects(buildCampaignExport({...f.options,...limits}),{status:413});assert.deepEqual(f.campaign,before);assert.equal(f.saves(),0);}});
test('persistence failure restores in-memory campaign and audit entries',async()=>{const f=fixture(),before=structuredClone(f.campaign),auditBefore=structuredClone(f.audits);await assert.rejects(buildCampaignExport({...f.options,persist:async()=>{throw Error('database unavailable');}}),/database unavailable/);assert.deepEqual(f.campaign,before);assert.deepEqual(f.audits,auditBefore);});
test('no eligible room returns conflict, unexpected resolver error is not swallowed',async()=>{const f=fixture();f.campaign.rooms=[];await assert.rejects(buildCampaignExport(f.options),{status:409});const g=fixture();g.options.resolvePaper=()=>{throw new ReferenceError('missing helper');};await assert.rejects(buildCampaignExport(g.options),ReferenceError);});
test('runtime uses tested batch helper and same single-room exporter',()=>{const source=readFileSync(new URL('../khao-thi/postgres-runtime.mjs',import.meta.url),'utf8');assert.match(source,/await buildCampaignExport\(\{/);assert.match(source,/exportRoom: exportRoomPackage/);assert.match(source,/return exportRoomPackage\(c, room\)/);assert.doesNotMatch(source,/\bpapersForRoom\s*\(/);});


import { zipOffice } from '../shared/office-xlsx.mjs';
test('ZIP rejects corrupt payload/header, conflicting directory, traversal and size limits',()=>{
 const valid=zipOffice({'a.json':'{"ok":true}','b.json':'{"ok":false}'});
 assert.equal(unzipOffice(valid).size,2);
 const central=valid.readUInt32LE(valid.length-6);
 for(const change of [b=>b[30]^=1,b=>b[37]^=1,b=>b[central+46]^=1,b=>b.writeUInt16LE(1,central+8),b=>b.writeUInt32LE(central,central+42),b=>b.writeUInt16LE(1,b.length-14)]) {
  const corrupt=Buffer.from(valid);change(corrupt);assert.throws(()=>unzipOffice(corrupt));
 }
 for(const name of ['../x.json','/x.json','C:/x.json','a\0.json'])assert.throws(()=>unzipOffice(zipOffice({[name]:'x'})));
 for(const limits of [{maxEntries:1},{maxEntryBytes:1},{maxTotalBytes:1},{maxInputBytes:1}])assert.throws(()=>unzipOffice(valid,limits));
});
