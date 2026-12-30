// Route inventory for legacy-contract migration; raw bodies and response payloads remain legacy.
const map = (method, paths) =>
  paths
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((path) => ({ method, path: "/api/" + path }));
export const routes = {
  "khao-thi": [
    ...map(
      "GET",
      `health state ui-drafts questions/template.docx questions/export.docx papers/:id.docx questions/template.xlsx questions/export.xlsx matrices/template.xlsx matrices/export.xlsx students/template.xlsx proctors/template.xlsx questions/import/draft subjects/template.xlsx subjects/export.xlsx export/:campaignId/:roomId/preview matrices matrices/:id demo/cleanup/preview summary campaigns/:id/roster campaigns/:id/public-roster.docx reports/:id/public.docx campaigns/:id/public-roster.xlsx reports/:id/public.xlsx campaigns/:id/roster.xlsx reports/:id.xlsx reports/student-search reports/:id reports/:id/rooms/:roomId/students/:studentCode reports/:id/score-versions.xlsx incidents/:id/attachment results/receipt/:id`,
    ),
    ...map(
      "POST",
      `questions/export.xlsx questions/export.docx auth/login auth/refresh auth/logout secure/exchange.xlsx secure/exchange/decode campaigns/:campaignId/handoff-key campaigns/:campaignId/export.zip campaigns/:campaignId/receipts.zip campaigns/:campaignId/pins.zip campaigns/:campaignId/rooms/:roomId/pins.xlsx credentials/export.xlsx questions/import/batch questions/import/word questions/import/excel matrices/import/excel excel/import/batch roster/import/excel questions/import/draft/commit subjects/import/preview subjects/import/apply demo/seed demo/cleanup subjects matrices matrices/:id/clone matrices/:id/archive questions questions/import campaigns campaigns/:id/rooms/reset campaigns/:id/archive papers/preview papers papers/:id/lock campaigns/:campaignId/rooms/:roomId/lock campaigns/:campaignId/subjects/:subjectId/rooms/lock campaigns/:campaignId/students/:studentId/reissue-pin campaigns/:id/students campaigns/:id/proctors campaigns/:id/rooms/auto export/:campaignId/:roomId results/import/preview results/import results/receipt/recover reports/:id/rooms/:roomId/students/:studentCode/score-versions`,
    ),
    ...map("PUT", `ui-drafts questions/import/draft`),
    ...map(
      "PATCH",
      `campaigns/:campaignId/rooms/:roomId questions/:id subjects/:id matrices/:id campaigns/:id papers/:id`,
    ),
    ...map("DELETE", `ui-drafts questions/import/draft questions/:id`),
  ],
  thi: [
    ...map(
      "GET",
      `health public/rooms chair/overview chair/role-credentials admin/role-credentials admin/devices admin/system-incidents admin/pending-packages chair/results me room admin/package-details admin/audit student/entry student/attempt student/incidents admin/incidents incidents/:id admin/status`,
    ),
    ...map(
      "POST",
      `auth auth/refresh auth/logout admin/register-campaign chair/export-result chair/results.zip chair/receipt chair/receipt-batch chair/cancel-campaign chair/close-campaign chair/package-batch-preview chair/import-batch staff/notify-device admin/system-incident admin/package-preview admin/package-batch-preview admin/import-batch admin/assign-package chair/assign-package admin/release-student-login student/heartbeat student/incidents incidents/status admin/import admin/package-preview-xlsx admin/import-xlsx admin/export-results-xlsx admin/export-results admin/receipt-xlsx admin/receipt admin/cancel-package admin/activate-queued admin/remove-queued admin/purge room/start student/answer student/mark student/navigate student/submit admin/incident admin/extend-room admin/force-stop admin/close admin/extend`,
    ),
  ],
};
