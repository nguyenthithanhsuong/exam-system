-- Non-destructive addition; existing physical rooms default to COMPUTER.
ALTER TABLE "exam_rooms" ADD COLUMN IF NOT EXISTS "room_type" TEXT NOT NULL DEFAULT 'COMPUTER';
ALTER TABLE "exam_rooms" ADD CONSTRAINT "exam_rooms_type_allowed" CHECK ("room_type" IN ('COMPUTER','CLASSROOM','OTHER'));
