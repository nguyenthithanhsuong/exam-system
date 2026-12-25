import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createFrontendHandler } from "../frontend-static.mjs";
function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), "exam-next-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  for (const role of ["office", "lan", "student", "admin", "chair", "proctor", "_next/static"])
    mkdirSync(join(root, role), { recursive: true });
  for (const role of ["office", "lan", "student", "admin", "chair", "proctor"])
    writeFileSync(
      join(root, role, "index.html"),
      `<meta name="exam-react-parity" content="3"><h1>${role}</h1><script>self.test=1</script>`,
    );
  writeFileSync(join(root, "index.html"), '<meta name="exam-react-parity" content="3"><h1>Next lobby</h1>');
  writeFileSync(join(root, "_next/static/main.js"), "console.log(1)");
  writeFileSync(join(root, "office/.env"), "secret");
  return root;
}
function request(root, url, app = "thi", method = "GET", preferNext = false) {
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
  const handled = createFrontendHandler(app, { directory: root, preferNext })(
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
  assert.equal(request(root, "/office/", "thi").status, 404);
  assert.equal(request(root, "/lan/", "khao-thi").status, 404);
  assert.match(request(root, "/student/").body, /student/);
  assert.match(request(root, "/office/", "khao-thi").body, /office/);
  assert.equal(
    request(root, "/student").headers.Location,
    "/student/",
  );
});
test("Next HTML is not cached and inline bootstrap scripts have CSP hashes", (t) => {
  const r = request(fixture(t), "/student/");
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
    "/student/../office/index.html",
    "/student/%2e%2e/office/index.html",
    "/student/%5c..%5coffice/index.html",
    "/office/.env",
    "/_next/static/missing.js.map",
  ])
    assert.equal(request(root, p, "khao-thi").status, 404, p);
  assert.equal(request(root, "/student/", "thi", "POST").status, 405);
  assert.match(
    request(root, "/_next/static/main.js").headers["Cache-Control"],
    /immutable/,
  );
  assert.equal(request(root, "/student/", "thi", "HEAD").body, undefined);
  assert.equal(request(join(root, "missing"), "/student/").status, 503);
});

test("LAN alias renders the full React portal, not a legacy redirect", (t) => {
  const root = fixture(t);
  assert.equal(request(root, "/lan").headers.Location, "/lan/");
  assert.equal(request(root, "/lan/").status, 200);
  assert.equal(request(root, "/lan/index.html").status, 200);
});
test("LAN staff exports are scoped to Thi LAN", (t) => {
  const root = fixture(t);
  for (const role of ["admin", "chair", "proctor"]) {
    assert.equal(request(root, "/" + role + "/", "thi").status, 200);
    assert.equal(request(root, "/" + role + "/", "khao-thi").status, 404);
    assert.equal(request(root, "/" + role).headers.Location, "/" + role + "/");
  }
});
test("React default rejects missing and obsolete builds", (t) => {
  const root = fixture(t);
  assert.equal(request(root, "/", "thi", "GET", true).status, 200);
  assert.equal(request(root, "/", "khao-thi", "GET", true).headers.Location, "/office/");
  assert.equal(request(root, "/?legacy=1", "thi", "GET", true).status, 200);
  assert.equal(request(join(root, "missing"), "/", "thi", "GET", true).status, 503);
  assert.equal(request(root, "/subjects", "khao-thi", "GET", true).headers.Location, "/office/?view=subjects");
  assert.equal(request(root, "/chutich", "thi", "GET", true).headers.Location, "/?route=%2Fchutich");
  assert.equal(request(root, "/admin", "thi", "GET", true).headers.Location, "/admin/");
  writeFileSync(join(root, "index.html"), '<meta name="exam-react-parity" content="2"><h1>Old parity build</h1>');
  assert.equal(request(root, "/", "thi", "GET", true).status, 503);
});

test("legacy /next links redirect to root paths with role isolation", (t) => {
  const root = fixture(t);
  const thiRoot = request(root, "/next/", "thi");
  assert.equal(thiRoot.status, 308);
  assert.equal(thiRoot.headers.Location, "/");
  const officeRoot = request(root, "/next/office/?view=subjects", "khao-thi");
  assert.equal(officeRoot.status, 308);
  assert.equal(officeRoot.headers.Location, "/office/?view=subjects");
  assert.equal(request(root, "/next/office/", "thi").status, 404);
  assert.equal(request(root, "/next/student/", "khao-thi").status, 404);
  const thiStudent = request(root, "/next/student/?room=M1", "thi");
  assert.equal(thiStudent.status, 308);
  assert.equal(thiStudent.headers.Location, "/student/?room=M1");
});

test("legacy index redirects and /app.js is refused even if old runtime files remain", t => {
  const root = fixture(t);
  for (const [app, location] of [["khao-thi", "/office/"], ["thi", "/"]]) {
    const index = request(root, "/index.html?legacy=1", app, "GET", true);
    assert.equal(index.headers.Location, location);
    assert.equal(index.headers["X-Exam-Frontend"], "react-next-export");
    for (const method of ["GET", "HEAD"]) {
      const js = request(root, "/app.js?v=old", app, method, false);
      assert.equal(js.handled, true);
      assert.equal(js.status, 404);
    }
    const page = request(root, location, app, "GET", true);
    assert.equal(page.headers["X-Exam-Frontend"], "react-next-export");
    assert.match(page.headers["Content-Security-Policy"], /style-src 'self' 'unsafe-inline'/);
    assert.doesNotMatch(page.headers["Content-Security-Policy"], /script-src[^;]*unsafe-inline/);
  }
});
