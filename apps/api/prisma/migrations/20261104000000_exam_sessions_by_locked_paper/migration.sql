-- Legacy session rows keep their existing campaign_subject_id.
-- New sessions reference a complete exam_paper instead of a representative subject.
ALTER TABLE public.session_subjects
  ALTER COLUMN campaign_subject_id DROP NOT NULL,
  ADD COLUMN paper_id UUID;

ALTER TABLE public.session_subjects
  ADD CONSTRAINT session_subjects_paper_id_fkey
  FOREIGN KEY (paper_id) REFERENCES public.exam_papers(id)
  ON UPDATE CASCADE ON DELETE RESTRICT;

CREATE UNIQUE INDEX session_subjects_session_id_paper_id_key
  ON public.session_subjects(session_id, paper_id);
CREATE INDEX session_subjects_paper_id_idx ON public.session_subjects(paper_id);

ALTER TABLE public.session_subjects
  ADD CONSTRAINT session_subjects_exactly_one_exam_source_check
  CHECK ((campaign_subject_id IS NOT NULL AND paper_id IS NULL)
      OR (campaign_subject_id IS NULL AND paper_id IS NOT NULL));
