import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  officeTables,
  lanTables,
  keyFor,
  readTables,
  replaceTables,
  equalRows,
} from "../tables.mjs";
import { encodeOffice, decodeOffice } from "../office-codec.mjs";
import { emptyRoomState, encodeLan, decodeLan } from "../lan-codec.mjs";
// Fake Prisma model adapter: verifies repository sequencing, not PostgreSQL itself.
function fake(tables, initial = {}, failTable = "") {
  let state = Object.fromEntries(
    tables.map((t) => [t, structuredClone(initial[t] || [])]),
  );
  const client = (rows) =>
    Object.fromEntries(
      tables.map((t) => [
        t[0].toLowerCase() + t.slice(1),
        {
          findMany: async () => structuredClone(rows[t]),
          createMany: async ({ data }) => {
            if (t === failTable) throw Error("injected failure");
            rows[t].push(...structuredClone(data));
          },
          deleteMany: async ({ where }) => {
            let k = keyFor(t);
            rows[t] = rows[t].filter((x) => !where[k].in.includes(x[k]));
          },
          update: async ({ where, data }) => {
            let k = keyFor(t);
            Object.assign(
              rows[t].find((x) => x[k] === where[k]),
              structuredClone(data),
            );
          },
        },
      ]),
    );
  return {
    $transaction: async (fn) => {
      const copy = structuredClone(state);
      const result = await fn(client(copy));
      state = copy;
      return result;
    },
    get data() {
      return state;
    },
  };
}
test("Postgres schema defines every repository table and StoreRevision", () => {
  for (const [app, tables] of [
    ["khao-thi", officeTables],
    ["thi", lanTables],
  ]) {
    const prisma = readFileSync(
      new URL(`../${app}/schema.prisma`, import.meta.url),
      "utf8",
    );
    assert.match(prisma, /provider = "postgresql"/);
    for (const t of [...tables, "AuthSession", "StoreRevision"])
      assert(prisma.includes(`model ${t} {`), t);
    const migration =
      readFileSync(
        new URL(
          `../${app}/migrations/20261202000000_store_revision_indexes/migration.sql`,
          import.meta.url,
        ),
        "utf8",
      ) +
      (app === "thi"
        ? readFileSync(
            new URL(
              `../thi/migrations/20261202010000_normalize_attempt_answers/migration.sql`,
              import.meta.url,
            ),
            "utf8",
          ) +
          readFileSync(
            new URL(
              `../thi/migrations/20261203000000_answer_versions_presence/migration.sql`,
              import.meta.url,
            ),
            "utf8",
          )
        : readFileSync(
            new URL(
              `../khao-thi/migrations/20261203000000_assignment_integrity_score_versions/migration.sql`,
              import.meta.url,
            ),
            "utf8",
          ) +
          readFileSync(
            new URL(
              `../khao-thi/migrations/20261203010000_campaign_subject_schedule/migration.sql`,
              import.meta.url,
            ),
            "utf8",
          ));
    for (const t of tables)
      assert(migration.includes(`ON "${t}" FOR EACH STATEMENT`), t);
  }
});
test("office codec retains question answer, Vietnamese text and history", () => {
  const data = {
    version: 2,
    subjects: [
      { id: "s", code: "LTP", name: "Lập trình", outcomes: [{ code: "C1" }] },
    ],
    questions: [
      {
        id: "q",
        subjectId: "s",
        outcomeCode: "C1",
        difficulty: 2,
        stem: "Hai cộng hai?",
        choices: ["1", "2", "3", "4"],
        correctIndex: 3,
      },
    ],
    matrices: [],
    campaigns: [],
    papers: [],
    imports: [
      {
        id: "r",
        campaignId: "old",
        results: [{ studentCode: "123", correct: 1 }],
      },
    ],
    audits: [],
  };
  const r = decodeOffice(encodeOffice(data));
  assert.equal(r.questions[0].correctIndex, 3);
  assert.equal(r.subjects[0].name, "Lập trình");
  assert.deepEqual(r.imports[0].results, data.imports[0].results);
});
test("LAN codec keeps submissions, presence, marks, logs and attachments", () => {
  const state = emptyRoomState();
  state.bundle = { bundleId: "b", campaign: { id: "c" }, room: { code: "P1" } };
  state.attempts.s = { status: "SUBMITTED", answers: { q: 2 }, marked: ["q"] };
  state.presence.s = { visibility: "hidden" };
  state.incidents.push({
    id: "i",
    at: "2026-11-26",
    attachments: [{ name: "a.txt", data: "YQ==" }],
  });
  state.audit.push({ action: "TEST" });
  const r = decodeLan(encodeLan(state));
  assert.deepEqual(r.attempts.s.answers, { q: 2 });
  assert.deepEqual(r.attempts.s.marked, ["q"]);
  assert.deepEqual(r.incidents[0].attachments, state.incidents[0].attachments);
  assert.deepEqual(r.presence, state.presence);
});
test("repository refuses stale data; successful changes do not remove history", async () => {
  const db = fake(["Subject", "ResultImport"], {
    Subject: [{ id: "a", name: "A" }],
    ResultImport: [{ id: "history" }],
  });
  let before = await db.$transaction((tx) =>
    readTables(tx, ["Subject", "ResultImport"]),
  );
  const desired = {
    Subject: [{ id: "a", name: "B" }],
    ResultImport: before.ResultImport,
  };
  await replaceTables(db, ["Subject", "ResultImport"], before, desired);
  assert.equal(db.data.Subject[0].name, "B");
  assert.equal(db.data.ResultImport.length, 1);
  await assert.rejects(
    replaceTables(db, ["Subject", "ResultImport"], before, desired),
    /Database changed/,
  );
});
test("failure in second table rolls back first table changes in mock transaction", async () => {
  const db = fake(["Subject", "Question"], {}, "Question");
  const before = await db.$transaction((tx) =>
    readTables(tx, ["Subject", "Question"]),
  );
  await assert.rejects(
    replaceTables(db, ["Subject", "Question"], before, {
      Subject: [{ id: "s" }],
      Question: [{ id: "q" }],
    }),
    /injected failure/,
  );
  assert.deepEqual(db.data, before);
});
import { archiveBlockReason } from "../archive-policy.mjs";
test("archive requires complete room results and every subject deadline", () => {
  const c = {
    id: "c",
    subjectIds: ["s"],
    subjectExams: [
      {
        subjectId: "s",
        plannedStart: "2026-11-25T01:00:00Z",
        durationMinutes: 30,
      },
    ],
    students: [{ code: "SV1" }],
    rooms: [
      {
        id: "r",
        subjectId: "s",
        lockedAt: "yes",
        students: ["SV1"],
        exports: [{ bundleId: "b", importedAt: "yes" }],
      },
    ],
  };
  const imports = [
    {
      campaignId: "c",
      roomId: "r",
      bundleId: "b",
      paperSnapshot: { subjectId: "s" },
      results: [{ studentCode: "SV1", status: "ABSENT" }],
    },
  ];
  const subject = (c, r) => r.subjectId;
  assert(archiveBlockReason(c, [], subject, Date.parse("2026-11-26")));
  assert(
    archiveBlockReason(c, imports, subject, Date.parse("2026-11-25T01:15:00Z")),
  );
  assert.equal(
    archiveBlockReason(c, imports, subject, Date.parse("2026-11-26")),
    null,
  );
});
