import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { routes } from "../routes.mjs";
const read = (p) => readFileSync(new URL(p, import.meta.url), "utf8");
test("default commands target PostgreSQL launcher and PostgreSQL maintenance", () => {
  const p = JSON.parse(read("../../package.json"));
  for (const a of ["khao-thi", "thi"]) {
    assert.match(p.scripts["dev:" + a], /postgres/);
    assert.match(p.scripts["studio:" + a], /postgres/);
  }
  for (const k of [
    "db:clean",
    "db:seed",
    "db:cascade:apply",
    "simulate:lan:apply",
  ])
    assert.match(p.scripts[k], /postgres/);
});
test("Backend-first launch preserves original static UI and removes Next from runtime", () => {
  const p = JSON.parse(read("../package.json"));
  assert(!p.dependencies.next);
  assert(!p.dependencies.react);
  assert.match(read("../launch.mjs"), /start\.mjs/);
  for (const a of ["khao-thi", "thi"])
    assert.match(
      read(`../../${a}/postgres-runtime.mjs`),
      /join\(here,\s*['"]public['"],\s*asset\)/,
    );
});
test("Swagger inventory contains unique declared method/path pairs and critical routes", () => {
  for (const a of Object.keys(routes)) {
    const all = routes[a].map((r) => r.method + " " + r.path);
    assert.equal(all.length, new Set(all).size);
    for (const p of [
      "GET /api/health",
      "POST /api/auth/refresh",
      "POST /api/auth/logout",
    ])
      assert(all.includes(p));
  }
  assert(routes.thi.some((r) => r.path === "/api/student/answer"));
  assert(
    routes["khao-thi"].some((r) => r.path === "/api/campaigns/:id/archive"),
  );
});

