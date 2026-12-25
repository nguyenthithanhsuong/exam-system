// Backup and migration rehearsal ONLY. The real databases are never migrated here.
// Called after both apps are stopped. Requires local Compose DBs, not a remote DB.
import { randomBytes, createHash } from "node:crypto";
import {
  mkdirSync,
  existsSync,
  createReadStream,
  statSync,
  writeFileSync,
} from "node:fs";
import { join, resolve } from "node:path";
import { config } from "dotenv";
import pg from "pg";
import { boundedCommand } from "./load/docker-command.mjs";
import { checks, localDatabaseUrl } from "./db-integrity-contract.mjs";
const root = import.meta.dirname;
const backupArg = process.argv
  .find((x) => x.startsWith("--backup-dir="))
  ?.slice(13);
if (!backupArg || !process.argv.includes("--offline-confirmed"))
  throw Error("Requires --backup-dir=<new directory> and --offline-confirmed");
const folder = resolve(backupArg);
if (existsSync(folder)) throw Error("Backup directory must not already exist");
config({ path: join(root, ".env"), quiet: true });
const targets = [
  {
    app: "khao-thi",
    service: "office-db",
    user: "exam_office",
    key: "KHAO_THI_DATABASE_URL",
    database: "exam_office",
    short: "office",
    tables: [
      "Subject",
      "Question",
      "ExamMatrix",
      "Campaign",
      "CampaignSubject",
      "CampaignOperator",
      "Student",
      "Proctor",
      "ExamRoom",
      "RoomStudent",
      "RoomProctor",
      "ExamPaper",
      "ResultImport",
      "ResultVersion",
      "AuditLog",
      "EvidenceFile",
    ],
  },
  {
    app: "thi",
    service: "lan-db",
    user: "exam_lan",
    key: "THI_DATABASE_URL",
    database: "exam_lan",
    short: "lan",
    tables: [
      "RoomSession",
      "StudentAttempt",
      "AttemptAnswer",
      "RoomIncident",
      "RoomAudit",
      "ResultExport",
      "CanceledPackage",
      "EvidenceFile",
      "StudentPresence",
    ],
  },
];
for (const t of targets) t.url = localDatabaseUrl(process.env[t.key], t.app);
const nonce = randomBytes(8).toString("hex");
const compose = [
  "compose",
  "-p",
  "exam-platform-postgres-candidate",
  "--env-file",
  join(root, ".env"),
  "-f",
  join(root, "compose.yaml"),
];
const docker = (args, timeoutMs = 300000) =>
  boundedCommand("docker", [...compose, ...args], {
    cwd: root,
    env: process.env,
    timeoutMs,
  });
const query = async (url, fn) => {
  const db = new pg.Client({
    connectionString: url,
    connectionTimeoutMillis: 10000,
    query_timeout: 60000,
  });
  await db.connect();
  try {
    return await fn(db);
  } finally {
    await db.end();
  }
};
async function counts(url, tables) {
  return query(url, async (db) => {
    const out = {};
    for (const t of tables) {
      const found = (
        await db.query("SELECT to_regclass($1) AS name", [`public."${t}"`])
      ).rows[0].name;
      if (found)
        out[t] = Number(
          (await db.query(`SELECT count(*) AS n FROM public."${t}"`)).rows[0].n,
        );
    }
    return out;
  });
}
mkdirSync(folder, { recursive: true, mode: 0o700 });
const manifest = {
  version: 1,
  createdAt: new Date().toISOString(),
  rehearsalPassed: false,
  databases: [],
};
async function hashFile(file) {
  const h = createHash("sha256");
  for await (const chunk of createReadStream(file)) h.update(chunk);
  return h.digest("hex");
}
const save = () =>
  writeFileSync(
    join(folder, "manifest.json"),
    JSON.stringify(manifest, null, 2),
  );
