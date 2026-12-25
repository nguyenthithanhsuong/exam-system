import test from "node:test";
import assert from "node:assert/strict";
import { studentDeltaPayload, replaceRuntimeDelta } from "../tables.mjs";
import { Readable } from "node:stream";
import { readJson as officeJson } from "../../khao-thi/io.mjs";
import { readJson as lanJson } from "../../thi/io.mjs";
const attempt = { id: "s", status: "IN_PROGRESS", data: "{}" };
const answer = {
  id: "a",
  attemptId: "s",
  questionId: "q",
  choice: 0,
  version: 0,
};
const before = {
  StudentAttempt: [attempt],
  AttemptAnswer: [answer],
  RoomAudit: [],
};
const after = {
  StudentAttempt: [attempt],
  AttemptAnswer: [{ ...answer, choice: 3, version: 1 }],
  RoomAudit: [{ id: "00000000", data: "{}" }],
};
test("one-call delta includes only changed rows; no arbitrary tables or audit edits", () => {
  const p = studentDeltaPayload(before, after);
  assert.deepEqual(p.attempts, []);
  assert.deepEqual(p.answers, after.AttemptAnswer);
  assert.deepEqual(p.audit, after.RoomAudit);
  assert.throws(
    () =>
      studentDeltaPayload(
        { ...before, RoomSession: [] },
        { ...after, RoomSession: [] },
      ),
    /Unexpected table/,
  );
  assert.throws(
    () =>
      studentDeltaPayload(
        { ...before, RoomAudit: after.RoomAudit },
        { ...after, RoomAudit: [] },
      ),
    /rewrite audit/,
  );
});
test("one SQL call uses bound parameters, preserves untouched cached rows, rejects stale revisions", async () => {
  const other = { ...answer, id: "other", attemptId: "different" };
  let calls = 0;
  const db = {
    storeRevision: { findUnique() {} },
    async $queryRaw(strings, rev, payload) {
      calls++;
      assert.match(strings.join("?"), /exam_apply_student_delta/);
      assert.equal(rev, 10n);
      assert.deepEqual(JSON.parse(payload), studentDeltaPayload(before, after));
      return [{ version: calls === 1 ? 12n : null }];
    },
  };
  const prior = {
    version: 10n,
    rows: { ...before, AttemptAnswer: [answer, other] },
  };
  const result = await replaceRuntimeDelta(db, prior, before, after);
  assert.equal(result.version, 12n);
  assert.deepEqual(result.rows.AttemptAnswer, [other, ...after.AttemptAnswer]);
  assert.equal(calls, 1);
  await assert.rejects(
    replaceRuntimeDelta(db, prior, before, after),
    (e) => e.status === 409,
  );
  assert.equal(prior.rows.AttemptAnswer[0].choice, 0);
});
for (const [name, read] of [
  ["Office", officeJson],
  ["LAN", lanJson],
])
  test(`${name}: malformed/non-object JSON and oversized request rejected`, async () => {
    for (const body of ["null", "[]", "1", '"x"', "{"])
      await assert.rejects(
        read(Readable.from([Buffer.from(body)])),
        (e) => e.status === 400,
      );
    assert.deepEqual(await read(Readable.from([Buffer.from("{}")])), {});
    await assert.rejects(
      read(Readable.from([Buffer.from('{"long":true}')]), 5),
      (e) => e.status === 413,
    );
  });
