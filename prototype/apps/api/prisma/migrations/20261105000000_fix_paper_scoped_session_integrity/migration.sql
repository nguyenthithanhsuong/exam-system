-- Keep the integrity checks from 20261015001000_integrity_guards, but support
-- both legacy subject-scoped sessions and new locked-paper-scoped sessions.
-- Depends on 20261104000000_exam_sessions_by_locked_paper.
-- No existing data is deleted or rewritten.
BEGIN;

CREATE OR REPLACE FUNCTION public.exam_check_session_subject_campaign()
RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE
  session_campaign_id uuid;
BEGIN
  SELECT es.campaign_id INTO session_campaign_id
  FROM public.exam_sessions es
  WHERE es.id = NEW.session_id;

  IF session_campaign_id IS NULL THEN
    RAISE EXCEPTION 'session_subject campaign mismatch: session not found';
  END IF;

  IF NEW.paper_id IS NOT NULL AND NEW.campaign_subject_id IS NULL THEN
    -- A complete multi-subject paper is attached to a *campaign*, not to a
    -- representative subject. The paper's legacy anchor must still belong
    -- to this campaign.
    IF NOT EXISTS (
      SELECT 1
      FROM public.exam_papers ep
      JOIN public.campaign_subjects cs ON cs.id = ep.campaign_subject_id
      WHERE ep.id = NEW.paper_id
        AND cs.campaign_id = session_campaign_id
    ) THEN
      RAISE EXCEPTION 'session_subject campaign mismatch: paper belongs to another campaign';
    END IF;

    -- A composite paper must not contain a linked subject from another
    -- campaign, even if its legacy anchor is valid.
    IF EXISTS (
      SELECT 1
      FROM public.exam_paper_subjects eps
      JOIN public.campaign_subjects cs ON cs.id = eps.campaign_subject_id
      WHERE eps.paper_id = NEW.paper_id
        AND cs.campaign_id <> session_campaign_id
    ) THEN
      RAISE EXCEPTION 'session_subject campaign mismatch: linked paper subject belongs to another campaign';
    END IF;
  ELSIF NEW.campaign_subject_id IS NOT NULL AND NEW.paper_id IS NULL THEN
    -- Preserve the historical subject-scoped scheduling path unchanged.
    IF NOT EXISTS (
      SELECT 1
      FROM public.campaign_subjects cs
      WHERE cs.id = NEW.campaign_subject_id
        AND cs.campaign_id = session_campaign_id
    ) THEN
      RAISE EXCEPTION 'session_subject campaign mismatch: subject belongs to another campaign';
    END IF;
  ELSE
    RAISE EXCEPTION 'session_subject must reference exactly one of campaign_subject_id or paper_id';
  END IF;

  RETURN NEW;
END $$;

DROP TRIGGER IF EXISTS trg_session_subject_campaign ON public.session_subjects;
CREATE TRIGGER trg_session_subject_campaign
BEFORE INSERT OR UPDATE OF session_id, campaign_subject_id, paper_id
ON public.session_subjects
FOR EACH ROW EXECUTE FUNCTION public.exam_check_session_subject_campaign();

-- The old guard assumed every room had a campaign_subject_id. In a newly
-- scheduled room, the paper is referenced directly by session_subjects.paper_id.
-- Without this change, students would be blocked when starting their attempts.
CREATE OR REPLACE FUNCTION public.exam_check_attempt_paper()
RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM public.exam_registrations r
    JOIN public.session_rooms sr ON sr.id = r.session_room_id
    JOIN public.session_subjects ss ON ss.id = sr.session_subject_id
    JOIN public.exam_sessions es ON es.id = ss.session_id
    JOIN public.exam_papers ep ON ep.id = NEW.paper_id
    JOIN public.campaign_subjects cs ON cs.id = ep.campaign_subject_id
    WHERE r.id = NEW.registration_id
      AND cs.campaign_id = es.campaign_id
      AND (
        (ss.paper_id IS NOT NULL AND ss.paper_id = ep.id AND ss.campaign_subject_id IS NULL)
        OR
        (ss.paper_id IS NULL AND ss.campaign_subject_id = ep.campaign_subject_id)
      )
  ) THEN
    RAISE EXCEPTION 'attempt paper does not belong to registration session/campaign';
  END IF;

  RETURN NEW;
END $$;

-- The trigger name and firing columns are unchanged from the original schema.
DROP TRIGGER IF EXISTS trg_attempt_paper ON public.exam_attempts;
CREATE TRIGGER trg_attempt_paper
BEFORE INSERT OR UPDATE OF registration_id, paper_id
ON public.exam_attempts
FOR EACH ROW EXECUTE FUNCTION public.exam_check_attempt_paper();

COMMIT;
