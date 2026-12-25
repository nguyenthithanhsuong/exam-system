// Dedicated temporary PostgreSQL databases; no test writes to normal application DBs.
import pg from "pg";
import { config } from "dotenv";
import { randomBytes } from "node:crypto";
import { spawnSync } from "node:child_process";
import { join } from "node:path";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const root = import.meta.dirname;
config({ path: join(root, ".env") });
const env = {
  ...process.env,
  EXAM_PG_ISOLATED_TEST: "YES",
  EXAM_PG_BROWSER: process.argv.includes("--browser") ? "YES" : "NO",
  EXAM_PG_NEXT_BROWSER: process.argv.includes("--next-browser") ? "YES" : "NO",
  NODE_ENV: "test",
};
const options=process.argv.slice(2);
const appArg=options.find(a=>a.startsWith('--app='))?.slice(6)||'all';
if(!['all','khaothi','thi'].includes(appArg)||options.some(a=>!['--app=all','--app=khaothi','--app=thi','--roles','--scoped','--database-only','--browser','--next-browser','--exchange'].includes(a)))throw Error('Invalid real test options');
const roles=options.includes('--roles'),scoped=options.includes('--scoped'),dbOnly=options.includes('--database-only'),exchange=options.includes('--exchange');
if(exchange&&(appArg!=='all'||roles||scoped||dbOnly||options.includes('--browser')||options.includes('--next-browser')))throw Error('Exchange requires both isolated DBs');
if((roles&&appArg==='khaothi')||(scoped&&appArg!=='khaothi')||(appArg!=='all'&&!roles&&!scoped&&!dbOnly)||(options.includes('--next-browser')&&appArg!=='all')||(dbOnly&&(roles||scoped||options.includes('--browser')||options.includes('--next-browser'))))throw Error('Invalid real test scope');
const selected=roles?['thi']:appArg==='khaothi'?['khao-thi']:appArg==='thi'?['thi']:['khao-thi','thi'];
env.EXAM_TEST_APP=appArg;
const created = [];
let failure = null;
function run(args) {
  const r = spawnSync(process.execPath, args, {
    cwd: root,
    env,
    stdio: "inherit",
  });
  if (r.status !== 0)
    throw Error(`Test command failed: ${args.slice(0, 3).join(" ")}`);
}
async function verifyLanUpgrade(url) {
  if (!/^\/exam_test_lan_[a-z0-9]+$/.test(new URL(url).pathname))
    throw Error("Migration backfill test requires an isolated LAN database");
  const db = new pg.Client({ connectionString: url });
  await db.connect();
  try {
    await db.query("BEGIN");
    const apply = async (name) => {
      const sql = readFileSync(
        join(root, "thi/migrations", name, "migration.sql"),
        "utf8",
      )
        .trim()
        .replace(/^(?:\s*--[^\r\n]*(?:\r?\n|$))*\s*BEGIN;\s*/i, "")
        .replace(/\s*COMMIT;$/i, "");
      await db.query(sql);
    };
    await apply("20261127000000_initial");
    await apply("20261127010000_auth_sessions");
    await apply("20261127020000_evidence_files");
    const detail = {
      status: "SUBMITTED",
      answers: { "q:é": 0, q2: 3 },
      marked: ["q2"],
    };
    await db.query(
      'INSERT INTO "StudentAttempt" (id,status,data) VALUES ($1,$2,$3)',
      ["SV:é", "SUBMITTED", JSON.stringify(detail)],
    );
    await apply("20261202000000_store_revision_indexes");
    await apply("20261202010000_normalize_attempt_answers");
    const a = await db.query(
      'SELECT "questionId",choice FROM "AttemptAnswer" ORDER BY choice',
    );
    assert.deepEqual(a.rows, [
      { questionId: "q:é", choice: 0 },
      { questionId: "q2", choice: 3 },
    ]);
    const b = await db.query('SELECT data FROM "StudentAttempt"');
    assert.deepEqual(JSON.parse(b.rows[0].data), {
      status: "SUBMITTED",
      marked: ["q2"],
    });
    const oldRev = BigInt(
      (await db.query('SELECT revision FROM "StoreRevision" WHERE id=1'))
        .rows[0].revision,
    );
    await db.query('UPDATE "AttemptAnswer" SET choice=2 WHERE choice=0');
    const newRev = BigInt(
      (await db.query('SELECT revision FROM "StoreRevision" WHERE id=1'))
        .rows[0].revision,
    );
    assert(newRev > oldRev);
    const connection = {
      presence: {
        "SV:é": {
          lastSeenAt: "2026-12-03T00:00:00Z",
          visibility: "visible",
          visibilityChanges: 2,
        },
      },
      studentLogins: {
        "SV:é": {
          hash: "demo-hash",
          bundleId: "b",
          expiresAt: 1796256000000,
          loginAt: "2026-12-03T00:00:00Z",
        },
      },
    };
    await db.query('INSERT INTO "RoomSession" (id,data) VALUES (1,$1)', [
      JSON.stringify(connection),
    ]);
    await apply("20261203000000_answer_versions_presence");
    const versions = await db.query('SELECT version FROM "AttemptAnswer"');
    assert(versions.rows.every((r) => r.version === 0));
    const c = await db.query(
      'SELECT id,"hasPresence","hasLogin",visibility,"loginHash","loginExpiresAt" FROM "StudentPresence"',
    );
    assert.deepEqual(c.rows, [
      {
        id: "SV:é",
        hasPresence: true,
        hasLogin: true,
        visibility: "visible",
        loginHash: "demo-hash",
        loginExpiresAt: 1796256000000,
      },
    ]);
    assert.deepEqual(
      JSON.parse(
        (await db.query('SELECT data FROM "RoomSession"')).rows[0].data,
      ),
      {},
    );
    await apply("20261203020000_student_delta_transaction");
    const getRev = async () =>
      String(
        (await db.query('SELECT revision FROM "StoreRevision" WHERE id=1'))
          .rows[0].revision,
      );
    const rev = await getRev();
    const payload = {
      deleteAnswers: [],
      deletePresence: [],
      attempts: [],
      answers: [
        {
          id: (
            await db.query(
              'SELECT id FROM "AttemptAnswer" WHERE "questionId"=$1',
              ["q2"],
            )
          ).rows[0].id,
          attemptId: "SV:é",
          questionId: "q2",
          choice: 1,
          version: 1,
        },
      ],
      presence: [],
      audit: [{ id: "00000000", action: "TEST_DELTA", at: null, data: "{}" }],
    };
    const applied = await db.query(
      "SELECT public.exam_apply_student_delta($1::bigint,$2::jsonb) AS version",
      [rev, JSON.stringify(payload)],
    );
    assert(BigInt(applied.rows[0].version) > BigInt(rev));
    const stale = await db.query(
      "SELECT public.exam_apply_student_delta($1::bigint,$2::jsonb) AS version",
      [rev, JSON.stringify(payload)],
    );
    assert.equal(stale.rows[0].version, null);
    assert.deepEqual(
      (
        await db.query(
          'SELECT choice,version FROM "AttemptAnswer" WHERE "questionId"=$1',
          ["q2"],
        )
      ).rows,
      [{ choice: 1, version: 1 }],
    );
    const beforeRollback = await getRev();
    await db.query("SAVEPOINT delta_failure");
    try {
      await assert.rejects(
        db.query(
          "SELECT public.exam_apply_student_delta($1::bigint,$2::jsonb)",
          [
            beforeRollback,
            JSON.stringify({
              ...payload,
              answers: [{ ...payload.answers[0], choice: 3, version: 2 }],
            }),
          ],
        ),
        (e) => e.code === "23505",
      );
    } finally {
      await db.query("ROLLBACK TO SAVEPOINT delta_failure");
      await db.query("RELEASE SAVEPOINT delta_failure");
    }
    assert.equal(await getRev(), beforeRollback);
    assert.deepEqual(
      (
        await db.query(
          'SELECT choice,version FROM "AttemptAnswer" WHERE "questionId"=$1',
          ["q2"],
        )
      ).rows,
      [{ choice: 1, version: 1 }],
    );
    console.log(
      "PASS: isolated PostgreSQL populated migration backfill, versioned one-call student delta, CAS and atomic rollback",
    );
  } finally {
    try {
      await db.query("ROLLBACK");
    } finally {
      await db.end();
    }
  }
}
async function verifyOfficeUpgrade(url) {
  if (!/^\/exam_test_office_[a-z0-9]+$/.test(new URL(url).pathname))
    throw Error("Migration backfill test requires an isolated Office database");
  const db = new pg.Client({ connectionString: url });
  await db.connect();
  try {
    await db.query("BEGIN");
    const apply = async (name) => {
      const sql = readFileSync(
        join(root, "khao-thi/migrations", name, "migration.sql"),
        "utf8",
      )
        .trim()
        .replace(/^(?:\s*--[^\r\n]*(?:\r?\n|$))*\s*BEGIN;\s*/i, "")
        .replace(/\s*COMMIT;$/i, "");
      await db.query(sql);
    };
    for (const name of [
      "20261127000000_initial",
      "20261127010000_auth_sessions",
      "20261127020000_evidence_files",
      "20261202000000_store_revision_indexes",
    ])
      await apply(name);
    await db.query(`INSERT INTO "Subject" (id,code,name,data) VALUES ('s1','S1','Subject 1','{}'),('s2','S2','Subject 2','{}');
    INSERT INTO "Campaign" (id,code,name,"plannedStart","durationMinutes",data) VALUES ('c1','C1','Demo 1',NULL,45,'{"subjectIds":["s1","s2"],"subjectExams":[{"subjectId":"s2","plannedStart":"2026-12-08T13:30:00+07:00","durationMinutes":75},{"subjectId":"s1","plannedStart":"2026-12-05T08:00:00+07:00","durationMinutes":45}]}'),('c2','C2','Demo 2','2026-12-05T08:00:00+07:00',60,'{"subjectIds":["s1"]}');
    INSERT INTO "ExamRoom" (id,"campaignId",code,"physicalCode",data) VALUES ('r1','c1','R1','R1','{}');
    INSERT INTO "Student" (id,"campaignId",code,name,data) VALUES ('s1','c1','S1','Demo','{}'),('s2','c2','S2','Demo','{}');
    INSERT INTO "Proctor" (id,"campaignId",code,name,data) VALUES ('p1','c1','P1','Demo','{}'),('p2','c2','P2','Demo','{}');
    INSERT INTO "RoomStudent" (id,"roomId","campaignId","studentCode",position) VALUES ('rs1','r1','c1','S1',1);
    INSERT INTO "RoomProctor" (id,"roomId","campaignId","proctorCode",position) VALUES ('rp1','r1','c1','P1',1);
    INSERT INTO "ResultImport" (id,"campaignId","roomId",data) VALUES ('i1','c1','r1','{}');`);
    await apply("20261203000000_assignment_integrity_score_versions");
    for (const table of ["RoomStudent", "RoomProctor", "ResultImport"])
      assert.equal(
        (await db.query(`SELECT count(*)::int AS n FROM "${table}"`)).rows[0].n,
        1,
      );
    const rejectSql = async (sql, code) => {
      await db.query("SAVEPOINT invalid_write");
      try {
        await assert.rejects(db.query(sql), (e) => e.code === code);
      } finally {
        await db.query("ROLLBACK TO SAVEPOINT invalid_write");
        await db.query("RELEASE SAVEPOINT invalid_write");
      }
    };
    await rejectSql(
      `INSERT INTO "RoomStudent" (id,"roomId","campaignId","studentCode",position) VALUES ('wrong','r1','c2','S2',2)`,
      "23503",
    );
    await rejectSql(
      `INSERT INTO "RoomProctor" (id,"roomId","campaignId","proctorCode",position) VALUES ('wrong','r1','c2','P2',2)`,
      "23503",
    );
    await rejectSql(
      `INSERT INTO "RoomStudent" (id,"roomId","campaignId","studentCode",position) VALUES ('dup','r1','c1','S1',2)`,
      "23505",
    );
    const insert = (id, score) =>
      `INSERT INTO "ResultVersion" (id,"resultImportId","studentCode",version,"scoreHundredths","maxScoreHundredths",kind,reason,actor,"createdAt") VALUES ('${id}','i1','S1',1,${score},1000,'INITIAL','Demo initial score','ADMIN','2026-12-03T00:00:00Z')`;
    await rejectSql(insert("invalid", 1001), "23514");
    await db.query(insert("valid", 725));
    await rejectSql(insert("duplicate", 725), "23505");
    await apply("20261203010000_campaign_subject_schedule");
    const schedule = await db.query(
      'SELECT "campaignId","subjectId",position,"schedulePosition","durationMinutes" FROM "CampaignSubject" ORDER BY "campaignId",position',
    );
    assert.deepEqual(schedule.rows, [
      {
        campaignId: "c1",
        subjectId: "s1",
        position: 0,
        schedulePosition: 1,
        durationMinutes: 45,
      },
      {
        campaignId: "c1",
        subjectId: "s2",
        position: 1,
        schedulePosition: 0,
        durationMinutes: 75,
      },
      {
        campaignId: "c2",
        subjectId: "s1",
        position: 0,
        schedulePosition: 0,
        durationMinutes: 60,
      },
    ]);
    assert(
      (await db.query('SELECT data FROM "Campaign"')).rows.every(
        (r) =>
          !Object.hasOwn(JSON.parse(r.data), "subjectIds") &&
          !Object.hasOwn(JSON.parse(r.data), "subjectExams"),
      ),
    );
    console.log(
      "PASS: isolated populated Office migration preserves assignments, scores and subject schedules",
    );
  } finally {
    try {
      await db.query("ROLLBACK");
    } finally {
      await db.end();
    }
  }
}
try {
  for (const [app, key, expectedPort] of [
    ["khao-thi", "KHAO_THI_DATABASE_URL", "5545"],
    ["thi", "THI_DATABASE_URL", "5546"],
  ]) {
    if(!selected.includes(app))continue;
    const base = new URL(env[key]);
    if (
      !["127.0.0.1", "localhost"].includes(base.hostname) ||
      base.port !== expectedPort ||
      !["postgres:", "postgresql:"].includes(base.protocol)
    )
      throw Error("Tests require the dedicated local Compose database ports");
    const name =
      "exam_test_" +
      (app === "thi" ? "lan" : "office") +
      "_" +
      randomBytes(8).toString("hex");
    const client = new pg.Client({ connectionString: base.toString() });
    await client.connect();
    try {
      await client.query(`CREATE DATABASE "${name}"`);
    } catch (e) {
      await client.end();
      throw e;
    }
    created.push({ client, name });
    base.pathname = "/" + name;
    env[key] = base.toString();
    if(dbOnly||(!roles&&!scoped)){if (app === "thi") await verifyLanUpgrade(env[key]);
    else await verifyOfficeUpgrade(env[key]);}
    run([
      join(root, "node_modules/prisma/build/index.js"),
      "migrate",
      "deploy",
      "--config",
      `${app}/prisma.config.ts`,
    ]);
  }
  if(!dbOnly)run(["--test", join(root, roles ? "integration/lan-roles.mjs" : scoped ? "integration/scoped-app.mjs" : exchange ? "integration/exchange-roles.mjs" : "integration/flow.mjs")]);
  else console.log(`PASS: isolated PostgreSQL schema migration + populated backfill/constraints (${selected.join(", ")})`);
} catch (e) {
  failure = e;
  console.error(e.message);
} finally {
  for (const { client, name } of created.reverse()) {
    try {
      await client.query(`DROP DATABASE "${name}" WITH (FORCE)`);
    } catch (e) {
      failure ||= e;
      console.error("Failed to drop isolated test DB", name, e.message);
    } finally {
      await client.end();
    }
  }
}
if (failure) process.exitCode = 1;
