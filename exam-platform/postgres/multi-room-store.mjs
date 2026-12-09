import { emptyRoomState } from "./lan-codec.mjs";
import { readRuntimeSnapshot, replaceRuntimeTables } from "./tables.mjs";

const TABLES = ["AppMeta"];
const STATE_KEY = "lan-multi-room-v1";
const configuredRoomCodes = String(process.env.LAN_ROOM_CODES || "M1,M2,M3,M4,M5")
  .split(",")
  .map((code) => code.trim().toUpperCase())
  .filter(Boolean);
if (
  configuredRoomCodes.length !== 5 ||
  new Set(configuredRoomCodes).size !== 5 ||
  configuredRoomCodes.some((code) => !/^[A-Z0-9-]{1,32}$/.test(code))
)
  throw Error("LAN_ROOM_CODES must contain five unique room codes");
const pack = JSON.stringify;
const unpack = (rows) => {
  const value = rows.find((row) => row.key === STATE_KEY)?.value;
  if (!value) return { rooms: {}, archived: [], accounts: {}, pendingPackages: [] };
  const parsed = JSON.parse(value);
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed))
    throw Error("LAN multi-room metadata is invalid");
  return {
    rooms: parsed.rooms && typeof parsed.rooms === "object" ? parsed.rooms : {},
    archived: Array.isArray(parsed.archived) ? parsed.archived : [],
    accounts:
      parsed.accounts && typeof parsed.accounts === "object"
        ? parsed.accounts
        : {},
    pendingPackages: Array.isArray(parsed.pendingPackages)
      ? parsed.pendingPackages
      : [],
  };
};

