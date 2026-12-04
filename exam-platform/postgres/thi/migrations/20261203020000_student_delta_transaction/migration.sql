-- LAN hot path: one database call, with the same revision gate as the generic store.
-- No existing data is updated by this migration. SECURITY INVOKER; no dynamic SQL.
BEGIN;
CREATE FUNCTION public.exam_apply_student_delta(expected_revision bigint, delta jsonb)
RETURNS bigint LANGUAGE plpgsql SECURITY INVOKER SET search_path = pg_catalog, public AS $$
DECLARE current_revision bigint;
BEGIN
 SELECT revision INTO current_revision FROM public."StoreRevision" WHERE id=1 FOR UPDATE;
 IF current_revision IS NULL THEN RAISE EXCEPTION 'StoreRevision missing'; END IF;
 IF current_revision <> expected_revision THEN RETURN NULL; END IF;
 IF jsonb_typeof(delta) <> 'object' OR delta - ARRAY['deleteAnswers','deletePresence','attempts','answers','presence','audit'] <> '{}'::jsonb THEN
  RAISE EXCEPTION 'Invalid scoped delta';
 END IF;
 IF jsonb_array_length(delta->'deleteAnswers') > 0 THEN
  DELETE FROM public."AttemptAnswer" WHERE id IN (SELECT jsonb_array_elements_text(delta->'deleteAnswers'));
 END IF;
 IF jsonb_array_length(delta->'deletePresence') > 0 THEN
  DELETE FROM public."StudentPresence" WHERE id IN (SELECT jsonb_array_elements_text(delta->'deletePresence'));
 END IF;
 IF jsonb_array_length(delta->'attempts') > 0 THEN
  INSERT INTO public."StudentAttempt" (id,status,"enteredAt","submittedAt",data)
  SELECT id,status,"enteredAt","submittedAt",data FROM jsonb_populate_recordset(NULL::public."StudentAttempt",delta->'attempts')
  WHERE true
  ON CONFLICT(id) DO UPDATE SET status=EXCLUDED.status,"enteredAt"=EXCLUDED."enteredAt","submittedAt"=EXCLUDED."submittedAt",data=EXCLUDED.data;
 END IF;
 IF jsonb_array_length(delta->'answers') > 0 THEN
  INSERT INTO public."AttemptAnswer" (id,"attemptId","questionId",choice,version)
  SELECT id,"attemptId","questionId",choice,version FROM jsonb_populate_recordset(NULL::public."AttemptAnswer",delta->'answers')
  WHERE true
  ON CONFLICT(id) DO UPDATE SET choice=EXCLUDED.choice,version=EXCLUDED.version;
 END IF;
 IF jsonb_array_length(delta->'presence') > 0 THEN
  INSERT INTO public."StudentPresence" (id,"hasPresence","hasLogin","lastSeenAt","firstSeenAt",visibility,"visibilityChanges","loginHash","loginBundleId","loginExpiresAt","loginAt","loginLastSeenAt")
  SELECT id,"hasPresence","hasLogin","lastSeenAt","firstSeenAt",visibility,"visibilityChanges","loginHash","loginBundleId","loginExpiresAt","loginAt","loginLastSeenAt" FROM jsonb_populate_recordset(NULL::public."StudentPresence",delta->'presence')
  WHERE true
  ON CONFLICT(id) DO UPDATE SET "hasPresence"=EXCLUDED."hasPresence","hasLogin"=EXCLUDED."hasLogin","lastSeenAt"=EXCLUDED."lastSeenAt","firstSeenAt"=EXCLUDED."firstSeenAt",visibility=EXCLUDED.visibility,"visibilityChanges"=EXCLUDED."visibilityChanges","loginHash"=EXCLUDED."loginHash","loginBundleId"=EXCLUDED."loginBundleId","loginExpiresAt"=EXCLUDED."loginExpiresAt","loginAt"=EXCLUDED."loginAt","loginLastSeenAt"=EXCLUDED."loginLastSeenAt";
 END IF;
 IF jsonb_array_length(delta->'audit') > 0 THEN
  INSERT INTO public."RoomAudit" (id,at,action,data)
  SELECT id,at,action,data FROM jsonb_populate_recordset(NULL::public."RoomAudit",delta->'audit');
 END IF;
 RETURN (SELECT revision FROM public."StoreRevision" WHERE id=1);
END;
$$;
COMMIT;
