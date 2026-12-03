BEGIN;
-- Additive migration; existing business records are preserved.
CREATE INDEX "StudentAttempt_status_idx" ON "StudentAttempt"("status");
CREATE INDEX "RoomIncident_studentCode_at_idx" ON "RoomIncident"("studentCode", "at");
CREATE INDEX "RoomAudit_action_at_idx" ON "RoomAudit"("action", "at");
CREATE INDEX "ResultExport_exportId_idx" ON "ResultExport"("exportId");
CREATE INDEX "CanceledPackage_campaignId_idx" ON "CanceledPackage"("campaignId");
CREATE INDEX "CanceledPackage_bundleId_idx" ON "CanceledPackage"("bundleId");
CREATE INDEX "CanceledPackage_canceledAt_idx" ON "CanceledPackage"("canceledAt");
CREATE TABLE "StoreRevision" ("id" INTEGER PRIMARY KEY CHECK ("id" = 1), "revision" BIGINT NOT NULL DEFAULT 0);
INSERT INTO "StoreRevision" ("id", "revision") VALUES (1, 0);
CREATE FUNCTION public.exam_bump_store_revision() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  UPDATE public."StoreRevision" SET "revision" = "revision" + 1 WHERE "id" = 1;
  RETURN NULL;
END;
$$;
CREATE TRIGGER "exam_revision_RoomSession" AFTER INSERT OR UPDATE OR DELETE OR TRUNCATE ON "RoomSession" FOR EACH STATEMENT EXECUTE FUNCTION public.exam_bump_store_revision();
CREATE TRIGGER "exam_revision_StudentAttempt" AFTER INSERT OR UPDATE OR DELETE OR TRUNCATE ON "StudentAttempt" FOR EACH STATEMENT EXECUTE FUNCTION public.exam_bump_store_revision();
CREATE TRIGGER "exam_revision_RoomIncident" AFTER INSERT OR UPDATE OR DELETE OR TRUNCATE ON "RoomIncident" FOR EACH STATEMENT EXECUTE FUNCTION public.exam_bump_store_revision();
CREATE TRIGGER "exam_revision_RoomAudit" AFTER INSERT OR UPDATE OR DELETE OR TRUNCATE ON "RoomAudit" FOR EACH STATEMENT EXECUTE FUNCTION public.exam_bump_store_revision();
CREATE TRIGGER "exam_revision_ResultExport" AFTER INSERT OR UPDATE OR DELETE OR TRUNCATE ON "ResultExport" FOR EACH STATEMENT EXECUTE FUNCTION public.exam_bump_store_revision();
CREATE TRIGGER "exam_revision_CanceledPackage" AFTER INSERT OR UPDATE OR DELETE OR TRUNCATE ON "CanceledPackage" FOR EACH STATEMENT EXECUTE FUNCTION public.exam_bump_store_revision();
CREATE TRIGGER "exam_revision_AppMeta" AFTER INSERT OR UPDATE OR DELETE OR TRUNCATE ON "AppMeta" FOR EACH STATEMENT EXECUTE FUNCTION public.exam_bump_store_revision();
CREATE TRIGGER "exam_revision_EvidenceFile" AFTER INSERT OR UPDATE OR DELETE OR TRUNCATE ON "EvidenceFile" FOR EACH STATEMENT EXECUTE FUNCTION public.exam_bump_store_revision();
COMMIT;
