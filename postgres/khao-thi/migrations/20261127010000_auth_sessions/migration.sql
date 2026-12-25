CREATE TABLE "AuthSession" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "code" TEXT NOT NULL,
  "role" TEXT NOT NULL,
  "bundleId" TEXT,
  "expiresAt" TIMESTAMP(3) NOT NULL,
  "refreshHash" TEXT NOT NULL,
  "credentialTag" TEXT NOT NULL
);
CREATE INDEX "AuthSession_expiresAt_idx" ON "AuthSession"("expiresAt");
CREATE INDEX "AuthSession_role_code_idx" ON "AuthSession"("role", "code");
