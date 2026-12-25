import test from "node:test";
import assert from "node:assert/strict";
import {
  readRuntimeSnapshot,
  replaceRuntimeTables,
  lanTables,
  model,
  keyFor,
} from "../tables.mjs";
import { openLanStore } from "../stores.mjs";
import {
  encodeLan,
  decodeLan,
  emptyRoomState,
  normalizeLanSnapshot,
} from "../lan-codec.mjs";
import { createLoginThrottle } from "../../shared/login-throttle.mjs";
// Simulates transactional revision increments, not actual PostgreSQL locking/trigger execution.
function fakeRevisionDb(tables, initial = {}) {
  let version = 0n,
    rows = Object.fromEntries(
      tables.map((t) => [t, structuredClone(initial[t] || [])]),
    ),
    reads = {},
    fail = "";
  return {
    get rows() {
      return rows;
    },
    get reads() {
      return reads;
    },
    failOn(t) {
      fail = t;
    },
    external(t, row) {
      rows[t].push(row);
      version++;
    },
    async $disconnect() {},
    async $transaction(fn) {
      const next = structuredClone(rows);
      let rev = version;
      const tx = {
        storeRevision: { findUnique: async () => ({ revision: rev }) },
      };
      for (const t of tables) {
        const k = keyFor(t);
        const mutate = () => {
          if (fail === t) throw Error("injected write failure");
          rev++;
        };
        tx[t[0].toLowerCase() + t.slice(1)] = {
          findMany: async () => {
            reads[t] = (reads[t] || 0) + 1;
            return structuredClone(next[t]);
          },
          createMany: async ({ data }) => {
            mutate();
            next[t].push(...structuredClone(data));
          },
          deleteMany: async ({ where }) => {
            mutate();
            next[t] = next[t].filter((r) => !where[k].in.includes(r[k]));
          },
          update: async ({ where, data }) => {
            mutate();
            Object.assign(
              next[t].find((r) => r[k] === where[k]),
              data,
            );
          },
        };
      }
      const result = await fn(tx);
      rows = next;
      version = rev;
      return result;
    },
  };
}
test("revision cache reads table contents once, skips unchanged reads, reloads external edits, rejects stale mutation", async () => {
  const db = fakeRevisionDb(["Subject"], {
    Subject: [{ id: "x", name: "old" }],
  });
  const t = ["Subject"];
  const first = await readRuntimeSnapshot(db, t);
  assert.equal(db.reads.Subject, 1);
  assert.equal(await readRuntimeSnapshot(db, t, first), first);
  assert.equal(db.reads.Subject, 1);
  const next = await replaceRuntimeTables(db, t, first, {
    Subject: [{ id: "x", name: "new" }],
  });
  assert.equal(next.version, 1n);
  assert.equal(db.reads.Subject, 1);
  db.external("Subject", { id: "y", name: "external" });
  await assert.rejects(
    replaceRuntimeTables(db, t, next, { Subject: [] }),
    /Database changed/,
  );
  const loaded = await readRuntimeSnapshot(db, t, next);
  assert.equal(loaded.rows.Subject.length, 2);
  assert.equal(db.reads.Subject, 2);
});
test("LAN hot path never fetches historical archives; close appends archive and clears attempts atomically", async () => {
  const state = emptyRoomState();
  state.bundle = { bundleId: "b", campaign: { id: "c" }, room: { code: "P1" } };
  state.attempts.s = { status: "SUBMITTED", answers: { q: 2 } };
  state.exports = [{ exportId: "e" }];
  const db = fakeRevisionDb(lanTables, {
    ...encodeLan(state),
    CanceledPackage: [{ id: "old", data: "historic" }],
  });
  const store = await openLanStore(db);
  await store.refresh();
  assert.equal(db.reads.CanceledPackage, undefined);
  assert.deepEqual(store.state.attempts.s.answers, { q: 2 });
  db.failOn("CanceledPackage");
  await assert.rejects(store.closeBundle("test close", "CLOSE_P1"), /injected/);
  assert.equal(db.rows.StudentAttempt.length, 1);
  assert.equal(db.rows.AttemptAnswer.length, 1);
  assert.equal(db.rows.CanceledPackage.length, 1);
  db.failOn("");
  await store.closeBundle("test close", "CLOSE_P1");
  assert.equal(db.rows.CanceledPackage.length, 2);
  assert.equal(db.rows.StudentAttempt.length, 0);
  assert.equal(db.rows.AttemptAnswer.length, 0);
  assert.deepEqual(
    JSON.parse(db.rows.CanceledPackage[1].data).attempts.s.answers,
    { q: 2 },
  );
  assert.equal(db.reads.CanceledPackage, undefined);
});
test("answers normalize old snapshot with Unicode identifiers, preserve original indices and reject invalid values", () => {
  const state = emptyRoomState();
  state.attempts["SV:é"] = {
    status: "IN_PROGRESS",
    answers: { "q:中": 0, q2: 3 },
    marked: ["q2"],
  };
  const current = encodeLan(state);
  assert.equal(current.AttemptAnswer.length, 2);
  assert(!Object.hasOwn(JSON.parse(current.StudentAttempt[0].data), "answers"));
  assert.deepEqual(decodeLan(current).attempts["SV:é"].answers, {
    "q:中": 0,
    q2: 3,
  });
  const old = {
    ...current,
    StudentAttempt: [
      {
        ...current.StudentAttempt[0],
        data: JSON.stringify(state.attempts["SV:é"]),
      },
    ],
  };
  delete old.AttemptAnswer;
  assert.deepEqual(
    normalizeLanSnapshot(old).AttemptAnswer,
    current.AttemptAnswer,
  );
  assert.deepEqual(decodeLan(old).attempts["SV:é"].marked, ["q2"]);
  state.attempts["SV:é"].answers.q2 = 4;
  assert.throws(() => encodeLan(state), /Invalid original answer index/);
});
test("login throttle expires, resets on success, and bounds tracking", () => {
  let now = 0;
  const t = createLoginThrottle({
    limit: 2,
    windowMs: 100,
    maxKeys: 2,
    clock: () => now,
  });
  t.failure("a");
  t.failure("a");
  assert(t.blocked("a"));
  now = 100;
  assert(!t.blocked("a"));
  t.failure("a");
  assert(!t.blocked("a"));
  t.failure("a");
  t.success("a");
  assert(!t.blocked("a"));
  t.failure("b");
  t.failure("c");
  t.failure("d");
  assert(!t.blocked("b"));
});

