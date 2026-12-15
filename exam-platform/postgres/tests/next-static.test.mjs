import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createFrontendHandler } from "../frontend-static.mjs";
function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), "exam-next-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  for (const role of ["office", "lan", "student", "_next/static"])
    mkdirSync(join(root, role), { recursive: true });
  for (const role of ["office", "lan", "student"])
    writeFileSync(
      join(root, role, "index.html"),
      `<h1>${role}</h1><script>self.test=1</script>`,
    );
  writeFileSync(join(root, "_next/static/main.js"), "console.log(1)");
  writeFileSync(join(root, "office/.env"), "secret");
  return root;
}
function request(root, url, app = "thi", method = "GET") {
  const headers = {};
  const res = {
    writeHead(status, h) {
      this.statusCode = status;
      Object.assign(headers, h);
    },
    end(body) {
      this.body = body;
    },
  };
  const handled = createFrontendHandler(app, { directory: root })(
    { url, method },
    res,
  );
  return {
    handled,
    headers,
    status: res.statusCode,
    body: res.body?.toString(),
  };
}
test("compiled Next export is app-scoped, and old routes are untouched", (t) => {
  const root = fixture(t);
  assert.equal(request(root, "/").handled, false);
  assert.equal(request(root, "/next/office/", "thi").status, 404);
  assert.equal(request(root, "/next/lan/", "khao-thi").status, 404);
  assert.match(request(root, "/next/student/").body, /student/);
  assert.match(request(root, "/next/office/", "khao-thi").body, /office/);
  assert.equal(
    request(root, "/next/student").headers.Location,
    "/next/student/",
  );
});
test("Next HTML is not cached and inline bootstrap scripts have CSP hashes", (t) => {
  const r = request(fixture(t), "/next/student/");
  assert.equal(r.status, 200);
  assert.match(r.headers["Content-Security-Policy"], /sha256-/);
  assert.doesNotMatch(
    r.headers["Content-Security-Policy"],
    /script-src[^;]*unsafe-inline/,
  );
  assert.equal(r.headers["Cache-Control"], "no-store");
});
test("compiled asset allowlist rejects traversal, private files and writes", (t) => {
  const root = fixture(t);
  for (const p of [
    "/next/student/../office/index.html",
    "/next/student/%2e%2e/office/index.html",
    "/next/student/%5c..%5coffice/index.html",
    "/next/office/.env",
    "/next/_next/static/missing.js.map",
  ])
    assert.equal(request(root, p, "khao-thi").status, 404, p);
  assert.equal(request(root, "/next/student/", "thi", "POST").status, 405);
  assert.match(
    request(root, "/next/_next/static/main.js").headers["Cache-Control"],
    /immutable/,
  );
  assert.equal(request(root, "/next/student/", "thi", "HEAD").body, undefined);
  assert.equal(request(join(root, "missing"), "/next/student/").status, 503);
});

test("old Next LAN Admin entry redirects to canonical role portal", (t)=>{
 const root=fixture(t);
 for(const p of ["/next/lan","/next/lan/","/next/lan/index.html"]){
 const r=request(root,p);assert.equal(r.status,308);assert.equal(r.headers.Location,"/admin");assert.equal(r.headers["Cache-Control"],"no-store");
 }
});
