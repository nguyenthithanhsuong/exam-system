-- Initial examination schema; generated for PostgreSQL 16.
CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TYPE "UserStatus" AS ENUM ('ACTIVE', 'LOCKED');
CREATE TYPE "QuestionType" AS ENUM ('MCQ_SINGLE', 'MCQ_MULTI', 'ESSAY');
CREATE TYPE "SelectionRuleStatus" AS ENUM ('DRAFT', 'PUBLISHED');
CREATE TYPE "CampaignStatus" AS ENUM ('DRAFT', 'READY', 'RUNNING', 'ENDED', 'CLOSED');
CREATE TYPE "PaperCreateMode" AS ENUM ('MANUAL', 'RULE_ASSISTED');
CREATE TYPE "PaperStatus" AS ENUM ('DRAFT', 'LOCKED', 'RETIRED');
CREATE TYPE "PaperSection" AS ENUM ('MCQ', 'ESSAY');
CREATE TYPE "AttemptStatus" AS ENUM ('WAITING', 'IN_PROGRESS', 'PAUSED', 'SUBMITTED', 'AUTO_SUBMITTED', 'EXPELLED');
CREATE TYPE "TimeAdjustmentStatus" AS ENUM ('PENDING', 'APPROVED', 'REJECTED', 'APPLIED');
CREATE TYPE "GradingAssignmentStatus" AS ENUM ('ASSIGNED', 'IN_PROGRESS', 'DONE', 'LOCKED');
CREATE TYPE "GradingReviewStatus" AS ENUM ('WAITING', 'ACCEPTED', 'NEED_REGRADE');
CREATE TYPE "ResultVersionReason" AS ENUM ('INITIAL', 'REGRADE', 'APPEAL', 'CORRECTION');

CREATE TABLE "users" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "username" TEXT NOT NULL,
    "password_hash" TEXT NOT NULL,
    "full_name" TEXT NOT NULL,
    "email" TEXT,
    "status" "UserStatus" NOT NULL,
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,
    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "roles" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    CONSTRAINT "roles_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "user_roles" (
    "user_id" UUID NOT NULL,
    "role_id" UUID NOT NULL,
    CONSTRAINT "user_roles_pkey" PRIMARY KEY ("user_id", "role_id")
);

CREATE TABLE "auth_sessions" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "user_id" UUID NOT NULL,
    "token_hash" TEXT NOT NULL,
    "device_identifier" TEXT,
    "ip_address" TEXT NOT NULL,
    "device_info" JSONB,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "expires_at" TIMESTAMPTZ(3) NOT NULL,
    "revoked_at" TIMESTAMPTZ(3),
    "last_seen_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "auth_sessions_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "audit_logs" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "actor_user_id" UUID,
    "action" TEXT NOT NULL,
    "entity_type" TEXT NOT NULL,
    "entity_id" TEXT NOT NULL,
    "before_data" JSONB,
    "after_data" JSONB,
    "reason" TEXT,
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "audit_logs_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "files" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "file_type" TEXT NOT NULL,
    "storage_key" TEXT NOT NULL,
    "filename" TEXT NOT NULL,
    "mime_type" TEXT NOT NULL,
    "size_bytes" INTEGER NOT NULL,
    "checksum" TEXT,
    "uploaded_by" UUID NOT NULL,
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "retention_status" TEXT NOT NULL,
    CONSTRAINT "files_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "import_jobs" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "type" TEXT NOT NULL,
    "file_id" UUID NOT NULL,
    "parser_version" TEXT,
    "status" TEXT NOT NULL,
    "total_count" INTEGER NOT NULL DEFAULT 0,
    "success_count" INTEGER NOT NULL DEFAULT 0,
    "error_count" INTEGER NOT NULL DEFAULT 0,
    "created_by" UUID NOT NULL,
    "accepted_at" TIMESTAMPTZ(3),
    CONSTRAINT "import_jobs_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "import_job_items" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "import_job_id" UUID NOT NULL,
    "source_position" TEXT NOT NULL,
    "raw_data" JSONB,
    "status" TEXT NOT NULL,
    "target_id" TEXT,
    "error_detail" JSONB,
    CONSTRAINT "import_job_items_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "faculties" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "dean_user_id" UUID,
    CONSTRAINT "faculties_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "classes" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "faculty_id" UUID NOT NULL,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    CONSTRAINT "classes_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "students" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "user_id" UUID NOT NULL,
    "student_code" TEXT NOT NULL,
    "class_id" UUID NOT NULL,
    CONSTRAINT "students_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "lecturers" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "user_id" UUID NOT NULL,
    "lecturer_code" TEXT NOT NULL,
    "faculty_id" UUID NOT NULL,
    CONSTRAINT "lecturers_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "lecturer_classes" (
    "lecturer_id" UUID NOT NULL,
    "class_id" UUID NOT NULL,
    CONSTRAINT "lecturer_classes_pkey" PRIMARY KEY ("lecturer_id", "class_id")
);

