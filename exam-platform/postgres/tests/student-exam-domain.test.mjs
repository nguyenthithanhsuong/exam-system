import test from "node:test";
import assert from "node:assert/strict";
import {
  versionedAnswer,
  submittedResult,
  canReadSubmission,
} from "../../thi/student-exam-domain.mjs";
import {
  appendScoreVersion,
  scoreHistory,
  currentScore,
} from "../../khao-thi/score-versions.mjs";
import { awaitDatabase } from "../db-readiness.mjs";
import { encodeOffice, decodeOffice } from "../office-codec.mjs";
const attempt = () => ({ status: "IN_PROGRESS", answers: {} });
test("answer version CAS accepts retry but rejects stale/out-of-order write without altering saved answer", () => {
  const a = attempt();
  assert.equal(versionedAnswer(a, "q", 1, 0).version, 1);
  assert.equal(versionedAnswer(a, "q", 1, 0).duplicate, true);
  assert.equal(versionedAnswer(a, "q", 2, 1).version, 2);
  assert.throws(
    () => versionedAnswer(a, "q", 1, 0),
    (e) => e.status === 409,
  );
  assert.throws(
    () => versionedAnswer(a, "q", 3),
    (e) => e.status === 400,
  );
  assert.equal(a.answers.q, 2);
  assert.equal(a.answerVersions.q, 2);
  assert.throws(
    () => versionedAnswer(a, "q", 4, 2),
    (e) => e.status === 400,
  );
  assert.throws(
    () => versionedAnswer(a, "q", 2, -1),
    (e) => e.status === 400,
  );
});
test("student summary exposes only aggregate result for terminal submitted attempts", () => {
  const a = attempt(),
    questions = [
      { id: "q", correctIndex: 2 },
      { id: "x", correctIndex: 3 },
      { id: "y", correctIndex: 0 },
    ];
  a.answers = { q: 2, x: 0 };
  assert.equal(submittedResult(a, questions), null);
  a.status = "SUBMITTED";
  a.submittedAt = "2026-12-03T00:00:00Z";
  assert.deepEqual(submittedResult(a, questions), {
    status: "SUBMITTED",
    submittedAt: a.submittedAt,
    result: { correct: 1, answered: 2, total: 3 },
  });
  a.status = "DISQUALIFIED";
  assert.equal(submittedResult(a, questions), null);
});
test("manual score versions preserve original result, require reason, reject stale versions and scale changes", () => {
  const data = {},
    r = { id: "r" },
    s = { studentCode: "SV1", status: "SUBMITTED", correct: 3, total: 4 },
    body = {
      expectedVersion: 0,
      score: 7.25,
      maxScore: 10,
      reason: "Xác nhận điểm gốc",
    },
    clock = () => "2026-12-03T00:00:00Z";
  const initial = appendScoreVersion(data, r, s, body, "ADMIN", clock);
  assert.equal(initial.kind, "INITIAL");
  assert.equal(initial.scoreHundredths, 725);
  assert.throws(
    () => appendScoreVersion(data, r, s, body, "ADMIN"),
    (e) => e.status === 409,
  );
  assert.throws(
    () =>
      appendScoreVersion(
        data,
        r,
        s,
        { ...body, expectedVersion: 1, score: 11 },
        "ADMIN",
      ),
    (e) => e.status === 400,
  );
  assert.throws(
    () =>
      appendScoreVersion(
        data,
        r,
        s,
        { ...body, expectedVersion: 1, maxScore: 20 },
        "ADMIN",
      ),
    (e) => e.status === 409,
  );
  assert.throws(
    () =>
      appendScoreVersion(
        data,
        r,
        s,
        { ...body, expectedVersion: 1, score: 8, reason: "" },
        "ADMIN",
      ),
    (e) => e.status === 400,
  );
  const appeal = appendScoreVersion(
    data,
    r,
    s,
    {
      ...body,
      expectedVersion: 1,
      score: 8,
      reason: "Phúc khảo theo biên bản",
    },
    "ADMIN",
    clock,
  );
  assert.equal(appeal.kind, "APPEAL");
  assert.equal(appeal.version, 2);
  assert.equal(scoreHistory(data, r, "SV1")[0].scoreHundredths, 725);
  assert.equal(s.correct, 3);
  assert.equal(scoreHistory(data, r, "SV2").length, 0);
  assert.throws(
    () =>
      appendScoreVersion(data, r, { ...s, status: "ABSENT" }, body, "ADMIN"),
    (e) => e.status === 409,
  );
});
test("office codec retains more than 1000 audit events and score history", () => {
  const data = {
    subjects: [],
    questions: [],
    matrices: [],
    papers: [],
    campaigns: [],
    imports: [],
    audits: Array.from({ length: 1105 }, (_, i) => ({ action: "TEST", i })),
    scoreVersions: [{ id: "v1", version: 1 }],
  };
  const rows = encodeOffice(data);
  assert.equal(rows.AuditLog.length, 1105);
  assert.equal(JSON.parse(rows.AuditLog[0].data).i, 0);
  assert.deepEqual(decodeOffice(rows).audits, data.audits);
  assert.deepEqual(decodeOffice(rows).scoreVersions, data.scoreVersions);
});
test("database readiness retries transient connection errors within budget and fails fast for invalid credentials", async () => {
  let now = 0,
    attempts = 0;
  const options = {
    timeoutMs: 4000,
    intervalMs: 1000,
    clock: () => now,
    pause: async (ms) => {
      now += ms;
    },
  };
  assert.equal(
    await awaitDatabase(async () => {
      if (++attempts < 3)
        throw Object.assign(Error("offline"), { code: "ECONNREFUSED" });
    }, options),
    3,
  );
  attempts = 0;
  await assert.rejects(
    awaitDatabase(async () => {
      attempts++;
      throw Object.assign(Error("secret"), { code: "28P01" });
    }, options),
    /28P01/,
  );
  assert.equal(attempts, 1);
  await assert.rejects(
    awaitDatabase(async () => {
      throw Object.assign(Error("offline"), { code: "ECONNREFUSED" });
    }, options),
    /ECONNREFUSED/,
  );
});

test("submitted result authorization is restricted to matching bundle and terminal submission", () => {
  const s = { role: "STUDENT", bundleId: "a" },
    a = { status: "SUBMITTED" };
  assert(canReadSubmission(s, "a", a));
  assert(canReadSubmission(s, "a", { status: "AUTO_SUBMITTED" }));
  assert(!canReadSubmission(s, "b", a));
  assert(!canReadSubmission({ ...s, role: "ADMIN" }, "a", a));
  assert(!canReadSubmission(s, "a", { status: "IN_PROGRESS" }));
  assert(!canReadSubmission(s, "a", { status: "DISQUALIFIED" }));
});
test("current recorded score is separate from original grade and has no private reason in summary", () => {
  const data = {
    scoreVersions: [
      {
        resultImportId: "r",
        studentCode: "S",
        version: 1,
        scoreHundredths: 725,
        maxScoreHundredths: 1000,
        reason: "private",
      },
      {
        resultImportId: "r",
        studentCode: "S",
        version: 2,
        scoreHundredths: 800,
        maxScoreHundredths: 1000,
        reason: "private",
      },
    ],
  };
  assert.deepEqual(currentScore(data, { id: "r" }, "S"), {
    score: 8,
    maxScore: 10,
    version: 2,
  });
  assert.equal(currentScore(data, { id: "r" }, "X"), null);
});
