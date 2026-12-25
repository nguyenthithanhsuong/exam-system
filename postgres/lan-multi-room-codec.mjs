import { Buffer } from "node:buffer";

export const LEGACY_STATE_KEY = "lan-multi-room-v1";
export const ACCOUNTS_MISC_KEY = "accounts-misc-v1";
export const MIGRATION_SOURCE_KEY = "migration-source";
export const SCHEDULED_SESSIONS_KEY = "scheduled-sessions-v1";
export const CAMPAIGN_CANCELLATIONS_KEY = "campaign-cancellations-v1";
const ACCOUNT_SCOPES = new Set(["proctors", "chairs", "admins"]);
const TERMINAL_STATUSES = new Set(["SUBMITTED", "AUTO_SUBMITTED"]);

const hex = (value) => Buffer.from(String(value), "utf8").toString("hex");
export const accountRowId = (scope, accountKey) => `${hex(scope)}:${hex(accountKey)}`;
export const archiveRowId = (entry, seq) => {
  const bundleId = entry?.state?.bundle?.bundleId;
  const kind = entry?.kind || "CLOSED";
  if (bundleId) return `${bundleId}:${kind}:${seq}`;
  return `archive:${String(entry?.roomCode || "UNKNOWN").toUpperCase()}:${seq}`;
};

export function emptyMultiRoomData() {
  return {
    rooms: {},
    archived: [],
    accounts: {},
    pendingPackages: [],
    scheduledSessions: [],
    campaignCancellations: [],
  };
}

export function hasNormalizedRows(rows) {
  return Boolean(
    rows?.LanRoom?.length ||
      rows?.LanPendingPackage?.length ||
      rows?.LanCampaignKey?.length ||
      rows?.LanAccount?.length ||
      rows?.LanArchive?.length ||
      rows?.LanRoomMeta?.length,
  );
}

export function unpackLegacyMeta(appMetaRows = []) {
  const value = appMetaRows.find((row) => row.key === LEGACY_STATE_KEY)?.value;
  if (!value) return emptyMultiRoomData();
  const parsed = JSON.parse(value);
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw Error("LAN multi-room metadata is invalid");
  }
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
    scheduledSessions: Array.isArray(parsed.scheduledSessions)
      ? parsed.scheduledSessions
      : [],
    campaignCancellations: Array.isArray(parsed.campaignCancellations)
      ? parsed.campaignCancellations
      : [],
  };
}

function submittedCountForRoom(room) {
  const students = Array.isArray(room?.bundle?.students) ? room.bundle.students : [];
  if (students.length > 0 && room?.attempts && typeof room.attempts === "object") {
    return students.filter((student) =>
      TERMINAL_STATUSES.has(room.attempts?.[student.code]?.status),
    ).length;
  }
  if (room?.attempts && typeof room.attempts === "object") {
    return Object.values(room.attempts).filter((attempt) =>
      TERMINAL_STATUSES.has(attempt?.status),
    ).length;
  }
  return 0;
}