let failure = null;
try {
  // Back up both real databases before attempting any restored-copy migration.
  for (const t of targets) {
    const tmp = `/tmp/exam-release-${nonce}-${t.short}.dump`,
      file = join(folder, `${t.short}.dump`);
    t.tmp = tmp;
    t.file = file;
    t.before = await counts(t.url, t.tables);
    await docker([
      "exec",
      "-T",
      t.service,
      "pg_dump",
      "-U",
      t.user,
      "-d",
      t.database,
      "-Fc",
      "-f",
      tmp,
    ]);
    await docker(["cp", `${t.service}:${tmp}`, file]);
    if (statSync(file).size < 100) throw Error(`Backup too small: ${t.short}`);
    manifest.databases.push({
      app: t.app,
      file: `${t.short}.dump`,
      bytes: statSync(file).size,
      sha256: await hashFile(file),
      before: t.before,
    });
    save();
  }
  for (const t of targets) {
    const name = `exam_test_restore_${t.short}_${nonce}`;
    const u = new URL(t.url);
    u.pathname = "/" + name;
    if (!/^exam_test_restore_(office|lan)_[a-f0-9]{16}$/.test(name))
      throw Error("Invalid rehearsal name");
    console.log(`REHEARSE: ${t.app} -> ${name}`);
    await docker(["exec", "-T", t.service, "createdb", "-U", t.user, name]);
    t.rehearsal = name;
    await docker([
      "exec",
      "-T",
      t.service,
      "pg_restore",
      "-U",
      t.user,
      "--exit-on-error",
      "--no-owner",
      "--no-privileges",
      "-d",
      name,
      t.tmp,
    ]);
    const restored = await counts(u.toString(), t.tables);
    for (const [table, n] of Object.entries(t.before))
      if (restored[table] !== n)
        throw Error(`Restore count mismatch: ${t.app}/${table}`);
    await boundedCommand(
      process.execPath,
      [
        join(root, "node_modules/prisma/build/index.js"),
        "migrate",
        "deploy",
        "--config",
        `${t.app}/prisma.config.ts`,
      ],
      {
        cwd: root,
        env: { ...process.env, [t.key]: u.toString() },
        timeoutMs: 300000,
      },
    );
    const after = await counts(u.toString(), t.tables);
    for (const [table, n] of Object.entries(t.before))
      if (after[table] !== n)
        throw Error(`Migration count mismatch: ${t.app}/${table}`);
    await query(u.toString(), async (db) => {
      await db.query("BEGIN READ ONLY");
      try {
        await db.query("SET LOCAL statement_timeout='30s'");
        for (const check of checks[t.app]) {
          const n = Number((await db.query(check.sql)).rows[0].count);
          if (!Number.isSafeInteger(n) || n < 0)
            throw Error("Invalid integrity count");
          console.log(`${t.app} ${check.name}: ${n}`);
          if (check.level === "error" && n !== 0)
            throw Error(`Rehearsal integrity failure: ${check.name}`);
        }
      } finally {
        await db.query("ROLLBACK");
      }
    });
    manifest.databases.find((d) => d.app === t.app).after = after;
    save();
  }
  manifest.rehearsalPassed = true;
  save();
  console.log(
    `PASS: backup + restored-copy migration rehearsal. Backups: ${folder}`,
  );
} catch (e) {
  failure = e;
  console.error(`REHEARSAL FAILED: ${e.message}`);
} finally {
  for (const t of targets) {
    if (t.rehearsal) {
      try {
        await docker(
          [
            "exec",
            "-T",
            t.service,
            "dropdb",
            "-U",
            t.user,
            "--force",
            "--if-exists",
            t.rehearsal,
          ],
          60000,
        );
      } catch (e) {
        failure ||= e;
        console.error(`Temporary DB cleanup failed: ${t.rehearsal}`);
      }
    }
    if (t.tmp) {
      try {
        await docker(["exec", "-T", t.service, "rm", "-f", t.tmp], 30000);
      } catch (e) {
        failure ||= e;
        console.error(`Temporary dump cleanup failed: ${t.tmp}`);
      }
    }
  }
  if (failure) {
    manifest.rehearsalPassed = false;
    save();
    process.exitCode = 1;
  }
}
