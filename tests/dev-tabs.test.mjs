import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync, appendFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { resolve } from "node:path";
import { terminalArgs, followLog } from "../scripts/dev-tab-output.mjs";
const root = resolve(import.meta.dirname, "..");
test("dev, all and studio plan the original 2/4/2 distinct tabs", () => {
  for (const [args, ports, next] of [
    [[], [3000, 3001], 3100],
    [["--all"], [3000, 3001, 5555, 5556], 3100],
    [["--studio"], [5555, 5556], null],
  ]) {
    const plan = JSON.parse(execFileSync(process.execPath, ["scripts/dev-live.mjs", ...args, "--plan"], { cwd: root, encoding: "utf8" }));
    assert.deepEqual(plan.services.map(x => x.port), ports);
    assert.equal(plan.windowsTabs, ports.length);
    assert.equal(plan.next, next);
  }
});
test("Windows Terminal command preserves spaced paths as separate argv", () => {
  const opts = { title: "Khao thi", root: "C:\\Project With Spaces", node: "C:\\Program Files\\nodejs\\node.exe", log: "C:\\Temp\\log file.log", done: "C:\\Temp\\done" };
  const args = terminalArgs(opts);
  assert.deepEqual(args.slice(0, 4), ["-w", "0", "new-tab", "--title"]);
  assert.equal(args[4], opts.title);
  assert.ok(args.includes(opts.node) && args.includes(opts.root));
  assert.deepEqual(args.slice(-2), [opts.log, opts.done]);
});
test("tab reads only appended bytes and preserves split UTF-8", async () => {
  const dir = mkdtempSync(resolve(tmpdir(), "exam-tab-test-"));
  try {
    const log = resolve(dir, "test.log"), done = resolve(dir, ".finished");
    const bytes = Buffer.from("Khảo thí");
    writeFileSync(log, bytes.subarray(0, 3));
    let output = "", waits = 0;
    await followLog(log, done, chunk => output += chunk, async () => {
      waits++;
      appendFileSync(log, bytes.subarray(3));
      writeFileSync(done, "stop");
    });
    assert.equal(waits, 1);
    assert.equal(output, "Khảo thí");
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
