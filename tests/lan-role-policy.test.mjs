import test from "node:test";
import assert from "node:assert/strict";
import { lanRouteAllowed } from "../thi/role-policy.mjs";
import { routes } from "../postgres/routes.mjs";
const check = (role, method, path, scope = "A") =>
  lanRouteAllowed({
    role,
    method,
    path,
    campaignId: "A",
    roomCampaignId: scope,
  });
const matrix = [
  ["GET", "/api/admin/devices", ["ADMIN"]],
  ["GET", "/api/admin/role-credentials", ["ADMIN"]],
  ["GET", "/api/chair/role-credentials", ["CHAIR"]],
  ["POST", "/api/admin/import-batch", []],
  ["POST", "/api/admin/register-campaign", ["ADMIN"]],
  ["POST", "/api/chair/import-batch", ["CHAIR"]],
  ["POST", "/api/chair/package-batch-preview", ["CHAIR"]],
  ["GET", "/api/chair/results", ["CHAIR"]],
  ["POST", "/api/chair/export-result", ["CHAIR"]],
  ["POST", "/api/chair/receipt", ["CHAIR"]],
  ["POST", "/api/chair/receipt-batch", ["CHAIR"]],
  ["POST", "/api/chair/results.zip", ["CHAIR"]],
  ["POST", "/api/chair/cancel-campaign", ["CHAIR"]],
  ["POST", "/api/staff/notify-device", ["CHAIR", "PROCTOR"]],
  ["GET", "/api/chair/overview", ["CHAIR"]],
  ["POST", "/api/chair/assign-package", ["CHAIR"]],
  ["GET", "/api/room", ["CHAIR", "PROCTOR"]],
  ["POST", "/api/room/start", ["ADMIN", "PROCTOR"]],
  ["POST", "/api/admin/incident", ["CHAIR", "PROCTOR"]],
  ["POST", "/api/incidents/status", ["CHAIR"]],
  ["GET", "/api/incidents/id", ["CHAIR", "PROCTOR"]],
  ["POST", "/api/admin/release-student-login", ["CHAIR"]],
  ["POST", "/api/admin/export-results", ["CHAIR"]],
  ["POST", "/api/student/answer", ["STUDENT"]],
  ["GET", "/api/student/attempt", ["STUDENT"]],
  ["POST", "/api/admin/assign-package", []],
  ["GET", "/api/admin/pending-packages", []],
  ["POST", "/api/admin/purge", []],
];
for (const [method, path, allowed] of matrix)
  for (const role of ["ADMIN", "CHAIR", "PROCTOR", "STUDENT", null])
    test(`${role}: ${method} ${path}`, () =>
      assert.equal(check(role, method, path), allowed.includes(role)));
test("chair cannot access other campaign or missing campaign", () => {
  for (const [m, p, a] of matrix)
    if (a.includes("CHAIR") && !p.startsWith("/api/chair/"))
      assert.equal(check("CHAIR", m, p, "B"), false);
  assert.equal(
    lanRouteAllowed({ role: "CHAIR", method: "GET", path: "/api/room" }),
    false,
  );
});
test("unknown routes/methods denied for every role", () => {
  for (const role of ["ADMIN", "CHAIR", "PROCTOR", "STUDENT"]) {
    assert.equal(check(role, "GET", "/api/unknown"), false);
    assert.equal(check(role, "DELETE", "/api/room"), false);
  }
});
test("all registered LAN operations covered by policy or explicitly retired/public", () => {
  const exceptions = new Set([
    "GET /api/health",
    "GET /api/public/rooms",
    "POST /api/admin/activate-queued",
    "POST /api/admin/remove-queued",
    ...[
      "system-incident",
      "package-preview",
      "package-batch-preview",
      "import-batch",
      "assign-package",
      "import",
      "package-preview-xlsx",
      "import-xlsx",
      "cancel-package",
      "purge",
    ].map((p) => "POST /api/admin/" + p),
    "GET /api/admin/pending-packages",
  ]);
  for (const { method, path } of routes.thi) {
    const p = path.replace(/:[^/]+/g, "test");
    assert(
      exceptions.has(`${method} ${path}`) ||
        ["ADMIN", "CHAIR", "PROCTOR", "STUDENT"].some((r) =>
          check(r, method, p),
        ),
      `${method} ${path}`,
    );
  }
});
