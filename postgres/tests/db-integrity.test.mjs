import test from "node:test";
import assert from "node:assert/strict";
import { checks, localDatabaseUrl } from "../db-integrity-contract.mjs";

test("database integrity inspection is scoped to the two expected local databases and uses SELECT only", () => {
  assert.doesNotThrow(() =>
    localDatabaseUrl("postgresql://u:p@127.0.0.1:5545/exam_office", "khao-thi"),
  );
  assert.doesNotThrow(() =>
    localDatabaseUrl("postgresql://u:p@localhost:5546/exam_lan", "thi"),
  );
  assert.throws(() =>
    localDatabaseUrl("postgresql://u:p@localhost:5545/exam_office", "thi"),
  );
  assert.throws(() =>
    localDatabaseUrl("postgresql://u:p@remote:5546/exam_lan", "thi"),
  );
  assert.throws(() =>
    localDatabaseUrl(
      "postgresql://u:p@localhost:5546/exam_test_lan_abc",
      "thi",
    ),
  );
  for (const entries of Object.values(checks)) {
    for (const check of entries) {
      assert.match(check.sql, /^SELECT /);
      assert.doesNotMatch(
        check.sql,
        /\b(INSERT INTO|DELETE FROM|UPDATE\s+"|DROP TABLE|TRUNCATE TABLE|ALTER TABLE)\b/i,
      );
    }
  }
});

test("thi integrity suite covers normalized multi-room tables and legacy AppMeta review", () => {
  const names = new Set(checks.thi.map((item) => item.name));
  assert(names.has("duplicate active bundle across LanRoom"));
  assert(names.has("bundle present in both LanRoom and LanPendingPackage"));
  assert(names.has("invalid LanArchive kind"));
  assert(names.has("negative LanRoom student counters"));
  assert(names.has("legacy AppMeta lan-multi-room-v1 blob still present"));
  assert(names.has("normalized LAN archive rows"));
});
