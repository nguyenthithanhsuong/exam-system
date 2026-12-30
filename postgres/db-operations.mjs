// Offline developer data maintenance for PostgreSQL only. No SQLite runtime writes.
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { parse as parseEnv } from "dotenv";
import { connect } from "./client.mjs";
import {
  officeTables,
  lanTables,
  lanMultiRoomTables,
  readTables,
  replaceTables,
  canonical,
  options,
} from "./tables.mjs";
import { decodeOffice } from "./office-codec.mjs";
import { normalizeOfficeSnapshot } from "./campaign-subject-codec.mjs";
import {
  decodeLan,
  encodeLan,
  emptyRoomState,
  normalizeLanSnapshot,
} from "./lan-codec.mjs";
import { pruneEvidence } from "./evidence-storage.mjs";
import { campaignSchedule } from "./archive-policy.mjs";
const [action, ...args] = process.argv.slice(2),
  opt = (n) => args.find((s) => s.startsWith(`--${n}=`))?.slice(n.length + 3);
// fileURLToPath is necessary on Windows.
import { fileURLToPath } from "node:url";
const folder = fileURLToPath(
  new URL("../outputs/postgres-testing/", import.meta.url),
);
const baseline = join(folder, "snapshot.json");
const kinds = { "khao-thi": officeTables, thi: [...lanTables, ...lanMultiRoomTables] };
const scope = opt("scope");
if (scope && !Object.hasOwn(kinds, scope)) throw Error("Invalid scope");
const names = scope ? [scope] : Object.keys(kinds);
// Maintenance uses the same at-rest key as the selected app(s), never generates one.
if (!process.env.EXAM_MEDIA_KEY && !process.env.EXAM_TRANSFER_KEY) {
  const keys = names.map(app => {
    try {
      const env = parseEnv(readFileSync(new URL(`../${app}/.env`, import.meta.url)));
      return env.EXAM_MEDIA_KEY || env.EXAM_TRANSFER_KEY || "";
    } catch (e) { if (e.code !== "ENOENT") throw e; return ""; }
  });
  if (new Set(keys.filter(Boolean)).size > 1) throw Error("Different media keys: use --scope=khao-thi or --scope=thi separately");
  if (keys.find(Boolean)) process.env.EXAM_MEDIA_KEY = keys.find(Boolean);
}
const count = (rows) =>
  Object.fromEntries(Object.entries(rows).map(([t, v]) => [t, v.length]));
const hash = (state) =>
  createHash("sha256")
    .update(
      JSON.stringify(
        Object.entries(state).map(([a, r]) => [
          a,
          Object.entries(r).map(([t, v]) => [t, canonical(v, t)]),
        ]),
      ),
    )
    .digest("hex");
