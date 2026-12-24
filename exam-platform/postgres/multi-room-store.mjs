import {
  assertUniquePackages,
  isEquipmentNotice,
  physical,
  roomReleaseReady,
} from "../shared/campaign-handoff.mjs";
import { emptyRoomState } from "./lan-codec.mjs";
import {
  decodeMultiRoomData,
  encodeMultiRoomData,
} from "./lan-multi-room-codec.mjs";
import {
  lanMultiRoomTables,
  readRuntimeSnapshot,
  replaceRuntimeTables,
} from "./tables.mjs";

const TABLES = [...lanMultiRoomTables, "AppMeta"];
const configuredRoomCodes = String(process.env.LAN_ROOM_CODES || "M1,M2,M3,M4,M5")
  .split(",")
  .map((code) => code.trim().toUpperCase())
  .filter(Boolean);
if (
  configuredRoomCodes.length !== 5 ||
  new Set(configuredRoomCodes).size !== 5 ||
  configuredRoomCodes.some((code) => !/^[A-Z0-9-]{1,32}$/.test(code))
) {
  throw Error("LAN_ROOM_CODES must contain five unique room codes");
}

function buildDesiredRows(snapshot, data) {
  const encoded = encodeMultiRoomData(data, snapshot.rows.LanRoomMeta || []);
  const prior = new Map((snapshot.rows.LanRoom || []).map(row => [row.code, row]));
  encoded.LanRoom = encoded.LanRoom.map(row => {
    const old = prior.get(row.code);
    return old && old.data === row.data ? { ...row, updatedAt: old.updatedAt } : row;
  });
  const priorKeys = new Map((snapshot.rows.LanCampaignKey || []).map(row => [row.campaignId, row]));
  encoded.LanCampaignKey = encoded.LanCampaignKey.map(row => {
    const old = priorKeys.get(row.campaignId);
    return old && old.data === row.data ? { ...row, updatedAt: old.updatedAt } : row;
  });
  return {
    ...encoded,
    // Keep AppMeta untouched during runtime writes for safe rollback.
    AppMeta: snapshot.rows.AppMeta || [],
  };
}