export function encodeMultiRoomData(data, existingMetaRows = []) {
  const safe = data || emptyMultiRoomData();
  const now = new Date().toISOString();

  const LanRoom = Object.entries(safe.rooms || {})
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([rawCode, room]) => {
      const code = String(rawCode).trim().toUpperCase();
      const studentCount = Array.isArray(room?.bundle?.students)
        ? room.bundle.students.length
        : 0;
      const submittedCount = submittedCountForRoom(room);
      return {
        code,
        bundleId: room?.bundle?.bundleId ?? null,
        campaignId: room?.bundle?.campaign?.id ?? null,
        roomId: room?.bundle?.room?.id ?? null,
        physicalCode: room?.bundle?.room?.physicalCode ?? null,
        startedAt: room?.startedAt ?? null,
        studentCount,
        submittedCount:
          studentCount > 0 ? Math.min(submittedCount, studentCount) : submittedCount,
        updatedAt: now,
        data: JSON.stringify(room),
      };
    });

  const LanPendingPackage = (safe.pendingPackages || [])
    .filter((entry) => entry && entry.bundleId)
    .map((entry) => {
      const { bundle, ...summary } = entry;
      return {
        bundleId: String(entry.bundleId),
        campaignId: entry.campaignId ?? bundle?.campaign?.id ?? null,
        roomId: bundle?.room?.id ?? null,
        physicalCode: bundle?.room?.physicalCode ?? null,
        subjectName: entry.subjectName ?? bundle?.campaign?.subjectName ?? null,
        stagedAt: entry.stagedAt ?? null,
        summary: JSON.stringify(summary),
        bundle: JSON.stringify(bundle ?? null),
      };
    });

  const accounts =
    safe.accounts && typeof safe.accounts === "object" && !Array.isArray(safe.accounts)
      ? safe.accounts
      : {};

  const LanCampaignKey = Object.entries(accounts.campaignKeys || {})
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([campaignId, payload]) => ({
      campaignId: String(campaignId),
      updatedAt: now,
      data: JSON.stringify(payload),
    }));

  const LanAccount = [];
  const miscAccounts = {};
  for (const [scope, bucket] of Object.entries(accounts)) {
    if (scope === "campaignKeys") continue;
    if (
      ACCOUNT_SCOPES.has(scope) &&
      bucket &&
      typeof bucket === "object" &&
      !Array.isArray(bucket)
    ) {
      for (const [accountKey, record] of Object.entries(bucket)) {
        LanAccount.push({
          id: accountRowId(scope, accountKey),
          scope,
          accountKey,
          code: record?.code ?? accountKey,
          bundleId: record?.bundleId ?? null,
          roomCode: record?.roomCode ?? null,
          campaignId: record?.campaignId ?? null,
          data: JSON.stringify(record),
        });
      }
    } else {
      miscAccounts[scope] = bucket;
    }
  }
  LanAccount.sort((a, b) => a.id.localeCompare(b.id));

  const LanArchive = (safe.archived || []).map((entry, idx) => {
    const seq = idx + 1;
    const firstExport = entry?.state?.exports?.[0];
    return {
      id: entry?.__archiveId || archiveRowId(entry, seq),
      seq,
      kind: entry?.kind === "CANCELED" ? "CANCELED" : "CLOSED",
      roomCode: String(entry?.roomCode || ""),
      bundleId: entry?.state?.bundle?.bundleId ?? null,
      campaignId: entry?.state?.bundle?.campaign?.id ?? null,
      physicalCode: entry?.state?.bundle?.room?.physicalCode ?? null,
      reason: String(entry?.reason || ""),
      at: String(entry?.at || now),
      exportId: firstExport?.exportId ?? null,
      internalOnly: Boolean(firstExport?.internalOnly),
      acknowledgedAt: entry?.state?.acknowledged?.at ?? null,
      data: JSON.stringify(entry),
    };
  });

  const preservedMeta = existingMetaRows.filter(
    (row) => ![ACCOUNTS_MISC_KEY, SCHEDULED_SESSIONS_KEY, CAMPAIGN_CANCELLATIONS_KEY].includes(row.key),
  );
  const LanRoomMeta = [
    ...preservedMeta,
    { key: ACCOUNTS_MISC_KEY, value: JSON.stringify(miscAccounts) },
    {
      key: SCHEDULED_SESSIONS_KEY,
      value: JSON.stringify(Array.isArray(safe.scheduledSessions) ? safe.scheduledSessions : []),
    },
    {
      key: CAMPAIGN_CANCELLATIONS_KEY,
      value: JSON.stringify(Array.isArray(safe.campaignCancellations) ? safe.campaignCancellations : []),
    },
  ].sort((a, b) => a.key.localeCompare(b.key));

  return {
    LanRoom,
    LanPendingPackage,
    LanCampaignKey,
    LanAccount,
    LanArchive,
    LanRoomMeta,
  };
}

export function decodeMultiRoomData(rows) {
  if (!hasNormalizedRows(rows)) {
    return unpackLegacyMeta(rows?.AppMeta || []);
  }

  const rooms = {};
  for (const row of [...(rows.LanRoom || [])].sort((a, b) =>
    String(a.code).localeCompare(String(b.code)),
  )) {
    rooms[String(row.code).toUpperCase()] = JSON.parse(row.data);
  }

  const pendingPackages = (rows.LanPendingPackage || []).map((row) => ({
    ...JSON.parse(row.summary),
    bundleId: row.bundleId,
    bundle: JSON.parse(row.bundle),
  }));

  const accounts = {};
  const miscRow = (rows.LanRoomMeta || []).find(
    (row) => row.key === ACCOUNTS_MISC_KEY,
  );
  const scheduledRow = (rows.LanRoomMeta || []).find(
    (row) => row.key === SCHEDULED_SESSIONS_KEY,
  );
  const cancellationsRow = (rows.LanRoomMeta || []).find(
    (row) => row.key === CAMPAIGN_CANCELLATIONS_KEY,
  );
  let scheduledSessions = [];
  let campaignCancellations = [];
  if (cancellationsRow?.value) {
    const parsed = JSON.parse(cancellationsRow.value);
    if (!Array.isArray(parsed)) throw Error("LAN campaign cancellations metadata is invalid");
    campaignCancellations = parsed;
  }
  if (scheduledRow?.value) {
    const parsedScheduled = JSON.parse(scheduledRow.value);
    if (!Array.isArray(parsedScheduled)) {
      throw Error("LAN scheduled sessions metadata is invalid");
    }
    scheduledSessions = parsedScheduled;
  }
  if (miscRow?.value) {
    const parsedMisc = JSON.parse(miscRow.value);
    if (parsedMisc && typeof parsedMisc === "object" && !Array.isArray(parsedMisc)) {
      Object.assign(accounts, parsedMisc);
    }
  }

  const campaignKeys = {};
  for (const row of rows.LanCampaignKey || []) {
    campaignKeys[row.campaignId] = JSON.parse(row.data);
  }
  if (Object.keys(campaignKeys).length > 0) {
    accounts.campaignKeys = campaignKeys;
  }

  for (const row of rows.LanAccount || []) {
    if (!accounts[row.scope] || typeof accounts[row.scope] !== "object") {
      accounts[row.scope] = {};
    }
    accounts[row.scope][row.accountKey] = JSON.parse(row.data);
  }

  const archived = [...(rows.LanArchive || [])]
    .sort((a, b) => {
      const diff = Number(a.seq || 0) - Number(b.seq || 0);
      if (diff !== 0) return diff;
      return String(a.at).localeCompare(String(b.at));
    })
    .map((row) => JSON.parse(row.data));

  return {
    rooms,
    archived,
    accounts,
    pendingPackages,
    scheduledSessions,
    campaignCancellations,
  };
}
