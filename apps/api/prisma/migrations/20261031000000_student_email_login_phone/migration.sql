-- Student roster phone and normalized email uniqueness for email-based authentication.
ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "phone" TEXT;

-- Populate only unconfigured LOCAL DEMO accounts, without altering custom emails or passwords.
UPDATE "users" SET "email" = lower("username") || '@example.test'
WHERE "email" IS NULL AND "username" IN ('admin','khaothi','giamthi','gvcham1','gvcham2','sv001','sv002');

-- Stop instead of silently choosing between duplicate emails.
CREATE UNIQUE INDEX IF NOT EXISTS "users_email_normalized_unique"
  ON "users" (lower(btrim("email")))
  WHERE "email" IS NOT NULL AND btrim("email") <> '';
