ALTER TABLE "AuthSession" ADD COLUMN "campaignId" TEXT;
CREATE INDEX "AuthSession_campaignId_idx" ON "AuthSession"("campaignId");
