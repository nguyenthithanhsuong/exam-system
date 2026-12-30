const set = (method, paths) =>
  paths.split(" ").map((p) => `${method} /api/${p}`);

// Technical administrator operations. The account is global, but only these
// explicit routes expose system-wide data or mutate campaign registration.
const admin = new Set([
  ...set("GET", "admin/devices admin/system-incidents admin/role-credentials"),
  ...set("POST", "admin/register-campaign room/start"),
]);

// Room-scoped read operations shared by the chair and proctor. The chair's
// campaign/room ownership is checked below; a proctor is additionally bound
// to the assigned bundle in asRoomStaff().
const staffRead = new Set(
  set("GET", "room admin/status admin/package-details admin/incidents"),
);

const chair = new Set([
  ...staffRead,
  ...set("GET", "admin/audit"),
  ...set(
    "POST",
    "incidents/status admin/release-student-login admin/incident admin/extend-room admin/force-stop admin/close admin/extend admin/export-results admin/export-results-xlsx admin/receipt admin/receipt-xlsx staff/notify-device",
  ),
]);

const student = new Set([
  ...set("GET", "student/entry student/attempt student/incidents"),
  ...set(
    "POST",
    "student/heartbeat student/incidents student/answer student/mark student/navigate student/submit",
  ),
]);

const chairGlobal = new Set([
  ...set("GET", "chair/overview chair/results chair/role-credentials"),
  ...set(
    "POST",
    "chair/assign-package chair/package-batch-preview chair/import-batch chair/export-result chair/results.zip chair/receipt chair/receipt-batch chair/cancel-campaign chair/close-campaign",
  ),
]);

export function lanRouteAllowed({
  role,
  method,
  path,
  campaignId,
  roomCampaignId,
}) {
  const route = `${method} ${path}`;
  if (set("POST", "auth auth/refresh auth/logout").includes(route)) return true;
  if (route === "GET /api/me") return !!role;
  if (role === "ADMIN") return admin.has(route);
  if (role === "STUDENT") return student.has(route);

  const incident = method === "GET" && /^\/api\/incidents\/[^/]+$/.test(path);
  if (role === "PROCTOR") {
    return (
      staffRead.has(route) ||
      incident ||
      [
        "POST /api/room/start",
        "POST /api/admin/incident",
        "POST /api/staff/notify-device",
      ].includes(route)
    );
  }

  if (role === "CHAIR") {
    if (chairGlobal.has(route)) return !!campaignId;
    return (
      !!campaignId &&
      campaignId === roomCampaignId &&
      (chair.has(route) || incident)
    );
  }
  return false;
}
