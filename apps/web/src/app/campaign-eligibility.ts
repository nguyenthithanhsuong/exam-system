import type { D } from "./ExamUI";

export function campaignPapers(campaign: D): D[] {
  const map = new Map<string, D>();
  for (const subject of campaign.campaign_subjects_campaign_id_rel || []) {
    for (const link of subject.exam_paper_subjects_campaign_subject_id_rel || []) {
      const paper = link.paper_id_relation;
      if (paper?.id) map.set(String(paper.id), paper);
    }
  }
  return [...map.values()];
}

export function startedCampaign(campaign: D, now: number): boolean {
  return (campaign.exam_sessions_campaign_id_rel || []).some((session: D) => {
    const start = Date.parse(String(session.start_time || ''));
    return Number.isFinite(start) && now > 0 && start <= now;
  });
}

export function eligibleForPaper(campaign: D, now: number): boolean {
  return now > 0 && campaign.status !== 'CLOSED' && !campaignPapers(campaign).length && !startedCampaign(campaign, now);
}

export function eligibleForAssignment(campaign: D, now: number): boolean {
  const papers = campaignPapers(campaign);
  const subjects = campaign.campaign_subjects_campaign_id_rel || [];
  return now > 0 && campaign.status !== 'CLOSED' && !startedCampaign(campaign, now) && papers.length === 1
    && papers[0].status === 'LOCKED' && subjects.length > 0
    && subjects.every((subject: D) => (subject.exam_paper_subjects_campaign_subject_id_rel || [])
      .some((link: D) => link.paper_id === papers[0].id || link.paper_id_relation?.id === papers[0].id));
}
