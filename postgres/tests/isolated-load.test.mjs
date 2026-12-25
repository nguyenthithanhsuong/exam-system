import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  assertIsolatedUrl,
  boundedInteger,
  codeFor,
  questionFor,
  pinFor,
  choiceFor,
  verifyRows,
} from "../load/fixture-contract.mjs";
const read = (p) => readFileSync(new URL(p, import.meta.url), "utf8");
test("load config rejects non-isolated database URL and out-of-range sizes", () => {
  assert.doesNotThrow(() =>
    assertIsolatedUrl("postgresql://exam_load:secret@load-db:5432/exam_load"),
  );
  for (const url of [
    "postgresql://exam_lan:secret@127.0.0.1:5546/exam_lan",
    "postgresql://exam_load:secret@load-db:5432/exam_lan",
    "postgresql://exam_load:secret@load-db:5432/exam_load?schema=other",
    "postgresql://exam_office:secret@load-db:5432/exam_load",
  ])
    assert.throws(() => assertIsolatedUrl(url));
  for (const x of [0, 61, 1.5, "5e1", "-1", "NaN"])
    assert.throws(() => boundedInteger(x, 1, 60, "students"));
  assert.equal(boundedInteger("30", 1, 60, "students"), 30);
  assert.notEqual(pinFor("seed", 1), pinFor("seed", 2));
});
test("load fixture verifies exact shuffled original answers, submitted status and detects missing/incorrect data", () => {
  const students = 2,
    questions = 3,
    attempts = [],
    answers = [];
  for (let n = 1; n <= students; n++) {
    const id = codeFor(n),
      questionOrder = [questionFor(3), questionFor(1), questionFor(2)],
      optionOrders = Object.fromEntries(
        questionOrder.map((q) => [q, [2, 0, 3, 1]]),
      );
    attempts.push({
      id,
      status: "SUBMITTED",
      submittedAt: "2026-12-03T00:00:00Z",
      data: JSON.stringify({ questionOrder, optionOrders }),
    });
    questionOrder.forEach((q, i) =>
      answers.push({
        attemptId: id,
        questionId: q,
        choice: optionOrders[q][choiceFor(n, i)],
      }),
    );
  }
  assert.deepEqual(verifyRows(attempts, answers, students, questions), {
    students,
    questions,
    submitted: 2,
    answers: 6,
  });
  assert.throws(
    () => verifyRows(attempts, answers.slice(1), students, questions),
    /answer count/,
  );
  assert.throws(
    () =>
      verifyRows(
        attempts,
        [
          { ...answers[0], choice: (answers[0].choice + 1) % 4 },
          ...answers.slice(1),
        ],
        students,
        questions,
      ),
    /incorrect stored answer/,
  );
  // Assert structured fields rather than parsing Node's colorized assertion diff.
  for (const status of ["AUTO_SUBMITTED", "IN_PROGRESS", "WAITING"]) {
    assert.throws(
      () =>
        verifyRows(
          [{ ...attempts[0], status }, attempts[1]],
          answers,
          students,
          questions,
        ),
      (error) => {
        assert.equal(error.code, "ERR_ASSERTION");
        assert.equal(error.actual, status);
        assert.equal(error.expected, "SUBMITTED");
        assert.match(error.message, /manual submission/);
        return true;
      },
    );
  }
  assert.throws(
    () =>
      verifyRows(
        [{ ...attempts[0], submittedAt: null }, attempts[1]],
        answers,
        students,
        questions,
      ),
    /missing submission timestamp/,
  );
});
test("isolated load stack never publishes ports or uses normal environment/volumes; runner cleans only a random explicit project", () => {
  const compose = read("../load/isolated.compose.yaml"),
    runner = read("../load/run-isolated.mjs"),
    script = read("../load/isolated-exam.js");
  assert.doesNotMatch(
    compose,
    /^\s*(ports|env_file|external|container_name|network_mode):/m,
  );
  assert.doesNotMatch(
    compose,
    /office_db|lan_db|exam_lan|exam_office|host\.docker\.internal/,
  );
  assert.match(compose, /load_data:\/var\/lib\/postgresql\/data/);
  assert.match(runner, /project\s*=\s*['"]exam-load-['"]\s*\+\s*randomBytes\(8\)/);
  assert.match(
    runner,
    /['"]--env-file['"],\s*envFile,\s*['"]-f['"],\s*join\(root,\s*['"]load\/isolated\.compose\.yaml['"]\),\s*['"]-p['"],\s*project/,
  );
  assert.match(
    runner,
    /\[\.\.\.compose,\s*['"]down['"],\s*['"]--volumes['"],\s*['"]--remove-orphans['"]\]/,
  );
  assert.match(script, /http:\/\/load-app:3001\/api/);
  assert.match(script, /exam_submitted:\s*\[`count==\$\{students\}`\]/);
});
