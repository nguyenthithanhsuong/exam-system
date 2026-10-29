-- Đề tổng hợp đa môn theo thay đổi yêu cầu Supervisor.
-- Bảo toàn exam_papers / paper_questions / attempts cũ; thêm quan hệ N môn -> 1 đề.
CREATE TABLE IF NOT EXISTS "exam_paper_subjects" (
    "paper_id" UUID NOT NULL,
    "campaign_subject_id" UUID NOT NULL,
    CONSTRAINT "exam_paper_subjects_pkey" PRIMARY KEY ("paper_id", "campaign_subject_id"),
    CONSTRAINT "exam_paper_subjects_paper_id_fkey" FOREIGN KEY ("paper_id") REFERENCES "exam_papers"("id") ON DELETE CASCADE,
    CONSTRAINT "exam_paper_subjects_campaign_subject_id_fkey" FOREIGN KEY ("campaign_subject_id") REFERENCES "campaign_subjects"("id") ON DELETE CASCADE
);
CREATE UNIQUE INDEX IF NOT EXISTS "exam_paper_subjects_campaign_subject_id_key" ON "exam_paper_subjects"("campaign_subject_id");
CREATE INDEX IF NOT EXISTS "exam_paper_subjects_paper_id_idx" ON "exam_paper_subjects"("paper_id");
-- Backfill đề cũ: mỗi đề đơn môn có một liên kết tương ứng, không thay đổi ID.
INSERT INTO "exam_paper_subjects" ("paper_id", "campaign_subject_id")
SELECT "id", "campaign_subject_id" FROM "exam_papers"
ON CONFLICT ("campaign_subject_id") DO NOTHING;