// Room payloads are stored in normalized PostgreSQL tables (LanRoom,
// LanPendingPackage, LanCampaignKey, LanAccount, LanArchive, LanRoomMeta)
// under the shared serializable StoreRevision/CAS contract. Legacy
// AppMeta['lan-multi-room-v1'] is read strictly as a one-time upgrade fallback.
export async function openMultiRoomStore(
  db,
  legacyState = emptyRoomState(),
  { initialize = true } = {},
) {
  let snapshot = await readRuntimeSnapshot(db, TABLES);
  let data = decodeMultiRoomData(snapshot.rows);
  let activeRoomCode = "";
  let activeState = emptyRoomState();

  const persistMetadata = async () => {
    const desired = buildDesiredRows(snapshot, data);
    snapshot = await replaceRuntimeTables(db, TABLES, snapshot, desired);
  };

  if (
    initialize &&
    !Object.keys(data.rooms).length &&
    legacyState?.bundle?.room?.code
  ) {
    const code = String(legacyState.bundle.room.code).toUpperCase();
    data.rooms[code] = structuredClone(legacyState);
    await persistMetadata();
  }

  let addedDefaults = false;
  for (const code of initialize ? configuredRoomCodes : []) {
    if (data.rooms[code]) continue;
    data.rooms[code] = emptyRoomState();
    addedDefaults = true;
  }
  for (const [code, room] of Object.entries(initialize ? { ...data.rooms } : {})) {
    if (configuredRoomCodes.includes(code)) continue;
    const target = configuredRoomCodes.find(
      (candidate) => !data.rooms[candidate]?.bundle,
    );
    if (room.bundle && !target) {
      throw Error("More active LAN rooms exist than configured room slots");
    }
    if (target && room.bundle) {
      data.rooms[target] = structuredClone(room);
      data.rooms[target].bundle.room.code = target;
      for (const account of Object.values(data.accounts.proctors || {})) {
        if (account.bundleId === room.bundle.bundleId) account.roomCode = target;
      }
    }
    delete data.rooms[code];
    addedDefaults = true;
  }
  if (addedDefaults) {
    await persistMetadata();
  }

  const refresh = async () => {
    snapshot = await readRuntimeSnapshot(db, TABLES, snapshot);
    data = decodeMultiRoomData(snapshot.rows);
    activeState = structuredClone(
      data.rooms[activeRoomCode] || emptyRoomState(),
    );
  };
  const save = async () => {
    if (!activeRoomCode) {
      throw Error("Room code is required before saving LAN room state");
    }
    data.rooms[activeRoomCode] = structuredClone(activeState);
    await persistMetadata();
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
    await persistMetadata();
  };
  const canRelease = (bundle, includeCurrent = false) =>
    !!data.accounts.campaignKeys?.[bundle.campaign.id]?.rooms.some(
      (r) => r.roomId === bundle.room.id,
    ) &&
    roomReleaseReady(
      bundle.room.physicalCode,
      Object.values(data.accounts.campaignKeys || {}),
      [
        ...(includeCurrent ? [bundle] : []),
        ...data.archived
          .filter((a) => a.kind === "CLOSED" && a.state?.exports?.length)
          .map((a) => a.state.bundle),
        ...Object.values(data.rooms)
          .filter((r) => r.bundle && r.exports?.length)
          .map((r) => r.bundle),
      ],
      data.pendingPackages.map((p) => p.bundle),
      Object.values(data.rooms)
        .map((r) => r.bundle)
        .filter(Boolean),
    );

  return {
    get initialRoomCode() {
      return (
        configuredRoomCodes[0] ||
        String(legacyState?.bundle?.room?.code || "").toUpperCase()
      );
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
        submitted:
          room.bundle?.students?.filter((student) =>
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
      const item = data.pendingPackages.find(
        (entry) => entry.bundleId === bundleId,
      );
      return item ? structuredClone(item) : null;
    },
    async hasPackage(bundleId) {
      await refresh();
      return (
        data.pendingPackages.some((item) => item.bundleId === bundleId) ||
        data.archived.some((item) => item.state?.bundle?.bundleId === bundleId) ||
        Object.values(data.rooms).some(
          (room) => room.bundle?.bundleId === bundleId,
        )
      );
    },
    async validateStagePackages(packages) {
      await refresh();
      assertUniquePackages(
        packages.map((p) => p.bundle),
        [
          ...data.pendingPackages.map((p) => p.bundle),
          ...Object.values(data.rooms)
            .map((r) => r.bundle)
            .filter(Boolean),
          ...data.archived.map((r) => r.state?.bundle).filter(Boolean),
        ],
      );
    },
    async stagePackages(packages) {
      await refresh();
      assertUniquePackages(
        packages.map((p) => p.bundle),
        [
          ...data.pendingPackages.map((p) => p.bundle),
          ...Object.values(data.rooms)
            .map((r) => r.bundle)
            .filter(Boolean),
          ...data.archived.map((r) => r.state?.bundle).filter(Boolean),
        ],
      );
      data.pendingPackages.push(...structuredClone(packages));
      await persistMetadata();
    },
    async assignPendingPackage(bundleId, roomCode, prepareAccounts) {
      await refresh();
      const code = String(roomCode || "").toUpperCase();
      if (!configuredRoomCodes.includes(code)) {
        throw Object.assign(
          Error("Phòng đích không nằm trong cấu hình Thi LAN"),
          { status: 400 },
        );
      }
      const pendingIndex = data.pendingPackages.findIndex(
        (item) => item.bundleId === bundleId,
      );
      if (pendingIndex < 0) {
        throw Object.assign(Error("Không tìm thấy gói thi đang chờ phân phòng"), {
          status: 404,
        });
      }
      if (data.rooms[code]?.bundle) {
        throw Object.assign(
          Error("Phòng đã có gói thi; hãy đóng ca hiện tại trước"),
          { status: 409 },
        );
      }
      const candidate = data.pendingPackages[pendingIndex].bundle;
      if (
        Object.values(data.rooms).some(
          (r) =>
            r.bundle &&
            physical(r.bundle.room.physicalCode) ===
              physical(candidate.room.physicalCode),
        )
      ) {
        throw Object.assign(Error("Phòng vật lý đang có ca khác"), {
          status: 409,
        });
      }
      const pending = data.pendingPackages[pendingIndex];
      const bundle = structuredClone(pending.bundle);
      bundle.room = { ...bundle.room, code };
      const credentials = prepareAccounts
        ? await prepareAccounts(bundle, data.accounts)
        : null;
      if (credentials?.accounts) data.accounts = credentials.accounts;
      data.pendingPackages.splice(pendingIndex, 1);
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
      return {
        summary: pending,
        bundle: structuredClone(bundle),
        credentials: credentials
          ? { proctors: credentials.proctors }
          : undefined,
      };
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
      return (
        Object.values(data.rooms).find(
          (room) => room.bundle?.bundleId === bundleId,
        ) || null
      );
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
          plannedStart: room.bundle?.campaign?.plannedStart || null,
          connectedDevices: online,
          assignedDevices: students.length,
          deviceIncidentCount: (room.incidents || []).filter((incident) =>
            isEquipmentNotice(incident),
          ).length,
        };
      });
      const incidents = [
        ...Object.entries(data.rooms),
        ...data.archived.map((a) => [a.roomCode, a.state]),
      ]
        .flatMap(([roomCode, room]) =>
          (room.incidents || [])
            .filter((incident) => isEquipmentNotice(incident))
            .map((incident) => ({
              id: incident.id,
              roomCode,
              at: incident.at,
              message: incident.message,
              status: incident.status || "NEW",
              resolution: incident.resolution || null,
              reporterRole: incident.reporterRole,
              campaignId: room.bundle?.campaign?.id,
              bundleId: room.bundle?.bundleId,
            })),
        )
        .sort((a, b) => String(b.at).localeCompare(String(a.at)));
      return { rooms, incidents };
    },
    async resultRecords(campaignId) {
      await refresh();
      return data.archived
        .filter(
          (a) =>
            a.kind === "CLOSED" &&
            a.state?.bundle?.campaign?.id === campaignId &&
            a.state.exports?.length,
        )
        .map((a) => ({
          bundleId: a.state.bundle.bundleId,
          roomCode: a.roomCode,
          physicalCode: a.state.bundle.room.physicalCode,
          subjectName: a.state.bundle.campaign.subjectName,
          exportId: a.state.exports[0].exportId,
          acknowledged: !!a.state.acknowledged,
          ready: canRelease(a.state.bundle),
        }));
    },
    async releaseArchived(campaignId, bundleId, prepareFile) {
      await refresh();
      const a = data.archived.find(
        (entry) =>
          entry.kind === "CLOSED" &&
          entry.state?.bundle?.bundleId === bundleId &&
          entry.state.bundle.campaign.id === campaignId,
      );
      if (!a?.state.exports?.length) {
        throw Object.assign(Error("Không tìm thấy kết quả đã chốt"), {
          status: 404,
        });
      }
      if (!canRelease(a.state.bundle)) {
        throw Object.assign(
          Error("Còn ca thi chưa hoàn thành trong phòng vật lý"),
          { status: 409 },
        );
      }
      const e = a.state.exports[0];
      const file = await prepareFile(e.envelope);
      if (e.internalOnly) {
        e.internalOnly = false;
        await persistMetadata();
      }
      return { ...structuredClone(e), file };
    },
    async acknowledgeArchived(campaignId, ack) {
      await refresh();
      const a = data.archived.find(
        (entry) =>
          entry.kind === "CLOSED" &&
          entry.state?.bundle?.bundleId === ack.bundleId &&
          entry.state.bundle.campaign.id === campaignId,
      );
      const e = a?.state.exports?.[0];
      if (
        !e ||
        e.internalOnly ||
        ack.version !== 1 ||
        ack.campaignId !== campaignId ||
        ack.roomId !== a.state.bundle.room.id ||
        ack.exportId !== e.exportId ||
        ack.checksum !== e.checksum
      ) {
        throw Object.assign(Error("Biên nhận không khớp kết quả đã bàn giao"), {
          status: 400,
        });
      }
      if (a.state.acknowledged) return a.state.acknowledged;
      a.state.acknowledged = {
        at: new Date().toISOString(),
        exportId: ack.exportId,
      };
      await persistMetadata();
      return a.state.acknowledged;
    },
    async releaseReady(bundle, includeCurrent = false) {
      await refresh();
      return canRelease(bundle, includeCurrent);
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
      if (!code) {
        throw Object.assign(Error("Không có gói thi đang hoạt động"), {
          status: 409,
        });
      }
      if (confirmation !== `CANCEL_${code}`) {
        throw Object.assign(Error(`Cần xác nhận chính xác CANCEL_${code}`), {
          status: 400,
        });
      }
      if (
        typeof reason !== "string" ||
        reason.trim().length < 8 ||
        reason.trim().length > 500
      ) {
        throw Object.assign(Error("Cần ghi lý do hủy từ 8 đến 500 ký tự"), {
          status: 400,
        });
      }
      const at = new Date().toISOString();
      data.archived.push({
        kind: "CANCELED",
        roomCode: code,
        reason: reason.trim(),
        at,
        state: structuredClone(previous),
      });
      activeState = {
        ...emptyRoomState(),
        queue: previous.queue || [],
        lastPurge: previous.lastPurge,
        lastCancellation: { roomCode: code, reason: reason.trim(), at },
      };
      await save();
      return { canceled: true, roomCode: code };
    },
    async closeBundle(reason, confirmation, force = false) {
      const previous = activeState;
      const code = previous.bundle?.room?.code;
      if (!code) {
        throw Object.assign(Error("Không có ca thi đang hoạt động"), {
          status: 409,
        });
      }
      if (confirmation !== `CLOSE_${code}`) {
        throw Object.assign(Error(`Cần xác nhận CLOSE_${code}`), {
          status: 400,
        });
      }
      if (!previous.exports.length && !force) {
        throw Object.assign(Error("Chưa xuất kết quả"), { status: 409 });
      }
      const at = new Date().toISOString();
      data.archived.push({
        kind: "CLOSED",
        roomCode: code,
        reason: String(reason || "").trim(),
        at,
        state: structuredClone(previous),
      });
      activeState = {
        ...emptyRoomState(),
        queue: previous.queue || [],
        lastPurge: previous.lastPurge,
        lastCancellation: previous.lastCancellation,
        lastClosure: {
          at,
          roomCode: code,
          bundleId: previous.bundle.bundleId,
          exported: previous.exports.some((e) => !e.internalOnly),
          emergency: force,
        },
      };
      await save();
      return {
        closed: true,
        roomCode: code,
        archived: true,
        finalized: true,
        exported: previous.exports.some((e) => !e.internalOnly),
      };
    },
    dbPath: "postgresql",
    checkDatabase: () => db.$queryRaw`SELECT 1`,
    close: () => db.$disconnect(),
  };
}