// Room payloads are isolated by room code in PostgreSQL AppMeta. Writes use the
// same serializable revision/CAS contract as the normalized runtime store.
export async function openMultiRoomStore(db, legacyState = emptyRoomState()) {
  let snapshot = await readRuntimeSnapshot(db, TABLES);
  let data = unpack(snapshot.rows.AppMeta);
  let activeRoomCode = "";
  let activeState = emptyRoomState();
  if (!Object.keys(data.rooms).length && legacyState?.bundle?.room?.code) {
    const code = String(legacyState.bundle.room.code).toUpperCase();
    data.rooms[code] = structuredClone(legacyState);
    const desired = {
      AppMeta: [
        ...snapshot.rows.AppMeta.filter((row) => row.key !== STATE_KEY),
        { key: STATE_KEY, value: pack(data) },
      ],
    };
    snapshot = await replaceRuntimeTables(db, TABLES, snapshot, desired);
  }
  let addedDefaults = false;
  for (const code of configuredRoomCodes) {
    if (data.rooms[code]) continue;
    data.rooms[code] = emptyRoomState();
    addedDefaults = true;
  }
  for (const [code, room] of Object.entries({ ...data.rooms })) {
    if (configuredRoomCodes.includes(code)) continue;
    const target = configuredRoomCodes.find(
      (candidate) => !data.rooms[candidate]?.bundle,
    );
    if (room.bundle && !target)
      throw Error("More active LAN rooms exist than configured room slots");
    if (target && room.bundle) {
      data.rooms[target] = structuredClone(room);
      data.rooms[target].bundle.room.code = target;
      for (const account of Object.values(data.accounts.proctors || {}))
        if (account.bundleId === room.bundle.bundleId) account.roomCode = target;
    }
    delete data.rooms[code];
    addedDefaults = true;
  }
  if (addedDefaults) {
    const desired = {
      AppMeta: [
        ...snapshot.rows.AppMeta.filter((row) => row.key !== STATE_KEY),
        { key: STATE_KEY, value: pack(data) },
      ],
    };
    snapshot = await replaceRuntimeTables(db, TABLES, snapshot, desired);
  }

  const refresh = async () => {
    snapshot = await readRuntimeSnapshot(db, TABLES, snapshot);
    data = unpack(snapshot.rows.AppMeta);
    activeState = structuredClone(
      data.rooms[activeRoomCode] || emptyRoomState(),
    );
  };
  const save = async () => {
    if (!activeRoomCode)
      throw Error("Room code is required before saving LAN room state");
    data.rooms[activeRoomCode] = structuredClone(activeState);
    const desired = {
      AppMeta: [
        ...snapshot.rows.AppMeta.filter((row) => row.key !== STATE_KEY),
        { key: STATE_KEY, value: pack(data) },
      ],
    };
    snapshot = await replaceRuntimeTables(db, TABLES, snapshot, desired);
  };
  const select = async (roomCode = "") => {
    activeRoomCode = String(roomCode || "").trim().toUpperCase();
    activeState = structuredClone(
      data.rooms[activeRoomCode] || emptyRoomState(),
    );
    return activeState;
  };
  const saveAccountData = async (update) => {
    data.accounts = update(data.accounts || {});
    const desired = {
      AppMeta: [
        ...snapshot.rows.AppMeta.filter((row) => row.key !== STATE_KEY),
        { key: STATE_KEY, value: pack(data) },
      ],
    };
    snapshot = await replaceRuntimeTables(db, TABLES, snapshot, desired);
  };
  const persistMetadata = async () => {
    const desired = {
      AppMeta: [
        ...snapshot.rows.AppMeta.filter((row) => row.key !== STATE_KEY),
        { key: STATE_KEY, value: pack(data) },
      ],
    };
    snapshot = await replaceRuntimeTables(db, TABLES, snapshot, desired);
  };
  return {
    get initialRoomCode() {
      return configuredRoomCodes[0] || String(legacyState?.bundle?.room?.code || "").toUpperCase();
    },
    get state() {
      return activeState;
    },
    set state(next) {
      activeState = next;
    },
    get activeRoomCode() {
      return activeRoomCode;
    },
    isConfiguredRoom(roomCode) {
      return configuredRoomCodes.includes(String(roomCode || "").toUpperCase());
    },
    get accounts() {
      return data.accounts;
    },
    async roomList() {
      await refresh();
      return Object.entries(data.rooms).map(([code, room]) => ({
        code,
        bundleId: room.bundle?.bundleId || null,
        campaignId: room.bundle?.campaign?.id || null,
        campaignName: room.bundle?.campaign?.name || null,
        subjectName:
          room.bundle?.campaign?.subjectName ||
          room.bundle?.paper?.questions?.[0]?.subjectName ||
          null,
        roomName: room.bundle?.room?.code || code,
        physicalCode: room.bundle?.room?.physicalCode || null,
        started: !!room.startedAt,
        active: !!room.bundle,
        total: room.bundle?.students?.length || 0,
        submitted: room.bundle?.students?.filter((student) =>
          ["SUBMITTED", "AUTO_SUBMITTED"].includes(
            room.attempts?.[student.code]?.status,
          ),
        ).length || 0,
      }));
    },
    async pendingPackages(campaignId = null) {
      await refresh();
      return data.pendingPackages
        .filter((item) => !campaignId || item.campaignId === campaignId)
        .map(({ bundle, ...summary }) => structuredClone(summary));
    },
    async pendingPackage(bundleId) {
      await refresh();
      const item = data.pendingPackages.find((entry) => entry.bundleId === bundleId);
      return item ? structuredClone(item) : null;
    },
    async hasPackage(bundleId) {
      await refresh();
      return (
        data.pendingPackages.some((item) => item.bundleId === bundleId) ||
        Object.values(data.rooms).some((room) => room.bundle?.bundleId === bundleId)
      );
    },
    async stagePackages(packages) {
      await refresh();
      const existing = new Set([
        ...data.pendingPackages.map((item) => item.bundleId),
        ...Object.values(data.rooms).map((room) => room.bundle?.bundleId).filter(Boolean),
      ]);
      for (const item of packages) {
        if (existing.has(item.bundleId))
          throw Object.assign(Error("Gói thi đã được nhập trước đó"), { status: 409 });
        existing.add(item.bundleId);
      }
      data.pendingPackages.push(...structuredClone(packages));
      await persistMetadata();
    },
    async assignPendingPackage(bundleId, roomCode) {
      await refresh();
      const code = String(roomCode || "").toUpperCase();
      if (!configuredRoomCodes.includes(code))
        throw Object.assign(Error("Phòng đích không nằm trong cấu hình Thi LAN"), { status: 400 });
      const pendingIndex = data.pendingPackages.findIndex((item) => item.bundleId === bundleId);
      if (pendingIndex < 0)
        throw Object.assign(Error("Không tìm thấy gói thi đang chờ phân phòng"), { status: 404 });
      if (data.rooms[code]?.bundle)
        throw Object.assign(Error("Phòng đã có gói thi; hãy đóng ca hiện tại trước"), { status: 409 });
      const [pending] = data.pendingPackages.splice(pendingIndex, 1);
      const bundle = structuredClone(pending.bundle);
      bundle.room = { ...bundle.room, code };
      const previousRoom = data.rooms[code] || emptyRoomState();
      const next = {
        ...emptyRoomState(),
        bundle,
        queue: previousRoom.queue || [],
        lastPurge: previousRoom.lastPurge || null,
        lastCancellation: previousRoom.lastCancellation || null,
        lastClosure: previousRoom.lastClosure || null,
      };
      data.rooms[code] = next;
      activeRoomCode = code;
      activeState = structuredClone(next);
      await persistMetadata();
      return { summary: pending, bundle: structuredClone(bundle) };
    },
    async roomForBundle(bundleId) {
      await refresh();
      const found = Object.entries(data.rooms).find(
        ([, room]) => room.bundle?.bundleId === bundleId,
      );
      return found ? found[0] : null;
    },
    async stateForBundle(bundleId) {
      await refresh();
      return Object.values(data.rooms).find(
        (room) => room.bundle?.bundleId === bundleId,
      ) || null;
    },
    hasBundle() {
      return Object.values(data.rooms).some((room) => !!room.bundle);
    },
    async roomsForCampaign(campaignId) {
      await refresh();
      return Object.entries(data.rooms)
        .filter(([, room]) => room.bundle?.campaign?.id === campaignId)
        .map(([code]) => code);
    },
    async adminSystemSummary() {
      await refresh();
      const now = Date.now();
      const rooms = Object.entries(data.rooms).map(([code, room]) => {
        const students = room.bundle?.students || [];
        const online = students.filter((student) => {
          const at = room.presence?.[student.code]?.lastSeenAt;
          return at && now - Date.parse(at) <= 35_000;
        }).length;
        return {
          roomCode: code,
          campaign: room.bundle?.campaign?.name || null,
          subject: room.bundle?.campaign?.subjectName || null,
          active: !!room.bundle,
          started: !!room.startedAt,
          connectedDevices: online,
          assignedDevices: students.length,
          deviceIncidentCount: (room.incidents || []).filter(
            (incident) => incident.category === "Thiết bị",
          ).length,
        };
      });
      const incidents = Object.entries(data.rooms).flatMap(([roomCode, room]) =>
        (room.incidents || [])
          .filter((incident) => incident.category === "Thiết bị")
          .map((incident) => ({
            id: incident.id,
            roomCode,
            at: incident.at,
            message: incident.message,
            status: incident.status || "NEW",
            resolution: incident.resolution || null,
            reporterRole: incident.reporterRole || "STAFF",
          })),
      ).sort((a, b) => String(b.at).localeCompare(String(a.at)));
      return { rooms, incidents };
    },
    async saveAccountData(update) {
      return saveAccountData(update);
    },
    save,
    async saveStudent() {
      return save();
    },
    select,
    refresh,
    async cancelBundle(reason, confirmation) {
      const previous = activeState;
      const code = previous.bundle?.room?.code;
      if (!code) throw Object.assign(Error("Không có gói thi đang hoạt động"), { status: 409 });
      if (confirmation !== `CANCEL_${code}`)
        throw Object.assign(Error(`Cần xác nhận chính xác CANCEL_${code}`), { status: 400 });
      if (typeof reason !== "string" || reason.trim().length < 8 || reason.trim().length > 500)
        throw Object.assign(Error("Cần ghi lý do hủy từ 8 đến 500 ký tự"), { status: 400 });
      data.archived.push({
        kind: "CANCELED",
        roomCode: code,
        reason: reason.trim(),
        at: new Date().toISOString(),
        state: structuredClone(previous),
      });
      activeState = {
        ...emptyRoomState(),
        queue: previous.queue || [],
        lastPurge: previous.lastPurge,
        lastCancellation: { roomCode: code, reason: reason.trim(), at: new Date().toISOString() },
      };
      await save();
      return { canceled: true, roomCode: code };
    },
    async closeBundle(reason, confirmation, force = false) {
      const previous = activeState;
      const code = previous.bundle?.room?.code;
      if (!code) throw Object.assign(Error("Không có ca thi đang hoạt động"), { status: 409 });
      if (confirmation !== `CLOSE_${code}`)
        throw Object.assign(Error(`Cần xác nhận CLOSE_${code}`), { status: 400 });
      if (!previous.exports.length && !force)
        throw Object.assign(Error("Chưa xuất kết quả"), { status: 409 });
      data.archived.push({
        kind: "CLOSED",
        roomCode: code,
        reason: String(reason || "").trim(),
        at: new Date().toISOString(),
        state: structuredClone(previous),
      });
      activeState = {
        ...emptyRoomState(),
        queue: previous.queue || [],
        lastPurge: previous.lastPurge,
        lastCancellation: previous.lastCancellation,
        lastClosure: {
          at: new Date().toISOString(),
          roomCode: code,
          bundleId: previous.bundle.bundleId,
          exported: previous.exports.length > 0,
          emergency: force,
        },
      };
      await save();
      return { closed: true, roomCode: code, archived: true, exported: previous.exports.length > 0 };
    },
    dbPath: "postgresql",
    checkDatabase: () => db.$queryRaw`SELECT 1`,
    close: () => db.$disconnect(),
  };
}
