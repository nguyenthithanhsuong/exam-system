import test from "node:test";
import assert from "node:assert/strict";
import {
  prepareRoomPins,
  prepareCampaignPins,
} from "../khao-thi/room-pins.mjs";
import { zipOffice, unzipOffice } from "../shared/office-xlsx.mjs";
import { randomBytes } from "node:crypto";
function fixture(count = 12) {
  const students = Array.from({ length: count }, (_, i) => ({
    code: "SV" + i,
    pinHash: "hash" + i,
    pinVault: { campaignId: "C", studentCode: "SV" + i, pin: String(i) },
  }));
  const room = { students: students.map((s) => s.code), exports: [] };
  const c = { id: "C", students, rooms: [room, { ...room }] };
  let calls = 0,
    hashes = 0,
    active = 0,
    peak = 0;
  const work = async () => {
    active++;
    peak = Math.max(peak, active);
    await new Promise((r) => setTimeout(r, 2));
    active--;
  };
  const deps = {
    cache: new Map(),
    unseal: (_, v) => v,
    seal: (_, v) => v,
    makePin: () => "new-pin",
    pinHash: async (p) => {
      hashes++;
      await work();
      return "hash:" + p;
    },
    verifyPin: async (p, h) => {
      calls++;
      await work();
      return h === "hash" + p || h === "hash:" + p;
    },
    fail: (msg, status) => {
      throw Object.assign(Error(msg), { status });
    },
  };
  return { c, room, deps, counts: () => ({ calls, hashes, peak, active }) };
}
test("same student across rooms verifies once per request, bounded parallelism", async () => {
  const f = fixture();
  await prepareRoomPins(f.c, f.room, true, f.deps);
  await prepareRoomPins(f.c, f.c.rooms[1], true, f.deps);
  assert.deepEqual(f.counts(), { calls: 12, hashes: 0, peak: 4, active: 0 });
  await prepareRoomPins(f.c, f.room, true, { ...f.deps, cache: new Map() });
  assert.equal(f.counts().calls, 24);
});
test("new PIN generated once, shared across ca, stable ordering", async () => {
  const f = fixture();
  for (const s of f.c.students) {
    delete s.pinVault;
    delete s.pinHash;
  }
  const rows = await prepareRoomPins(f.c, f.room, true, f.deps);
  assert.deepEqual(
    rows.map((r) => r.student.code),
    f.room.students,
  );
  await prepareRoomPins(f.c, f.c.rooms[1], true, f.deps);
  assert.equal(f.counts().hashes, 12);
  assert.equal(f.counts().calls, 0);
});
test("campaign-wide PIN generated once per student and shared across all subjects and rooms", async () => {
  const f = fixture(3);
  for (const s of f.c.students) {
    delete s.pinVault;
    delete s.pinHash;
  }
  let seq = 0;
  f.deps.makePin = () => `SHARED00${++seq}`;
  f.c.rooms = [
    { students: ["SV0", "SV1"], exports: [] },
    { students: ["SV1", "SV2"], exports: [] },
    { students: ["SV0", "SV2"], exports: [] },
  ];
  const all = await prepareCampaignPins(
    f.c,
    ["SV0", "SV1", "SV1", "SV2", "SV0", "SV2"],
    false,
    f.deps,
  );
  assert.equal(f.counts().hashes, 3);
  assert.equal(f.counts().calls, 0);
  const byCode = new Map(all.map((e) => [e.student.code, e.pin]));
  assert.equal(byCode.size, 3);
  for (const room of f.c.rooms) {
    const roomRows = await prepareRoomPins(f.c, room, false, f.deps);
    for (const { student, pin } of roomRows) {
      assert.equal(pin, byCode.get(student.code));
    }
  }
  assert.equal(f.counts().hashes, 3);
});
test("bad hash aborts without changing any student or leaving KDF jobs active", async () => {
  const f = fixture();
  delete f.c.students[0].pinVault;
  delete f.c.students[0].pinHash;
  f.c.students[2].pinHash = "corrupt";
  const before = structuredClone(f.c);
  await assert.rejects(prepareRoomPins(f.c, f.room, true, f.deps), {
    status: 409,
  });
  assert.deepEqual(f.c, before);
  assert.equal(f.counts().active, 0);
  assert.equal(f.deps.cache.size, 0);
});
test("legacy hash preserved for package but cannot issue Excel PIN if previously published", async () => {
  const f = fixture(1);
  delete f.c.students[0].pinVault;
  f.room.exports.push({ bundleId: "old" });
  assert.equal((await prepareRoomPins(f.c, f.room, true, f.deps))[0].pin, null);
  await assert.rejects(prepareRoomPins(f.c, f.room, false, f.deps), {
    status: 409,
  });
  assert.equal(f.counts().hashes, 0);
});
test("changed hash is verified again even within same request", async () => {
  const f = fixture(1);
  await prepareRoomPins(f.c, f.room, true, f.deps);
  f.c.students[0].pinHash = "bad";
  await assert.rejects(prepareRoomPins(f.c, f.room, true, f.deps), {
    status: 409,
  });
  assert.equal(f.counts().calls, 2);
});
test("fast ZIP preserves exact content and interoperates with default ZIP reader", () => {
  const files = {
    "one.json": JSON.stringify({
      ciphertext: randomBytes(120000).toString("base64"),
    }),
    "two.json": '{"a":42}',
  };
  assert.deepEqual(
    Object.fromEntries(unzipOffice(zipOffice(files, { level: 1 }))),
    files,
  );
});

test("ZIP reader rejects corrupted CRC and declared-size abuse for every office format", () => {
  const zip = zipOffice({ "one.json": '{"a":42}' }),
    eocd = zip.length - 22,
    central = zip.readUInt32LE(eocd + 16);
  const corrupt = Buffer.from(zip);
  corrupt.writeUInt32LE(
    (zip.readUInt32LE(central + 16) ^ 1) >>> 0,
    central + 16,
  );
  assert.throws(() => unzipOffice(corrupt));
  corrupt.writeUInt32LE(corrupt.readUInt32LE(central + 16), 14);
  assert.throws(() => unzipOffice(corrupt), /CRC32/);
  const invalidSize = Buffer.from(zip);
  invalidSize.writeUInt32LE(1, central + 24);
  assert.throws(() => unzipOffice(invalidSize));
});
