import { questionMediaRow } from "../shared/question-media-storage.mjs";
export const officeTables = [
  "Subject",
  "Question",
  "ExamMatrix",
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
  "ResultVersion",
  "AuditLog",
  "AppMeta",
  "EvidenceFile",
];
export const lanTables = [
  "RoomSession",
  "StudentAttempt",
  "AttemptAnswer",
  "StudentPresence",
  "RoomIncident",
  "RoomAudit",
  "ResultExport",
  "CanceledPackage",
  "AppMeta",
  "EvidenceFile",
];
export const lanMultiRoomTables = [
  "LanRoom",
  "LanPendingPackage",
  "LanCampaignKey",
  "LanAccount",
  "LanArchive",
  "LanRoomMeta",
];
const TABLE_PRIMARY_KEYS = {
  AppMeta: "key",
  LanRoom: "code",
  LanPendingPackage: "bundleId",
  LanCampaignKey: "campaignId",
  LanRoomMeta: "key",
};
export const keyFor = (t) => TABLE_PRIMARY_KEYS[t] || "id";
export const model = (db, t) => db[t[0].toLowerCase() + t.slice(1)];
export const options = {
  isolationLevel: "Serializable",
  maxWait: 10000,
  timeout: 120000,
};
export function canonical(rows, t) {
  return [...rows]
    .sort((a, b) => String(a[keyFor(t)]).localeCompare(String(b[keyFor(t)])))
    .map((r) =>
      Object.fromEntries(
        Object.entries(r).sort(([a], [b]) => a.localeCompare(b)),
      ),
    );
}
export function equalRows(a, b, t) {
  return JSON.stringify(canonical(a, t)) === JSON.stringify(canonical(b, t));
}
export function mediaRows(rows, encrypt) {
  return Object.fromEntries(Object.entries(rows).map(([t, records]) => [t, records.map(row => questionMediaRow(t, row[keyFor(t)], row, encrypt))]));
}
export async function readTables(db, tables) {
  const data = {};
  for (const t of tables) data[t] = await model(db, t).findMany();
  return data;
}
// Rows in these stores contain primitive scalar columns.
const rowEqual = (a, b) =>
  Object.keys(a).length === Object.keys(b).length &&
  Object.keys(a).every((k) => Object.is(a[k], b[k]));
const conflict = () =>
  Object.assign(Error("Database changed; retry the operation after refresh"), {
    status: 409,
  });
async function writeDiff(tx, tables, current, desired) {
  for (const t of [...tables].reverse()) {
    const k = keyFor(t),
      next = new Set(desired[t].map((x) => x[k])),
      ids = current[t].filter((x) => !next.has(x[k])).map((x) => x[k]);
    for (let i = 0; i < ids.length; i += 250)
      await model(tx, t).deleteMany({
        where: { [k]: { in: ids.slice(i, i + 250) } },
      });
  }
  for (const t of tables) {
    const k = keyFor(t),
      old = new Map(current[t].map((x) => [x[k], x])),
      created = [];
    for (const row of desired[t]) {
      const prior = old.get(row[k]);
      if (!prior) {
        created.push(questionMediaRow(t, row[k], row, true));
        continue;
      }
      if (!rowEqual(prior, row)) {
        const { [k]: id, ...data } = questionMediaRow(t, row[k], row, true);
        await model(tx, t).update({ where: { [k]: id }, data });
      }
    }
    for (let i = 0; i < created.length; i += 250)
      await model(tx, t).createMany({ data: created.slice(i, i + 250) });
  }
}
// Offline maintenance compares all records, including archived packages.
export async function replaceTables(db, tables, baseline, desired) {
  return db.$transaction(async (tx) => {
    const current = await readTables(tx, tables);
    for (const t of tables)
      if (!equalRows(current[t], baseline[t], t)) throw conflict();
    await writeDiff(tx, tables, current, desired);
    return readTables(tx, tables);
  }, options);
}
async function revision(tx) {
  if (!tx.storeRevision?.findUnique && process.env.EXAM_PG_COMPAT === "YES")
    return null;
  const r = await tx.storeRevision.findUnique({ where: { id: 1 } });
  if (!r) throw Error("StoreRevision migration required");
  return r.revision;
}
export async function readRuntimeSnapshot(db, tables, prior) {
  // A single revision read suffices for a cache hit. A cache miss must still
  // read revision + all tables in one consistent transaction; writes keep CAS.
  // Mock adapters without a top-level revision model use the original path.
  if (
    prior?.version != null &&
    db.storeRevision?.findUnique &&
    (await revision(db)) === prior.version
  )
    return prior;
  return db.$transaction(async (tx) => {
    const version = await revision(tx);
    if (version !== null && prior?.version === version) return prior;
    return { version, rows: mediaRows(await readTables(tx, tables), false) };
  }, options);
}
export async function replaceRuntimeTables(
  db,
  tables,
  prior,
  desired,
  archive = null,
) {
  try {
    return await db.$transaction(async (tx) => {
      const version = await revision(tx);
      if (version !== null) {
        if (version !== prior.version) throw conflict();
      } else {
        const current = mediaRows(await readTables(tx, tables), false);
        for (const t of tables)
          if (!equalRows(current[t], prior.rows[t], t)) throw conflict();
      }
      await writeDiff(tx, tables, prior.rows, desired);
      if (archive)
        await model(tx, "CanceledPackage").createMany({ data: [questionMediaRow("CanceledPackage", archive.id, archive, true)] });
      return { version: await revision(tx), rows: desired };
    }, options);
  } catch (e) {
    if (e?.code === "P2034") throw conflict();
    throw e;
  }
}

