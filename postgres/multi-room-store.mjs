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

function scheduleWindow(bundle) {
  const start = Date.parse(bundle?.campaign?.plannedStart || "");
  const minutes = Number(bundle?.campaign?.durationMinutes);
  if (!Number.isFinite(start) || !Number.isInteger(minutes) || minutes < 1 || minutes > 1440) return null;
  return { start, end: start + minutes * 60_000 };
}

function windowsOverlap(a, b) {
  return a.start < b.end && b.start < a.end;
}

function scheduleOrder(a, b) {
  const left = scheduleWindow(a?.state?.bundle || a?.bundle)?.start ?? Infinity;
  const right = scheduleWindow(b?.state?.bundle || b?.bundle)?.start ?? Infinity;
  return left - right || String(a?.bundleId || a?.state?.bundle?.bundleId || "").localeCompare(
    String(b?.bundleId || b?.state?.bundle?.bundleId || ""),
  );
}

function scheduledSessionSummary(session) {
  const bundle = session?.state?.bundle || session?.bundle;
  if (!bundle) return null;
  return {
    bundleId: bundle.bundleId,
    roomCode: String(session.roomCode || bundle.room?.code || "").toUpperCase(),
    campaignId: bundle.campaign?.id || null,
    campaignName: bundle.campaign?.name || bundle.campaign?.code || null,
    subjectName: bundle.campaign?.subjectName || bundle.paper?.questions?.[0]?.subjectName || null,
    physicalCode: bundle.room?.physicalCode || null,
    plannedStart: bundle.campaign?.plannedStart || null,
    durationMinutes: bundle.campaign?.durationMinutes || null,
    studentCount: bundle.students?.length || 0,
    assignedAt: session.assignedAt || null,
  };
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
  let activeRoomCode = "", activeArchiveBundleId = null;
  let activeState = emptyRoomState();
  data.scheduledSessions = Array.isArray(data.scheduledSessions) ? data.scheduledSessions : [];

  const promoteNextScheduled = (roomCode) => {
    const code = String(roomCode || "").trim().toUpperCase();
    if (!code || data.rooms[code]?.bundle) return false;
    const candidates = data.scheduledSessions
      .filter((item) => String(item.roomCode || "").toUpperCase() === code && item?.state?.bundle)
      .sort(scheduleOrder);
    if (!candidates.length) return false;
    const [next] = candidates;
    data.scheduledSessions = data.scheduledSessions.filter((item) => item !== next);
    const prior = data.rooms[code] || emptyRoomState();
    const promoted = structuredClone(next.state);
    promoted.lastPurge = prior.lastPurge || promoted.lastPurge || null;
    promoted.lastCancellation = prior.lastCancellation || promoted.lastCancellation || null;
    promoted.lastClosure = prior.lastClosure || promoted.lastClosure || null;
    if (Array.isArray(prior.queue) && prior.queue.length) {
      promoted.queue = structuredClone(prior.queue);
    } else {
      promoted.queue = promoted.queue || [];
    }
    data.rooms[code] = promoted;
    if (activeRoomCode === code) activeState = structuredClone(promoted);
    return true;
  };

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
  if (initialize) {
    for (const code of configuredRoomCodes) {
      if (!data.rooms[code]?.bundle && promoteNextScheduled(code)) addedDefaults = true;
    }
  }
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

  const archivedFor = bundleId => data.archived.find(a=>a.kind==="CLOSED" && a.state?.bundle?.bundleId===bundleId);
  const sessionState = bundleId => Object.values(data.rooms).find(room=>room.bundle?.bundleId===bundleId) || archivedFor(bundleId)?.state || null;
  const selectedState = () => activeArchiveBundleId ? archivedFor(activeArchiveBundleId)?.state : data.rooms[activeRoomCode];
  const refresh = async () => {
    snapshot = await readRuntimeSnapshot(db, TABLES, snapshot);
    data = decodeMultiRoomData(snapshot.rows);
    activeState = structuredClone(
      selectedState() || emptyRoomState(),
    );
  };
  const save = async () => {
    if (activeArchiveBundleId) throw Object.assign(Error("Ca đã kết thúc; chỉ được xem"),{status:409});
    if (!activeRoomCode) {
      throw Error("Room code is required before saving LAN room state");
    }
    data.rooms[activeRoomCode] = structuredClone(activeState);
    if (!activeState.bundle) promoteNextScheduled(activeRoomCode);
    await persistMetadata();
  };
  const select = async (roomCode = "") => {
    activeArchiveBundleId = null;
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
      [
        ...Object.values(data.rooms).map((r) => r.bundle).filter(Boolean),
        ...data.scheduledSessions.map((item) => item.state?.bundle).filter(Boolean),
      ],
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
    get isArchived() { return Boolean(activeArchiveBundleId); },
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
      return Object.entries(data.rooms).map(([code, room]) => {
        const queued = data.scheduledSessions
          .filter((item) => String(item.roomCode || "").toUpperCase() === code)
          .sort(scheduleOrder)
          .map(scheduledSessionSummary)
          .filter(Boolean);
        const representative = room.bundle || data.scheduledSessions
          .filter((item) => String(item.roomCode || "").toUpperCase() === code)
          .sort(scheduleOrder)[0]?.state?.bundle;
        return {
          code,
          bundleId: room.bundle?.bundleId || null,
          campaignId: room.bundle?.campaign?.id || null,
          campaignName: room.bundle?.campaign?.name || null,
          subjectName: room.bundle?.campaign?.subjectName || room.bundle?.paper?.questions?.[0]?.subjectName || null,
          roomName: representative?.room?.code || code,
          physicalCode: representative?.room?.physicalCode || null,
          plannedStart: room.bundle?.campaign?.plannedStart || null,
          durationMinutes: room.bundle?.campaign?.durationMinutes || null,
          started: !!room.startedAt,
          active: !!room.bundle,
          retained: data.archived.some(a=>a.kind==="CLOSED" && a.roomCode===code && a.state?.bundle),
          total: room.bundle?.students?.length || 0,
          submitted: room.bundle?.students?.filter((student) =>
            ["SUBMITTED", "AUTO_SUBMITTED"].includes(room.attempts?.[student.code]?.status),
          ).length || 0,
          scheduledCount: queued.length,
          nextSessions: queued,
        };
      });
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
    async scheduledPackages(campaignId = null) {
      await refresh();
      return data.scheduledSessions
        .map(scheduledSessionSummary)
        .filter((item) => item && (!campaignId || item.campaignId === campaignId))
        .sort((a, b) => Date.parse(a.plannedStart || "") - Date.parse(b.plannedStart || ""));
    },
    async proctorAssignments(campaignId = null) {
      await refresh();
      const bundles = new Map();
      const add = (bundle) => {
        if (!bundle?.bundleId || (campaignId && bundle.campaign?.id !== campaignId)) return;
        bundles.set(bundle.bundleId, bundle);
      };
      for (const room of Object.values(data.rooms)) add(room?.bundle);
      for (const item of data.scheduledSessions) add(item?.state?.bundle);
      for (const item of data.archived) add(item?.state?.bundle);

      const assignments = [];
      for (const bundle of bundles.values()) {
        (bundle.proctors || []).forEach((person, index) => {
          assignments.push({
            campaignId: bundle.campaign?.id || null,
            bundleId: bundle.bundleId,
            roomCode: String(bundle.room?.code || "").toUpperCase(),
            subjectName: bundle.campaign?.subjectName || bundle.paper?.questions?.[0]?.subjectName || null,
            plannedStart: bundle.campaign?.plannedStart || null,
            code: String(person.code || "").toUpperCase(),
            name: person.name || person.code || "",
            role: index === 0 ? "PRIMARY" : "SECONDARY",
          });
        });
      }
      return assignments.sort((a, b) =>
        a.roomCode.localeCompare(b.roomCode, "vi", { numeric: true }) ||
        String(a.plannedStart || "").localeCompare(String(b.plannedStart || "")) ||
        Number(b.role==="PRIMARY") - Number(a.role==="PRIMARY") ||
        a.name.localeCompare(b.name, "vi", { sensitivity: "base" }),
      );
    },
    async hasPackage(bundleId) {
      await refresh();
      return (
        data.pendingPackages.some((item) => item.bundleId === bundleId) ||
        data.archived.some((item) => item.state?.bundle?.bundleId === bundleId) ||
        Object.values(data.rooms).some(
          (room) => room.bundle?.bundleId === bundleId,
        ) || data.scheduledSessions.some((item) => item.state?.bundle?.bundleId === bundleId)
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
          ...data.scheduledSessions.map((item) => item.state?.bundle).filter(Boolean),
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
          ...data.scheduledSessions.map((item) => item.state?.bundle).filter(Boolean),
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
        throw Object.assign(Error("Phòng đích không nằm trong cấu hình Thi LAN"), { status: 400 });
      }
      const pendingIndex = data.pendingPackages.findIndex((item) => item.bundleId === bundleId);
      if (pendingIndex < 0) {
        throw Object.assign(Error("Không tìm thấy gói thi đang chờ phân phòng"), { status: 404 });
      }
      const pending = data.pendingPackages[pendingIndex];
      const candidate = pending.bundle;
      const candidatePhysical = physical(candidate?.room?.physicalCode);
      const candidateWindow = scheduleWindow(candidate);
      if (!candidatePhysical || !candidateWindow) {
        throw Object.assign(Error("Gói thi thiếu mã phòng thực tế hoặc lịch bắt đầu/thời lượng hợp lệ"), { status: 409 });
      }
      const assigned = [
        ...Object.entries(data.rooms)
          .filter(([, room]) => room?.bundle)
          .map(([roomCode, state]) => ({ roomCode, state })),
        ...data.scheduledSessions,
      ];
      const mappedForRoom = assigned.filter((item) =>
        String(item.roomCode || item.state?.bundle?.room?.code || "").toUpperCase() === code,
      );
      const mappedForPhysical = assigned.filter((item) =>
        physical(item.state?.bundle?.room?.physicalCode) === candidatePhysical,
      );
      const roomPhysical = mappedForRoom
        .map((item) => physical(item.state?.bundle?.room?.physicalCode))
        .find(Boolean);
      if (roomPhysical && roomPhysical !== candidatePhysical) {
        throw Object.assign(Error(`Phòng LAN ${code} đã gắn với phòng thực tế ${roomPhysical}; không thể xếp ${candidatePhysical} vào cùng phòng LAN`), { status: 409 });
      }
      const otherRoom = mappedForPhysical.find((item) =>
        String(item.roomCode || item.state?.bundle?.room?.code || "").toUpperCase() !== code,
      );
      if (otherRoom) {
        const otherCode = String(otherRoom.roomCode || otherRoom.state?.bundle?.room?.code || "").toUpperCase();
        throw Object.assign(Error(`Phòng thực tế ${candidatePhysical} đã được gắn với phòng LAN ${otherCode}; hãy xếp phiên tiếp theo vào ${otherCode}`), { status: 409 });
      }
      for (const item of mappedForRoom) {
        const existingBundle = item.state?.bundle;
        const existingWindow = scheduleWindow(existingBundle);
        if (!existingWindow) {
          throw Object.assign(Error(`Không thể xác nhận lịch hiện có của phòng ${code}; hãy xử lý ca hiện tại trước`), { status: 409 });
        }
        if (windowsOverlap(candidateWindow, existingWindow)) {
          const existingName = existingBundle?.campaign?.name || existingBundle?.campaign?.subjectName || existingBundle?.bundleId;
          throw Object.assign(Error(`Trùng giờ tại phòng ${code}: phiên “${existingName}” (${new Date(existingWindow.start).toLocaleString("vi-VN")} – ${new Date(existingWindow.end).toLocaleString("vi-VN")})`), { status: 409 });
        }
      }

      const bundle = structuredClone(candidate);
      bundle.room = { ...bundle.room, code };
      const credentials = prepareAccounts ? await prepareAccounts(bundle, data.accounts) : null;
      if (credentials?.accounts) data.accounts = credentials.accounts;
      data.pendingPackages.splice(pendingIndex, 1);
      const currentRoom = data.rooms[code] || emptyRoomState();
      const hasQueuedSessions = data.scheduledSessions.some(
        (item) => String(item.roomCode || "").toUpperCase() === code && item?.state?.bundle,
      );
      const next = {
        ...emptyRoomState(),
        bundle,
        queue: currentRoom.queue || [],
        lastPurge: currentRoom.lastPurge || null,
        lastCancellation: currentRoom.lastCancellation || null,
        lastClosure: currentRoom.lastClosure || null,
      };
      const scheduled = !!currentRoom.bundle || hasQueuedSessions;
      if (scheduled) {
        next.audit.push({
          at: new Date().toISOString(),
          action: "SESSION_SCHEDULED_IN_ROOM",
          roomCode: code,
          plannedStart: bundle.campaign.plannedStart,
          durationMinutes: bundle.campaign.durationMinutes,
        });
        data.scheduledSessions.push({
          bundleId: bundle.bundleId,
          roomCode: code,
          campaignId: bundle.campaign?.id || null,
          assignedAt: new Date().toISOString(),
          state: next,
        });
        if (!currentRoom.bundle && promoteNextScheduled(code)) {
          const promoted = data.rooms[code];
          scheduled = promoted?.bundle?.bundleId !== bundle.bundleId;
          if (!scheduled) {
            activeRoomCode = code;
            activeState = structuredClone(promoted);
          }
        }
      } else {
        data.rooms[code] = next;
        activeRoomCode = code;
        activeState = structuredClone(next);
      }
      await persistMetadata();
      return {
        summary: pending,
        bundle: structuredClone(bundle),
        scheduled,
        credentials: credentials ? { proctors: credentials.proctors } : undefined,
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
      return sessionState(bundleId);
    },
    // Snapshot lookup for synchronous refresh-token validator. Never selects a
    // scheduled or canceled bundle, and never mutates the physical room.
    sessionState,
    isArchivedBundle: bundleId => Boolean(archivedFor(bundleId)),
    async selectForBundle(bundleId) {
      await refresh();
      const current = Object.entries(data.rooms).find(([,r])=>r.bundle?.bundleId===bundleId);
      if (current) { await select(current[0]); return true; }
      const archive = archivedFor(bundleId);
      if (!archive) return false;
      activeRoomCode = archive.roomCode;
      activeArchiveBundleId = bundleId;
      activeState = structuredClone(archive.state);
      return true;
    },
    async loginSessions(roomCode) {
      await refresh();
      const code = String(roomCode||"").toUpperCase();
      return [
        ...(data.rooms[code]?.bundle ? [{state:data.rooms[code],archived:false}] : []),
        ...data.archived.filter(a=>a.kind==="CLOSED" && a.roomCode===code && a.state?.bundle).map(a=>({state:a.state,archived:true}))
      ];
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
          scheduledCount: data.scheduledSessions.filter((item) => String(item.roomCode || "").toUpperCase() === code).length,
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
    async campaignResultFiles(campaignId, prepareFile) {
      await refresh();
      const entries = data.archived
        .filter((a) => a.kind === "CLOSED" && a.state?.bundle?.campaign?.id === campaignId && a.state.exports?.length)
        .sort((a, b) => String(a.roomCode || "").localeCompare(String(b.roomCode || ""), "vi", { numeric: true }) || String(a.at || "").localeCompare(String(b.at || "")));
      if (!entries.length) throw Object.assign(Error("Kỳ thi chưa có kết quả đã chốt để tải ZIP"), { status: 404 });
      const blocked = entries.filter((a) => !canRelease(a.state.bundle));
      if (blocked.length) throw Object.assign(Error(`Còn ${blocked.length} ca chưa đủ điều kiện bàn giao; chưa thể tải ZIP toàn kỳ thi`), { status: 409 });
      return entries.map((a) => {
        const item = a.state.exports[0];
        return {
          bundleId: a.state.bundle.bundleId,
          roomCode: a.roomCode,
          physicalCode: a.state.bundle.room?.physicalCode || a.roomCode,
          subjectName: a.state.bundle.campaign?.subjectName || a.state.bundle.paper?.questions?.[0]?.subjectName || "Mon-thi",
          exportId: item.exportId,
          createdAt: item.createdAt || a.at,
          file: prepareFile(item.envelope),
          internalOnly: Boolean(item.internalOnly),
        };
      });
    },
    async markCampaignResultsReleased(campaignId, bundleIds) {
      await refresh();
      const ids = new Set(bundleIds || []);
      let changed = false;
      for (const entry of data.archived) {
        const item = entry.state?.exports?.[0];
        if (entry.kind === "CLOSED" && entry.state?.bundle?.campaign?.id === campaignId && ids.has(entry.state.bundle.bundleId) && item?.internalOnly) {
          item.internalOnly = false;
          changed = true;
        }
      }
      if (changed) await persistMetadata();
      return { released: ids.size };
    },
    isClosedCampaign(campaignId) { return data.campaignCancellations.some(a=>a.campaignId===campaignId && a.kind==="CLOSED"); },
    async closeCampaign(campaignId, confirmation) {
      await refresh();
      const key = data.accounts.campaignKeys?.[campaignId];
      if (!key || confirmation !== `CLOSE_CAMPAIGN_${key.campaignCode}`)
        throw Object.assign(Error("Mã xác nhận đóng kỳ thi không hợp lệ"),{status:400});
      const active = Object.values(data.rooms).some(r=>r.bundle?.campaign?.id===campaignId);
      const pending = data.pendingPackages.some(p=>p.campaignId===campaignId || p.bundle?.campaign?.id===campaignId);
      const scheduled = data.scheduledSessions.some(p=>p.state?.bundle?.campaign?.id===campaignId);
      const complete = data.archived.filter(a=>a.kind==="CLOSED" && a.state?.bundle?.campaign?.id===campaignId && a.state.acknowledged && a.state.exports?.length && !a.state.exports[0].internalOnly);
      if (active || pending || scheduled || !key.rooms?.length || !key.rooms.every(r=>complete.some(a=>a.state.bundle.room.id===r.roomId)))
        throw Object.assign(Error("Chỉ đóng kỳ thi khi tất cả ca đã kết thúc và nhận đủ biên nhận Khảo thí"),{status:409});
      return this.cancelCampaign(campaignId,"Đóng kỳ thi sau khi bàn giao và xác nhận đầy đủ kết quả",`CANCEL_CAMPAIGN_${key.campaignCode}`,"CLOSED");
    },
    async cancelCampaign(campaignId, reason, confirmation, kind = "CANCELED") {
      await refresh();
      if (typeof campaignId !== "string" || !campaignId.trim()) throw Object.assign(Error("Thiếu mã kỳ thi"), { status: 400 });
      const key = data.accounts?.campaignKeys?.[campaignId];
      const bundles = [
        ...Object.values(data.rooms).map((room) => room?.bundle),
        ...data.pendingPackages.map((item) => item?.bundle),
        ...data.scheduledSessions.map((item) => item?.state?.bundle),
        ...data.archived.map((item) => item?.state?.bundle),
      ].filter((bundle) => bundle?.campaign?.id === campaignId);
      const campaignCode = key?.campaignCode || bundles[0]?.campaign?.code;
      if (!campaignCode) throw Object.assign(Error("Không tìm thấy kỳ thi thuộc tài khoản Chủ tịch"), { status: 404 });
      if (confirmation !== `CANCEL_CAMPAIGN_${campaignCode}`) throw Object.assign(Error(`Cần xác nhận chính xác CANCEL_CAMPAIGN_${campaignCode}`), { status: 400 });
      if (typeof reason !== "string" || reason.trim().length < 8 || reason.trim().length > 500) throw Object.assign(Error("Cần ghi lý do hủy từ 8 đến 500 ký tự"), { status: 400 });
      const bundleIds = [...new Set(bundles.map((bundle) => bundle.bundleId).filter(Boolean))];
      const resetRoomCodes = [];
      for (const [roomCode, room] of Object.entries(data.rooms)) {
        const queue = (room?.queue || []).filter((item) => item?.campaignId !== campaignId && item?.bundle?.campaign?.id !== campaignId);
        const activeTarget = room?.bundle?.campaign?.id === campaignId;
        if (!activeTarget && queue.length === (room?.queue || []).length) continue;
        const replacement = activeTarget
          ? {
              ...emptyRoomState(),
              queue,
              lastPurge: room.lastPurge || null,
              lastCancellation: { campaignId, campaignCode, at: new Date().toISOString(), reason: reason.trim() },
              lastClosure: room.lastClosure || null,
            }
          : { ...room, queue };
        data.rooms[roomCode] = replacement;
        if (activeRoomCode === roomCode) activeState = structuredClone(replacement);
        if (activeTarget) resetRoomCodes.push(roomCode);
      }
      data.pendingPackages = data.pendingPackages.filter((item) => item.campaignId !== campaignId && item.bundle?.campaign?.id !== campaignId);
      data.scheduledSessions = data.scheduledSessions.filter((item) => item.campaignId !== campaignId && item.state?.bundle?.campaign?.id !== campaignId);
      data.archived = data.archived.filter((item) => item.state?.bundle?.campaign?.id !== campaignId);
      // Remove the canceled campaign's queue before promoting anything else.
      // Otherwise its own scheduled package could be promoted into the room
      // between the reset and the filtering above.
      for (const roomCode of resetRoomCodes) promoteNextScheduled(roomCode);
      for (const [accountKey, account] of Object.entries(data.accounts?.proctors || {})) if (account?.campaignId === campaignId) delete data.accounts.proctors[accountKey];
      for (const [accountKey, account] of Object.entries(data.accounts?.chairs || {})) if (account?.campaignId === campaignId) delete data.accounts.chairs[accountKey];
      if (data.accounts?.campaignKeys) delete data.accounts.campaignKeys[campaignId];
      data.campaignCancellations ||= [];
      data.campaignCancellations.push({ campaignId, campaignCode, kind, at: new Date().toISOString(), reason: reason.trim() });
      await persistMetadata();
      return { canceled: true, campaignId, campaignCode, bundleIds };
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
    async acknowledgeArchivedBatch(campaignId, acknowledgements) {
      await refresh();
      if (!Array.isArray(acknowledgements) || !acknowledgements.length || acknowledgements.length > 500)
        throw Object.assign(Error("ZIP biên nhận không có mục hợp lệ hoặc vượt 500 biên nhận"), { status: 400 });
      const seen = new Set();
      const matched = acknowledgements.map((ack) => {
        if (!ack || typeof ack !== "object" || seen.has(ack.bundleId))
          throw Object.assign(Error("ZIP chứa biên nhận trùng hoặc sai cấu trúc"), { status: 400 });
        seen.add(ack.bundleId);
        const archived = data.archived.find((entry) => entry.kind === "CLOSED" && entry.state?.bundle?.bundleId === ack.bundleId && entry.state.bundle.campaign.id === campaignId);
        const exported = archived?.state.exports?.[0];
        if (!exported || exported.internalOnly || ack.version !== 1 || ack.campaignId !== campaignId || ack.roomId !== archived.state.bundle.room.id || ack.exportId !== exported.exportId || ack.checksum !== exported.checksum)
          throw Object.assign(Error(`Biên nhận không khớp kết quả đã bàn giao: ${ack.exportId || "không rõ mã"}`), { status: 400 });
        return { archived, ack };
      });
      const at = new Date().toISOString();
      let updated = 0, alreadyAcknowledged = 0;
      for (const { archived, ack } of matched) {
        if (archived.state.acknowledged) {
          alreadyAcknowledged++;
          continue;
        }
        archived.state.acknowledged = { at, exportId: ack.exportId };
        updated++;
      }
      if (updated) await persistMetadata();
      return { total: matched.length, acknowledged: updated, alreadyAcknowledged };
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
        bundleId: previous.bundle.bundleId,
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
