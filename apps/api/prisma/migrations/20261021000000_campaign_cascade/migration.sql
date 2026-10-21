-- Cascade restricted to links within the campaign-owned dependency graph.
DO $$ DECLARE fk RECORD; definition TEXT;
BEGIN
  FOR fk IN SELECT c.conname, ns.nspname AS namespace, child.relname AS child_name,
                   pg_get_constraintdef(c.oid) AS definition
    FROM pg_constraint c JOIN pg_class child ON child.oid=c.conrelid
    JOIN pg_namespace ns ON ns.oid=child.relnamespace
    JOIN pg_class parent ON parent.oid=c.confrelid
    WHERE c.contype='f' AND child.relname IN ('exam_campaigns','campaign_subjects','exam_sessions','session_subjects','exam_papers','paper_questions','session_rooms','room_proctors','exam_registrations','exam_attempts','attempt_questions','attempt_answers','attempt_answer_options','attempt_events','room_events','time_adjustment_requests','grading_assignments','essay_grades','grading_reviews','exam_results','result_versions') AND parent.relname IN ('exam_campaigns','campaign_subjects','exam_sessions','session_subjects','exam_papers','paper_questions','session_rooms','room_proctors','exam_registrations','exam_attempts','attempt_questions','attempt_answers','attempt_answer_options','attempt_events','room_events','time_adjustment_requests','grading_assignments','essay_grades','grading_reviews','exam_results','result_versions') AND c.confdeltype <> 'c'
  LOOP
    definition := regexp_replace(fk.definition, ' ON DELETE (RESTRICT|NO ACTION|SET NULL|SET DEFAULT|CASCADE)', '', 'g');
    EXECUTE format('ALTER TABLE %I.%I DROP CONSTRAINT %I', fk.namespace, fk.child_name, fk.conname);
    EXECUTE format('ALTER TABLE %I.%I ADD CONSTRAINT %I %s ON DELETE CASCADE', fk.namespace, fk.child_name, fk.conname, definition);
  END LOOP;
END $$;
