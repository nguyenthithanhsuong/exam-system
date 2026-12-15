// Deny by default, including unknown HTTP methods. Room scope is also checked
// by asRoomStaff/asUser; session-bound requests select the room by bundleId.
const set = (method, paths) => paths.split(' ').map(p => `${method} /api/${p}`);
const admin = new Set([
  ...set('GET', 'admin/devices admin/system-incidents'),
  ...set('POST', 'admin/register-campaign'),
]);
const staffRead = new Set(set('GET', 'room admin/status admin/package-details admin/incidents'));
const chair = new Set([
  ...staffRead, ...set('GET', 'admin/audit'),
  ...set('POST', 'room/start incidents/status admin/release-student-login admin/incident admin/extend-room admin/force-stop admin/close admin/extend admin/export-results admin/export-results-xlsx admin/receipt admin/receipt-xlsx staff/notify-device'),
]);
const student = new Set([
  ...set('GET', 'student/entry student/attempt student/incidents'),
  ...set('POST', 'student/heartbeat student/incidents student/answer student/mark student/navigate student/submit'),
]);
export function lanRouteAllowed({role, method, path, campaignId, roomCampaignId}) {
  const route = `${method} ${path}`;
  if (set('POST', 'auth auth/refresh auth/logout').includes(route)) return true;
  if (route === 'GET /api/me') return !!role;
  if (role === 'ADMIN') return admin.has(route);
  if (role === 'STUDENT') return student.has(route);
  const incident = method === 'GET' && /^\/api\/incidents\/[^/]+$/.test(path);
  if (role === 'PROCTOR') return staffRead.has(route) || incident || ['POST /api/admin/incident','POST /api/staff/notify-device'].includes(route);
  if (role === 'CHAIR') {
    if (path.startsWith('/api/chair/') && new Set([...set('GET','chair/overview chair/results'),...set('POST','chair/assign-package chair/package-batch-preview chair/import-batch chair/export-result chair/receipt')]).has(route)) return !!campaignId;
    return !!campaignId && campaignId === roomCampaignId && (chair.has(route) || incident);
  }
  return false;
}
