import test from "node:test";
import assert from "node:assert/strict";
import {
  createRequestBudget,
  createFileRequestLimiter,
} from "../shared/request-limits.mjs";
test("request budget caps bursts, resets at the boundary, isolates clients and bounds memory", () => {
  let time = 0;
  const consume = createRequestBudget({
    limit: 2,
    windowMs: 1000,
    maxClients: 2,
    clock: () => time,
  });
  assert.equal(consume("a").allowed, true);
  assert.equal(consume("a").allowed, true);
  assert.deepEqual(consume("a"), { allowed: false, retryAfter: 1 });
  assert.equal(consume("b").allowed, true);
  assert.equal(consume("c").allowed, false);
  time = 1000;
  assert.equal(consume("c").allowed, true);
  assert.equal(consume("a").allowed, true);
  for (const limit of [0, -1, NaN, 1.5, 10001])
    assert.throws(() => createRequestBudget({ limit }));
});
test("file limiter ignores forged proxies, protects uploads and leaves heartbeat/answer/polling unaffected", () => {
  const limiter = createFileRequestLimiter({ limit: 1 });
  let status, headers, body;
  const res = {
    writeHead(s, h) {
      status = s;
      headers = h;
    },
    end(b) {
      body = b;
    },
  };
  const req = {
    method: "POST",
    socket: { remoteAddress: "10.0.0.2" },
    headers: { "x-forwarded-for": "fake-1" },
  };
  assert.equal(limiter("/api/admin/import", req, res), false);
  req.headers["x-forwarded-for"] = "fake-2";
  assert.equal(limiter("/api/admin/import-xlsx", req, res), true);
  assert.equal(status, 429);
  assert.ok(Number(headers["Retry-After"]) > 0);
  assert.ok(JSON.parse(body).error);
  for (const path of [
    "/api/student/heartbeat",
    "/api/student/answer",
    "/api/student/submit",
    "/api/auth",
  ])
    assert.equal(limiter(path, req, res), false);
  assert.equal(
    limiter("/api/admin/import", { ...req, method: "GET" }, res),
    false,
  );
});

test("current campaign ZIP/key and chair import routes use the same bounded file budget", () => {
  const paths = [
    "/api/campaigns/C/export.zip",
    "/api/campaigns/C/pins.zip",
    "/api/campaigns/C/receipts.zip",
    "/api/campaigns/C/handoff-key",
    "/api/campaigns/C/rooms/R/pins.xlsx",
    "/api/export/C/R",
    "/api/chair/package-batch-preview",
    "/api/chair/import-batch",
    "/api/chair/export-result",
    "/api/chair/receipt",
    "/api/chair/receipt-batch",
    "/api/admin/register-campaign",
    "/api/questions/import/batch",
    "/api/excel/import/batch",
  ];
  for (const path of paths) {
    const limiter = createFileRequestLimiter({ limit: 1 });
    const req = { method: "POST", socket: { remoteAddress: "fixture" } };
    const res = {
      writeHead(status) {
        assert.equal(status, 429);
      },
      end() {},
    };
    assert.equal(limiter(path, req, res), false, path);
    assert.equal(limiter(path, req, res), true, path);
    assert.equal(limiter("/api/student/heartbeat", req, res), false);
    assert.equal(limiter("/api/student/answer", req, res), false);
  }
});
