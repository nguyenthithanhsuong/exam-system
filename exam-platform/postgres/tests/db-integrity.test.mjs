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
  for (const entries of Object.values(checks))
    for (const check of entries) {
      assert.match(check.sql, /^SELECT /);
      assert.doesNotMatch(
        check.sql,
        /\b(INSERT INTO|DELETE FROM|UPDATE\s+"|DROP TABLE|TRUNCATE TABLE|ALTER TABLE)\b/i,
      );
    }
});
