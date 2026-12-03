-- Normalize current-room answers without losing original grading indices.
-- Fail and roll back if old stored answers are malformed.
BEGIN;
CREATE TABLE "AttemptAnswer" (
  "id" TEXT PRIMARY KEY,
  "attemptId" TEXT NOT NULL REFERENCES "StudentAttempt"("id") ON DELETE CASCADE ON UPDATE CASCADE,
  "questionId" TEXT NOT NULL,
  "choice" INTEGER NOT NULL CHECK ("choice" BETWEEN 0 AND 3),
  CONSTRAINT "AttemptAnswer_attemptId_questionId_key" UNIQUE ("attemptId", "questionId")
);
INSERT INTO "AttemptAnswer" ("id", "attemptId", "questionId", "choice")
SELECT encode(convert_to(a."id", 'UTF8'), 'hex') || ':' || encode(convert_to(e.key, 'UTF8'), 'hex'),
       a."id", e.key, CASE WHEN jsonb_typeof(e.value) = 'number' AND e.value::text IN ('0','1','2','3') THEN (e.value #>> '{}')::integer ELSE NULL END
FROM "StudentAttempt" a
CROSS JOIN LATERAL jsonb_each(COALESCE(NULLIF(a."data"::jsonb -> 'answers', 'null'::jsonb), '{}'::jsonb)) e;
UPDATE "StudentAttempt" SET "data" = ("data"::jsonb - 'answers')::text WHERE "data"::jsonb ? 'answers';
CREATE TRIGGER "exam_revision_AttemptAnswer" AFTER INSERT OR UPDATE OR DELETE OR TRUNCATE ON "AttemptAnswer" FOR EACH STATEMENT EXECUTE FUNCTION public.exam_bump_store_revision();
COMMIT;