const write = (path, state) => {
  mkdirSync(folder, { recursive: true, mode: 0o700 });
  writeFileSync(
    path,
    JSON.stringify({ version: 1, hash: hash(state), state }),
    { flag: "wx", mode: 0o600 },
  );
};
const empty = (tables) => Object.fromEntries(tables.map((t) => [t, []]));
const done = new Set(["SUBMITTED", "AUTO_SUBMITTED", "ABSENT", "DISQUALIFIED"]);
function liveRoom(s, now) {
  if (!s.bundle) return false;
  const start = Date.parse(s.startedAt || "");
  if (!Number.isFinite(start)) return true;
  return s.bundle.students.some(
    (x) =>
      !done.has(s.attempts[x.code]?.status) &&
      now <
        start +
          (s.bundle.campaign.durationMinutes + (s.extensions[x.code] || 0)) *
            60000,
  );
}
function cascadePlan(current, now) {
  const office = current["khao-thi"],
    lan = current.thi;
  if (!office || !lan) throw Error("Cascade requires both databases");
  const s = decodeLan(lan),
    data = decodeOffice(office),
    targets = [],
    blocked = [];
  for (const c of data.campaigns) {
    const windows = campaignSchedule(c);
    const exported = !!c.exportedAt || c.rooms.some((r) => r.exports?.length);
    let reason = null;
    if (!windows) reason = "Invalid or incomplete schedule";
    else if (
      windows.some((w) => w.start <= now && now < w.end) ||
      (exported && windows.some((w) => w.end > now))
    )
      reason = "Exam has not ended";
    if (s.bundle?.campaign?.id === c.id && liveRoom(s, now))
      reason = "Local LAN package may still be active";
    if (reason) blocked.push({ id: c.id, code: c.code, reason });
    else targets.push({ id: c.id, code: c.code });
  }
  const ids = new Set(targets.map((t) => t.id));
  const desired = structuredClone(current);
  const o = desired["khao-thi"];
  for (const t of [
    "Campaign",
    "CampaignSubject",
    "Student",
    "Proctor",
    "CampaignOperator",
    "ExamRoom",
    "RoomStudent",
    "RoomProctor",
    "ExamPaper",
    "ResultImport",
  ])
    o[t] = o[t].filter((r) => !ids.has(t === "Campaign" ? r.id : r.campaignId));
  const retainedImports = new Set(o.ResultImport.map((r) => r.id));
  o.ResultVersion = o.ResultVersion.filter((r) =>
    retainedImports.has(r.resultImportId),
  );
  // Retain audit logs as historical evidence; remove draft sections only when all current exams are selected.
  if (targets.length && targets.length === data.campaigns.length) {
    const d = o.AppMeta.find((r) => r.key === "ui-drafts");
    if (d) {
      const value = JSON.parse(d.value);
      for (const k of ["campaigns", "papers", "rooms"])
        delete value.sections?.[k];
      d.value = JSON.stringify(value);
    }
  }
  const l = desired.thi;
  if (ids.has(s.bundle?.campaign?.id)) {
    Object.assign(l, encodeLan(emptyRoomState()));
  }
  l.CanceledPackage = l.CanceledPackage.filter((r) => !ids.has(r.campaignId));
  pruneEvidence(o, "khao-thi");
  pruneEvidence(l, "thi");
  return { targets, blocked, desired };
}
if (
  ![
    "status",
    "snapshot",
    "clean",
    "seed",
    "cascade-preview",
    "cascade-apply",
  ].includes(action)
)
  throw Error("Use status|snapshot|clean|seed|cascade-preview|cascade-apply");
const mutation = ["clean", "seed", "cascade-apply"].includes(action);
if (
  mutation &&
  (process.env.NODE_ENV === "production" || opt("offline") !== "YES")
)
  throw Error(
    "Demo only: stop all app servers and Studio, then pass --offline=YES",
  );
