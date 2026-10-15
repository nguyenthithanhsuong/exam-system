-- Cross-table invariants not expressible as Prisma @relation or @@unique.
-- Do not remove these guards when evolving the Prisma schema.
ALTER TABLE "questions" ADD CONSTRAINT "questions_difficulty_range" CHECK (difficulty_level BETWEEN 1 AND 5);
ALTER TABLE "questions" ADD CONSTRAINT "questions_default_score_nonnegative" CHECK (default_score >= 0);
ALTER TABLE "selection_rule_items" ADD CONSTRAINT "selection_rule_items_quantity_positive" CHECK (quantity > 0);
ALTER TABLE "grading_assignments" ADD CONSTRAINT "grading_assignments_slot_range" CHECK (slot IN (1, 2));
ALTER TABLE "grading_assignments" ADD CONSTRAINT "grading_assignments_round_positive" CHECK (round >= 1);
ALTER TABLE "time_adjustment_requests" ADD CONSTRAINT "time_adjustments_minutes_positive" CHECK (requested_minutes > 0);
ALTER TABLE "paper_questions" ADD CONSTRAINT "paper_questions_score_nonnegative" CHECK (score >= 0);
ALTER TABLE "paper_questions" ADD CONSTRAINT "paper_questions_order_positive" CHECK (original_sort_no > 0);
ALTER TABLE "attempt_questions" ADD CONSTRAINT "attempt_questions_order_positive" CHECK (display_sort_no > 0);
ALTER TABLE "attempt_answers" ADD CONSTRAINT "attempt_answers_version_nonnegative" CHECK (client_seq >= 0 AND answer_version >= 1);
ALTER TABLE "essay_grades" ADD CONSTRAINT "essay_grades_score_nonnegative" CHECK (score >= 0);

CREATE OR REPLACE FUNCTION exam_check_session_subject_campaign() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM exam_sessions es
    JOIN campaign_subjects cs ON cs.campaign_id = es.campaign_id
    WHERE es.id = NEW.session_id AND cs.id = NEW.campaign_subject_id
  ) THEN
    RAISE EXCEPTION 'session_subject campaign mismatch';
  END IF;
  RETURN NEW;
END $$;
CREATE TRIGGER trg_session_subject_campaign BEFORE INSERT OR UPDATE OF session_id, campaign_subject_id
  ON session_subjects FOR EACH ROW EXECUTE FUNCTION exam_check_session_subject_campaign();

CREATE OR REPLACE FUNCTION exam_check_room_conflict() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM session_rooms sr
    JOIN session_subjects ss_old ON ss_old.id = sr.session_subject_id
    JOIN session_subjects ss_new ON ss_new.id = NEW.session_subject_id
    WHERE sr.room_id = NEW.room_id AND ss_old.session_id = ss_new.session_id
      AND sr.id IS DISTINCT FROM NEW.id
  ) THEN
    RAISE EXCEPTION 'physical room already assigned within this exam session';
  END IF;
  RETURN NEW;
END $$;
CREATE TRIGGER trg_room_conflict BEFORE INSERT OR UPDATE OF room_id, session_subject_id
  ON session_rooms FOR EACH ROW EXECUTE FUNCTION exam_check_room_conflict();

CREATE OR REPLACE FUNCTION exam_check_attempt_paper() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM exam_registrations r
    JOIN session_rooms sr ON sr.id = r.session_room_id
    JOIN session_subjects ss ON ss.id = sr.session_subject_id
    JOIN exam_papers ep ON ep.campaign_subject_id = ss.campaign_subject_id
    WHERE r.id = NEW.registration_id AND ep.id = NEW.paper_id
  ) THEN
    RAISE EXCEPTION 'attempt paper does not belong to registration subject/campaign';
  END IF;
  RETURN NEW;
END $$;
CREATE TRIGGER trg_attempt_paper BEFORE INSERT OR UPDATE OF registration_id, paper_id
  ON exam_attempts FOR EACH ROW EXECUTE FUNCTION exam_check_attempt_paper();

CREATE OR REPLACE FUNCTION exam_check_attempt_question() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM exam_attempts a JOIN paper_questions pq ON pq.paper_id = a.paper_id
    WHERE a.id = NEW.attempt_id AND pq.id = NEW.paper_question_id
  ) THEN
    RAISE EXCEPTION 'attempt question does not belong to the attempt paper';
  END IF;
  RETURN NEW;
END $$;
CREATE TRIGGER trg_attempt_question BEFORE INSERT OR UPDATE OF attempt_id, paper_question_id
  ON attempt_questions FOR EACH ROW EXECUTE FUNCTION exam_check_attempt_question();

-- Race-free conflict protection additionally requires transactions and locks in the service layer.
-- Database stores snapshots, but API authorization and workflow transitions remain backend responsibilities.
