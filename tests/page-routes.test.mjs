import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  viewForPath,
  pathForView,
  syncPagePath,
  lanViewForRole,
} from "../ui/page-routes.js";
import { serveUiAsset } from "../shared/ui-static.mjs";
const pages = (app) =>
  [
    ...readFileSync(
      new URL(`../tests/fixtures/ui-baseline/${app}.html`, import.meta.url),
      "utf8",
    ).matchAll(/data-page="([a-z-]+)"/g),
  ].map((m) => m[1]);
test("each existing page has a canonical URL and only known paths match", () => {
  for (const app of ["khao-thi", "thi"])
    for (const v of pages(app)) {
      assert.equal(pathForView(app, v), "/" + v);
      assert.equal(viewForPath(app, "/" + v), v);
      assert.equal(viewForPath(app, "/" + v + "/"), v);
    }
  assert.equal(viewForPath("khao-thi", "/subject"), "subjects");
  for (const path of [
    "/api/state",
    "/office/",
    "/.env",
    "/subjects/private",
    "/subjects/../admin",
    "/%73ubjects",
    "//subjects",
    "/unknown",
    "/",
  ])
    assert.equal(viewForPath("khao-thi", path), null);
  assert.equal(viewForPath("thi", "/subjects"), null);
  assert.equal(viewForPath("khao-thi", "/exam"), null);
  assert.equal(pathForView("thi", "constructor"), null);
});
test("initial canonical URL replaces, navigation pushes, history traversal never pushes", () => {
  const loc = { pathname: "/" };
  const events = [];
  const history = Object.fromEntries(
    ["pushState", "replaceState"].map((method) => [
      method,
      (_state, _title, path) => {
        events.push([method, path]);
        loc.pathname = path;
      },
    ]),
  );
  syncPagePath("khao-thi", "dashboard", "push", loc, history);
  syncPagePath("khao-thi", "subjects", "push", loc, history);
  syncPagePath("khao-thi", "subjects", "push", loc, history);
  loc.pathname = "/subject";
  syncPagePath("khao-thi", "subjects", "replace", loc, history);
  assert.deepEqual(events, [
    ["replaceState", "/dashboard"],
    ["pushState", "/subjects"],
    ["replaceState", "/subjects"],
  ]);
});
test("LAN role and attempt readiness constrain direct links and back/forward", () => {
  assert.equal(lanViewForRole("monitor", "student", true), "student");
  assert.equal(lanViewForRole("exam", "student", false), "student");
  assert.equal(lanViewForRole("exam", "student", true), "exam");
  assert.equal(lanViewForRole("exam", "admin", true), "admin");
  assert.equal(lanViewForRole("timeline", "admin"), "admin");
  assert.equal(lanViewForRole("monitor", null), null);
});
test("workflow helpers are bundled, not independently served; LAN logo remains local", () => {
  for (const name of ["components","question-tree","local-date","question-policy","page-routes"])
    assert.equal(serveUiAsset("/ui/"+name+".js", {method:"GET"}, {}),false);
  const lan = readFileSync(
    new URL("../tests/fixtures/ui-baseline/thi.html", import.meta.url),
    "utf8",
  );
  assert.doesNotMatch(lan, /src="\/favicon\.svg"/);
  assert.equal(
    (lan.match(/src="\/ui\/assets\/uhs-emblem\.png"/g) || []).length,
    4,
  );
});
