-- Normalize current campaign membership and schedules; preserve archival snapshots.
BEGIN;
CREATE TABLE "CampaignSubject" (
 "id" TEXT PRIMARY KEY,
 "campaignId" TEXT NOT NULL REFERENCES "Campaign"("id") ON DELETE CASCADE ON UPDATE CASCADE,
 "subjectId" TEXT NOT NULL REFERENCES "Subject"("id") ON DELETE RESTRICT ON UPDATE CASCADE,
 "position" INTEGER NOT NULL CHECK ("position">=0),
 "schedulePosition" INTEGER NOT NULL CHECK ("schedulePosition">=0),
 "plannedStart" TEXT,
 "durationMinutes" INTEGER NOT NULL CHECK ("durationMinutes" BETWEEN 1 AND 240),
 "metadata" TEXT NOT NULL,
 CONSTRAINT "CampaignSubject_campaignId_subjectId_key" UNIQUE("campaignId","subjectId")
);
CREATE INDEX "CampaignSubject_subjectId_idx" ON "CampaignSubject"("subjectId");
-- Reject malformed legacy rows instead of dropping subjects or schedules.
DO $$
DECLARE c RECORD; ids jsonb; schedules jsonb;
BEGIN
 FOR c IN SELECT id,data::jsonb AS payload FROM "Campaign" LOOP
  ids:=c.payload->'subjectIds'; schedules:=c.payload->'subjectExams';
  IF jsonb_typeof(ids) IS DISTINCT FROM 'array' THEN RAISE EXCEPTION 'Invalid subject list for campaign %',c.id; END IF;
  IF jsonb_array_length(ids) NOT BETWEEN 1 AND 50 OR EXISTS(SELECT 1 FROM jsonb_array_elements(ids) i WHERE jsonb_typeof(i.value)<>'string' OR i.value='""'::jsonb) OR (SELECT count(DISTINCT i.value) FROM jsonb_array_elements(ids) i)<>jsonb_array_length(ids) THEN RAISE EXCEPTION 'Invalid or duplicate subjects for campaign %',c.id; END IF;
  IF schedules IS NOT NULL AND schedules<>'null'::jsonb THEN
   IF jsonb_typeof(schedules) IS DISTINCT FROM 'array' THEN RAISE EXCEPTION 'Invalid schedule list for campaign %',c.id; END IF;
   IF jsonb_array_length(schedules)<>jsonb_array_length(ids) OR EXISTS(SELECT 1 FROM jsonb_array_elements(schedules) s WHERE jsonb_typeof(s.value)<>'object' OR jsonb_typeof(s.value->'subjectId') IS DISTINCT FROM 'string' OR NOT (ids ? (s.value->>'subjectId')) OR jsonb_typeof(s.value->'durationMinutes') IS DISTINCT FROM 'number' OR (s.value->>'durationMinutes') !~ '^[0-9]+$' OR (s.value->>'durationMinutes')::numeric NOT BETWEEN 1 AND 240 OR (s.value ? 'plannedStart' AND jsonb_typeof(s.value->'plannedStart') NOT IN ('string','null'))) OR (SELECT count(DISTINCT s.value->>'subjectId') FROM jsonb_array_elements(schedules) s)<>jsonb_array_length(ids) THEN RAISE EXCEPTION 'Schedule does not match subjects for campaign %',c.id; END IF;
  END IF;
 END LOOP;
END $$;
INSERT INTO "CampaignSubject" (id,"campaignId","subjectId",position,"schedulePosition","plannedStart","durationMinutes",metadata)
SELECT encode(convert_to(c.id,'UTF8'),'hex')||':'||encode(convert_to(i.subject_id,'UTF8'),'hex'),c.id,i.subject_id,(i.ord-1)::int,COALESCE(s.ord-1,i.ord-1)::int,
 CASE WHEN s.ord IS NULL THEN NULLIF(c."plannedStart",'') ELSE NULLIF(s.value->>'plannedStart','') END,
 CASE WHEN s.ord IS NULL THEN COALESCE(NULLIF(c."durationMinutes",0),45) ELSE (s.value->>'durationMinutes')::integer END,
 COALESCE((s.value - 'subjectId' - 'plannedStart' - 'durationMinutes')::text,'{}')
FROM "Campaign" c
CROSS JOIN LATERAL jsonb_array_elements_text(c.data::jsonb->'subjectIds') WITH ORDINALITY i(subject_id,ord)
LEFT JOIN LATERAL jsonb_array_elements(COALESCE(NULLIF(c.data::jsonb->'subjectExams','null'::jsonb),'[]'::jsonb)) WITH ORDINALITY s(value,ord) ON s.value->>'subjectId'=i.subject_id;
-- Validate migrated timestamps with PostgreSQL before removing the old fields.
DO $$ BEGIN
 IF EXISTS(SELECT 1 FROM "CampaignSubject" WHERE "plannedStart" IS NOT NULL AND NOT isfinite("plannedStart"::timestamptz)) THEN RAISE EXCEPTION 'Invalid migrated subject timestamp'; END IF;
END $$;
UPDATE "Campaign" SET data=(data::jsonb - 'subjectIds' - 'subjectExams')::text;
CREATE TRIGGER "exam_revision_CampaignSubject" AFTER INSERT OR UPDATE OR DELETE OR TRUNCATE ON "CampaignSubject" FOR EACH STATEMENT EXECUTE FUNCTION public.exam_bump_store_revision();
COMMIT;