CREATE TABLE "subjects" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "faculty_id" UUID,
    "status" TEXT NOT NULL,
    CONSTRAINT "subjects_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "knowledge_units" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "subject_id" UUID NOT NULL,
    "parent_id" UUID,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    CONSTRAINT "knowledge_units_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "question_pools" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "subject_id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    CONSTRAINT "question_pools_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "questions" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "pool_id" UUID NOT NULL,
    "knowledge_unit_id" UUID,
    "type" "QuestionType" NOT NULL,
    "difficulty_level" INTEGER NOT NULL,
    "default_score" DECIMAL(12, 4) NOT NULL,
    "current_version" INTEGER NOT NULL DEFAULT 1,
    "status" TEXT NOT NULL,
    "created_by" UUID NOT NULL,
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "questions_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "question_versions" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "question_id" UUID NOT NULL,
    "version" INTEGER NOT NULL,
    "content" TEXT NOT NULL,
    "options_snapshot" JSONB,
    "rubric_snapshot" JSONB,
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "question_versions_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "question_import_sources" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "question_id" UUID NOT NULL,
    "import_job_id" UUID NOT NULL,
    "fingerprint" TEXT NOT NULL,
    "source_identifier" TEXT,
    CONSTRAINT "question_import_sources_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "selection_rules" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "subject_id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "status" "SelectionRuleStatus" NOT NULL,
    "proposed_by" UUID NOT NULL,
    "published_by" UUID,
    CONSTRAINT "selection_rules_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "selection_rule_items" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "rule_id" UUID NOT NULL,
    "pool_id" UUID,
    "knowledge_unit_id" UUID,
    "difficulty_level" INTEGER,
    "question_type" "QuestionType",
    "quantity" INTEGER NOT NULL,
    "score_each" DECIMAL(12, 4),
    CONSTRAINT "selection_rule_items_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "exam_campaigns" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "status" "CampaignStatus" NOT NULL,
    "created_by" UUID NOT NULL,
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "closed_at" TIMESTAMPTZ(3),
    CONSTRAINT "exam_campaigns_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "campaign_subjects" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "campaign_id" UUID NOT NULL,
    "subject_id" UUID NOT NULL,
    "pass_score" DECIMAL(12, 4),
    "has_essay" BOOLEAN NOT NULL DEFAULT false,
    "status" TEXT NOT NULL,
    CONSTRAINT "campaign_subjects_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "exam_sessions" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "campaign_id" UUID NOT NULL,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "start_time" TIMESTAMPTZ(3) NOT NULL,
    "status" TEXT NOT NULL,
    CONSTRAINT "exam_sessions_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "session_subjects" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "session_id" UUID NOT NULL,
    "campaign_subject_id" UUID NOT NULL,
    "end_time" TIMESTAMPTZ(3) NOT NULL,
    "status" TEXT NOT NULL,
    CONSTRAINT "session_subjects_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "exam_papers" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "campaign_subject_id" UUID NOT NULL,
    "title" TEXT NOT NULL,
    "create_mode" "PaperCreateMode" NOT NULL,
    "rule_id" UUID,
    "shuffle_questions" BOOLEAN NOT NULL DEFAULT true,
    "shuffle_options" BOOLEAN NOT NULL DEFAULT true,
    "total_score" DECIMAL(12, 4) NOT NULL,
    "status" "PaperStatus" NOT NULL,
    "created_by" UUID NOT NULL,
    "locked_by" UUID,
    "locked_at" TIMESTAMPTZ(3),
    CONSTRAINT "exam_papers_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "paper_questions" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "paper_id" UUID NOT NULL,
    "question_version_id" UUID NOT NULL,
    "section" "PaperSection" NOT NULL,
    "original_sort_no" INTEGER NOT NULL,
    "score" DECIMAL(12, 4) NOT NULL,
    CONSTRAINT "paper_questions_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "exam_rooms" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "location" TEXT,
    "capacity" INTEGER,
    "status" TEXT NOT NULL,
    CONSTRAINT "exam_rooms_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "session_rooms" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "session_subject_id" UUID NOT NULL,
    "room_id" UUID NOT NULL,
    "status" TEXT NOT NULL,
    "opened_at" TIMESTAMPTZ(3),
    "released_at" TIMESTAMPTZ(3),
    "closed_at" TIMESTAMPTZ(3),
    CONSTRAINT "session_rooms_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "room_proctors" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "session_room_id" UUID NOT NULL,
    "lecturer_id" UUID NOT NULL,
    "assigned_by" UUID NOT NULL,
    "status" TEXT NOT NULL,
    CONSTRAINT "room_proctors_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "exam_registrations" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "session_room_id" UUID NOT NULL,
    "student_id" UUID NOT NULL,
    "attendance" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "import_job_id" UUID,
    CONSTRAINT "exam_registrations_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "exam_attempts" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "registration_id" UUID NOT NULL,
    "paper_id" UUID NOT NULL,
    "shuffle_seed" TEXT NOT NULL,
    "generated_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "started_at" TIMESTAMPTZ(3),
    "deadline_at" TIMESTAMPTZ(3) NOT NULL,
    "submitted_at" TIMESTAMPTZ(3),
    "submit_type" TEXT,
    "status" "AttemptStatus" NOT NULL,
    "active_session_id" UUID,
    CONSTRAINT "exam_attempts_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "attempt_questions" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "attempt_id" UUID NOT NULL,
    "paper_question_id" UUID NOT NULL,
    "display_sort_no" INTEGER NOT NULL,
    "option_order" JSONB,
    CONSTRAINT "attempt_questions_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "attempt_answers" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "attempt_question_id" UUID NOT NULL,
    "essay_text" TEXT,
    "answer_file_id" UUID,
    "is_flagged" BOOLEAN NOT NULL DEFAULT false,
    "client_seq" INTEGER NOT NULL DEFAULT 0,
    "answer_version" INTEGER NOT NULL DEFAULT 1,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,
    CONSTRAINT "attempt_answers_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "attempt_answer_options" (
    "answer_id" UUID NOT NULL,
    "option_key" TEXT NOT NULL,
    CONSTRAINT "attempt_answer_options_pkey" PRIMARY KEY ("answer_id", "option_key")
);

