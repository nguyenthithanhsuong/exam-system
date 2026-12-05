-- Preserve every existing answer and normalize live connection state, not historical packages.
BEGIN;
ALTER TABLE "AttemptAnswer" ADD COLUMN "version" INTEGER NOT NULL DEFAULT 0 CHECK ("version" >= 0);
CREATE TABLE "StudentPresence" (
 "id" TEXT PRIMARY KEY, "hasPresence" BOOLEAN NOT NULL, "hasLogin" BOOLEAN NOT NULL,
 "lastSeenAt" TEXT, "firstSeenAt" TEXT, "visibility" TEXT, "visibilityChanges" INTEGER,
 "loginHash" TEXT, "loginBundleId" TEXT, "loginExpiresAt" DOUBLE PRECISION, "loginAt" TEXT, "loginLastSeenAt" TEXT,
 CONSTRAINT "StudentPresence_exists" CHECK ("hasPresence" OR "hasLogin"),
 CONSTRAINT "StudentPresence_visibility_changes" CHECK ("visibilityChanges" IS NULL OR "visibilityChanges" >= 0)
);
-- Reject unexpected object fields instead of silently dropping old connection data.
DO $$
BEGIN
 IF EXISTS (SELECT 1 FROM "RoomSession" r CROSS JOIN LATERAL jsonb_each(COALESCE(NULLIF(r.data::jsonb->'presence','null'::jsonb),'{}'::jsonb)) p WHERE jsonb_typeof(p.value)<>'object' OR p.value - ARRAY['lastSeenAt','firstSeenAt','visibility','visibilityChanges'] <> '{}'::jsonb) THEN RAISE EXCEPTION 'Unexpected presence format; preserve source and inspect before migrating'; END IF;
 IF EXISTS (SELECT 1 FROM "RoomSession" r CROSS JOIN LATERAL jsonb_each(COALESCE(NULLIF(r.data::jsonb->'studentLogins','null'::jsonb),'{}'::jsonb)) l WHERE jsonb_typeof(l.value)<>'object' OR l.value - ARRAY['hash','bundleId','expiresAt','loginAt','lastSeenAt'] <> '{}'::jsonb) THEN RAISE EXCEPTION 'Unexpected student login format; preserve source and inspect before migrating'; END IF;
END $$;
WITH presence AS (SELECT p.key,p.value FROM "RoomSession" r CROSS JOIN LATERAL jsonb_each(COALESCE(NULLIF(r.data::jsonb->'presence','null'::jsonb),'{}'::jsonb)) p),
 logins AS (SELECT l.key,l.value FROM "RoomSession" r CROSS JOIN LATERAL jsonb_each(COALESCE(NULLIF(r.data::jsonb->'studentLogins','null'::jsonb),'{}'::jsonb)) l)
INSERT INTO "StudentPresence" (id,"hasPresence","hasLogin","lastSeenAt","firstSeenAt",visibility,"visibilityChanges","loginHash","loginBundleId","loginExpiresAt","loginAt","loginLastSeenAt")
SELECT COALESCE(p.key,l.key),p.key IS NOT NULL,l.key IS NOT NULL,p.value->>'lastSeenAt',p.value->>'firstSeenAt',p.value->>'visibility',(p.value->>'visibilityChanges')::integer,l.value->>'hash',l.value->>'bundleId',(l.value->>'expiresAt')::double precision,l.value->>'loginAt',l.value->>'lastSeenAt'
FROM presence p FULL JOIN logins l ON p.key=l.key;
UPDATE "RoomSession" SET data=(data::jsonb - 'presence' - 'studentLogins')::text WHERE data::jsonb ? 'presence' OR data::jsonb ? 'studentLogins';
CREATE TRIGGER "exam_revision_StudentPresence" AFTER INSERT OR UPDATE OR DELETE OR TRUNCATE ON "StudentPresence" FOR EACH STATEMENT EXECUTE FUNCTION public.exam_bump_store_revision();
COMMIT;
