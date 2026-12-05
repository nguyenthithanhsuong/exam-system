import test from "node:test";
import assert from "node:assert/strict";
import {
  boundedCommand,
  cleanupChecks,
  verifyCleanup,
} from "../load/docker-command.mjs";
const project = "exam-load-76f6138bd083eb75";
test("bounded command captures success and reports nonzero exit", async () => {
  assert.equal(
    await boundedCommand(process.execPath, ["-e", 'console.log("ok")'], {
      capture: true,
      timeoutMs: 5000,
    }),
    "ok\n",
  );
  await assert.rejects(
    boundedCommand(process.execPath, ["-e", "process.exit(7)"], {
      timeoutMs: 5000,
    }),
    /failed \(7\)/,
  );
});
test("bounded command terminates hung CLI even if it ignores SIGTERM", async () => {
  const start = Date.now();
  // Finite fallback prevents an orphan test child lasting indefinitely on POSIX.
  await assert.rejects(
    boundedCommand(
      process.execPath,
      [
        "-e",
        'process.on("SIGTERM",()=>{});setTimeout(()=>process.exit(0),1500)',
      ],
      { timeoutMs: 250, capture: true },
    ),
    /timed out/,
  );
  assert.ok(Date.now() - start < 1400);
});
test("cleanup checks are limited to exact isolated project; all three must be empty", async () => {
  assert.throws(
    () => cleanupChecks("exam-platform-postgres-candidate"),
    /Refusing/,
  );
  assert.equal(cleanupChecks(project).length, 3);
  for (const [, args] of cleanupChecks(project))
    assert.equal(args.at(-1), `label=com.docker.compose.project=${project}`);
  assert.equal((await verifyCleanup(project, async () => "\n")).ok, true);
  assert.equal(
    (
      await verifyCleanup(project, async (args) =>
        args[0] === "volume" ? "remaining-volume" : "",
      )
    ).ok,
    false,
  );
  assert.equal(
    (
      await verifyCleanup(project, async (args) => {
        if (args[0] === "network") throw Error("daemon unavailable");
        return "";
      })
    ).ok,
    false,
  );
});