CREATE TABLE "attempt_events" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "attempt_id" UUID NOT NULL,
    "event_type" TEXT NOT NULL,
    "data" JSONB,
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "attempt_events_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "room_events" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "session_room_id" UUID NOT NULL,
    "registration_id" UUID,
    "proctor_id" UUID,
    "type" TEXT NOT NULL,
    "detail" JSONB NOT NULL,
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "room_events_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "time_adjustment_requests" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "session_room_id" UUID NOT NULL,
    "attempt_id" UUID,
    "requested_by" UUID NOT NULL,
    "requested_minutes" INTEGER NOT NULL,
    "reason" TEXT NOT NULL,
    "status" "TimeAdjustmentStatus" NOT NULL,
    "reviewed_by" UUID,
    "reviewed_at" TIMESTAMPTZ(3),
    "applied_at" TIMESTAMPTZ(3),
    CONSTRAINT "time_adjustment_requests_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "grading_assignments" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "attempt_id" UUID NOT NULL,
    "grader_id" UUID NOT NULL,
    "slot" INTEGER NOT NULL,
    "round" INTEGER NOT NULL,
    "status" "GradingAssignmentStatus" NOT NULL,
    "assigned_by" UUID NOT NULL,
    "assigned_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "done_at" TIMESTAMPTZ(3),
    CONSTRAINT "grading_assignments_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "essay_grades" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "assignment_id" UUID NOT NULL,
    "answer_id" UUID NOT NULL,
    "score" DECIMAL(12, 4) NOT NULL,
    "comment" TEXT,
    "graded_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "essay_grades_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "grading_reviews" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "attempt_id" UUID NOT NULL,
    "round" INTEGER NOT NULL,
    "grader1_total" DECIMAL(12, 4) NOT NULL,
    "grader2_total" DECIMAL(12, 4) NOT NULL,
    "score_gap" DECIMAL(12, 4) NOT NULL,
    "average_score" DECIMAL(12, 4),
    "status" "GradingReviewStatus" NOT NULL,
    "evaluated_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "grading_reviews_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "exam_results" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "attempt_id" UUID NOT NULL,
    "mcq_score" DECIMAL(12, 4),
    "essay_score" DECIMAL(12, 4),
    "final_score" DECIMAL(12, 4),
    "passed" BOOLEAN,
    "status" TEXT NOT NULL,
    "finalized_by" UUID,
    "finalized_at" TIMESTAMPTZ(3),
    "published_at" TIMESTAMPTZ(3),
    CONSTRAINT "exam_results_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "result_versions" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "result_id" UUID NOT NULL,
    "version" INTEGER NOT NULL,
    "reason" "ResultVersionReason" NOT NULL,
    "mcq_score" DECIMAL(12, 4) NOT NULL,
    "essay_score" DECIMAL(12, 4),
    "final_score" DECIMAL(12, 4) NOT NULL,
    "previous_version_id" UUID,
    "created_by" UUID NOT NULL,
    "reason_note" TEXT,
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "result_versions_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "users_username_key" ON "users"("username");
CREATE UNIQUE INDEX "roles_code_key" ON "roles"("code");
CREATE INDEX "user_roles_user_id_idx" ON "user_roles"("user_id");
CREATE INDEX "user_roles_role_id_idx" ON "user_roles"("role_id");
CREATE INDEX "auth_sessions_user_id_idx" ON "auth_sessions"("user_id");
CREATE INDEX "audit_logs_actor_user_id_idx" ON "audit_logs"("actor_user_id");
CREATE UNIQUE INDEX "files_storage_key_key" ON "files"("storage_key");
CREATE INDEX "files_uploaded_by_idx" ON "files"("uploaded_by");
CREATE INDEX "import_jobs_file_id_idx" ON "import_jobs"("file_id");
CREATE INDEX "import_jobs_created_by_idx" ON "import_jobs"("created_by");
CREATE INDEX "import_job_items_import_job_id_idx" ON "import_job_items"("import_job_id");
CREATE UNIQUE INDEX "faculties_code_key" ON "faculties"("code");
CREATE INDEX "faculties_dean_user_id_idx" ON "faculties"("dean_user_id");
CREATE INDEX "classes_faculty_id_idx" ON "classes"("faculty_id");
CREATE UNIQUE INDEX "classes_code_key" ON "classes"("code");
CREATE UNIQUE INDEX "students_user_id_key" ON "students"("user_id");
CREATE UNIQUE INDEX "students_student_code_key" ON "students"("student_code");
CREATE INDEX "students_class_id_idx" ON "students"("class_id");
CREATE UNIQUE INDEX "lecturers_user_id_key" ON "lecturers"("user_id");
CREATE UNIQUE INDEX "lecturers_lecturer_code_key" ON "lecturers"("lecturer_code");
CREATE INDEX "lecturers_faculty_id_idx" ON "lecturers"("faculty_id");
CREATE INDEX "lecturer_classes_lecturer_id_idx" ON "lecturer_classes"("lecturer_id");
CREATE INDEX "lecturer_classes_class_id_idx" ON "lecturer_classes"("class_id");
CREATE UNIQUE INDEX "subjects_code_key" ON "subjects"("code");
CREATE INDEX "subjects_faculty_id_idx" ON "subjects"("faculty_id");
CREATE INDEX "knowledge_units_subject_id_idx" ON "knowledge_units"("subject_id");
CREATE INDEX "knowledge_units_parent_id_idx" ON "knowledge_units"("parent_id");
CREATE UNIQUE INDEX "knowledge_units_subject_id_code_key" ON "knowledge_units"("subject_id", "code");
CREATE INDEX "question_pools_subject_id_idx" ON "question_pools"("subject_id");
CREATE INDEX "questions_pool_id_idx" ON "questions"("pool_id");
CREATE INDEX "questions_knowledge_unit_id_idx" ON "questions"("knowledge_unit_id");
CREATE INDEX "questions_created_by_idx" ON "questions"("created_by");
CREATE INDEX "question_versions_question_id_idx" ON "question_versions"("question_id");
CREATE UNIQUE INDEX "question_versions_question_id_version_key" ON "question_versions"("question_id", "version");
CREATE INDEX "question_import_sources_question_id_idx" ON "question_import_sources"("question_id");
CREATE INDEX "question_import_sources_import_job_id_idx" ON "question_import_sources"("import_job_id");
CREATE INDEX "selection_rules_subject_id_idx" ON "selection_rules"("subject_id");
CREATE INDEX "selection_rules_proposed_by_idx" ON "selection_rules"("proposed_by");
CREATE INDEX "selection_rules_published_by_idx" ON "selection_rules"("published_by");
CREATE INDEX "selection_rule_items_rule_id_idx" ON "selection_rule_items"("rule_id");
CREATE INDEX "selection_rule_items_pool_id_idx" ON "selection_rule_items"("pool_id");
CREATE INDEX "selection_rule_items_knowledge_unit_id_idx" ON "selection_rule_items"("knowledge_unit_id");
CREATE UNIQUE INDEX "exam_campaigns_code_key" ON "exam_campaigns"("code");
CREATE INDEX "exam_campaigns_created_by_idx" ON "exam_campaigns"("created_by");
CREATE INDEX "campaign_subjects_campaign_id_idx" ON "campaign_subjects"("campaign_id");
CREATE INDEX "campaign_subjects_subject_id_idx" ON "campaign_subjects"("subject_id");
CREATE UNIQUE INDEX "campaign_subjects_campaign_id_subject_id_key" ON "campaign_subjects"("campaign_id", "subject_id");
CREATE INDEX "exam_sessions_campaign_id_idx" ON "exam_sessions"("campaign_id");
CREATE UNIQUE INDEX "exam_sessions_campaign_id_code_key" ON "exam_sessions"("campaign_id", "code");
CREATE INDEX "session_subjects_session_id_idx" ON "session_subjects"("session_id");
CREATE INDEX "session_subjects_campaign_subject_id_idx" ON "session_subjects"("campaign_subject_id");
CREATE UNIQUE INDEX "session_subjects_session_id_campaign_subject_id_key" ON "session_subjects"("session_id", "campaign_subject_id");
CREATE UNIQUE INDEX "exam_papers_campaign_subject_id_key" ON "exam_papers"("campaign_subject_id");
CREATE INDEX "exam_papers_rule_id_idx" ON "exam_papers"("rule_id");
CREATE INDEX "exam_papers_created_by_idx" ON "exam_papers"("created_by");
CREATE INDEX "exam_papers_locked_by_idx" ON "exam_papers"("locked_by");
CREATE INDEX "paper_questions_paper_id_idx" ON "paper_questions"("paper_id");
CREATE INDEX "paper_questions_question_version_id_idx" ON "paper_questions"("question_version_id");
CREATE UNIQUE INDEX "paper_questions_paper_id_original_sort_no_key" ON "paper_questions"("paper_id", "original_sort_no");
CREATE UNIQUE INDEX "exam_rooms_code_key" ON "exam_rooms"("code");
CREATE INDEX "session_rooms_session_subject_id_idx" ON "session_rooms"("session_subject_id");
CREATE INDEX "session_rooms_room_id_idx" ON "session_rooms"("room_id");
CREATE UNIQUE INDEX "session_rooms_session_subject_id_room_id_key" ON "session_rooms"("session_subject_id", "room_id");
CREATE INDEX "room_proctors_session_room_id_idx" ON "room_proctors"("session_room_id");
CREATE INDEX "room_proctors_lecturer_id_idx" ON "room_proctors"("lecturer_id");
CREATE INDEX "room_proctors_assigned_by_idx" ON "room_proctors"("assigned_by");
CREATE UNIQUE INDEX "room_proctors_session_room_id_lecturer_id_key" ON "room_proctors"("session_room_id", "lecturer_id");
CREATE INDEX "exam_registrations_session_room_id_idx" ON "exam_registrations"("session_room_id");
CREATE INDEX "exam_registrations_student_id_idx" ON "exam_registrations"("student_id");
CREATE INDEX "exam_registrations_import_job_id_idx" ON "exam_registrations"("import_job_id");
CREATE UNIQUE INDEX "exam_registrations_session_room_id_student_id_key" ON "exam_registrations"("session_room_id", "student_id");
CREATE UNIQUE INDEX "exam_attempts_registration_id_key" ON "exam_attempts"("registration_id");
CREATE INDEX "exam_attempts_paper_id_idx" ON "exam_attempts"("paper_id");
CREATE INDEX "exam_attempts_active_session_id_idx" ON "exam_attempts"("active_session_id");
CREATE INDEX "attempt_questions_attempt_id_idx" ON "attempt_questions"("attempt_id");
CREATE INDEX "attempt_questions_paper_question_id_idx" ON "attempt_questions"("paper_question_id");
CREATE UNIQUE INDEX "attempt_questions_attempt_id_paper_question_id_key" ON "attempt_questions"("attempt_id", "paper_question_id");
CREATE UNIQUE INDEX "attempt_questions_attempt_id_display_sort_no_key" ON "attempt_questions"("attempt_id", "display_sort_no");
CREATE UNIQUE INDEX "attempt_answers_attempt_question_id_key" ON "attempt_answers"("attempt_question_id");
CREATE INDEX "attempt_answers_answer_file_id_idx" ON "attempt_answers"("answer_file_id");
CREATE INDEX "attempt_answer_options_answer_id_idx" ON "attempt_answer_options"("answer_id");
CREATE INDEX "attempt_events_attempt_id_idx" ON "attempt_events"("attempt_id");
CREATE INDEX "room_events_session_room_id_idx" ON "room_events"("session_room_id");
CREATE INDEX "room_events_registration_id_idx" ON "room_events"("registration_id");
CREATE INDEX "room_events_proctor_id_idx" ON "room_events"("proctor_id");
CREATE INDEX "time_adjustment_requests_session_room_id_idx" ON "time_adjustment_requests"("session_room_id");
CREATE INDEX "time_adjustment_requests_attempt_id_idx" ON "time_adjustment_requests"("attempt_id");
CREATE INDEX "time_adjustment_requests_requested_by_idx" ON "time_adjustment_requests"("requested_by");
CREATE INDEX "time_adjustment_requests_reviewed_by_idx" ON "time_adjustment_requests"("reviewed_by");
CREATE INDEX "grading_assignments_attempt_id_idx" ON "grading_assignments"("attempt_id");
CREATE INDEX "grading_assignments_grader_id_idx" ON "grading_assignments"("grader_id");
CREATE INDEX "grading_assignments_assigned_by_idx" ON "grading_assignments"("assigned_by");
CREATE UNIQUE INDEX "grading_assignments_attempt_id_round_slot_key" ON "grading_assignments"("attempt_id", "round", "slot");
CREATE UNIQUE INDEX "grading_assignments_attempt_id_round_grader_id_key" ON "grading_assignments"("attempt_id", "round", "grader_id");
CREATE INDEX "essay_grades_assignment_id_idx" ON "essay_grades"("assignment_id");
CREATE INDEX "essay_grades_answer_id_idx" ON "essay_grades"("answer_id");
CREATE UNIQUE INDEX "essay_grades_assignment_id_answer_id_key" ON "essay_grades"("assignment_id", "answer_id");
CREATE INDEX "grading_reviews_attempt_id_idx" ON "grading_reviews"("attempt_id");
CREATE UNIQUE INDEX "grading_reviews_attempt_id_round_key" ON "grading_reviews"("attempt_id", "round");
CREATE UNIQUE INDEX "exam_results_attempt_id_key" ON "exam_results"("attempt_id");
CREATE INDEX "exam_results_finalized_by_idx" ON "exam_results"("finalized_by");
CREATE INDEX "result_versions_result_id_idx" ON "result_versions"("result_id");
CREATE INDEX "result_versions_previous_version_id_idx" ON "result_versions"("previous_version_id");
CREATE INDEX "result_versions_created_by_idx" ON "result_versions"("created_by");
CREATE UNIQUE INDEX "result_versions_result_id_version_key" ON "result_versions"("result_id", "version");
ALTER TABLE "user_roles" ADD CONSTRAINT "user_roles_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "user_roles" ADD CONSTRAINT "user_roles_role_id_fkey" FOREIGN KEY ("role_id") REFERENCES "roles"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "auth_sessions" ADD CONSTRAINT "auth_sessions_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "audit_logs" ADD CONSTRAINT "audit_logs_actor_user_id_fkey" FOREIGN KEY ("actor_user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "files" ADD CONSTRAINT "files_uploaded_by_fkey" FOREIGN KEY ("uploaded_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "import_jobs" ADD CONSTRAINT "import_jobs_file_id_fkey" FOREIGN KEY ("file_id") REFERENCES "files"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "import_jobs" ADD CONSTRAINT "import_jobs_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "import_job_items" ADD CONSTRAINT "import_job_items_import_job_id_fkey" FOREIGN KEY ("import_job_id") REFERENCES "import_jobs"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "faculties" ADD CONSTRAINT "faculties_dean_user_id_fkey" FOREIGN KEY ("dean_user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "classes" ADD CONSTRAINT "classes_faculty_id_fkey" FOREIGN KEY ("faculty_id") REFERENCES "faculties"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "students" ADD CONSTRAINT "students_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "students" ADD CONSTRAINT "students_class_id_fkey" FOREIGN KEY ("class_id") REFERENCES "classes"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "lecturers" ADD CONSTRAINT "lecturers_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "lecturers" ADD CONSTRAINT "lecturers_faculty_id_fkey" FOREIGN KEY ("faculty_id") REFERENCES "faculties"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "lecturer_classes" ADD CONSTRAINT "lecturer_classes_lecturer_id_fkey" FOREIGN KEY ("lecturer_id") REFERENCES "lecturers"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "lecturer_classes" ADD CONSTRAINT "lecturer_classes_class_id_fkey" FOREIGN KEY ("class_id") REFERENCES "classes"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "subjects" ADD CONSTRAINT "subjects_faculty_id_fkey" FOREIGN KEY ("faculty_id") REFERENCES "faculties"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "knowledge_units" ADD CONSTRAINT "knowledge_units_subject_id_fkey" FOREIGN KEY ("subject_id") REFERENCES "subjects"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "knowledge_units" ADD CONSTRAINT "knowledge_units_parent_id_fkey" FOREIGN KEY ("parent_id") REFERENCES "knowledge_units"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "question_pools" ADD CONSTRAINT "question_pools_subject_id_fkey" FOREIGN KEY ("subject_id") REFERENCES "subjects"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "questions" ADD CONSTRAINT "questions_pool_id_fkey" FOREIGN KEY ("pool_id") REFERENCES "question_pools"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "questions" ADD CONSTRAINT "questions_knowledge_unit_id_fkey" FOREIGN KEY ("knowledge_unit_id") REFERENCES "knowledge_units"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "questions" ADD CONSTRAINT "questions_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "question_versions" ADD CONSTRAINT "question_versions_question_id_fkey" FOREIGN KEY ("question_id") REFERENCES "questions"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "question_import_sources" ADD CONSTRAINT "question_import_sources_question_id_fkey" FOREIGN KEY ("question_id") REFERENCES "questions"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "question_import_sources" ADD CONSTRAINT "question_import_sources_import_job_id_fkey" FOREIGN KEY ("import_job_id") REFERENCES "import_jobs"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "selection_rules" ADD CONSTRAINT "selection_rules_subject_id_fkey" FOREIGN KEY ("subject_id") REFERENCES "subjects"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "selection_rules" ADD CONSTRAINT "selection_rules_proposed_by_fkey" FOREIGN KEY ("proposed_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "selection_rules" ADD CONSTRAINT "selection_rules_published_by_fkey" FOREIGN KEY ("published_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "selection_rule_items" ADD CONSTRAINT "selection_rule_items_rule_id_fkey" FOREIGN KEY ("rule_id") REFERENCES "selection_rules"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "selection_rule_items" ADD CONSTRAINT "selection_rule_items_pool_id_fkey" FOREIGN KEY ("pool_id") REFERENCES "question_pools"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "selection_rule_items" ADD CONSTRAINT "selection_rule_items_knowledge_unit_id_fkey" FOREIGN KEY ("knowledge_unit_id") REFERENCES "knowledge_units"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "exam_campaigns" ADD CONSTRAINT "exam_campaigns_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "campaign_subjects" ADD CONSTRAINT "campaign_subjects_campaign_id_fkey" FOREIGN KEY ("campaign_id") REFERENCES "exam_campaigns"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "campaign_subjects" ADD CONSTRAINT "campaign_subjects_subject_id_fkey" FOREIGN KEY ("subject_id") REFERENCES "subjects"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "exam_sessions" ADD CONSTRAINT "exam_sessions_campaign_id_fkey" FOREIGN KEY ("campaign_id") REFERENCES "exam_campaigns"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "session_subjects" ADD CONSTRAINT "session_subjects_session_id_fkey" FOREIGN KEY ("session_id") REFERENCES "exam_sessions"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "session_subjects" ADD CONSTRAINT "session_subjects_campaign_subject_id_fkey" FOREIGN KEY ("campaign_subject_id") REFERENCES "campaign_subjects"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "exam_papers" ADD CONSTRAINT "exam_papers_campaign_subject_id_fkey" FOREIGN KEY ("campaign_subject_id") REFERENCES "campaign_subjects"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "exam_papers" ADD CONSTRAINT "exam_papers_rule_id_fkey" FOREIGN KEY ("rule_id") REFERENCES "selection_rules"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "exam_papers" ADD CONSTRAINT "exam_papers_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "exam_papers" ADD CONSTRAINT "exam_papers_locked_by_fkey" FOREIGN KEY ("locked_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "paper_questions" ADD CONSTRAINT "paper_questions_paper_id_fkey" FOREIGN KEY ("paper_id") REFERENCES "exam_papers"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "paper_questions" ADD CONSTRAINT "paper_questions_question_version_id_fkey" FOREIGN KEY ("question_version_id") REFERENCES "question_versions"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "session_rooms" ADD CONSTRAINT "session_rooms_session_subject_id_fkey" FOREIGN KEY ("session_subject_id") REFERENCES "session_subjects"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "session_rooms" ADD CONSTRAINT "session_rooms_room_id_fkey" FOREIGN KEY ("room_id") REFERENCES "exam_rooms"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "room_proctors" ADD CONSTRAINT "room_proctors_session_room_id_fkey" FOREIGN KEY ("session_room_id") REFERENCES "session_rooms"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "room_proctors" ADD CONSTRAINT "room_proctors_lecturer_id_fkey" FOREIGN KEY ("lecturer_id") REFERENCES "lecturers"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "room_proctors" ADD CONSTRAINT "room_proctors_assigned_by_fkey" FOREIGN KEY ("assigned_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "exam_registrations" ADD CONSTRAINT "exam_registrations_session_room_id_fkey" FOREIGN KEY ("session_room_id") REFERENCES "session_rooms"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "exam_registrations" ADD CONSTRAINT "exam_registrations_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES "students"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "exam_registrations" ADD CONSTRAINT "exam_registrations_import_job_id_fkey" FOREIGN KEY ("import_job_id") REFERENCES "import_jobs"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "exam_attempts" ADD CONSTRAINT "exam_attempts_registration_id_fkey" FOREIGN KEY ("registration_id") REFERENCES "exam_registrations"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "exam_attempts" ADD CONSTRAINT "exam_attempts_paper_id_fkey" FOREIGN KEY ("paper_id") REFERENCES "exam_papers"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "exam_attempts" ADD CONSTRAINT "exam_attempts_active_session_id_fkey" FOREIGN KEY ("active_session_id") REFERENCES "auth_sessions"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "attempt_questions" ADD CONSTRAINT "attempt_questions_attempt_id_fkey" FOREIGN KEY ("attempt_id") REFERENCES "exam_attempts"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "attempt_questions" ADD CONSTRAINT "attempt_questions_paper_question_id_fkey" FOREIGN KEY ("paper_question_id") REFERENCES "paper_questions"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "attempt_answers" ADD CONSTRAINT "attempt_answers_attempt_question_id_fkey" FOREIGN KEY ("attempt_question_id") REFERENCES "attempt_questions"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "attempt_answers" ADD CONSTRAINT "attempt_answers_answer_file_id_fkey" FOREIGN KEY ("answer_file_id") REFERENCES "files"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "attempt_answer_options" ADD CONSTRAINT "attempt_answer_options_answer_id_fkey" FOREIGN KEY ("answer_id") REFERENCES "attempt_answers"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "attempt_events" ADD CONSTRAINT "attempt_events_attempt_id_fkey" FOREIGN KEY ("attempt_id") REFERENCES "exam_attempts"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "room_events" ADD CONSTRAINT "room_events_session_room_id_fkey" FOREIGN KEY ("session_room_id") REFERENCES "session_rooms"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "room_events" ADD CONSTRAINT "room_events_registration_id_fkey" FOREIGN KEY ("registration_id") REFERENCES "exam_registrations"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "room_events" ADD CONSTRAINT "room_events_proctor_id_fkey" FOREIGN KEY ("proctor_id") REFERENCES "lecturers"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "time_adjustment_requests" ADD CONSTRAINT "time_adjustment_requests_session_room_id_fkey" FOREIGN KEY ("session_room_id") REFERENCES "session_rooms"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "time_adjustment_requests" ADD CONSTRAINT "time_adjustment_requests_attempt_id_fkey" FOREIGN KEY ("attempt_id") REFERENCES "exam_attempts"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "time_adjustment_requests" ADD CONSTRAINT "time_adjustment_requests_requested_by_fkey" FOREIGN KEY ("requested_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "time_adjustment_requests" ADD CONSTRAINT "time_adjustment_requests_reviewed_by_fkey" FOREIGN KEY ("reviewed_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "grading_assignments" ADD CONSTRAINT "grading_assignments_attempt_id_fkey" FOREIGN KEY ("attempt_id") REFERENCES "exam_attempts"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "grading_assignments" ADD CONSTRAINT "grading_assignments_grader_id_fkey" FOREIGN KEY ("grader_id") REFERENCES "lecturers"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "grading_assignments" ADD CONSTRAINT "grading_assignments_assigned_by_fkey" FOREIGN KEY ("assigned_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "essay_grades" ADD CONSTRAINT "essay_grades_assignment_id_fkey" FOREIGN KEY ("assignment_id") REFERENCES "grading_assignments"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "essay_grades" ADD CONSTRAINT "essay_grades_answer_id_fkey" FOREIGN KEY ("answer_id") REFERENCES "attempt_answers"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "grading_reviews" ADD CONSTRAINT "grading_reviews_attempt_id_fkey" FOREIGN KEY ("attempt_id") REFERENCES "exam_attempts"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "exam_results" ADD CONSTRAINT "exam_results_attempt_id_fkey" FOREIGN KEY ("attempt_id") REFERENCES "exam_attempts"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "exam_results" ADD CONSTRAINT "exam_results_finalized_by_fkey" FOREIGN KEY ("finalized_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "result_versions" ADD CONSTRAINT "result_versions_result_id_fkey" FOREIGN KEY ("result_id") REFERENCES "exam_results"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "result_versions" ADD CONSTRAINT "result_versions_previous_version_id_fkey" FOREIGN KEY ("previous_version_id") REFERENCES "result_versions"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "result_versions" ADD CONSTRAINT "result_versions_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
