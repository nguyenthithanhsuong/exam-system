import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import {
  lanRouteForPath,
  pathForLanRole,
  lanViewForRole,
  verifiedLanActor,
  lanRoleBadge,
} from "../ui/page-routes.js";
const html = readFileSync(
  new URL("../tests/fixtures/ui-baseline/thi.html", import.meta.url),
  "utf8",
);
const source = readFileSync(
  new URL("../frontend/runtime/lan-controller.js", import.meta.url),
  "utf8",
);
const portal = readFileSync(
  new URL("../frontend/components/parity/LanPortal.tsx", import.meta.url),
  "utf8",
);
for (const [role, path, view] of [
  ["ADMIN", "/admin", "system-admin"],
  ["CHAIR", "/chutich", "chair"],
  ["PROCTOR", "/m1/giamthi", "proctor-login"],
  ["STUDENT", "/m1/sinhvien", "student-login"],
]) {
  test(`LAN UI has ${role} entry and canonical route`, () => {
    assert.equal(pathForLanRole(role, "M1"), path);
    assert.equal(lanRouteForPath(path).view, view);
    assert.equal(
      lanRouteForPath(path).roomCode,
      ["PROCTOR", "STUDENT"].includes(role) ? "M1" : null,
    );
    assert(html.includes(`value="${role}"`));
    assert(source.includes(`"${role}"`));
  });
}
test("LAN lobby exposes room cards and role entry; invalid nested paths are not login routes", () => {
  assert.equal(lanRouteForPath("/").view, "lobby");
  assert.equal(lanRouteForPath("/login").view, "global-login");
  assert.equal(lanRouteForPath("/m5").roomCode, "M5");
  assert.equal(lanRouteForPath("/unknown-route/invalid"), null);
  for (const id of [
    "public-room-list",
    "entry-room-roles",
    "entry-global-roles",
    "room-login",
    "room-login-code",
    "room-login-pin",
    "switch-role",
  ])
    assert(html.includes(`id="${id}"`));
  assert(source.includes('fetch("/api/public/rooms")'));
});

test("Student and proctor room-role back button returns to the public room list", () => {
  const navigation = source.slice(
    source.indexOf('el("lan-entry").addEventListener("click"'),
    source.indexOf('el("room-login")\n  .querySelector', source.indexOf('el("lan-entry").addEventListener("click"')),
  );
  assert.match(navigation, /action === "back-room" \|\| action === "back-lobby"\) path = "\/"/);
  assert.doesNotMatch(navigation, /back-room.*route\?\.roomCode/s);
  assert.match(navigation, /writePortalPath\("thi", path\)/);
  assert.match(navigation, /configureLanEntry\(\)/);
});

