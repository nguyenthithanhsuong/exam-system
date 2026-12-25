// Run from the project root while npm run dev / npm run all is active.
// No login, no tokens, no DB mutation. Verify the actual process serving the UI.
import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";

export async function verifyReactOrigin(origin, app) {
  const expected = app === "khao-thi" ? "/office/" : "/";
  const fetchPath = (path) => fetch(new URL(path, origin), {
    redirect: "manual", cache: "no-store", signal: AbortSignal.timeout(60_000),
  });
  if (expected !== "/") {
    const root = await fetchPath("/");
    assert.ok([302, 307, 308].includes(root.status), `${origin}/ returned HTTP ${root.status}, expected React redirect. Old app or wrong port.`);
    assert.equal(root.headers.get("location"), expected, "Wrong frontend entry");
    assert.equal(root.headers.get("x-exam-frontend"), "react-next-live", "Not the updated live gateway");
    await root.body?.cancel();
  }
  const old = await fetchPath("/index.html");
  assert.ok([302, 307, 308].includes(old.status), `${origin}/index.html returned HTTP ${old.status}, expected React redirect. Old app or wrong port.`);
  assert.equal(old.headers.get("location"), expected, "Legacy index must redirect to React");
  assert.equal(old.headers.get("x-exam-frontend"), "react-next-live", "Not the updated live gateway");
  await old.body?.cancel();
  const legacy = await fetchPath("/app.js?stale=1");
  assert.equal(legacy.status, 404, "Obsolete public app.js is still served");
  await legacy.body?.cancel();
  const page = await fetchPath(expected);
  assert.equal(page.headers.get("x-exam-frontend"), "react-next-live", "Old app or wrong port");
  assert.equal(page.status, 200, "Next page is not ready");
  const html = await page.text();
  assert.match(html, /<meta\b[^>]*name="exam-react-parity"[^>]*content="3"/, "Obsolete HTML or old Next export");
  assert.doesNotMatch(html, /<script\b[^>]*src="\/app\.js(?:[?"#])/, "Legacy script in document");
  if (app === "khao-thi") {
    for (const id of ["connect", "sort-export-direction", "result-progress-table", "result-display"])
      assert.ok(html.includes(`id="${id}"`), "Missing React element #" + id);
  }
  return { origin, entry: expected, mode: "react-next-live", legacyScript: "blocked" };
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  for (const [app, port] of [["khao-thi", 3000], ["thi", 3001]]) {
    try {
      console.log("PASS", await verifyReactOrigin("http://127.0.0.1:" + port, app));
    } catch (error) {
      console.error("FAIL", app, error.message);
      process.exitCode = 1;
    }
  }
}