test("scoped student save preserves other attempts, prior audit and archived packages, and rolls back on failure", async () => {
  const state = emptyRoomState();
  state.attempts.a = { status: "IN_PROGRESS", answers: { q: 0 } };
  state.attempts.b = { status: "IN_PROGRESS", answers: { q: 3 } };
  state.audit.push({ action: "ORIGINAL" });
  const db = fakeRevisionDb(lanTables, {
    ...encodeLan(state),
    CanceledPackage: [{ id: "old", data: "historic" }],
  });
  const store = await openLanStore(db);
  const initial = structuredClone(db.rows);
  store.state.attempts.a.answers.q = 2;
  store.state.attempts.a.answerVersions = { q: 1 };
  store.state.audit.push({ action: "ANSWER_SAVED" });
  await store.saveStudent("a");
  assert.deepEqual(db.rows.RoomSession, initial.RoomSession);
  assert.deepEqual(
    db.rows.StudentAttempt.find((r) => r.id === "b"),
    initial.StudentAttempt.find((r) => r.id === "b"),
  );
  assert.equal(
    db.rows.AttemptAnswer.find((r) => r.attemptId === "a").choice,
    2,
  );
  assert.equal(
    db.rows.AttemptAnswer.find((r) => r.attemptId === "b").choice,
    3,
  );
  assert.equal(db.rows.RoomAudit.length, 2);
  assert.deepEqual(db.rows.RoomAudit[0], initial.RoomAudit[0]);
  assert.deepEqual(db.rows.CanceledPackage, initial.CanceledPackage);
  await store.refresh();
  const committed = structuredClone(db.rows);
  store.state.attempts.a.answers.q = 1;
  store.state.audit.push({ action: "UNCOMMITTED" });
  db.failOn("RoomAudit");
  await assert.rejects(store.saveStudent("a"), /injected/);
  assert.deepEqual(db.rows, committed);
  db.failOn("");
  await store.refresh();
  assert.equal(store.state.attempts.a.answers.q, 2);
  assert.equal(store.state.audit.length, 2);
  db.external("RoomAudit", {
    id: "00000002",
    data: JSON.stringify({ action: "EXTERNAL" }),
  });
  store.state.attempts.a.answers.q = 1;
  await assert.rejects(store.saveStudent("a"), /Database changed/);
});

test("cache hit uses only the direct revision read, cache miss still uses a transaction", async () => {
  const db = fakeRevisionDb(["Subject"], { Subject: [{ id: "s" }] });
  let tx = 0,
    version = 0n;
  const original = db.$transaction;
  db.$transaction = async (fn) => {
    tx++;
    return original(fn);
  };
  db.storeRevision = { findUnique: async () => ({ revision: version }) };
  const snap = await readRuntimeSnapshot(db, ["Subject"]);
  assert.equal(tx, 1);
  assert.equal(await readRuntimeSnapshot(db, ["Subject"], snap), snap);
  assert.equal(tx, 1);
  db.external("Subject", { id: "other" });
  version++;
  assert.equal(
    (await readRuntimeSnapshot(db, ["Subject"], snap)).rows.Subject.length,
    2,
  );
  assert.equal(tx, 2);
});
test("question-scoped save never removes a different saved answer", async () => {
  const state = emptyRoomState();
  state.attempts.a = {
    status: "IN_PROGRESS",
    answers: { q1: 0, q2: 2 },
    answerVersions: { q1: 1, q2: 1 },
  };
  const db = fakeRevisionDb(lanTables, encodeLan(state));
  const store = await openLanStore(db);
  store.state.attempts.a.answers.q1 = 3;
  store.state.attempts.a.answerVersions.q1 = 2;
  await store.saveStudent("a", { questionId: "q1" });
  assert.deepEqual(
    db.rows.AttemptAnswer.map(({ questionId, choice, version }) => ({
      questionId,
      choice,
      version,
    })).sort((a, b) => a.questionId.localeCompare(b.questionId)),
    [
      { questionId: "q1", choice: 3, version: 2 },
      { questionId: "q2", choice: 2, version: 1 },
    ],
  );
});

test("LAN refresh reuse is explicit; default refresh discards unsaved mutations and external revision always reloads", async () => {
  const state = emptyRoomState();
  state.attempts.a = { status: "IN_PROGRESS", answers: { q: 1 } };
  const db = fakeRevisionDb(lanTables, encodeLan(state));
  const store = await openLanStore(db);
  const first = store.state;
  await store.refresh({ reuse: true });
  assert.equal(store.state, first);
  first.attempts.a.answers.q = 3;
  await store.refresh();
  assert.notEqual(store.state, first);
  assert.equal(store.state.attempts.a.answers.q, 1);
  const before = store.state;
  db.external("RoomAudit", {
    id: "00000000",
    data: JSON.stringify({ action: "EXTERNAL" }),
  });
  await store.refresh({ reuse: true });
  assert.notEqual(store.state, before);
  assert.equal(store.state.audit[0].action, "EXTERNAL");
});
