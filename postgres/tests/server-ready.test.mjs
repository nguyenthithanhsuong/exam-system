import test from "node:test";
import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import { waitForServer } from "../integration/server-ready.mjs";
const child = () =>
  Object.assign(new EventEmitter(), {
    pid: 123,
    exitCode: null,
    signalCode: null,
  });
const health = (app) =>
  new Response(JSON.stringify({ ok: true, app, database: "postgresql" }));
const base = "http://127.0.0.1:1234";

test("readiness retries a startup failure and checks the expected app and database", async () => {
  let calls = 0;
  const p = child();
  await waitForServer(base, p, "thi", {
    timeoutMs: 1000,
    intervalMs: 1,
    fetchImpl: async (url, { signal }) => {
      assert.equal(url, base + "/api/health");
      assert.ok(signal instanceof AbortSignal);
      if (++calls === 1) throw new TypeError("fetch failed");
      if (calls === 2) return health("khao-thi");
      return health("thi");
    },
  });
  assert.equal(calls, 3);
  assert.equal(p.listenerCount("error"), 0);
});
test("readiness never accepts another app and reports bounded startup timeout", async () => {
  const p = child();
  await assert.rejects(
    waitForServer(base, p, "thi", {
      timeoutMs: 50,
      intervalMs: 5,
      fetchImpl: async () => health("khao-thi"),
    }),
    /startup timeout after 50ms: thi .*PID 123.*wrong application/,
  );
  assert.equal(p.listenerCount("error"), 0);
});
test("readiness fails immediately on server exit", async () => {
  const p = child();
  p.exitCode = 1;
  await assert.rejects(
    waitForServer(base, p, "thi", {
      fetchImpl: async () => {
        throw Error("must not fetch");
      },
    }),
    /exited before readiness.*code=1/,
  );
  assert.equal(p.listenerCount("error"), 0);
});
