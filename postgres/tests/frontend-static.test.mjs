import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createHash } from "node:crypto";
import {
  createFrontendHandler,
  exportFile,
  htmlPolicy,
} from "../frontend-static.mjs";
test("Next export exposes only approved pages and static assets for each app", () => {
  assert.equal(exportFile("/", "thi"), "index.html");
  assert.equal(exportFile("/", "khao-thi"), null);
  assert.equal(exportFile("/office/", "khao-thi"), "office/index.html");
  assert.equal(exportFile("/student/", "thi"), "student/index.html");
  assert.equal(exportFile("/lan/", "khao-thi"), null);
  assert.equal(exportFile("/office/", "thi"), null);
  assert.equal(
    exportFile("/_next/static/chunks/app.js", "thi"),
    "_next/static/chunks/app.js",
  );
  for (const path of [
    "/.env",
    "/_next/static/../../.env",
    "/_next/static/.env",
    "/_next/static/source.ts",
    "/_next/static/%2e%2e/foo.js",
  ])
    assert.equal(exportFile(path, "thi"), null);
});
test("Next inline hydration only has exact script hashes; no unsafe-inline/eval script policy", () => {
  const js = 'self.__next_f.push([1,"hello"])';
  const p = htmlPolicy(
    `<script>${js}</script><script src="/a.js"></script>`,
  );
  const hash = createHash("sha256").update(js).digest("base64");
  assert(p.includes(`'sha256-${hash}'`));
  assert(
    !p
      .split(";")
      .find((s) => s.includes("script-src"))
      .includes("unsafe-inline"),
  );
  assert(!p.includes("unsafe-eval"));
});
test("Next serving validates method, app, and missing build; HEAD does not send body", () => {
  const dir = mkdtempSync(join(tmpdir(), "exam-web-test-"));
  try {
    const html = '<html><meta name="exam-react-parity" content="3"><script>self.test=1</script></html>';
    mkdirSync(join(dir, "office"));
    writeFileSync(join(dir, "office/index.html"), html);
    const handler = createFrontendHandler("khao-thi", { directory: dir });
    function invoke(url, method = "GET", h = handler) {
      const r = {
        status: 0,
        headers: {},
        body: undefined,
        writeHead(status, headers) {
          this.status = status;
          this.headers = headers;
        },
        end(body) {
          this.body = body;
        },
      };
      return { handled: h({ url, method }, r), ...r };
    }
    assert.equal(invoke("/api/health").handled, false);
    assert.equal(invoke("/office").status, 308);
    assert.equal(invoke("/student/").status, 404);
    assert.equal(invoke("/office/", "POST").status, 405);
    const get = invoke("/office/");
    assert.equal(get.status, 200);
    assert.equal(get.body.toString(), html);
    assert(get.headers["Content-Security-Policy"]);
    const head = invoke("/office/", "HEAD");
    assert.equal(head.status, 200);
    assert.equal(head.body, undefined);
    assert.equal(
      invoke(
        "/office/",
        "GET",
        createFrontendHandler("khao-thi", { directory: join(dir, "missing") }),
      ).status,
      503,
    );
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
