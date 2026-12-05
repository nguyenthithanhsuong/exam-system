import test from "node:test";
import assert from "node:assert/strict";
import { createPersistentRegistry } from "../persistent-auth.mjs";
const secret = "fixture-secret-".repeat(4);
function fake() {
  const rows = new Map();
  const matches = (r, w) =>
    Object.entries(w).every(([k, v]) =>
      typeof v === "object" && v !== null
        ? "lte" in v
          ? r[k] <= v.lte
          : "gt" in v
            ? r[k] > v.gt
            : "not" in v
              ? r[k] !== v.not
              : false
        : r[k] === v,
    );
  return {
    rows,
    findUnique: async ({ where }) =>
      structuredClone(rows.get(where.id) || null),
    count: async () => rows.size,
    create: async ({ data }) => {
      rows.set(data.id, structuredClone(data));
    },
    deleteMany: async ({ where }) => {
      let count = 0;
      for (const [id, row] of rows)
        if (matches(row, where)) {
          rows.delete(id);
          count++;
        }
      return { count };
    },
    updateMany: async ({ where, data }) => {
      let count = 0;
      for (const row of rows.values())
        if (matches(row, where)) {
          Object.assign(row, data);
          count++;
        }
      return { count };
    },
  };
}
test("refresh survives registry restart, expires and never persists plaintext", async () => {
  let now = 1_800_000_000_000;
  const db = fake(),
    opts = { clock: () => now, accessMs: 30000, sessionMs: 120000 };
  let r = createPersistentRegistry(db, "thi", secret, opts);
  const first = await r.create({ code: "SV1", role: "STUDENT", bundleId: "b" });
  assert.notEqual(
    db.rows.get(first.session.sid).refreshHash,
    first.refreshToken,
  );
  r = createPersistentRegistry(db, "thi", secret, opts);
  assert.equal((await r.access(first.token)).code, "SV1");
  now += 31000;
  assert.equal(await r.access(first.token), null);
  const second = await r.rotate(first.refreshToken);
  assert.equal((await r.access(second.token)).code, "SV1");
  await assert.rejects(r.rotate(first.refreshToken));
  await r.revoke(second.token);
  assert.equal(await r.access(second.token), null);
  await assert.rejects(r.rotate(second.refreshToken));
});
test("conditional rotation rejects concurrent replay; role revocation preserves admin", async () => {
  const db = fake(),
    r = createPersistentRegistry(db, "thi", secret);
  const sv = await r.create({ code: "SV1", role: "STUDENT" }),
    admin = await r.create({ code: "ADMIN", role: "ADMIN" });
  const results = await Promise.allSettled([
    r.rotate(sv.refreshToken),
    r.rotate(sv.refreshToken),
  ]);
  assert.equal(results.filter((x) => x.status === "fulfilled").length, 1);
  await r.revokeWhere({ role: { not: "ADMIN" } });
  assert.equal(await r.access(sv.token), null);
  assert.equal((await r.access(admin.token)).role, "ADMIN");
});
test("credential changes invalidate old access and refresh sessions", async () => {
  const db = fake();
  const a = createPersistentRegistry(db, "khao-thi", secret, {
    credentialVersion: "old",
  });
  const login = await a.create({ code: "admin", role: "ADMIN" });
  const b = createPersistentRegistry(db, "khao-thi", secret, {
    credentialVersion: "new",
  });
  assert.equal(await b.access(login.token), null);
  await assert.rejects(b.rotate(login.refreshToken));
});
