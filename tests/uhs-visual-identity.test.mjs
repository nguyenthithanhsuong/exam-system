import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (app, file) =>
  readFileSync(file === "index.html" ? join(root,"tests","fixtures","ui-baseline",app+".html") : join(root, app, "public", file), "utf8");

for (const app of ["khao-thi", "thi"]) {
  test(`UHS visual identity stays local and keeps the ${app} authentication contract`, () => {
    const html = read(app, "index.html").replace(/\s+/g, " ");
    const css = readFileSync(join(root, "ui/tokens.css"), "utf8");
    const components = readFileSync(join(root, "ui/components.css"), "utf8");
    const emblem = readFileSync(join(root, "ui/assets/uhs-emblem.png"));
    assert.match(html, /ĐẠI HỌC KHOA HỌC SỨC KHỎE · ĐHQG-HCM/);
    assert.match(html, /UHS · ĐHQG-HCM/);
    assert.match(html, /src="\/ui\/assets\/uhs-emblem\.png"/);
    assert.match(html, /href="\/ui\/design-system\.css"/);
    assert.match(css, /--uhs-navy:\s*#272f69/);
    assert.match(css, /--uhs-green:\s*#00a758/);
    assert.match(css, /--radius:\s*8px/);
    assert.match(components, /prefers-reduced-motion:\s*reduce/);
    assert.doesNotMatch(css + components, /https?:\/\//);
    assert.deepEqual(
      [...emblem.subarray(0, 8)],
      [137, 80, 78, 71, 13, 10, 26, 10],
    );
    assert.equal(
      readFileSync(join(root, "ui/assets/InterVariable.woff2")).toString(
        "ascii",
        0,
        4,
      ),
      "wOF2",
    );
    assert.match(html, /class="brand-copy"/);
    assert.match(html, /class="topbar"/);
    if (app === "thi") {
      assert.match(html, /id="role-gate"/);
      assert.match(html, /id="room-login"/);
      assert.match(html, /id="room-login-code"/);
      assert.match(html, /id="room-login-pin"/);
      assert.match(html, /class="lan-mobile-brand"/);
      assert.doesNotMatch(html, /Sẵn sàng cho/);
    } else {
      assert.match(html, /id="office-login"/);
      assert.match(html, /id="office-user"/);
      assert.match(html, /id="office-password"/);
      assert.match(html, /class="uhs-mobile-brand"/);
      assert.doesNotMatch(html, /Hệ thống<br\s*\/?><span>Khảo thí/);
    }
  });
}
