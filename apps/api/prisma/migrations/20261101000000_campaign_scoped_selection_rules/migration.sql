-- Selection rules belong to a campaign. In multi-subject campaigns a rule additionally
-- belongs to exactly one campaign_subject. Legacy rules remain unassigned and
-- are not selectable for newly created papers until recreated within a campaign.
ALTER TABLE public.selection_rules
  ADD COLUMN campaign_id UUID NULL,
  ADD COLUMN campaign_subject_id UUID NULL;
ALTER TABLE public.selection_rules
  ADD CONSTRAINT selection_rules_campaign_id_fkey FOREIGN KEY (campaign_id)
    REFERENCES public.exam_campaigns(id) ON DELETE RESTRICT ON UPDATE CASCADE,
  ADD CONSTRAINT selection_rules_campaign_subject_id_fkey FOREIGN KEY (campaign_subject_id)
    REFERENCES public.campaign_subjects(id) ON DELETE RESTRICT ON UPDATE CASCADE;
CREATE INDEX selection_rules_campaign_id_idx ON public.selection_rules(campaign_id);
CREATE INDEX selection_rules_campaign_subject_id_idx ON public.selection_rules(campaign_subject_id);
-- Do not auto-match old subject-wide rules to arbitrary campaigns.
COMMENT ON COLUMN public.selection_rules.campaign_id IS 'NULL = legacy subject-wide rule (kept for history, cannot be applied to new campaign papers)';