if (mutation) {
  for (const [key, port] of [
    ["KHAO_THI_DATABASE_URL", "5545"],
    ["THI_DATABASE_URL", "5546"],
  ]) {
    const u = new URL(process.env[key]);
    if (!["localhost", "127.0.0.1"].includes(u.hostname) || u.port !== port)
      throw Error(
        "Destructive operations require local PostgreSQL dev containers",
      );
  }
}
const dbs = {};
try {
  for (const a of names) dbs[a] = await connect(a);
  const current = {};
  for (const a of names)
    current[a] = await dbs[a].$transaction(
      (tx) => readTables(tx, kinds[a]),
      options,
    );
  if (current.thi && !["status", "snapshot"].includes(action) &&
      lanMultiRoomTables.some(t => current.thi[t]?.length)) {
    throw Error("Normalized LAN data present: automatic clean/restore/cascade is blocked until its multi-room policy is migrated. Use a verified PostgreSQL backup.");
  }
  if (action === "status")
    console.log(
      JSON.stringify(
        Object.fromEntries(names.map((a) => [a, count(current[a])])),
        null,
        2,
      ),
    );
  else if (action === "snapshot") {
    if (scope) throw Error("Snapshot requires both databases");
    write(baseline, current);
    console.log(`Snapshot created: ${baseline}`);
  } else {
    let desired, plan;
    if (action.startsWith("cascade")) {
      plan = cascadePlan(current, Date.now());
      desired = plan.desired;
      const token = hash({
        ...current,
        ...Object.fromEntries(
          Object.entries(desired).map(([a, r]) => ["target-" + a, r]),
        ),
      });
      console.log(
        JSON.stringify(
          {
            targets: plan.targets,
            blocked: plan.blocked,
            token,
            before: Object.fromEntries(
              names.map((a) => [a, count(current[a])]),
            ),
            after: Object.fromEntries(names.map((a) => [a, count(desired[a])])),
          },
          null,
          2,
        ),
      );
      if (
        action === "cascade-apply" &&
        (opt("confirm") !== "CASCADE_EXAMS" || opt("plan") !== token)
      )
        throw Error("Preview again and confirm exact token");
    } else if (action === "clean") {
      if (opt("confirm") !== "CLEAN_TEST_DATA")
        throw Error("Confirmation required");
      desired = Object.fromEntries(names.map((a) => [a, empty(kinds[a])]));
    } else {
      if (opt("confirm") !== "RESTORE_TEST_SNAPSHOT")
        throw Error("Confirmation required");
      const f = JSON.parse(readFileSync(baseline, "utf8"));
      if (f.version !== 1 || hash(f.state) !== f.hash)
        throw Error("Invalid snapshot");
      desired = Object.fromEntries(
        names.map((a) => {
          const stored = {
            ...f.state[a],
            EvidenceFile: f.state[a].EvidenceFile || [],
          };
          if (a === "khao-thi" && !Array.isArray(stored.ResultVersion)) {
            if (current[a].ResultVersion.length)
              throw Error(
                "Old snapshot has no score history; refuse to discard recorded versions",
              );
            stored.ResultVersion = [];
          }
          return [
            a,
            a === "thi"
              ? normalizeLanSnapshot(stored)
              : normalizeOfficeSnapshot(stored),
          ];
        }),
      );
    }
    if (mutation) {
      if (
        current["khao-thi"] &&
        !action.startsWith("cascade") &&
        decodeOffice(current["khao-thi"]).campaigns.some((c) => {
          const w = campaignSchedule(c);
          return (
            !w ||
            w.some((x) => x.start <= Date.now() && Date.now() < x.end) ||
            (!!c.exportedAt && w.some((x) => x.end > Date.now()))
          );
        })
      )
        throw Error("Active or unscheduled campaign: refuse clean/restore");
      if (
        current.thi &&
        liveRoom(decodeLan(current.thi), Date.now()) &&
        !action.startsWith("cascade")
      )
        throw Error("Active/possibly active LAN session: refuse clean/restore");
      const safety = join(folder, `safety-${Date.now()}.json`);
      write(safety, current);
      console.log(`Safety backup: ${safety}`);
      const changed = [];
      try {
        for (const a of names) {
          const after = await replaceTables(dbs[a], kinds[a], current[a], desired[a]);
          changed.push({a,after});
        }
      } catch (e) {
        const failures = [];
        for (const {a,after} of changed.reverse()) {
          try {
            await replaceTables(dbs[a], kinds[a], after, current[a]);
          } catch (err) {
            failures.push(a + ": " + err.message);
          }
        }
        throw Error(
          `${e.message}; ${failures.length ? "Recovery failed: " + failures.join("; ") : "Previously committed databases restored"}; backup ${safety}`,
        );
      }
      if (
        dbs.thi &&
        (action === "clean" ||
          action === "seed" ||
          plan?.targets.some(
            (t) => t.id === decodeLan(current.thi).bundle?.campaign?.id,
          ))
      )
        await dbs.thi.authSession.deleteMany({
          where: { role: { not: "ADMIN" } },
        });
      console.log("Completed. Restart the apps.");
    }
  }
} finally {
  await Promise.allSettled(Object.values(dbs).map((db) => db.$disconnect()));
}
