import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { servicePlan } from "../scripts/service-plan.mjs";
import {
  makePlan,
  testCatalog,
  layers,
  apps,
} from "../exam-platform/scripts/test-plan.mjs";
const root = new URL("../", import.meta.url),
  read = (p) => readFileSync(new URL(p, root), "utf8");
const pkg = JSON.parse(read("package.json"));
test("only Exam Platform; every root npm alias points to an existing script", () => {
  assert(!existsSync(new URL("prototype/", root)));
  for (const app of ["khao-thi", "thi"])
    assert(
      existsSync(new URL(`exam-platform/${app}/postgres-runtime.mjs`, root)),
    );
  for (const [name, cmd] of Object.entries(pkg.scripts)) {
    assert.doesNotMatch(`${name} ${cmd}`, /prototype/i);
    const m = /^npm --prefix (\S+) run (\S+)(?: --)?$/.exec(cmd);
    if (m)
      assert(
        JSON.parse(read(`${m[1]}/package.json`)).scripts[m[2]],
        `${name}: ${cmd}`,
      );
  }
  assert.equal(pkg.scripts["db:up"], "npm --prefix exam-platform run db:up");
  assert.equal(pkg.scripts["docker:all:up"], "npm run docker:system:up");
});
test("both launchers target the supported PostgreSQL runtime", () => {
  for (const file of ["dev.mjs", "dev-tabs.mjs"]) {
    const p = `scripts/${file}`,
      s = read(p);
    assert.match(s, /service-plan\.mjs/);
    assert.doesNotMatch(s, /prototype|400[01]|\/server\.mjs/i);
    const r = spawnSync(
      process.execPath,
      ["--check", fileURLToPath(new URL(p, root))],
      { encoding: "utf8" },
    );
    assert.equal(r.status, 0, r.stderr);
  }
  assert.doesNotMatch(read("scripts/sync-ports.mjs"), /prototype|400[01]/i);
});
test("one root workflow with real role, browser, load and delivery gates", () => {
  assert.deepEqual(
    readdirSync(new URL(".github/workflows/", root)).filter((n) =>
      /\.ya?ml$/.test(n),
    ),
    ["exam-platform-ci.yml"],
  );
  assert(
    !existsSync(
      new URL("exam-platform/.github/workflows/exam-platform.yml", root),
    ),
  );
  const s = read(".github/workflows/exam-platform-ci.yml");
  assert.match(s, /working-directory: exam-platform/);
  for (const cmd of [
    "test:repository",
    "run: npm run test",
    "playwright-core install",
    "run-isolated.mjs",
    "package-delivery.ps1",
  ])
    assert(s.includes(cmd), cmd);
  assert.doesNotMatch(
    s,
    /check:legacy|test:ui:legacy|prototype-advisory|continue-on-error:\s*true/,
  );
});

test("all/dev/studio have exactly 4/2/2 services; canonical scripts are independent", () => {
  assert.deepEqual(
    servicePlan("all").map((s) => s.script),
    ["dev:khaothi", "dev:thi", "studio:khaothi", "studio:thi"],
  );
  assert.deepEqual(
    servicePlan("dev").map((s) => s.port),
    [3000, 3001],
  );
  assert.deepEqual(
    servicePlan("studio").map((s) => s.port),
    [5555, 5556],
  );
  assert.throws(() => servicePlan("unknown"));
  assert(!Object.keys(pkg.scripts).some((k) => k.startsWith("predev:")));
  for (const [a, dir] of [
    ["khaothi", "khao-thi"],
    ["thi", "thi"],
  ])
    for (const mode of ["dev", "studio"])
      assert.equal(
        pkg.scripts[`${mode}:${a}`],
        `npm --prefix exam-platform/${dir} run ${mode}`,
      );
});
test("every legacy test file classified exactly once; shared suites deduplicated and cross excluded from single-app runs", () => {
  const actual = ["tests", "postgres/tests"]
    .flatMap((dir) =>
      readdirSync(new URL(`exam-platform/${dir}/`, root))
        .filter((f) => f.endsWith(".test.mjs"))
        .map((f) => `${dir}/${f}`),
    )
    .sort();
  assert.deepEqual(testCatalog.map((x) => x.file).sort(), actual);
  for (const layer of ["all", ...layers])
    for (const app of ["all", ...apps]) {
      const alias =
        "test" +
        (layer === "all" ? "" : ":" + layer) +
        (app === "all" ? "" : ":" + app);
      assert.equal(
        pkg.scripts[alias],
        `npm --prefix exam-platform run ${alias} --`,
      );
      const plan = makePlan(layer, app),
        files = plan[0].args.slice(1);
      assert(files.length);
      assert.equal(new Set(files).size, files.length);
      assert.deepEqual(
        files,
        testCatalog
          .filter(
            (x) =>
              (layer === "all" || x.layer === layer) &&
              (app === "all" || x.scope === "shared" || x.scope === app),
          )
          .map((x) => x.file),
      );
      if (app !== "all")
        assert(!files.some((f) => f.includes("compatibility")));
      assert.equal(makePlan(layer, app, true).length, 1);
      const commands = plan.map((x) => x.args.join(" ")).join("\n");
      if (layer === "all" || layer === "frontend")
        assert(commands.includes("--browser"));
      else assert(!commands.includes("--browser"));
      if (layer === "all" || layer === "database")
        assert(commands.includes("--database-only"));
      else assert(!commands.includes("--database-only"));
      if (app === "khaothi") assert(!commands.includes("--app=thi"));
      if (app === "thi") assert(!commands.includes("--app=khaothi"));
    }
  assert.throws(() => makePlan("invalid", "all"));
});
test("real runner preserves random isolated DB safety and scoped migration steps", () => {
  const s = read("exam-platform/postgres/run-real-tests.mjs");
  for (const required of [
    "CREATE DATABASE",
    "DROP DATABASE",
    "randomBytes(8)",
    "5545",
    "5546",
    "--database-only",
    "selected.includes(app)",
    "integration/scoped-app.mjs",
    "integration/lan-roles.mjs",
  ])
    assert(s.includes(required), required);
});