test("Admin workspace is technical only; no legacy import or result controls", () => {
  const admin = html.match(
    /<section class="hidden" data-page="admin">[\s\S]*?<\/section>/,
  )[0];
  assert.match(admin, /accept="\.key"/);
  assert.match(admin, /id="register-campaign-key"/);
  for (const id of [
    "package-file",
    "import-package",
    "export-result",
    "close-package",
    "legacy-import-controls",
  ])
    assert(!html.includes(`id="${id}"`));
  for (const v of ["admin", "admin-devices", "admin-notices"])
    assert.equal(lanViewForRole(v, "admin"), v);
  for (const v of [
    "monitor",
    "results",
    "incidents",
    "timeline",
    "incident-actions",
  ])
    assert.equal(lanViewForRole(v, "admin"), "admin");
  assert.equal(lanViewForRole("admin-devices", "chair"), "monitor");
  const nav = source.slice(
    source.indexOf("function renderNavigation()"),
    source.indexOf("function refreshLanView()"),
  );
  const adminNav = nav.slice(
    nav.indexOf('activeRole === "admin"'),
    nav.indexOf(': activeRole === "proctor"'),
  );
  assert.match(adminNav, /admin-devices/);
  assert.match(adminNav, /admin-notices/);
  assert.doesNotMatch(adminNav, /"monitor"|"results"|"incidents"|"timeline"/);
});
test("Khảo thí downloads .key ciphertext envelope; LAN accepts .key and server still authenticates envelope", () => {
  const office = readFileSync(
    new URL("../frontend/runtime/office-controller.js", import.meta.url),
    "utf8",
  );
  assert.match(office, /\.key`,\s*r\.envelope,\s*"application\/octet-stream"/);
  assert.doesNotMatch(office, /\.examkey\.json/);
  assert.match(source, /endsWith\("\.key"\)/);
  const runtime = readFileSync(
    new URL("../thi/postgres-runtime.mjs", import.meta.url),
    "utf8",
  );
  assert.match(runtime, /validateCampaignKey\(\s*unseal\("exam-campaign-key"/);
});
test("Prisma Studio commands keep ports and disable browser auto-open", () => {
  const p = JSON.parse(
    readFileSync(new URL("../postgres/package.json", import.meta.url), "utf8"),
  );
  assert.match(p.scripts["studio:khao-thi"], /--port 5555 --browser none$/);
  assert.match(p.scripts["studio:thi"], /--port 5556 --browser none$/);
});

test("role badge uses verified server identity; mismatched cached role or code cannot restore", () => {
  const prior = { role: "ADMIN", code: "ADMIN", token: "fixture" };
  assert.equal(
    verifiedLanActor(prior, { role: "ADMIN", code: "ADMIN" }).role,
    "ADMIN",
  );
  assert.throws(
    () => verifiedLanActor(prior, { role: "CHAIR", code: "ADMIN" }),
    /không khớp/,
  );
  assert.throws(
    () => verifiedLanActor(prior, { role: "ADMIN", code: "OTHER" }),
    /không khớp/,
  );
  for (const [role, label] of Object.entries({
    ADMIN: "Admin",
    CHAIR: "Chủ tịch",
    PROCTOR: "Giám thị",
    STUDENT: "Sinh viên",
  }))
    assert.equal(lanRoleBadge(role), label);
  assert.equal(lanRoleBadge("UNKNOWN"), "");
  assert.match(html, /id="active-role-badge"/);
  const restore = source.slice(
    source.indexOf("async function restoreLanSession()"),
    source.indexOf("function configureLanEntry()"),
  );
  assert(
    restore.indexOf('await api("/me"') <
      restore.indexOf("enterAuthenticatedRole(verified)"),
  );
  assert.doesNotMatch(restore, /enterAuthenticatedRole\(prior\)/);
  assert.match(source, /lanRoleBadge\(result\.role\)/);
  assert.match(source, /active-role-badge"\)\.classList\.add\("hidden"\)/);
});
test("runtime health exposes revision and LAN is initialized through the Next bundle", () => {
  const dispatch = readFileSync(
    new URL("../postgres/dispatch-service.ts", import.meta.url),
    "utf8",
  );
  assert.match(dispatch, /sourceRevision:\s*"FINAL-QA-08"/);
  const bridge = readFileSync(new URL("../frontend/components/parity/usePortalRuntime.ts", import.meta.url), "utf8");
  assert.match(bridge, /import\("\.\.\/\.\.\/runtime\/lan-controller\.js"\)/);
  assert.match(source, /from "\.\.\/\.\.\/ui\/page-routes\.js"/);
  assert.doesNotMatch(bridge, /script\.src|\/app\.js/);
});

test("Chair pending packages and closed results keep required DOM selectors and grouping helpers", () => {
  for (const selector of [
    "chair-package-file",
    "chair-import",
    "chair-pending-packages",
    "data-assign-pending",
    "data-pending-room",
    "data-quick-assign-subject",
    "lan-subject-footer",
    "data-chair-room",
    "data-export-archived",
    "chair-receipt",
    "chair-receipt-send",
  ]) {
    assert.ok(source.includes(selector), `Missing Chair selector: ${selector}`);
  }
  const helperSource = source
    .slice(
      source.indexOf("const viNatural ="),
      source.indexOf("export function initializeLanController()"),
    )
    .replace(/^export /gm, "");
  const { groupLanPackages, groupLanResults, planQuickSubjectAssignment } = runInNewContext(
    `${helperSource}\n({ groupLanPackages, groupLanResults, planQuickSubjectAssignment });`,
  );
  const fixture = [
    { bundleId: "b1", campaignId: "c1", campaignCode: "GK-HK1-2026", campaignName: "Kỳ thi Giữa kỳ Học kỳ 1 2026", subjectId: "s-ltp", subjectName: "Kỹ thuật lập trình", plannedStart: "2026-12-26T08:00:00+07:00", paperTitle: "Đề LTP", physicalCode: "LAB101", studentCount: 50 },
    { bundleId: "b2", campaignId: "c1", campaignCode: "GK-HK1-2026", campaignName: "Kỳ thi Giữa kỳ Học kỳ 1 2026", subjectId: "s-csdl", subjectName: "Cơ sở dữ liệu", plannedStart: "2026-12-25T08:00:00+07:00", paperTitle: "Đề CSDL", physicalCode: "LAB101", studentCount: 50 },
    { bundleId: "b3", campaignId: "c1", campaignCode: "GK-HK1-2026", campaignName: "Kỳ thi Giữa kỳ Học kỳ 1 2026", subjectId: "s-ltp", subjectName: "Kỹ thuật lập trình", plannedStart: "2026-12-26T08:00:00+07:00", paperTitle: "Đề LTP", physicalCode: "LAB102", studentCount: 50 },
    { bundleId: "b4", campaignId: "c1", campaignCode: "GK-HK1-2026", campaignName: "Kỳ thi Giữa kỳ Học kỳ 1 2026", subjectId: "s-csdl", subjectName: "Cơ sở dữ liệu", plannedStart: "2026-12-25T08:00:00+07:00", paperTitle: "Đề CSDL", physicalCode: "LAB102", studentCount: 50 },
    { bundleId: "b5", campaignId: "c1", campaignCode: "GK-HK1-2026", campaignName: "Kỳ thi Giữa kỳ Học kỳ 1 2026", subjectId: "s-ltp", subjectName: "Kỹ thuật lập trình", plannedStart: "2026-12-26T08:00:00+07:00", paperTitle: "Đề LTP", physicalCode: "LAB103", studentCount: 50 },
    { bundleId: "b6", campaignId: "c1", campaignCode: "GK-HK1-2026", campaignName: "Kỳ thi Giữa kỳ Học kỳ 1 2026", subjectId: "s-csdl", subjectName: "Cơ sở dữ liệu", plannedStart: "2026-12-25T08:00:00+07:00", paperTitle: "Đề CSDL", physicalCode: "LAB103", studentCount: 50 },
    { bundleId: "b7", campaignId: "c1", campaignCode: "GK-HK1-2026", campaignName: "Kỳ thi Giữa kỳ Học kỳ 1 2026", subjectId: "s-csdl", subjectName: "Cơ sở dữ liệu", plannedStart: "2026-12-25T08:00:00+07:00", paperTitle: "Đề CSDL", physicalCode: "LAB104", studentCount: 50 },
    { bundleId: "b8", campaignId: "c1", campaignCode: "GK-HK1-2026", campaignName: "Kỳ thi Giữa kỳ Học kỳ 1 2026", subjectId: "s-ltp", subjectName: "Kỹ thuật lập trình", plannedStart: "2026-12-26T08:00:00+07:00", paperTitle: "Đề LTP", physicalCode: "LAB104", studentCount: 50 },
    { bundleId: "b9", campaignId: "c1", campaignCode: "GK-HK1-2026", campaignName: "Kỳ thi Giữa kỳ Học kỳ 1 2026", subjectId: "s-ltp", subjectName: "Kỹ thuật lập trình", plannedStart: "2026-12-26T08:00:00+07:00", paperTitle: "Đề LTP", physicalCode: "LAB105", studentCount: 50 },
    { bundleId: "b10", campaignId: "c1", campaignCode: "GK-HK1-2026", campaignName: "Kỳ thi Giữa kỳ Học kỳ 1 2026", subjectId: "s-csdl", subjectName: "Cơ sở dữ liệu", plannedStart: "2026-12-25T08:00:00+07:00", paperTitle: "Đề CSDL", physicalCode: "LAB105", studentCount: 50 },
  ];
  const grouped = groupLanPackages(fixture);
  assert.equal(grouped.length, 1);
  assert.equal(grouped[0].campaignCode, "GK-HK1-2026");
  assert.equal(grouped[0].packageCount, 10);
  assert.equal(grouped[0].studentCount, 500);
  assert.deepEqual(
    [...grouped[0].subjects.map((s) => s.subjectName)],
    ["Cơ sở dữ liệu", "Kỹ thuật lập trình"],
  );
  for (const subject of grouped[0].subjects) {
    assert.deepEqual(
      [...subject.items.map((item) => item.physicalCode)],
      ["LAB101", "LAB102", "LAB103", "LAB104", "LAB105"],
    );
  }

  // Schedule mode puts earlier plannedStart before alphabetical order.
  const naturalFixture = [
    { bundleId: "n1", campaignId: "c1", campaignCode: "GK", campaignName: "Test", subjectId: "s-a", subjectName: "An toàn", plannedStart: "2026-12-29T08:00:00+07:00", paperTitle: "Đề A", physicalCode: "LAB110", studentCount: 20 },
    { bundleId: "n2", campaignId: "c1", campaignCode: "GK", campaignName: "Test", subjectId: "s-a", subjectName: "An toàn", plannedStart: "2026-12-29T08:00:00+07:00", paperTitle: "Đề A", physicalCode: "LAB2", studentCount: 20 },
    { bundleId: "n3", campaignId: "c1", campaignCode: "GK", campaignName: "Test", subjectId: "s-z", subjectName: "Xác suất", plannedStart: "2026-12-20T08:00:00+07:00", paperTitle: "Đề Z", physicalCode: "LAB101", studentCount: 20 },
  ];
  assert.deepEqual(
    [...groupLanPackages(naturalFixture, { sortMode: "schedule" })[0].subjects.map((s) => s.subjectName)],
    ["Xác suất", "An toàn"],
  );
  const bySubject = groupLanPackages(naturalFixture, { sortMode: "subject" })[0].subjects;
  assert.deepEqual([...bySubject.map((s) => s.subjectName)], ["An toàn", "Xác suất"]);
  assert.deepEqual([...bySubject[0].items.map((i) => i.physicalCode)], ["LAB2", "LAB110"]);

  const groupedResults = groupLanResults([
    { bundleId: "r1", subjectName: "Kỹ thuật lập trình", physicalCode: "LAB110", ready: true, acknowledged: false },
    { bundleId: "r2", subjectName: "Cơ sở dữ liệu", physicalCode: "LAB102", ready: true, acknowledged: true },
    { bundleId: "r3", subjectName: "Kỹ thuật lập trình", physicalCode: "LAB2", ready: true, acknowledged: true },
  ]);
  assert.deepEqual([...groupedResults.map((g) => g.subjectName)], ["Cơ sở dữ liệu", "Kỹ thuật lập trình"]);
  assert.deepEqual([...groupedResults[1].items.map((i) => i.physicalCode)], ["LAB2", "LAB110"]);
  assert.equal(groupedResults[1].acknowledgedCount, 1);
  assert.equal(groupedResults[1].readyCount, 2);

  // Quick subject assignment planning (auto, selected, duplicate, no rooms)
  const items5 = [
    { bundleId: "b1", physicalCode: "LAB101", paperTitle: "Đề 1" },
    { bundleId: "b2", physicalCode: "LAB102", paperTitle: "Đề 2" },
    { bundleId: "b3", physicalCode: "LAB103", paperTitle: "Đề 3" },
    { bundleId: "b4", physicalCode: "LAB104", paperTitle: "Đề 4" },
    { bundleId: "b5", physicalCode: "LAB105", paperTitle: "Đề 5" },
  ];
  const rooms3 = [{ code: "M1" }, { code: "M2" }, { code: "M3" }];
  const autoPlan = planQuickSubjectAssignment(items5, rooms3, new Map());
  assert.equal(autoPlan.mode, "auto");
  assert.equal(autoPlan.remaining, 2);
  assert.deepEqual(
    [...autoPlan.pairs.map((p) => `${p.physicalCode}->${p.roomCode}`)],
    ["LAB101->M1", "LAB102->M2", "LAB103->M3"],
  );

  const selectedPlan = planQuickSubjectAssignment(
    items5,
    [{ code: "M1" }, { code: "M2" }, { code: "M3" }, { code: "M4" }],
    new Map([["b2", "M4"], ["b5", "M2"]]),
  );
  assert.equal(selectedPlan.mode, "selected");
  assert.equal(selectedPlan.remaining, 3);
  assert.deepEqual(
    [...selectedPlan.pairs.map((p) => `${p.physicalCode}->${p.roomCode}`)],
    ["LAB102->M4", "LAB105->M2"],
  );

  assert.throws(
    () =>
      planQuickSubjectAssignment(
        items5,
        rooms3,
        new Map([["b1", "M1"], ["b2", "M1"]]),
      ),
    /Trùng phòng LAN/,
  );
  assert.throws(
    () => planQuickSubjectAssignment(items5, [], new Map()),
    /Không còn phòng LAN trống/,
  );

  const sequentialItems = [
    { bundleId: "s1", physicalCode: "LAB101", plannedStart: "2026-12-26T09:30:00+07:00", durationMinutes: 60 },
    { bundleId: "s2", physicalCode: "LAB101", plannedStart: "2026-12-26T10:30:00+07:00", durationMinutes: 60 },
  ];
  const mappedRooms = [{
    code: "M1", physicalCode: "LAB101", active: true,
    plannedStart: "2026-12-26T08:00:00+07:00", durationMinutes: 90,
    nextSessions: [],
  }];
  const sequentialPlan = planQuickSubjectAssignment(sequentialItems, mappedRooms, new Map());
  assert.deepEqual([...sequentialPlan.pairs.map((pair) => pair.roomCode)], ["M1", "M1"]);
  assert.throws(
    () => planQuickSubjectAssignment([
      ...sequentialItems.slice(0, 1),
      { ...sequentialItems[1], plannedStart: "2026-12-26T10:00:00+07:00" },
    ], mappedRooms, new Map()),
    /trùng giờ/,
  );
  assert.throws(
    () => planQuickSubjectAssignment([
      { ...sequentialItems[0], plannedStart: "2026-12-26T09:00:00+07:00" },
    ], mappedRooms, new Map()),
    /trùng giờ/,
  );
});

test("room opening is manual and limited to Admin or the primary proctor", () => {
  const runtime = readFileSync(
    new URL("../thi/postgres-runtime.mjs", import.meta.url),
    "utf8",
  );
  assert.match(runtime, /path === "\/api\/room\/start"[\s\S]*?asRoomStaff\(req, \["ADMIN", "PROCTOR"\]\)/);
  assert.match(runtime, /primaryProctorCode: b\.proctors\[0\]\?\.code/);
  assert.match(runtime, /Chỉ giám thị chính được mở phòng thi/);
  assert.match(source, /primaryProctorCode === users\.proctor\?\.code/);
});

test("Persistent PIN endpoints and lecturer room opening are granted by backend role policy", () => {
  const policy = readFileSync(new URL("../thi/role-policy.mjs", import.meta.url), "utf8");
  assert.ok(policy.includes("admin/role-credentials"));
  assert.ok(policy.includes("chair/role-credentials"));
  assert.ok(policy.includes("POST /api/room/start"));
  assert.ok(policy.includes('role === "PROCTOR"'));
  const runtime = readFileSync(new URL("../thi/postgres-runtime.mjs", import.meta.url), "utf8");
  assert.ok(runtime.includes('path === "/api/admin/role-credentials"'));
  assert.ok(runtime.includes('path === "/api/chair/role-credentials"'));
  assert.match(runtime, /path === "\/api\/room\/start"[\s\S]*?asRoomStaff\(req, \["ADMIN", "PROCTOR"\]\)/);
});

test("Admin and Chair screens expose persistent PIN panels and manual refresh controls", () => {
  assert.match(portal, /id=\{\"refresh-chair-pins\"\}/);
  assert.match(portal, /id=\{\"download-chair-pins\"\}/);
  assert.match(portal, /id=\{\"issued-role-credentials\"\}/);
  assert.match(portal, /Các kỳ thi đã đăng ký/);
  assert.match(portal, /id=\{\"refresh-proctor-pins\"\}/);
  assert.match(portal, /id=\{\"download-proctor-pins\"\}/);
  assert.match(portal, /id=\{\"chair-proctor-credentials\"\}/);
  assert.match(portal, /className=\{\"lan-credential-panel hidden\"\} id=\{\"chair-proctor-credentials-panel\"\}/);
  assert.match(portal, /PIN giám thị đã cấp cho kỳ thi này/);
  assert.match(source, /api\(\"\/chair\/role-credentials\", \"GET\", undefined, adminToken\(\)\)/);
  assert.match(source, /refresh-chair-pins.*refreshRoleCredentials/s);
  assert.match(source, /refresh-proctor-pins.*refreshRoleCredentials/s);
  assert.match(source, /role !== \"chair\"/);
  assert.match(source, /download-chair-pins.*downloadRoleCredentials/);
  assert.match(source, /download-proctor-pins.*downloadRoleCredentials/);
  assert.match(source, /text\/csv;charset=utf-8/);
});

test("Primary proctor sees the room-opening button only after the room identity is loaded", () => {
  const render = source.slice(
    source.indexOf("function renderRoom(r, id)"),
    source.indexOf("function setMonitorChrome"),
  );
  const refresh = source.slice(
    source.indexOf("async function refreshRoom"),
    source.indexOf("function recordNavigation"),
  );
  assert.match(portal, /id=\{\"room-start\"\}[\s\S]*?Mở phòng thi/);
  assert.match(render, /r\.primaryProctorCode === users\.proctor\?\.code/);
  assert.match(render, /startButton\.classList\.toggle\(\"hidden\", !canOpenRoom \|\| r.archived\)/);
  assert.match(refresh, /Visibility is decided after \/room returns the authoritative primary-proctor identity/);
  assert.doesNotMatch(refresh, /latestMonitor\?\.primaryProctorCode !== users\.proctor\?\.code/);
});

test("Chair can always retrieve campaign proctor PINs and Admin can always retrieve chair PINs", () => {
  const runtime = readFileSync(
    new URL("../thi/postgres-runtime.mjs", import.meta.url),
    "utf8",
  );
  assert.match(runtime, /GET" && path === "\/api\/admin\/role-credentials"[\s\S]*?asRoomStaff\(req, \["ADMIN"\]\)/);
  assert.match(runtime, /GET" && path === "\/api\/chair\/role-credentials"[\s\S]*?asRoomStaff\(req, \["CHAIR"\]\)/);
  assert.match(runtime, /filter\(\(account\) => account\.campaignId === actor\.campaignId\)/);
  assert.match(runtime, /unseal\("lan-role-pin", account\.pinVault\)\.pin/);
  assert.match(source, /async function refreshRoleCredentials\(\)/);
  assert.match(source, /PIN Chủ tịch · Tất cả kỳ thi/);
  assert.match(source, /PIN giám thị · Kỳ thi của Chủ tịch/);
  assert.match(source, /if \(role === "admin" \|\| role === "chair"\) void on\(refreshRoleCredentials\)/);
});


test("proctor dashboard and chair PIN list identify primary and secondary duties", async () => {
  const runtime = readFileSync(new URL("../thi/postgres-runtime.mjs", import.meta.url), "utf8");
  const controller = readFileSync(new URL("../frontend/runtime/lan-controller.js", import.meta.url), "utf8");
  assert.match(runtime, /proctorRole: actor\?\.role === "PROCTOR"[\s\S]*?"PRIMARY"[\s\S]*?"SECONDARY"/);
  assert.match(runtime, /role = index === 0 \? "PRIMARY" : "SECONDARY"/);
  assert.match(runtime, /roomStore\.proctorAssignments\(actor\.campaignId\)/);
  assert.match(controller, /Giám thị chính · Có quyền mở phòng/);
  assert.match(controller, /Giám thị phụ · Không có quyền mở phòng/);
  assert.match(controller, /a\.role==="PRIMARY"\?"Giám thị chính":"Giám thị phụ"/);
  assert.match(controller, /proctor-primary-badge/);
});

test("all-terminal student roster triggers automatic session completion and queue promotion", async () => {
  const runtime = readFileSync(new URL("../thi/postgres-runtime.mjs", import.meta.url), "utf8");
  assert.match(runtime, /const closed = await autoCloseCompletedSession\(\)/);
  assert.match(runtime, /sessionCompletion\(bundle, \(code\) => currentStatus\(code\)\)/);
  assert.match(runtime, /RESULT_FINALIZED_INTERNAL/);
  assert.match(runtime, /roomStore\.closeBundle\([\s\S]*?CLOSE_\$\{roomCode\}/);
  assert.match(runtime, /registry\.revokeWhere\([\s\S]*?bundleId,[\s\S]*?STUDENT[\s\S]*?PROCTOR/);
  assert.match(runtime, /if \(roomStore\.isArchived \|\| state\.operatorClosureRequired\) return false/);
  const autoClose=runtime.slice(runtime.indexOf("async function autoCloseCompletedSession"),runtime.indexOf("autoClosingBundles.delete(bundleId)"));
  assert.doesNotMatch(autoClose,/registry\.revokeWhere/);
  assert.match(runtime, /state\.operatorClosureRequired = true;[\s\S]*?await persist\(\);/);
});
