const bad = (message, status = 400) => {
  throw Object.assign(new Error(message), { status });
};
const str = (v) =>
  typeof v === "string" && v.trim().length > 0 && v.length <= 200;
export const physical = (v) =>
  String(v || "")
    .trim()
    .toUpperCase();
export function validateCampaignKey(key) {
  if (
    key?.version !== 1 ||
    !str(key.campaignId) ||
    ["__proto__", "constructor", "prototype"].includes(key.campaignId) ||
    !str(key.campaignCode) ||
    !str(key.campaignName) ||
    !Array.isArray(key.rooms) ||
    !key.rooms.length ||
    key.rooms.length > 1000
  )
    bad("Key kỳ thi thiếu danh sách ca thi");
  const ids = new Set();
  for (const r of key.rooms) {
    if (
      !str(r.roomId) ||
      !str(r.physicalCode) ||
      !str(r.subjectId) ||
      ids.has(r.roomId) ||
      !Number.isFinite(Date.parse(r.plannedStart)) ||
      !Number.isInteger(r.durationMinutes) ||
      r.durationMinutes < 1 ||
      r.durationMinutes > 1440
    )
      bad("Key có ca thi thiếu thông tin, trùng hoặc lịch không hợp lệ");
    ids.add(r.roomId);
  }
  const normalizedRooms = key.rooms
    .map((r) => ({
      roomId: r.roomId,
      physicalCode: physical(r.physicalCode),
      subjectId: r.subjectId,
      plannedStart: new Date(r.plannedStart).toISOString(),
      durationMinutes: r.durationMinutes,
    }))
    .sort((a, b) => a.roomId.localeCompare(b.roomId));
  const byPhysicalRoom = new Map();
  for (const room of normalizedRooms) {
    const start = Date.parse(room.plannedStart);
    const end = start + room.durationMinutes * 60_000;
    const prior = byPhysicalRoom.get(room.physicalCode) || [];
    const conflict = prior.find((slot) => start < slot.end && slot.start < end);
    if (conflict) {
      bad(`Key có lịch trùng giờ tại phòng ${room.physicalCode}`);
    }
    prior.push({ start, end });
    byPhysicalRoom.set(room.physicalCode, prior);
  }
  return {
    version: 1,
    campaignId: key.campaignId,
    campaignCode: key.campaignCode,
    campaignName: key.campaignName,
    rooms: normalizedRooms,
  };
}
export function assertPackageInKey(bundle, key) {
  if (!key || bundle.campaign?.id !== key.campaignId)
    bad("Gói thi không thuộc kỳ thi đã cấp key", 403);
  const r = key.rooms.find((r) => r.roomId === bundle.room?.id);
  if (
    !r ||
    r.physicalCode !== physical(bundle.room.physicalCode) ||
    r.subjectId !== bundle.campaign.subjectId ||
    Date.parse(r.plannedStart) !== Date.parse(bundle.campaign.plannedStart) ||
    r.durationMinutes !== bundle.campaign.durationMinutes
  )
    bad("Gói thi không khớp danh sách ca/lịch trong key kỳ thi", 409);
  return r;
}
export const isEquipmentNotice = (i) =>
  i?.category === "Thiết bị" &&
  i?.notifyAdmin === true &&
  ["CHAIR", "PROCTOR"].includes(i.reporterRole);
export const slotIdentity = (b) => `${b.campaign.id}\u0000${b.room.id}`;
export function assertUniquePackages(bundles, existing = []) {
  const ids = new Set(existing.map((b) => b.bundleId)),
    slots = new Set(existing.map(slotIdentity));
  for (const b of bundles) {
    if (ids.has(b.bundleId) || slots.has(slotIdentity(b)))
      bad("Gói thi hoặc ca thi đã được nhập/lưu trữ", 409);
    ids.add(b.bundleId);
    slots.add(slotIdentity(b));
  }
}
export function roomReleaseReady(
  physicalCode,
  keys,
  completed,
  pending = [],
  active = [],
) {
  const code = physical(physicalCode);
  if (!code) return false;
  const expected = keys.flatMap((k) =>
    k.rooms
      .filter((r) => physical(r.physicalCode) === code)
      .map((r) => `${k.campaignId}\u0000${r.roomId}`),
  );
  const done = new Set(completed.map(slotIdentity));
  return (
    expected.length > 0 &&
    expected.every((id) => done.has(id)) &&
    ![...pending, ...active].some(
      (b) =>
        physical(b.room?.physicalCode) === code && !done.has(slotIdentity(b)),
    )
  );
}
