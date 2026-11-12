-- Make the exam campaign, not a representative subject, own a paper.
-- Backfill every historical single-subject link before removing the legacy column.
-- Safe to run on existing data; stop rather than discard a paper with missing ownership.
ALTER TABLE "exam_papers" ADD COLUMN "campaign_id" UUID;
UPDATE "exam_papers" ep SET "campaign_id" = cs."campaign_id"
FROM "campaign_subjects" cs WHERE ep."campaign_subject_id" = cs."id";

DO $$ BEGIN
  IF EXISTS (SELECT 1 FROM "exam_papers" WHERE "campaign_id" IS NULL) THEN
    RAISE EXCEPTION 'Cannot migrate: paper without a valid campaign subject';
  END IF;
  IF EXISTS (
    SELECT 1 FROM "exam_paper_subjects" eps JOIN "exam_papers" ep ON ep.id = eps.paper_id
    JOIN "campaign_subjects" cs ON cs.id = eps.campaign_subject_id
    WHERE ep.campaign_id <> cs.campaign_id
  ) THEN
    RAISE EXCEPTION 'Cannot migrate: composite paper links cross campaign boundaries';
  END IF;
END $$;

INSERT INTO "exam_paper_subjects" ("paper_id", "campaign_subject_id")
SELECT ep."id", ep."campaign_subject_id" FROM "exam_papers" ep
WHERE NOT EXISTS (SELECT 1 FROM "exam_paper_subjects" eps WHERE eps."paper_id" = ep."id" AND eps."campaign_subject_id" = ep."campaign_subject_id")
AND NOT EXISTS (SELECT 1 FROM "exam_paper_subjects" eps WHERE eps."campaign_subject_id" = ep."campaign_subject_id");

DO $$ BEGIN
  IF EXISTS (SELECT 1 FROM "exam_papers" ep WHERE NOT EXISTS
    (SELECT 1 FROM "exam_paper_subjects" eps WHERE eps.paper_id = ep.id)) THEN
    RAISE EXCEPTION 'Cannot migrate: paper without a valid subject link';
  END IF;
END $$;

ALTER TABLE "exam_papers" ALTER COLUMN "campaign_id" SET NOT NULL;
ALTER TABLE "exam_papers" ADD CONSTRAINT "exam_papers_campaign_id_fkey"
  FOREIGN KEY ("campaign_id") REFERENCES "exam_campaigns"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
CREATE INDEX "exam_papers_campaign_id_idx" ON "exam_papers"("campaign_id");
ALTER TABLE "exam_papers" DROP CONSTRAINT "exam_papers_campaign_subject_id_fkey";
DROP INDEX IF EXISTS "exam_papers_campaign_subject_id_key";
ALTER TABLE "exam_papers" DROP COLUMN "campaign_subject_id";

-- Replace both old trigger functions: they referenced the now removed anchor column.
CREATE OR REPLACE FUNCTION public.exam_check_session_subject_campaign()
RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE session_campaign_id uuid;
BEGIN
  SELECT campaign_id INTO session_campaign_id FROM public.exam_sessions WHERE id = NEW.session_id;
  IF session_campaign_id IS NULL THEN RAISE EXCEPTION 'session not found'; END IF;
  IF NEW.paper_id IS NOT NULL AND NEW.campaign_subject_id IS NULL THEN
    IF NOT EXISTS (SELECT 1 FROM public.exam_papers ep WHERE ep.id = NEW.paper_id AND ep.campaign_id = session_campaign_id)
       OR EXISTS (SELECT 1 FROM public.exam_paper_subjects eps JOIN public.campaign_subjects cs ON cs.id = eps.campaign_subject_id
         WHERE eps.paper_id = NEW.paper_id AND cs.campaign_id <> session_campaign_id) THEN
      RAISE EXCEPTION 'paper belongs to another campaign';
    END IF;
  ELSIF NEW.campaign_subject_id IS NOT NULL AND NEW.paper_id IS NULL THEN
    IF NOT EXISTS (SELECT 1 FROM public.campaign_subjects cs WHERE cs.id = NEW.campaign_subject_id AND cs.campaign_id = session_campaign_id) THEN
      RAISE EXCEPTION 'session subject belongs to another campaign';
    END IF;
  ELSE RAISE EXCEPTION 'session must reference exactly one paper or campaign subject'; END IF;
  RETURN NEW;
END $$;

CREATE OR REPLACE FUNCTION public.exam_check_attempt_paper()
RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM public.exam_registrations r
    JOIN public.session_rooms sr ON sr.id = r.session_room_id
    JOIN public.session_subjects ss ON ss.id = sr.session_subject_id
    JOIN public.exam_sessions es ON es.id = ss.session_id
    JOIN public.exam_papers ep ON ep.id = NEW.paper_id
    WHERE r.id = NEW.registration_id AND ep.campaign_id = es.campaign_id
      AND ((ss.paper_id = ep.id AND ss.campaign_subject_id IS NULL)
        OR (ss.paper_id IS NULL AND EXISTS
          (SELECT 1 FROM public.exam_paper_subjects eps WHERE eps.paper_id = ep.id AND eps.campaign_subject_id = ss.campaign_subject_id)))
  ) THEN RAISE EXCEPTION 'attempt paper does not belong to registration session/campaign'; END IF;
  RETURN NEW;
END $$;