// Build a bounded delta of changed rows. No arbitrary table/column names enter SQL.
export function studentDeltaPayload(before, after) {
  const allowed = new Set([
    "StudentAttempt",
    "AttemptAnswer",
    "StudentPresence",
    "RoomAudit",
  ]);
  if (
    [...Object.keys(before), ...Object.keys(after)].some((t) => !allowed.has(t))
  )
    throw Error("Unexpected table in student delta");
  const diff = (t) => {
    const old = new Map((before[t] || []).map((r) => [r.id, r]));
    const next = new Map((after[t] || []).map((r) => [r.id, r]));
    return {
      upsert: [...next.values()].filter(
        (r) => !old.has(r.id) || !rowEqual(old.get(r.id), r),
      ),
      remove: [...old.keys()].filter((id) => !next.has(id)),
    };
  };
  const a = diff("StudentAttempt"),
    q = diff("AttemptAnswer"),
    p = diff("StudentPresence"),
    l = diff("RoomAudit");
  if (
    a.remove.length ||
    l.remove.length ||
    l.upsert.some((r) => (before.RoomAudit || []).some((x) => x.id === r.id))
  )
    throw Error("Student delta cannot delete attempts or rewrite audit");
  return {
    deleteAnswers: q.remove,
    deletePresence: p.remove,
    attempts: a.upsert,
    answers: q.upsert,
    presence: p.upsert,
    audit: l.upsert,
  };
}
function mergedDelta(prior, before, after) {
  const rows = { ...prior.rows };
  for (const t of Object.keys(after)) {
    const k = keyFor(t),
      changed = new Set(before[t].map((r) => r[k]));
    rows[t] = [...rows[t].filter((r) => !changed.has(r[k])), ...after[t]];
  }
  return rows;
}
// Runtime-only scoped mutation. Never write stale cached rows after an external update.
export async function replaceRuntimeDelta(db, prior, before, after) {
  const tables = lanTables.filter((t) => Object.hasOwn(after, t));
  if (prior.version === null)
    throw Error("Scoped writes require revision tracking");
  try {
    const payload = studentDeltaPayload(before, after);
    if (
      typeof db.$queryRaw === "function" &&
      db.storeRevision?.findUnique &&
      process.env.EXAM_PG_COMPAT !== "YES"
    ) {
      // One statement is atomic on PostgreSQL, including the revision lock and trigger increments.
      const [row] =
        await db.$queryRaw`SELECT public.exam_apply_student_delta(${prior.version}::bigint,${JSON.stringify(payload)}::jsonb) AS version`;
      if (row?.version == null) throw conflict();
      return {
        version: BigInt(row.version),
        rows: mergedDelta(prior, before, after),
      };
    }
    // Unit-test adapters use the original transaction algorithm.
    return await db.$transaction(async (tx) => {
      if ((await revision(tx)) !== prior.version) throw conflict();
      await writeDiff(tx, tables, before, after);
      return {
        version: await revision(tx),
        rows: mergedDelta(prior, before, after),
      };
    }, options);
  } catch (e) {
    if (e?.code === "P2034" || ["40001", "40P01"].includes(e?.meta?.code))
      throw conflict();
    throw e;
  }
}
