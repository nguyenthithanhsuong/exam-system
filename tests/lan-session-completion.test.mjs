import test from "node:test";
import assert from "node:assert/strict";
import { sessionCompletion } from "../thi/session-lifecycle.mjs";

const bundle = {
  students: [
    { code: "SV01" },
    { code: "SV02" },
    { code: "SV03" },
    { code: "SV04" },
  ],
};

test("a room session is complete only when every student is terminal", () => {
  const statuses = {
    SV01: "SUBMITTED",
    SV02: "AUTO_SUBMITTED",
    SV03: "ABSENT",
    SV04: "IN_PROGRESS",
  };
  assert.deepEqual(sessionCompletion(bundle, (code) => statuses[code]), {
    total: 4,
    completed: 3,
    remaining: 1,
    complete: false,
  });
  statuses.SV04 = "DISQUALIFIED";
  assert.deepEqual(sessionCompletion(bundle, (code) => statuses[code]), {
    total: 4,
    completed: 4,
    remaining: 0,
    complete: true,
  });
});

test("an empty roster cannot auto-close a room session", () => {
  assert.deepEqual(sessionCompletion({ students: [] }, () => "SUBMITTED"), {
    total: 0,
    completed: 0,
    remaining: 0,
    complete: false,
  });
});
