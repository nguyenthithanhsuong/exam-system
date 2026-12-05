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
      new URL(`../${app}/public/index.html`, import.meta.url),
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
    "/next/office/",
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
  assert.equal(lanViewForRole("timeline", "admin"), "timeline");
  assert.equal(lanViewForRole("monitor", null), null);
});
test("shared routing module is explicitly public; LAN logo uses the same emblem as Office", () => {
  let status, body;
  const res = {
    writeHead(s) {
      status = s;
    },
    end(b) {
      body = b;
    },
  };
  assert.equal(
    serveUiAsset("/ui/page-routes.js", { method: "GET" }, res),
    true,
  );
  assert.equal(status, 200);
  assert.match(body.toString(), /viewForPath/);
  assert.equal(
    serveUiAsset("/ui/page-routes.js", { method: "POST" }, res),
    true,
  );
  assert.equal(status, 405);
  const lan = readFileSync(
    new URL("../thi/public/index.html", import.meta.url),
    "utf8",
  );
  assert.doesNotMatch(lan, /src="\/favicon\.svg"/);
  assert.equal(
    (lan.match(/src="\/ui\/assets\/uhs-emblem\.png"/g) || []).length,
    4,
  );
});
