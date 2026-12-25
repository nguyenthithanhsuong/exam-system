CREATE TABLE "EvidenceFile" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "base64" TEXT NOT NULL,
  "byteLength" INTEGER NOT NULL CHECK ("byteLength" > 0)
);
