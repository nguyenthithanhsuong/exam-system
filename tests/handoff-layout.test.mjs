import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");

test("handoff toolbar renders four functional blocks in a responsive 2x2 desktop grid", () => {
  const jsx = read("frontend/components/parity/OfficePortal.tsx");
  const css = read("khao-thi/public/styles.css");
  const section = jsx.slice(jsx.indexOf("function OfficePageHandoff()"), jsx.indexOf("function OfficePage" , jsx.indexOf("function OfficePageHandoff()") + 20));

  assert.match(section, /className=\{"field"\}[\s\S]*?Tìm gói thi/);
  assert.match(section, /package-import package-import-campaign/);
  assert.match(section, /package-import package-import-receipts/);
  assert.match(section, /package-import package-import-results/);

  const desktopRule = css.match(/section\[data-page="handoff"\] \.panel\.package-toolbar\s*\{([^}]*)\}/);
  assert.ok(desktopRule, "missing handoff toolbar layout rule");
  assert.match(desktopRule[1], /grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/);
  assert.match(css, /section\[data-page="handoff"\] #export-campaign-zip,[\s\S]*?#export-campaign-receipts-zip\s*\{\s*grid-column:\s*1\s*\/\s*-1;/);
  assert.match(css, /@media\s*\(max-width:\s*900px\)[\s\S]*?section\[data-page="handoff"\] \.panel\.package-toolbar\s*\{\s*grid-template-columns:\s*1fr;/);
});
