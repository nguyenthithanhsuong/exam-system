-- Add constraints without rewriting or deleting existing data; abort if historical data violates them.
BEGIN;
CREATE UNIQUE INDEX "ExamRoom_id_campaignId_key" ON "ExamRoom"("id", "campaignId");
CREATE UNIQUE INDEX "RoomStudent_roomId_studentCode_key" ON "RoomStudent"("roomId", "studentCode");
CREATE UNIQUE INDEX "RoomProctor_roomId_proctorCode_key" ON "RoomProctor"("roomId", "proctorCode");
ALTER TABLE "RoomStudent" ADD CONSTRAINT "RoomStudent_roomId_campaignId_fkey" FOREIGN KEY ("roomId", "campaignId") REFERENCES "ExamRoom"("id", "campaignId") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "RoomProctor" ADD CONSTRAINT "RoomProctor_roomId_campaignId_fkey" FOREIGN KEY ("roomId", "campaignId") REFERENCES "ExamRoom"("id", "campaignId") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "RoomStudent" DROP CONSTRAINT "RoomStudent_roomId_fkey";
ALTER TABLE "RoomProctor" DROP CONSTRAINT "RoomProctor_roomId_fkey";
CREATE TABLE "ResultVersion" (
 "id" TEXT PRIMARY KEY,
 "resultImportId" TEXT NOT NULL REFERENCES "ResultImport"("id") ON DELETE RESTRICT ON UPDATE CASCADE,
 "studentCode" TEXT NOT NULL,
 "version" INTEGER NOT NULL CHECK ("version" >= 1),
 "scoreHundredths" INTEGER NOT NULL,
 "maxScoreHundredths" INTEGER NOT NULL CHECK ("maxScoreHundredths" BETWEEN 1 AND 100000),
 "kind" TEXT NOT NULL CHECK ("kind" IN ('INITIAL','APPEAL')),
 "reason" TEXT NOT NULL CHECK (length(trim("reason")) BETWEEN 8 AND 1000),
 "actor" TEXT NOT NULL,
 "createdAt" TEXT NOT NULL,
 CONSTRAINT "ResultVersion_score_range" CHECK ("scoreHundredths" BETWEEN 0 AND "maxScoreHundredths"),
 CONSTRAINT "ResultVersion_resultImportId_studentCode_version_key" UNIQUE ("resultImportId", "studentCode", "version")
);
CREATE TRIGGER "exam_revision_ResultVersion" AFTER INSERT OR UPDATE OR DELETE OR TRUNCATE ON "ResultVersion" FOR EACH STATEMENT EXECUTE FUNCTION public.exam_bump_store_revision();
COMMIT;
