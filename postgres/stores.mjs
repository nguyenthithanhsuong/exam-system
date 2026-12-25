import { randomUUID } from "node:crypto";
import {
  officeTables,
  lanTables,
  readRuntimeSnapshot,
  replaceRuntimeTables,
  replaceRuntimeDelta,
} from "./tables.mjs";
import { encodeOffice, decodeOffice } from "./office-codec.mjs";
import {
  encodeLan,
  decodeLan,
  emptyRoomState,
  encodeStudentDelta,
} from "./lan-codec.mjs";
export { emptyRoomState };
const activeLanTables = lanTables.filter((t) => t !== "CanceledPackage");
const metadata = (rows, key, value) => [
  ...rows.filter((r) => r.key !== key),
  { key, value: JSON.stringify(value) },
];
export async function openOfficeStore(db) {
  let snapshot = await readRuntimeSnapshot(db, officeTables),
    baseline = snapshot.rows;
  const data = decodeOffice(baseline);
  const refresh = async () => {
    snapshot = await readRuntimeSnapshot(db, officeTables, snapshot);
    baseline = snapshot.rows;
    Object.assign(data, decodeOffice(baseline));
  };
  const save = async () => {
    const desired = {
      ...encodeOffice(data),
      AppMeta: [
        ...baseline.AppMeta.filter((r) => r.key !== "schema-version"),
        { key: "schema-version", value: "1" },
      ],
    };
    const oldAudit = [...baseline.AuditLog].sort((a, b) =>
      a.id.localeCompare(b.id),
    );
    if (
      oldAudit.some((r, i) => {
        const next = desired.AuditLog[i];
        return !next || next.id !== r.id || next.data !== r.data;
      })
    )
      throw Object.assign(
        Error("Không được ghi đè hoặc xóa nhật ký khảo thí"),
        { status: 409 },
      );
    const versions = new Map(desired.ResultVersion.map((r) => [r.id, r]));
    if (
      baseline.ResultVersion.some(
        (r) =>
          !versions.has(r.id) ||
          Object.keys(r).some((k) => r[k] !== versions.get(r.id)[k]),
      )
    )
      throw Object.assign(Error("Không được ghi đè hoặc xóa lịch sử điểm"), {
        status: 409,
      });
    snapshot = await replaceRuntimeTables(db, officeTables, snapshot, desired);
    baseline = snapshot.rows;
  };
  const metaRead = (key, fallback) => {
    const row = baseline.AppMeta.find((r) => r.key === key);
    return row ? JSON.parse(row.value) : structuredClone(fallback);
  };
  const metaWrite = async (key, value) => {
    snapshot = await replaceRuntimeTables(db, officeTables, snapshot, {
      ...baseline,
      AppMeta: metadata(baseline.AppMeta, key, value),
    });
    baseline = snapshot.rows;
  };
  return {
    data,
    refresh,
    save,
    metaRead,
    metaWrite,
    dbPath: "postgresql",
    checkDatabase: () => db.$queryRaw`SELECT 1`,
    close: () => db.$disconnect(),
  };
}
export async function openLanStore(db) {
  let snapshot = await readRuntimeSnapshot(db, activeLanTables),
    baseline = snapshot.rows,
    state = decodeLan(baseline);
  const refresh = async ({ reuse = false } = {}) => {
    const previous = snapshot;
    snapshot = await readRuntimeSnapshot(db, activeLanTables, snapshot);
    baseline = snapshot.rows;
    // Only a caller that just completed a known committed/read-only operation
    // may reuse the decoded mutable state. Every failure or external edit reloads.
    if (!reuse || snapshot !== previous || snapshot.version === null)
      state = decodeLan(baseline);
  };
  const save = async (extra = null) => {
    const desired = {
      ...encodeLan(state),
      AppMeta: [
        ...baseline.AppMeta.filter((r) => r.key !== "schema-version"),
        { key: "schema-version", value: "1" },
      ],
    };
    snapshot = await replaceRuntimeTables(
      db,
      activeLanTables,
      snapshot,
      desired,
      extra,
    );
    baseline = snapshot.rows;
  };
  // The caller must own the room's serialized mutation boundary. Mock/legacy adapters
  // without revision support deliberately fall back to the full safe persistence path.
  const saveStudent = async (code, options) => {
    if (snapshot.version === null) return save();
    const { before, after } = encodeStudentDelta(
      state,
      code,
      baseline,
      options,
    );
    snapshot = await replaceRuntimeDelta(db, snapshot, before, after);
    baseline = snapshot.rows;
  };
  async function cancelBundle(reason, confirmation) {
    const previous = state;
    if (!previous.bundle)
      throw Object.assign(Error("Không có gói thi đang hoạt động"), {
        status: 409,
      });
    const code = previous.bundle.room.code;
    if (confirmation !== `CANCEL_${code}`)
      throw Object.assign(Error(`Cần xác nhận chính xác CANCEL_${code}`), {
        status: 400,
      });
    if (
      typeof reason !== "string" ||
      reason.trim().length < 8 ||
      reason.trim().length > 500
    )
      throw Object.assign(Error("Cần ghi lý do hủy từ 8 đến 500 ký tự"), {
        status: 400,
      });
    const at = new Date().toISOString();
    const record = {
      id: randomUUID(),
      bundleId: previous.bundle.bundleId,
      campaignId: previous.bundle.campaign.id,
      roomCode: code,
      canceledAt: at,
      reason: reason.trim(),
      startedAt: previous.startedAt,
      attemptCount: Object.keys(previous.attempts).length,
      resultExportCount: previous.exports.length,
    };
    state = {
      ...emptyRoomState(),
      lastPurge: previous.lastPurge,
      queue: previous.queue || [],
      lastCancellation: { ...record },
    };
    try {
      await save({ ...record, data: JSON.stringify(previous) });
    } catch (e) {
      state = previous;
      throw e;
    }
    return { canceled: true, ...record };
  }
  async function closeBundle(reason, confirmation, force = false) {
    const previous = state;
    if (!previous.bundle)
      throw Object.assign(Error("Không có ca thi đang hoạt động"), {
        status: 409,
      });
    const code = previous.bundle.room.code;
    if (confirmation !== `CLOSE_${code}`)
      throw Object.assign(Error(`Cần xác nhận CLOSE_${code}`), { status: 400 });
    if (!previous.exports.length && !force)
      throw Object.assign(Error("Chưa xuất kết quả"), { status: 409 });
    const at = new Date().toISOString();
    const record = {
      id: randomUUID(),
      bundleId: previous.bundle.bundleId,
      campaignId: previous.bundle.campaign.id,
      roomCode: code,
      canceledAt: at,
      reason: `CLOSED: ${reason}`,
      startedAt: previous.startedAt,
      attemptCount: Object.keys(previous.attempts).length,
      resultExportCount: previous.exports.length,
    };
    state = {
      ...emptyRoomState(),
      queue: previous.queue || [],
      lastPurge: previous.lastPurge,
      lastCancellation: previous.lastCancellation,
      lastClosure: {
        at,
        roomCode: code,
        bundleId: record.bundleId,
        exported: previous.exports.length > 0,
        emergency: force,
      },
    };
    try {
      const archived = structuredClone(previous);
      archived.audit.push({
        at,
        action: "ROOM_CLOSED",
        reason,
        emergency: force,
        exported: previous.exports.length > 0,
      });
      await save({ ...record, data: JSON.stringify(archived) });
    } catch (e) {
      state = previous;
      throw e;
    }
    return {
      closed: true,
      roomCode: code,
      archived: true,
      exported: previous.exports.length > 0,
    };
  }
  return {
    get state() {
      return state;
    },
    set state(next) {
      state = next;
    },
    save,
    saveStudent,
    refresh,
    cancelBundle,
    closeBundle,
    dbPath: "postgresql",
    checkDatabase: () => db.$queryRaw`SELECT 1`,
    close: () => db.$disconnect(),
  };
}
