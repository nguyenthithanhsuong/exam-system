import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { portalPath, writePortalPath, reactEntryForPath } from "../ui/page-routes.js";
const read = path => readFileSync(new URL("../"+path, import.meta.url), "utf8");
const values = (source, name, jsx=false) => [...source.matchAll(new RegExp("\\b"+name+"="+(jsx?'\\{"([^"]+)"\\}':'"([^"]+)"'),"g"))].map(m=>m[1]).sort();
for (const [app,name] of [["khao-thi","Office"],["thi","Lan"]]) {
  test(name+" React JSX preserves all original IDs, sections and menus",()=>{
    const before=read("tests/fixtures/ui-baseline/"+app+".html"), after=read("frontend/components/parity/"+name+"Portal.tsx");
    for(const k of ["id","data-page","data-view","data-entry-action"]) {
      const intentionalLanAdditions = app === "thi" && k === "id"
        ? new Set([
            "chair-proctor-credentials-panel",
            "chair-proctor-pins-toggle",
            "download-chair-pins",
            "download-proctor-pins",
            "refresh-chair-pins",
            "refresh-proctor-pins",
          ])
        : new Set();
      const afterValues = values(after,k,true);
      assert.deepEqual(
        [...intentionalLanAdditions].filter(id => !afterValues.includes(id)),
        [],
        "declared LAN UI additions are present",
      );
      assert.deepEqual(
        afterValues.filter(v => !intentionalLanAdditions.has(v)),
        values(before,k),
        k,
      );
    }
    assert.doesNotMatch(after,/dangerouslySetInnerHTML|<iframe/);
    assert.match(after,/usePortalRuntime\(/);
  });
}
test("React uses original CSS with no competing Tailwind reset",()=>{
  const layout=read("frontend/app/layout.tsx"), css=read("frontend/app/globals.css");
  assert.match(layout,/href="\/ui\/design-system.css"/);
  assert.match(layout,/href="\/styles.css"/);
  assert.doesNotMatch(layout,/uhs-shell|antialiased/);
  assert.doesNotMatch(css,/@import "tailwindcss";|preflight.css/);
});
test("logical navigation stays on one Next page and retains original role paths",()=>{
  const events=[];
  const history={pushState(_s,_t,p){events.push(p);},replaceState(_s,_t,p){events.push(p);}};
  assert.equal(portalPath("khao-thi",{pathname:"/office/",search:"?view=handoff"}),"/handoff");
  assert.equal(portalPath("thi",{pathname:"/student/",search:"?room=M2"}),"/m2/sinhvien");
  assert.equal(portalPath("thi",{pathname:"/admin/",search:"?route=%2F"}),"/");
  writePortalPath("khao-thi","/results","push",{pathname:"/office/",search:"?view=handoff"},history);
  writePortalPath("thi","/m2/giamthi","replace",{pathname:"/",search:""},history);
  writePortalPath("thi","/","replace",{pathname:"/",search:"?route=%2Fadmin"},history);
  writePortalPath("khao-thi","/results","push",{pathname:"/handoff",search:"?legacy=1"},history);
  assert.deepEqual(events,["/office/?view=results","/?route=%2Fm2%2Fgiamthi","/","/results?legacy=1"]);
  assert.equal(reactEntryForPath("thi","/docs"),null);
  assert.equal(reactEntryForPath("thi","/m2/giamthi"),"/?route=%2Fm2%2Fgiamthi");
});

test("office login and session restoration start only after controller initialization", () => {
  const source = read("frontend/runtime/office-controller.js");
  const fold = source.indexOf("const resultFolds = new Map();");
  const login = source.indexOf("const loginOffice =");
  const resultDialog = source.indexOf("const resultOverviewDialog =");
  const observer = source.lastIndexOf(".observe(resultOverviewDialog,");
  const bind = source.indexOf('el("connect").onclick = loginOffice;');
  const boot = source.indexOf("if (token()) {\n  run(async () => {");
  const restore = source.indexOf('await refresh();\n      showView("replace");', boot);
  assert.ok(fold >= 0 && fold < login, "result fold state is available before login");
  assert.ok(login < resultDialog && resultDialog < observer && observer < bind,
    "login cannot run before the result widgets and listeners are initialized");
  assert.ok(bind < boot && boot < restore, "restoring a cached login happens after setup");
  assert.equal(source.match(/const resultFolds = new Map\(\);/g)?.length, 1);
  assert.equal(source.match(/el\("connect"\)\.onclick\s*=/g)?.length, 1);
  assert.match(source, /showView\("replace"\);\s*el\("connect"\)\.onclick = loginOffice;/);
  assert.match(read("frontend/components/parity/usePortalRuntime.ts"), /if \(connect\) connect\.disabled = true/);
});

test("first result render with an existing campaign does not access an uninitialized fold map", () => {
  const source = read("frontend/runtime/office-controller.js");
  const fold = source.match(/const resultFolds = new Map\(\);/)?.[0];
  const renderer = source.match(/function renderResultProgress\(\) \{[\s\S]*?\n\}/)?.[0];
  assert.ok(fold && renderer);
  const host = { innerHTML: "" };
  const context = {
    state: { campaigns: [{ id: "existing", code: "KT01", name: "Kỳ thi", subjectIds: ["s1"] }] },
    val: () => "",
    subjectLifecycle: () => ({ rank: 0, received: 0, total: 1 }),
    lifecycleLabels: ["Chưa có đề"],
    nameOf: () => "Môn thi",
    collator: new Intl.Collator("vi"),
    html: String,
    table: (_labels, rows) => rows.join(""),
    el: () => host,
  };
  runInNewContext(fold + "\n" + renderer + "\nrenderResultProgress();", context);
  assert.match(host.innerHTML, /data-result-fold="existing"/);
  assert.match(host.innerHTML, /aria-expanded="true"/);
  runInNewContext('resultFolds.set("existing", false); renderResultProgress();', context);
  assert.match(host.innerHTML, /aria-expanded="false"/);
});

test("mismatched office DOM aborts before any login handler is installed", async () => {
  const { initializeOfficeController } = await import("../frontend/runtime/office-controller.js");
  const original = globalThis.document;
  try {
    globalThis.document = { getElementById: id => id === "sort-export-direction" ? null : {} };
    assert.throws(() => initializeOfficeController(), /missing #sort-export-direction/);
  } finally {
    if (original === undefined) delete globalThis.document;
    else globalThis.document = original;
  }
});


test("Chair can reveal the proctor PIN list only on demand", () => {
  const portal = read("frontend/components/parity/LanPortal.tsx");
  const source = read("frontend/runtime/lan-controller.js");
  const styles = read("thi/public/styles.css");
  assert.match(portal, /id=\{\"chair-proctor-pins-toggle\"\}/);
  assert.match(portal, /aria-expanded=\{\"false\"\}/);
  assert.match(portal, /aria-controls=\{\"chair-proctor-credentials-panel\"\}/);
  assert.match(portal, /className=\{\"lan-credential-panel hidden\"\}/);
  assert.match(portal, /id=\{\"download-proctor-pins\"\}/);
  assert.match(portal, /id=\{\"refresh-proctor-pins\"\}/);
  assert.match(source, /chair-proctor-pins-toggle[\s\S]*?aria-expanded[\s\S]*?refreshRoleCredentials/);
  assert.match(source, /Danh sách PIN giám thị đã cấp cho kỳ thi này/);
  assert.match(styles, /\.lan-credential-panel-buttons\{[^}]*gap:10px/);
});

test("Proctor room-open button stays stable during background room polling", () => {
  const portal = read("frontend/components/parity/LanPortal.tsx");
  const source = read("frontend/runtime/lan-controller.js");
  assert.match(portal, /className=\{\"btn hidden\"\} id=\{\"room-start\"\}/);
  const refresh = source.slice(
    source.indexOf("async function refreshRoom(options = {})"),
    source.indexOf("function recordNavigation()"),
  );
  const hiddenDuringRefresh = [...refresh.matchAll(/el\(\"room-start\"\)\.classList\.add\(\"hidden\"\)/g)];
  assert.equal(hiddenDuringRefresh.length, 1, "only the no-exam branch should hide the control");
  assert.ok(
    hiddenDuringRefresh[0].index > refresh.indexOf("if (!s.hasBundle)"),
    "room control should not be hidden before each /room request",
  );
  const renderer = source.slice(
    source.indexOf("function renderRoom(r, id)"),
    source.indexOf("function setMonitorChrome(isChairOverview)"),
  );
  assert.match(renderer, /startButton\.classList\.toggle\(\"hidden\", !canOpenRoom \|\| r.archived\)/);
  assert.match(renderer, /startButton\.textContent = r\.startedAt \? \"Phòng đã mở\" : \"Mở phòng thi\"/);
});
