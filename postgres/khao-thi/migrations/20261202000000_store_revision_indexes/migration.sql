BEGIN;
-- Additive migration; existing business records are preserved.
CREATE INDEX "Question_subjectId_outcomeCode_difficulty_idx" ON "Question"("subjectId", "outcomeCode", "difficulty");
CREATE INDEX "ExamMatrix_code_idx" ON "ExamMatrix"("code");
CREATE INDEX "Campaign_code_idx" ON "Campaign"("code");
CREATE INDEX "CampaignOperator_campaignId_idx" ON "CampaignOperator"("campaignId");
CREATE INDEX "RoomStudent_roomId_idx" ON "RoomStudent"("roomId");
CREATE INDEX "RoomStudent_campaignId_studentCode_idx" ON "RoomStudent"("campaignId", "studentCode");
CREATE INDEX "RoomProctor_roomId_idx" ON "RoomProctor"("roomId");
CREATE INDEX "RoomProctor_campaignId_proctorCode_idx" ON "RoomProctor"("campaignId", "proctorCode");
CREATE INDEX "ExamPaper_campaignId_status_idx" ON "ExamPaper"("campaignId", "status");
CREATE INDEX "ResultImport_roomId_idx" ON "ResultImport"("roomId");
CREATE INDEX "ResultImport_exportId_idx" ON "ResultImport"("exportId");
CREATE INDEX "AuditLog_at_idx" ON "AuditLog"("at");
CREATE TABLE "StoreRevision" ("id" INTEGER PRIMARY KEY CHECK ("id" = 1), "revision" BIGINT NOT NULL DEFAULT 0);
INSERT INTO "StoreRevision" ("id", "revision") VALUES (1, 0);
CREATE FUNCTION public.exam_bump_store_revision() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  UPDATE public."StoreRevision" SET "revision" = "revision" + 1 WHERE "id" = 1;
  RETURN NULL;
END;
$$;
CREATE TRIGGER "exam_revision_Subject" AFTER INSERT OR UPDATE OR DELETE OR TRUNCATE ON "Subject" FOR EACH STATEMENT EXECUTE FUNCTION public.exam_bump_store_revision();
CREATE TRIGGER "exam_revision_Question" AFTER INSERT OR UPDATE OR DELETE OR TRUNCATE ON "Question" FOR EACH STATEMENT EXECUTE FUNCTION public.exam_bump_store_revision();
CREATE TRIGGER "exam_revision_ExamMatrix" AFTER INSERT OR UPDATE OR DELETE OR TRUNCATE ON "ExamMatrix" FOR EACH STATEMENT EXECUTE FUNCTION public.exam_bump_store_revision();
CREATE TRIGGER "exam_revision_Campaign" AFTER INSERT OR UPDATE OR DELETE OR TRUNCATE ON "Campaign" FOR EACH STATEMENT EXECUTE FUNCTION public.exam_bump_store_revision();
CREATE TRIGGER "exam_revision_Student" AFTER INSERT OR UPDATE OR DELETE OR TRUNCATE ON "Student" FOR EACH STATEMENT EXECUTE FUNCTION public.exam_bump_store_revision();
CREATE TRIGGER "exam_revision_Proctor" AFTER INSERT OR UPDATE OR DELETE OR TRUNCATE ON "Proctor" FOR EACH STATEMENT EXECUTE FUNCTION public.exam_bump_store_revision();
CREATE TRIGGER "exam_revision_CampaignOperator" AFTER INSERT OR UPDATE OR DELETE OR TRUNCATE ON "CampaignOperator" FOR EACH STATEMENT EXECUTE FUNCTION public.exam_bump_store_revision();
CREATE TRIGGER "exam_revision_ExamRoom" AFTER INSERT OR UPDATE OR DELETE OR TRUNCATE ON "ExamRoom" FOR EACH STATEMENT EXECUTE FUNCTION public.exam_bump_store_revision();
CREATE TRIGGER "exam_revision_RoomStudent" AFTER INSERT OR UPDATE OR DELETE OR TRUNCATE ON "RoomStudent" FOR EACH STATEMENT EXECUTE FUNCTION public.exam_bump_store_revision();
CREATE TRIGGER "exam_revision_RoomProctor" AFTER INSERT OR UPDATE OR DELETE OR TRUNCATE ON "RoomProctor" FOR EACH STATEMENT EXECUTE FUNCTION public.exam_bump_store_revision();
CREATE TRIGGER "exam_revision_ExamPaper" AFTER INSERT OR UPDATE OR DELETE OR TRUNCATE ON "ExamPaper" FOR EACH STATEMENT EXECUTE FUNCTION public.exam_bump_store_revision();
CREATE TRIGGER "exam_revision_ResultImport" AFTER INSERT OR UPDATE OR DELETE OR TRUNCATE ON "ResultImport" FOR EACH STATEMENT EXECUTE FUNCTION public.exam_bump_store_revision();
CREATE TRIGGER "exam_revision_AuditLog" AFTER INSERT OR UPDATE OR DELETE OR TRUNCATE ON "AuditLog" FOR EACH STATEMENT EXECUTE FUNCTION public.exam_bump_store_revision();
CREATE TRIGGER "exam_revision_AppMeta" AFTER INSERT OR UPDATE OR DELETE OR TRUNCATE ON "AppMeta" FOR EACH STATEMENT EXECUTE FUNCTION public.exam_bump_store_revision();
CREATE TRIGGER "exam_revision_EvidenceFile" AFTER INSERT OR UPDATE OR DELETE OR TRUNCATE ON "EvidenceFile" FOR EACH STATEMENT EXECUTE FUNCTION public.exam_bump_store_revision();
COMMIT;
