import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const source = readFileSync(
  new URL("../khao-thi/public/app.js", import.meta.url),
  "utf8",
);

test("question import startup resets local review without reading or deleting shared staging", async () => {
  const initializer = source.match(
    /(?:async )?function loadQuestionImportStage\(\)\s*\{[\s\S]*?\n\}/,
  )?.[0];
  assert.ok(initializer, "import startup initializer exists");
  const context = {
    importRows: [{ rowId: "old" }],
    importUpdatedAt: "old-revision",
    importDirty: true,
    importPage: 3,
    activeImportSource: "old-file",
    renders: 0,
    api() {
      throw Error("Startup must not issue import API requests");
    },
    renderQuestionImport() {
      context.renders++;
    },
  };
  await runInNewContext(initializer + "\nloadQuestionImportStage()", context);
  assert.equal(context.importRows.length, 0);
  assert.equal(context.importUpdatedAt, null);
  assert.equal(context.importDirty, false);
  assert.equal(context.importPage, 0);
  assert.equal(context.activeImportSource, "");
  assert.equal(context.renders, 1);
  // New uploads still fetch the current server revision and explicitly replace the stage.
  assert.match(
    source,
    /const latestStage\s*=\s*await api\(['"]\/questions\/import\/draft['"]\);\s*importUpdatedAt\s*=\s*latestStage\.updatedAt;/,
  );
  assert.match(source, /mode:\s*['"]replace['"],\s*updatedAt:\s*importUpdatedAt/);
});
