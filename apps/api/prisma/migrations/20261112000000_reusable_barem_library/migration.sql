-- Non-destructive: preserve legacy, campaign-scoped selection_rules and completed papers.
CREATE TABLE "barem_templates" (
  "id" UUID NOT NULL,
  "name" TEXT NOT NULL,
  "difficulty_percentages" JSONB NOT NULL,
  "type_percentages" JSONB NOT NULL,
  "status" "SelectionRuleStatus" NOT NULL DEFAULT 'DRAFT',
  "created_by" UUID NOT NULL,
  "published_by" UUID,
  "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "published_at" TIMESTAMPTZ(3),
  CONSTRAINT "barem_templates_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "barem_templates_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT "barem_templates_published_by_fkey" FOREIGN KEY ("published_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
CREATE INDEX "barem_templates_status_idx" ON "barem_templates"("status");
CREATE INDEX "barem_templates_created_by_idx" ON "barem_templates"("created_by");
ALTER TABLE "exam_papers" ADD COLUMN "barem_snapshot" JSONB;
