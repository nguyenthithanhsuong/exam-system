-- Normalize Thi LAN multi-room state out of AppMeta['lan-multi-room-v1']
-- into six relational tables with StoreRevision triggers and idempotent backfill.
-- Safe to re-run: preserves existing normalized rows and leaves AppMeta intact for rollback.
BEGIN;

CREATE TABLE IF NOT EXISTS "LanRoom" (
  "code" TEXT PRIMARY KEY,
  "bundleId" TEXT,
  "campaignId" TEXT,
  "roomId" TEXT,
  "physicalCode" TEXT,
  "startedAt" TEXT,
  "studentCount" INTEGER NOT NULL DEFAULT 0 CHECK ("studentCount" >= 0),
  "submittedCount" INTEGER NOT NULL DEFAULT 0 CHECK ("submittedCount" >= 0),
  "updatedAt" TEXT,
  "data" TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS "LanRoom_bundleId_idx" ON "LanRoom"("bundleId");
CREATE INDEX IF NOT EXISTS "LanRoom_campaignId_idx" ON "LanRoom"("campaignId");
CREATE INDEX IF NOT EXISTS "LanRoom_physicalCode_idx" ON "LanRoom"("physicalCode");

CREATE TABLE IF NOT EXISTS "LanPendingPackage" (
  "bundleId" TEXT PRIMARY KEY,
  "campaignId" TEXT,
  "roomId" TEXT,
  "physicalCode" TEXT,
  "subjectName" TEXT,
  "stagedAt" TEXT,
  "summary" TEXT NOT NULL,
  "bundle" TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS "LanPendingPackage_campaignId_idx" ON "LanPendingPackage"("campaignId");
CREATE INDEX IF NOT EXISTS "LanPendingPackage_physicalCode_idx" ON "LanPendingPackage"("physicalCode");

CREATE TABLE IF NOT EXISTS "LanCampaignKey" (
  "campaignId" TEXT PRIMARY KEY,
  "updatedAt" TEXT,
  "data" TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS "LanAccount" (
  "id" TEXT PRIMARY KEY,
  "scope" TEXT NOT NULL,
  "accountKey" TEXT NOT NULL,
  "code" TEXT,
  "bundleId" TEXT,
  "roomCode" TEXT,
  "campaignId" TEXT,
  "data" TEXT NOT NULL,
  CONSTRAINT "LanAccount_scope_accountKey_key" UNIQUE ("scope", "accountKey")
);
CREATE INDEX IF NOT EXISTS "LanAccount_scope_roomCode_idx" ON "LanAccount"("scope", "roomCode");
CREATE INDEX IF NOT EXISTS "LanAccount_bundleId_idx" ON "LanAccount"("bundleId");
CREATE INDEX IF NOT EXISTS "LanAccount_campaignId_idx" ON "LanAccount"("campaignId");

CREATE TABLE IF NOT EXISTS "LanArchive" (
  "id" TEXT PRIMARY KEY,
  "seq" INTEGER NOT NULL DEFAULT 0,
  "kind" TEXT NOT NULL CHECK ("kind" IN ('CLOSED', 'CANCELED')),
  "roomCode" TEXT NOT NULL,
  "bundleId" TEXT,
  "campaignId" TEXT,
  "physicalCode" TEXT,
  "reason" TEXT NOT NULL DEFAULT '',
  "at" TEXT NOT NULL,
  "exportId" TEXT,
  "internalOnly" BOOLEAN NOT NULL DEFAULT FALSE,
  "acknowledgedAt" TEXT,
  "data" TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS "LanArchive_kind_campaignId_idx" ON "LanArchive"("kind", "campaignId");
CREATE INDEX IF NOT EXISTS "LanArchive_bundleId_idx" ON "LanArchive"("bundleId");
CREATE INDEX IF NOT EXISTS "LanArchive_roomCode_at_idx" ON "LanArchive"("roomCode", "at");

CREATE TABLE IF NOT EXISTS "LanRoomMeta" (
  "key" TEXT PRIMARY KEY,
  "value" TEXT NOT NULL
);

-- Wire every normalized table into the global StoreRevision trigger.
DROP TRIGGER IF EXISTS "exam_revision_LanRoom" ON "LanRoom";
CREATE TRIGGER "exam_revision_LanRoom"
  AFTER INSERT OR UPDATE OR DELETE OR TRUNCATE ON "LanRoom"
  FOR EACH STATEMENT EXECUTE FUNCTION public.exam_bump_store_revision();

DROP TRIGGER IF EXISTS "exam_revision_LanPendingPackage" ON "LanPendingPackage";
CREATE TRIGGER "exam_revision_LanPendingPackage"
  AFTER INSERT OR UPDATE OR DELETE OR TRUNCATE ON "LanPendingPackage"
  FOR EACH STATEMENT EXECUTE FUNCTION public.exam_bump_store_revision();

DROP TRIGGER IF EXISTS "exam_revision_LanCampaignKey" ON "LanCampaignKey";
CREATE TRIGGER "exam_revision_LanCampaignKey"
  AFTER INSERT OR UPDATE OR DELETE OR TRUNCATE ON "LanCampaignKey"
  FOR EACH STATEMENT EXECUTE FUNCTION public.exam_bump_store_revision();

DROP TRIGGER IF EXISTS "exam_revision_LanAccount" ON "LanAccount";
CREATE TRIGGER "exam_revision_LanAccount"
  AFTER INSERT OR UPDATE OR DELETE OR TRUNCATE ON "LanAccount"
  FOR EACH STATEMENT EXECUTE FUNCTION public.exam_bump_store_revision();

DROP TRIGGER IF EXISTS "exam_revision_LanArchive" ON "LanArchive";
CREATE TRIGGER "exam_revision_LanArchive"
  AFTER INSERT OR UPDATE OR DELETE OR TRUNCATE ON "LanArchive"
  FOR EACH STATEMENT EXECUTE FUNCTION public.exam_bump_store_revision();

DROP TRIGGER IF EXISTS "exam_revision_LanRoomMeta" ON "LanRoomMeta";
CREATE TRIGGER "exam_revision_LanRoomMeta"
  AFTER INSERT OR UPDATE OR DELETE OR TRUNCATE ON "LanRoomMeta"
  FOR EACH STATEMENT EXECUTE FUNCTION public.exam_bump_store_revision();

-- Idempotent backfill from AppMeta['lan-multi-room-v1'] (no-op if absent or already populated).
DO $$
DECLARE
  raw_value TEXT;
  doc JSONB;
  accounts_doc JSONB;
  misc_accounts JSONB := '{}'::jsonb;
  kv RECORD;
  acct_kv RECORD;
  elem JSONB;
  idx INTEGER := 0;
  submitted_cnt INTEGER;
  student_cnt INTEGER;
  archive_id TEXT;
BEGIN
  SELECT value INTO raw_value FROM "AppMeta" WHERE key = 'lan-multi-room-v1';
  IF raw_value IS NULL OR btrim(raw_value) = '' THEN
    RETURN;
  END IF;

  doc := raw_value::jsonb;
  IF jsonb_typeof(doc) <> 'object' THEN
    RAISE EXCEPTION 'AppMeta lan-multi-room-v1 must be a JSON object';
  END IF;

  -- 1. LanRoom
  IF jsonb_typeof(doc -> 'rooms') = 'object' THEN
    FOR kv IN SELECT key, value FROM jsonb_each(doc -> 'rooms') LOOP
      student_cnt := CASE
        WHEN jsonb_typeof(kv.value #> '{bundle,students}') = 'array'
          THEN jsonb_array_length(kv.value #> '{bundle,students}')
        ELSE 0
      END;
      SELECT count(*)::integer INTO submitted_cnt
      FROM jsonb_each(COALESCE(NULLIF(kv.value -> 'attempts', 'null'::jsonb), '{}'::jsonb)) a
      WHERE a.value ->> 'status' IN ('SUBMITTED', 'AUTO_SUBMITTED');

      INSERT INTO "LanRoom" (
        "code", "bundleId", "campaignId", "roomId", "physicalCode",
        "startedAt", "studentCount", "submittedCount", "updatedAt", "data"
      ) VALUES (
        upper(kv.key),
        kv.value #>> '{bundle,bundleId}',
        kv.value #>> '{bundle,campaign,id}',
        kv.value #>> '{bundle,room,id}',
        kv.value #>> '{bundle,room,physicalCode}',
        kv.value ->> 'startedAt',
        student_cnt,
        LEAST(submitted_cnt, CASE WHEN student_cnt > 0 THEN student_cnt ELSE submitted_cnt END),
        now()::text,
        kv.value::text
      ) ON CONFLICT ("code") DO NOTHING;
    END LOOP;
  END IF;

  -- 2. LanPendingPackage
  IF jsonb_typeof(doc -> 'pendingPackages') = 'array' THEN
    FOR elem IN SELECT value FROM jsonb_array_elements(doc -> 'pendingPackages') LOOP
      IF NULLIF(elem ->> 'bundleId', '') IS NOT NULL THEN
        INSERT INTO "LanPendingPackage" (
          "bundleId", "campaignId", "roomId", "physicalCode",
          "subjectName", "stagedAt", "summary", "bundle"
        ) VALUES (
          elem ->> 'bundleId',
          COALESCE(elem ->> 'campaignId', elem #>> '{bundle,campaign,id}'),
          elem #>> '{bundle,room,id}',
          elem #>> '{bundle,room,physicalCode}',
          COALESCE(elem ->> 'subjectName', elem #>> '{bundle,campaign,subjectName}'),
          elem ->> 'stagedAt',
          (elem - 'bundle')::text,
          COALESCE(elem -> 'bundle', 'null'::jsonb)::text
        ) ON CONFLICT ("bundleId") DO NOTHING;
      END IF;
    END LOOP;
  END IF;

  -- 3. LanCampaignKey & 4. LanAccount
  accounts_doc := CASE
    WHEN jsonb_typeof(doc -> 'accounts') = 'object' THEN doc -> 'accounts'
    ELSE '{}'::jsonb
  END;

  IF jsonb_typeof(accounts_doc -> 'campaignKeys') = 'object' THEN
    FOR kv IN SELECT key, value FROM jsonb_each(accounts_doc -> 'campaignKeys') LOOP
      INSERT INTO "LanCampaignKey" ("campaignId", "updatedAt", "data")
      VALUES (kv.key, now()::text, kv.value::text)
      ON CONFLICT ("campaignId") DO NOTHING;
    END LOOP;
  END IF;

  FOR kv IN SELECT key, value FROM jsonb_each(accounts_doc) LOOP
    IF kv.key = 'campaignKeys' THEN
      CONTINUE;
    ELSIF jsonb_typeof(kv.value) = 'object' AND kv.key IN ('proctors', 'chairs', 'admins') THEN
      FOR acct_kv IN SELECT key, value FROM jsonb_each(kv.value) LOOP
        INSERT INTO "LanAccount" (
          "id", "scope", "accountKey", "code", "bundleId", "roomCode", "campaignId", "data"
        ) VALUES (
          encode(convert_to(kv.key, 'UTF8'), 'hex') || ':' || encode(convert_to(acct_kv.key, 'UTF8'), 'hex'),
          kv.key,
          acct_kv.key,
          COALESCE(acct_kv.value ->> 'code', acct_kv.key),
          acct_kv.value ->> 'bundleId',
          acct_kv.value ->> 'roomCode',
          acct_kv.value ->> 'campaignId',
          acct_kv.value::text
        ) ON CONFLICT ("id") DO NOTHING;
      END LOOP;
    ELSE
      misc_accounts := jsonb_set(misc_accounts, ARRAY[kv.key], kv.value, true);
    END IF;
  END LOOP;

  -- 5. LanArchive
  IF jsonb_typeof(doc -> 'archived') = 'array' THEN
    FOR elem IN SELECT value FROM jsonb_array_elements(doc -> 'archived') LOOP
      idx := idx + 1;
      archive_id := COALESCE(
        NULLIF(elem #>> '{state,bundle,bundleId}', '') || ':' || COALESCE(elem ->> 'kind', 'CLOSED') || ':' || idx::text,
        'archive:' || COALESCE(elem ->> 'roomCode', 'UNKNOWN') || ':' || idx::text
      );
      IF COALESCE(elem ->> 'kind', 'CLOSED') IN ('CLOSED', 'CANCELED') THEN
        INSERT INTO "LanArchive" (
          "id", "seq", "kind", "roomCode", "bundleId", "campaignId", "physicalCode",
          "reason", "at", "exportId", "internalOnly", "acknowledgedAt", "data"
        ) VALUES (
          archive_id,
          idx,
          COALESCE(elem ->> 'kind', 'CLOSED'),
          COALESCE(elem ->> 'roomCode', ''),
          elem #>> '{state,bundle,bundleId}',
          elem #>> '{state,bundle,campaign,id}',
          elem #>> '{state,bundle,room,physicalCode}',
          COALESCE(elem ->> 'reason', ''),
          COALESCE(elem ->> 'at', now()::text),
          elem #>> '{state,exports,0,exportId}',
          COALESCE((elem #>> '{state,exports,0,internalOnly}')::boolean, false),
          elem #>> '{state,acknowledged,at}',
          elem::text
        ) ON CONFLICT ("id") DO NOTHING;
      END IF;
    END LOOP;
  END IF;

  -- 6. LanRoomMeta (lossless extra accounts fields + migration metadata)
  INSERT INTO "LanRoomMeta" ("key", "value")
  VALUES ('accounts-misc-v1', misc_accounts::text)
  ON CONFLICT ("key") DO NOTHING;

  INSERT INTO "LanRoomMeta" ("key", "value")
  VALUES ('migration-source', jsonb_build_object('fromKey', 'lan-multi-room-v1', 'version', 1, 'backfilledAt', now()::text)::text)
  ON CONFLICT ("key") DO NOTHING;
END $$;

COMMIT;
