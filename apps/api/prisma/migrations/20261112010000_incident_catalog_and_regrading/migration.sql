CREATE TABLE "incident_categories" (
  "id" UUID NOT NULL,
  "code" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "severity" TEXT NOT NULL DEFAULT 'MEDIUM',
  "requires_minutes_approval" BOOLEAN NOT NULL DEFAULT false,
  "default_note" TEXT,
  "status" TEXT NOT NULL DEFAULT 'ACTIVE',
  "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "incident_categories_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "incident_categories_code_key" ON "incident_categories"("code");
CREATE INDEX "incident_categories_status_idx" ON "incident_categories"("status");

CREATE TABLE "regrading_cases" (
  "id" UUID NOT NULL,
  "result_id" UUID NOT NULL,
  "request_note" TEXT NOT NULL,
  "requested_essay_score" DECIMAL(12,4),
  "requested_final_score" DECIMAL(12,4),
  "status" TEXT NOT NULL DEFAULT 'OPEN',
  "resolution_note" TEXT,
  "resolved_essay_score" DECIMAL(12,4),
  "resolved_final_score" DECIMAL(12,4),
  "created_by" UUID NOT NULL,
  "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "resolved_by" UUID,
  "resolved_at" TIMESTAMPTZ(3),
  CONSTRAINT "regrading_cases_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "regrading_cases_result_id_key" ON "regrading_cases"("result_id");
CREATE INDEX "regrading_cases_status_idx" ON "regrading_cases"("status");
CREATE INDEX "regrading_cases_created_by_idx" ON "regrading_cases"("created_by");
ALTER TABLE "regrading_cases" ADD CONSTRAINT "regrading_cases_result_id_fkey" FOREIGN KEY ("result_id") REFERENCES "exam_results"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "regrading_cases" ADD CONSTRAINT "regrading_cases_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "regrading_cases" ADD CONSTRAINT "regrading_cases_resolved_by_fkey" FOREIGN KEY ("resolved_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
