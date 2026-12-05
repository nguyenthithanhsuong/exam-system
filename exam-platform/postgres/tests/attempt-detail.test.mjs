import test from "node:test";
import assert from "node:assert/strict";
import {
  captureAttemptDetail,
  validateAttemptDetail,
  studentResultDetail,
} from "../../shared/attempt-detail.mjs";
const at = "2026-11-27T07:00:00Z",
  q = {
    id: "q",
    stem: "Câu hỏi",
    choices: ["A", "B", "C", "D"],
    correctIndex: 2,
  },
  qset = new Map([["q", q]]);
const attempt = {
  enteredAt: at,
  submittedAt: at,
  answers: { q: 2 },
  marked: ["q"],
  questionOrder: ["q"],
  optionOrders: { q: [2, 0, 3, 1] },
  recordedFrom: at,
};
const detail = captureAttemptDetail(attempt, at, {
  firstSeenAt: at,
  lastSeenAt: at,
  visibilityChanges: 1,
});
test("validate recorded answer detail, exact question and option permutations", () => {
  assert.deepEqual(
    validateAttemptDetail(detail, qset, "SUBMITTED", { q: 2 }),
    detail,
  );
  for (const d of [
    { ...detail, questionOrder: ["invalid"] },
    { ...detail, optionOrders: { q: [2, 2, 3, 1] } },
    { ...detail, answers: { q: 0 } },
    { ...detail, marked: ["unknown"] },
    { ...detail, enteredAt: "invalid" },
  ])
    assert.throws(() => validateAttemptDetail(d, qset, "SUBMITTED", { q: 2 }));
  assert.throws(() => validateAttemptDetail(detail, qset, "ABSENT", {}));
});
test("suspended attempt keeps evidence separate from graded answers and filters timeline by student", () => {
  const saved = validateAttemptDetail(detail, qset, "DISQUALIFIED", {});
  const record = {
    paperSnapshot: { questions: [q] },
    audit: [
      { action: "ANSWER_SAVED", studentCode: "SV1", questionId: "q", at },
      { action: "ANSWER_SAVED", studentCode: "SV2", questionId: "q", at },
    ],
  };
  const result = studentResultDetail(record, {
    studentCode: "SV1",
    status: "DISQUALIFIED",
    answered: 0,
    correct: 0,
    wrong: 0,
    total: 1,
    answers: {},
    attemptDetail: saved,
  });
  assert.equal(result.answered, 0);
  assert.equal(result.questions[0].options[0].selected, true);
  assert.equal(result.questions[0].options[0].correct, true);
  assert.equal(result.questions[0].lastSavedAt, at);
  assert.equal(result.events.length, 1);
});
test("legacy result preserves final answers without inventing displayed order or timeline", () => {
  assert.equal(
    validateAttemptDetail(undefined, qset, "SUBMITTED", { q: 2 }),
    null,
  );
  const result = studentResultDetail(
    { paperSnapshot: { questions: [q] }, audit: [] },
    {
      studentCode: "SV1",
      status: "SUBMITTED",
      answers: { q: 2 },
      answered: 1,
      correct: 1,
      total: 1,
    },
  );
  assert.equal(result.displayedOrderRecorded, false);
  assert.equal(result.questions[0].options[2].selected, true);
  assert.equal(result.questions[0].lastSavedAt, null);
  assert.equal(result.enteredAt, null);
  assert.deepEqual(result.events, []);
});
