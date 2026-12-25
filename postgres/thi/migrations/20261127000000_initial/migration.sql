CREATE TABLE "RoomSession"("id" INTEGER PRIMARY KEY, "bundleId" TEXT, "campaignId" TEXT, "roomCode" TEXT, "startedAt" TEXT, "data" TEXT NOT NULL);
CREATE TABLE "StudentAttempt"("id" TEXT PRIMARY KEY, "status" TEXT NOT NULL, "enteredAt" TEXT, "submittedAt" TEXT, "data" TEXT NOT NULL);
CREATE TABLE "RoomIncident"("id" TEXT PRIMARY KEY, "at" TEXT NOT NULL, "category" TEXT, "studentCode" TEXT, "reportedBy" TEXT, "data" TEXT NOT NULL);
CREATE TABLE "RoomAudit"("id" TEXT PRIMARY KEY, "at" TEXT, "action" TEXT, "data" TEXT NOT NULL);
CREATE TABLE "ResultExport"("id" TEXT PRIMARY KEY, "exportId" TEXT NOT NULL, "createdAt" TEXT, "checksum" TEXT, "data" TEXT NOT NULL);
CREATE TABLE "CanceledPackage"("id" TEXT PRIMARY KEY, "bundleId" TEXT NOT NULL, "campaignId" TEXT, "roomCode" TEXT, "canceledAt" TEXT NOT NULL, "reason" TEXT NOT NULL, "startedAt" TEXT, "attemptCount" INTEGER NOT NULL, "resultExportCount" INTEGER NOT NULL, "data" TEXT NOT NULL);
CREATE TABLE "AppMeta"("key" TEXT PRIMARY KEY,"value" TEXT NOT NULL);
