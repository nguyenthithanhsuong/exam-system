import assert from "node:assert/strict";
export const codeFor = (n) => `LOAD-SV-${String(n).padStart(3, "0")}`;
export const questionFor = (n) => `LOAD-Q-${String(n).padStart(3, "0")}`;
export const pinFor = (seed, n) => `${seed}-${n}`;
export const choiceFor = (n, index) => (n + index) % 4;
export function boundedInteger(value, min, max, label) {
  if (!/^\d+$/.test(String(value)))
    throw Error(`${label} must be an integer ${min}..${max}`);
  const n = Number(value);
  if (!Number.isSafeInteger(n) || n < min || n > max)
    throw Error(`${label} must be ${min}..${max}`);
  return n;
}
export function assertIsolatedUrl(value) {
  const u = new URL(value);
  assert.equal(u.protocol, "postgresql:");
  assert.equal(u.hostname, "load-db");
  assert.equal(u.port, "5432");
  assert.equal(u.username, "exam_load");
  assert.equal(u.pathname, "/exam_load");
  assert.equal(u.search, "");
}
// Validate exact recorded original answer indices, not just HTTP status/count.
export function verifyRows(attempts, answers, students, questions) {
  assert.equal(attempts.length, students, "attempt count");
  assert.equal(answers.length, students * questions, "answer count");
  const byAttempt = new Map(attempts.map((a) => [a.id, a]));
  const byKey = new Map(
    answers.map((a) => [`${a.attemptId}/${a.questionId}`, a.choice]),
  );
  assert.equal(byAttempt.size, students);
  assert.equal(byKey.size, answers.length);
  const expectedQuestions = Array.from({ length: questions }, (_, i) =>
    questionFor(i + 1),
  ).sort();
  for (let n = 1; n <= students; n++) {
    const code = codeFor(n),
      row = byAttempt.get(code);
    assert.ok(row, `missing ${code}`);
    assert.equal(
      row.status,
      "SUBMITTED",
      `student ${code} must have status SUBMITTED (manual submission)`,
    );
    assert.ok(row.submittedAt, `missing submission timestamp ${code}`);
    const detail = JSON.parse(row.data);
    assert.deepEqual([...detail.questionOrder].sort(), expectedQuestions);
    detail.questionOrder.forEach((qid, i) => {
      const order = detail.optionOrders[qid];
      assert.deepEqual([...order].sort(), [0, 1, 2, 3]);
      assert.equal(
        byKey.get(`${code}/${qid}`),
        order[choiceFor(n, i)],
        `incorrect stored answer ${code}/${qid}`,
      );
    });
  }
  return { students, questions, submitted: students, answers: answers.length };
}
