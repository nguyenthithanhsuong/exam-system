import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
const src = readFileSync(
  new URL("../../frontend/runtime/office-controller.js", import.meta.url),
  "utf8",
);
const markup = readFileSync(
  new URL("../../tests/fixtures/ui-baseline/khao-thi.html", import.meta.url),
  "utf8",
);
function fixture() {
  const campaign = (id, code, name) => ({ id, code, name });
  const paper = (
    id,
    campaignId,
    title,
    status = "LOCKED",
    createdAt = "2026-11-01",
  ) => ({
    id,
    campaignId,
    title,
    status,
    createdAt,
    selectedIds: [],
    subjectId: "s",
  });
  const state = {
    campaigns: [
      campaign("c10", "TEST-10", "Cuối kỳ"),
      campaign("c2", "TEST-2", "Giữa kỳ"),
      campaign("past", "TEST-1", "Đã qua lịch"),
    ],
    archivedCampaigns: [campaign("archive", "TEST-0", "Lịch sử")],
    papers: [
      paper("b", "c10", "Đề B", "LOCKED", "2026-11-05"),
      paper("a", "c2", "Đề A", "DRAFT", "2026-11-04"),
      paper("c", "c2", "Đề C"),
      paper("p", "past", "Đề cũ"),
      paper("x", "past", "Nháp cũ", "DRAFT"),
      paper("h", "archive", "Đề lưu"),
      paper("d", "c10", "Đề D"),
    ],
  };
  const els = Object.fromEntries(
    Object.entries({
      "paper-search": "",
      "paper-status": "ALL",
      "paper-list-campaign": "",
      "sort-papers": "new",
      "list-papers": "",
    }).map(([id, value]) => [id, { value, innerHTML: "" }]),
  );
  const ctx = vm.createContext({
    state,
    activeCampaigns: () => state.campaigns.filter((c) => c.id !== "past"),
    el: (id) => els[id],
    val: (id) => els[id].value,
    html: (s) => String(s ?? ""),
    options: (arr, label) =>
      arr.map((c) => `<option value="${c.id}">${label(c)}</option>`).join(""),
    nameOf: (id) => id,
    sortItems: (xs) => xs,
    row: (items) => items,
    table: (headers, rows) => rows,
  });
  vm.runInContext(
    src.slice(
      src.indexOf("const newestFirst ="),
      src.indexOf("const subjectPaper ="),
    ) +
      src.slice(
        src.indexOf("function drawPapers() {"),
        src.indexOf("function roomSubjectId("),
      ),
    ctx,
  );
  const draw = () => {
    ctx.drawPapers();
    return Array.from(els["list-papers"].innerHTML, (r) => r[0]);
  };
  return { state, els, draw };
}
test("paper list filters by selected campaign, status and search together and preserves the selection", () => {
  const { els, draw } = fixture();
  assert.equal(draw().length, 6);
  assert.match(els["paper-list-campaign"].innerHTML, /TEST-0 · Lịch sử/);
  els["paper-list-campaign"].value = "c2";
  assert.deepEqual(draw(), ["Đề A", "Đề C"]);
  els["paper-status"].value = "LOCKED";
  assert.deepEqual(draw(), ["Đề C"]);
  assert.equal(els["paper-list-campaign"].value, "c2");
  els["paper-search"].value = "TEST-10";
  assert.deepEqual(draw(), []);
  assert.equal(els["paper-list-campaign"].value, "c2");
  els["paper-list-campaign"].value = "";
  assert.deepEqual(draw(), ["Đề B", "Đề D"]);
});
test("campaign ordering is natural, preserves original paper order in state and resets a removed campaign selection", () => {
  const { state, els, draw } = fixture();
  const before = state.papers.map((p) => p.id);
  els["sort-papers"].value = "campaign";
  assert.deepEqual(draw(), ["Đề lưu", "Đề cũ", "Đề A", "Đề C", "Đề B", "Đề D"]);
  assert.deepEqual(
    state.papers.map((p) => p.id),
    before,
  );
  els["paper-list-campaign"].value = "archive";
  assert.deepEqual(draw(), ["Đề lưu"]);
  state.papers = state.papers.filter((p) => p.campaignId !== "archive");
  assert.equal(draw().length, 5);
  assert.equal(els["paper-list-campaign"].value, "");
});
test("paper list has separate labelled campaign picker and sort mode wired to existing list renderer", () => {
  assert.match(
    markup,
    /<label for="paper-list-campaign">Kỳ thi<\/label>\s*<select[^>]*id="paper-list-campaign"[^>]*>/,
  );
  assert.match(markup, /<option value="campaign">Kỳ thi A–Z<\/option>/);
  assert.match(
    src,
    /\[['"]paper-status['"],\s*['"]paper-list-campaign['"]\]\.forEach\(\s*\(?id\)?\s*=>\s*el\(id\)\.addEventListener\(['"]change['"],\s*drawPapers\)/,
  );
});
