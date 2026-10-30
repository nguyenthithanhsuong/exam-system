-- Existing selection rules stay unchanged (NULL = no question-type constraints).
-- Newly created rules can enforce independent MCQ_SINGLE / MCQ_MULTI / ESSAY quotas.
ALTER TABLE public.selection_rules ADD COLUMN question_type_counts JSONB NULL;
COMMENT ON COLUMN public.selection_rules.question_type_counts IS 'Optional exact quotas for MCQ_SINGLE, MCQ_MULTI, ESSAY; NULL for pre-existing rules';
