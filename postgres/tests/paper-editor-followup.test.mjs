import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import { readFileSync } from "node:fs";
const src = readFileSync(
  new URL("../../frontend/runtime/office-controller.js", import.meta.url),
  "utf8",
);
const markup = readFileSync(
  new URL("../../tests/fixtures/ui-baseline/khao-thi.html", import.meta.url),
  "utf8",
);
const css = readFileSync(
  new URL("../../khao-thi/public/styles.css", import.meta.url),
  "utf8",
);
function fixture() {
  const values = {
    "paper-campaign": "c",
    "paper-subject": "s",
    "paper-template": "m",
  };
  const state = {
    campaigns: [{ id: "c", subjectIds: ["s", "t"], rooms: [] }],
    papers: [
      {
        id: "p",
        campaignId: "c",
        subjectId: "s",
        status: "DRAFT",
        templateId: "old",
        matrix: [{ subjectId: "s", count: 5 }],
      },
    ],
    matrices: [{ id: "m", rows: [{ subjectId: "s", count: 10 }] }],
  };
  const ctx = vm.createContext({
    state,
    activePaper: null,
    paperMatrixOverride: false,
    byId: (xs, id) => xs.find((x) => x.id === id),
    val: (id) => values[id],
    subjectFrozen: (c, id) =>
      c.rooms.some((r) => r.subjectId === id && r.lockedAt),
  });
  vm.runInContext(
    src.slice(
      src.indexOf("function matrixFromInput("),
      src.indexOf("async function onForm("),
    ) +
      src.slice(
        src.indexOf("function matrixForPaper("),
        src.indexOf("function renderPaperComparison("),
      ),
    ctx,
  );
  return {
    values,
    state,
    ctx,
    request: (preview) =>
      JSON.parse(JSON.stringify(ctx.matrixFromInput(preview))),
    rows: () => JSON.parse(JSON.stringify(ctx.matrixForPaper())),
  };
}
test("new selection, reopened snapshot and explicit template override use matching preview/save matrices", () => {
  const { ctx, values, request, rows } = fixture();
  assert.deepEqual(request(true), {
    campaignId: "c",
    subjectId: "s",
    templateId: "m",
  });
  assert.equal(rows()[0].count, 10);
  ctx.activePaper = "p";
  values["paper-template"] = "";
  assert.deepEqual(request(true), {
    campaignId: "c",
    subjectId: "s",
    paperId: "p",
  });
  assert.deepEqual(request(false), { campaignId: "c", subjectId: "s" });
  assert.equal(rows()[0].count, 5);
  ctx.paperMatrixOverride = true;
  values["paper-template"] = "m";
  assert.equal(request(true).templateId, "m");
  assert.equal(request(false).templateId, "m");
  assert.equal(rows()[0].count, 10);
  ctx.paperMatrixOverride = false;
  values["paper-template"] = "";
  assert.equal(request(true).paperId, "p");
  assert.equal(rows()[0].count, 5);
});
test("stale saved paper, wrong subject, locked paper and frozen room cannot randomize", () => {
  const { ctx, values, state, request } = fixture();
  ctx.activePaper = "missing";
  assert.throws(() => request(true), /khớp/);
  ctx.activePaper = "p";
  values["paper-subject"] = "t";
  assert.throws(() => request(true), /khớp/);
  values["paper-subject"] = "s";
  state.papers[0].status = "LOCKED";
  assert.throws(() => request(true), /khóa/);
  state.papers[0].status = "DRAFT";
  state.campaigns[0].rooms.push({ subjectId: "s", lockedAt: "2026-12-04" });
  assert.throws(() => request(true), /khóa/);
});
test("composer identity row, editor before bank and toast style preserve intended structure", () => {
  const q = markup.slice(
    markup.indexOf('data-page="questions"'),
    markup.indexOf('data-page="campaigns"'),
  );
  assert(
    q.indexOf("question-zone-create") >= 0 &&
      q.indexOf("question-zone-create") < q.indexOf("question-zone-list"),
  );
  const fields = markup.match(
    /<div class="fields paper-identity-row">([\s\S]*?)<div class="paper-matrix-toolbar">/,
  )[1];
  assert(
    fields.includes('id="paper-campaign"') &&
      fields.includes('id="paper-subject"') &&
      fields.includes('name="title"'),
  );
  assert.match(
    css,
    /\.qa-notice-toast\s*\{[^}]*position:\s*fixed;[\s\S]*?left:\s*auto;[\s\S]*?right:\s*16px;[\s\S]*?top:\s*16px/,
  );
  assert.match(css, /\.qa-toast-dismiss\s*\{[^}]*color:\s*inherit/);
  assert.match(css, /@keyframes\s+qa-toast-pop\b/);
  assert.match(src, /data-campaign-paper/);
  assert.match(src, /paper-matrix-toolbar|paperMatrixOverride/);
});
