// Runs in a disposable Compose service. No normal credentials or normal DB URLs.
import assert from "node:assert/strict";
import pg from "pg";
import { hashPin } from "../passwords.mjs";
import { seal, unseal } from "../../thi/secure.mjs";
import {
  assertIsolatedUrl,
  boundedInteger,
  codeFor,
  questionFor,
  pinFor,
  verifyRows,
} from "./fixture-contract.mjs";
assertIsolatedUrl(process.env.THI_DATABASE_URL);
const students = boundedInteger(
  process.env.EXAM_LOAD_STUDENTS,
  1,
  60,
  "students",
);
const questions = boundedInteger(
  process.env.EXAM_LOAD_QUESTIONS,
  1,
  60,
  "questions",
);
const seed = process.env.EXAM_LOAD_PIN_SEED;
assert.match(seed, /^[0-9a-f]{32}$/);
const base = "http://load-app:3001/api";
async function api(path, method = "GET", body) {
  const r = await fetch(base + path, {
    method,
    headers: {
      Authorization: `Bearer ${process.env.ROOM_ADMIN_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: body === undefined ? undefined : JSON.stringify(body),
    signal: AbortSignal.timeout(120000),
  });
  if (!r.ok) throw Error(`${method} ${path} returned HTTP ${r.status}`);
  return r.json();
}
async function prepare() {
  const health = await api("/health");
  assert.equal(health.app, "thi");
  assert.equal(health.database, "postgresql");
  assert.equal(health.ok, true);
  assert.equal(
    (await api("/admin/status")).hasBundle,
    false,
    "refuse non-empty room",
  );
  const roster = [];
  for (let n = 1; n <= students; n++)
    roster.push({
      code: codeFor(n),
      name: `Load test ${n}`,
      className: "LOAD-DEMO",
      pinHash: await hashPin(pinFor(seed, n)),
    });
  const subjectId = "LOAD-SUBJECT";
  const bundle = {
    version: 1,
    bundleId: "LOAD-BUNDLE",
    exportedAt: new Date().toISOString(),
    campaign: {
      id: "LOAD-CAMPAIGN",
      code: "DEMO-LOAD",
      name: "Isolated load test",
      plannedStart: new Date().toISOString(),
      durationMinutes: 30,
      subjectId,
      subjectName: "Synthetic",
    },
    room: {
      id: "LOAD-ROOM",
      code: "LOAD-ROOM",
      physicalCode: "LOAD-LAB",
      subjectId,
    },
    paper: {
      id: "LOAD-PAPER",
      title: "Synthetic load paper",
      matrix: [
        { subjectId, outcomeCode: "CLO1", difficulty: 1, count: questions },
      ],
      questions: Array.from({ length: questions }, (_, i) => ({
        id: questionFor(i + 1),
        subjectId,
        subjectName: "Synthetic",
        outcomeCode: "CLO1",
        difficulty: 1,
        stem: `Synthetic question ${i + 1}`,
        choices: ["A", "B", "C", "D"],
        correctIndex: i % 4,
      })),
    },
    students: roster,
    proctors: [
      { code: "LOAD-GT1", name: "Synthetic proctor 1" },
      { code: "LOAD-GT2", name: "Synthetic proctor 2" },
    ],
  };
  const envelope = seal("exam-package", bundle);
  const preview = await api("/admin/package-preview", "POST", envelope);
  assert.equal(preview.studentCount, students);
  assert.equal(preview.questionCount, questions);
  assert.equal((await api("/admin/status")).hasBundle, false);
  const imported = await api("/admin/import", "POST", envelope);
  assert.equal(imported.bundleId, bundle.bundleId);
  assert.equal(imported.studentCount, students);
  assert.ok((await api("/room/start", "POST", {})).startedAt);
  console.log(
    `PREPARED: ${students} synthetic students, ${questions} questions`,
  );
}
async function verify() {
  const room = await api("/admin/status");
  assert.equal(room.bundleId, "LOAD-BUNDLE");
  assert.equal(room.finished, true);
  const db = new pg.Client({ connectionString: process.env.THI_DATABASE_URL });
  await db.connect();
  try {
    const attempts = (
      await db.query(
        'SELECT id,status,"submittedAt",data FROM "StudentAttempt"',
      )
    ).rows;
    const answers = (
      await db.query(
        'SELECT "attemptId","questionId",choice FROM "AttemptAnswer"',
      )
    ).rows;
    const result = verifyRows(attempts, answers, students, questions);
    const exported = await api("/admin/export-results", "POST", {});
    const decoded = unseal("exam-result", exported.envelope);
    assert.equal(decoded.bundleId, "LOAD-BUNDLE");
    assert.equal(decoded.attempts.length, students);
    const byCode = new Map(decoded.attempts.map((a) => [a.studentCode, a]));
    for (const a of attempts) {
      const x = byCode.get(a.id);
      assert.equal(x?.status, "SUBMITTED");
      assert.equal(Object.keys(x.answers).length, questions);
    }
    for (const a of answers)
      assert.equal(
        byCode.get(a.attemptId).answers[a.questionId],
        a.choice,
        "export differs from database",
      );
    console.log(
      "PASS: exact persisted answers, terminal status and sealed result export",
      JSON.stringify(result),
    );
  } finally {
    await db.end();
  }
}
async function inspectFailure() {
  const db = new pg.Client({
    connectionString: process.env.THI_DATABASE_URL,
    connectionTimeoutMillis: 3000,
    query_timeout: 10000,
  });
  await db.connect();
  try {
    await db.query("BEGIN READ ONLY");
    const states = (
      await db.query(
        'SELECT status,count(*)::int AS count FROM "StudentAttempt" GROUP BY status ORDER BY status',
      )
    ).rows;
    const answers = (
      await db.query('SELECT count(*)::int AS count FROM "AttemptAnswer"')
    ).rows[0].count;
    const missing = (
      await db.query(
        'SELECT count(*)::int AS count FROM (SELECT a.id FROM "StudentAttempt" a LEFT JOIN "AttemptAnswer" b ON b."attemptId"=a.id GROUP BY a.id HAVING count(b.id)<>$1) x',
        [questions],
      )
    ).rows[0].count;
    console.log(
      "FAILURE DIAGNOSTICS (read-only; no export):",
      JSON.stringify({
        expectedStudents: students,
        expectedAnswers: students * questions,
        states,
        answers,
        attemptsWithIncompleteAnswers: missing,
      }),
    );
    await db.query("ROLLBACK");
  } finally {
    await db.end();
  }
}
const mode = process.argv[2];
if (mode === "prepare") await prepare();
else if (mode === "verify") await verify();
else if (mode === "inspect") await inspectFailure();
else throw Error("Use prepare, verify or inspect");
