import test from 'node:test';
import assert from 'node:assert/strict';
import {campaignPapers,startedCampaign,eligibleForPaper,eligibleForAssignment} from '../apps/web/src/app/campaign-eligibility.ts';
const now=Date.parse('2026-11-13T04:00:00Z');
const campaign=(papers=[],starts=[])=>({status:'DRAFT',campaign_subjects_campaign_id_rel:[
 {id:'cs1',exam_paper_subjects_campaign_subject_id_rel:papers.map(p=>({paper_id:p.id,paper_id_relation:p}))},
 {id:'cs2',exam_paper_subjects_campaign_subject_id_rel:papers.map(p=>({paper_id:p.id,paper_id_relation:p}))}],
 exam_sessions_campaign_id_rel:starts.map(s=>({start_time:new Date(s).toISOString()}))});
test('one composite paper is deduplicated across multiple subjects',()=>{
 const c=campaign([{id:'p1',status:'LOCKED'}]); assert.equal(campaignPapers(c).length,1);
 assert.equal(eligibleForAssignment(c,now),true); assert.equal(eligibleForPaper(c,now),false);
});
test('new campaign can be composed but not assigned to rooms',()=>{
 const c=campaign(); assert.equal(eligibleForPaper(c,now),true);
 assert.equal(eligibleForAssignment(c,now),false);
});
test('draft paper is not eligible for new composition or room assignment',()=>{
 const c=campaign([{id:'p1',status:'DRAFT'}]);
 assert.equal(eligibleForPaper(c,now),false); assert.equal(eligibleForAssignment(c,now),false);
});
test('started campaign cannot be assigned or given a new paper',()=>{
 const c=campaign([{id:'p1',status:'LOCKED'}],[now-1]);
 assert.equal(startedCampaign(c,now),true); assert.equal(eligibleForAssignment(c,now),false);
 assert.equal(eligibleForPaper({...c,campaign_subjects_campaign_id_rel:campaign().campaign_subjects_campaign_id_rel},now),false);
});
test('future scheduled campaign stays eligible for an additional room session',()=>{
 const c=campaign([{id:'p1',status:'LOCKED'}],[now+60000]);
 assert.equal(eligibleForAssignment(c,now),true);
});
test('closed campaign cannot be modified or scheduled',()=>{
 const c={...campaign([{id:'p1',status:'LOCKED'}]),status:'CLOSED'};
 assert.equal(eligibleForAssignment(c,now),false);assert.equal(eligibleForPaper(c,now),false);
});
test('partial locked paper cannot be scheduled',()=>{
 const c=campaign([{id:'p1',status:'LOCKED'}]);
 c.campaign_subjects_campaign_id_rel[1].exam_paper_subjects_campaign_subject_id_rel=[];
 assert.equal(eligibleForAssignment(c,now),false);
});
