// Result protocol v1, optional additive detail. No credentials or correct answers are exposed to students.
export const terminalStatus = (status) =>
  ["SUBMITTED", "AUTO_SUBMITTED", "ABSENT", "DISQUALIFIED"].includes(status);
export const RESULT_MAX_CIPHERTEXT = 32_000_000;
export const RESULT_MAX_JSON = 45_000_000;
export function captureAttemptDetail(attempt, deadline, presence) {
  if (!attempt) return null;
  return {
    enteredAt: attempt.enteredAt || null,
    submittedAt: attempt.submittedAt || null,
    deadlineAt: deadline || null,
    answers: { ...(attempt.answers || {}) },
    marked: [...(attempt.marked || [])],
    questionOrder: attempt.questionOrder || null,
    optionOrders: attempt.optionOrders || null,
    recordedFrom: attempt.recordedFrom || null,
    presence: presence
      ? {
          firstSeenAt: presence.firstSeenAt || null,
          lastSeenAt: presence.lastSeenAt || null,
          visibilityChanges: presence.visibilityChanges || 0,
        }
      : null,
  };
}
const validTime = (x) =>
  x == null || (typeof x === "string" && Number.isFinite(Date.parse(x)));
const validChoice = (x) => Number.isInteger(x) && x >= 0 && x <= 3;
const plain = (x) => x && typeof x === "object" && !Array.isArray(x);
const unique = (x) => Array.isArray(x) && new Set(x).size === x.length;
export function validateAttemptDetail(detail, qset, status, gradedAnswers) {
  if (detail == null) return null;
  const invalid = () => {
    throw Object.assign(
      Error("Chi tiết bài thi không khớp đề hoặc đáp án đã nhận"),
      { status: 400 },
    );
  };
  if (
    !plain(detail) ||
    !plain(detail.answers) ||
    !unique(detail.marked) ||
    detail.marked.some((id) => !qset.has(id))
  )
    invalid();
  for (const [id, choice] of Object.entries(detail.answers))
    if (!qset.has(id) || !validChoice(choice)) invalid();
  if (status === "ABSENT" && Object.keys(detail.answers).length) invalid();
  if (
    status !== "DISQUALIFIED" &&
    (Object.keys(detail.answers).length !== Object.keys(gradedAnswers).length ||
      Object.entries(gradedAnswers).some(([id, v]) => detail.answers[id] !== v))
  )
    invalid();
  const questionOrder = detail.questionOrder,
    optionOrders = detail.optionOrders;
  if (questionOrder != null || optionOrders != null) {
    if (
      !unique(questionOrder) ||
      questionOrder.length !== qset.size ||
      questionOrder.some((id) => !qset.has(id)) ||
      !plain(optionOrders) ||
      Object.keys(optionOrders).length !== qset.size
    )
      invalid();
    for (const id of questionOrder) {
      const order = optionOrders[id];
      if (
        !unique(order) ||
        order.length !== 4 ||
        order.some((v) => !validChoice(v))
      )
        invalid();
    }
  }
  for (const k of ["enteredAt", "submittedAt", "deadlineAt", "recordedFrom"])
    if (!validTime(detail[k])) invalid();
  const presence = detail.presence;
  if (
    presence != null &&
    (!plain(presence) ||
      !validTime(presence.firstSeenAt) ||
      !validTime(presence.lastSeenAt) ||
      !Number.isInteger(presence.visibilityChanges) ||
      presence.visibilityChanges < 0)
  )
    invalid();
  return {
    enteredAt: detail.enteredAt || null,
    submittedAt: detail.submittedAt || null,
    deadlineAt: detail.deadlineAt || null,
    recordedFrom: detail.recordedFrom || null,
    answers: detail.answers,
    marked: detail.marked,
    questionOrder: questionOrder || null,
    optionOrders: optionOrders || null,
    presence: presence || null,
  };
}
export function studentResultDetail(record, result) {
  const d = result.attemptDetail || null,
    questions = record.paperSnapshot?.questions || [],
    byId = new Map(questions.map((q) => [q.id, q]));
  const events = (record.audit || [])
    .filter(
      (e) =>
        e.studentCode === result.studentCode ||
        (Array.isArray(e.studentCodes) &&
          e.studentCodes.includes(result.studentCode)) ||
        ["ROOM_STARTED", "ROOM_FORCE_STOPPED"].includes(e.action),
    )
    .sort((a, b) => String(a.at || "").localeCompare(String(b.at || "")));
  const lastSave = new Map();
  for (const e of events)
    if (e.action === "ANSWER_SAVED" && e.questionId)
      lastSave.set(e.questionId, e.at);
  const displayed = !!d?.questionOrder && !!d?.optionOrders;
  const order = displayed ? d.questionOrder : questions.map((q) => q.id);
  const answers = d?.answers || result.answers || {};
  return {
    studentCode: result.studentCode,
    studentName: result.studentName || null,
    status: result.status,
    answered: result.answered,
    correct: result.correct,
    wrong: result.wrong,
    total: result.total,
    extensions: result.extensions || 0,
    enteredAt: d?.enteredAt || null,
    submittedAt: d?.submittedAt || null,
    deadlineAt: d?.deadlineAt || null,
    recordedFrom: d?.recordedFrom || null,
    presence: d?.presence || null,
    displayedOrderRecorded: displayed,
    questions: order.flatMap((id, i) => {
      const q = byId.get(id);
      if (!q) return [];
      const indexes = displayed ? d.optionOrders[id] : [0, 1, 2, 3];
      return [
        {
          id,
          number: i + 1,
          stem: q.stem,
          options: indexes.map((original, j) => ({
            letter: "ABCD"[j],
            text: q.choices?.[original] || "",
            selected: answers[id] === original,
            correct: q.correctIndex === original,
          })),
          marked: d ? d.marked.includes(id) : null,
          lastSavedAt: lastSave.get(id) || null,
        },
      ];
    }),
    events,
  };
}
