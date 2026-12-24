import test from "node:test";
import assert from "node:assert/strict";
import {
  decodeMultiRoomData,
  encodeMultiRoomData,
  LEGACY_STATE_KEY,
} from "../lan-multi-room-codec.mjs";
import { keyFor, lanMultiRoomTables } from "../tables.mjs";
import { openMultiRoomStore } from "../multi-room-store.mjs";
import { emptyRoomState } from "../lan-codec.mjs";

function createMemoryDb(seed = {}) {
  const store = {
    LanRoom: [],
    LanPendingPackage: [],
    LanCampaignKey: [],
    LanAccount: [],
    LanArchive: [],
    LanRoomMeta: [],
    AppMeta: [],
    ...structuredClone(seed),
  };
  let revision = 1n;
  const makeModel = (table) => {
    const pk = keyFor(table);
    return {
      async findMany() {
        return structuredClone(store[table]);
      },
      async createMany({ data }) {
        for (const row of data) store[table].push(structuredClone(row));
        revision++;
        return { count: data.length };
      },
      async update({ where, data }) {
        const idx = store[table].findIndex((r) => r[pk] === where[pk]);
        if (idx < 0) throw Error(`Missing ${table} row ${where[pk]}`);
        store[table][idx] = { ...store[table][idx], ...structuredClone(data) };
        revision++;
        return store[table][idx];
      },
      async deleteMany({ where }) {
        const drop = new Set(where[pk].in);
        const before = store[table].length;
        store[table] = store[table].filter((r) => !drop.has(r[pk]));
        if (store[table].length !== before) revision++;
        return { count: before - store[table].length };
      },
    };
  };
  const db = {
    store,
    storeRevision: {
      async findUnique() {
        return { id: 1, revision };
      },
    },
    async $transaction(fn) {
      return fn(db);
    },
    async $queryRaw() {
      return [{ "?column?": 1 }];
    },
    async $disconnect() {},
  };
  for (const t of [...lanMultiRoomTables, "AppMeta"]) {
    db[t[0].toLowerCase() + t.slice(1)] = makeModel(t);
  }
  return db;
}

test("lanMultiRoomTables declares all six normalized tables and exact primary keys", () => {
  assert.deepEqual(lanMultiRoomTables, [
    "LanRoom",
    "LanPendingPackage",
    "LanCampaignKey",
    "LanAccount",
    "LanArchive",
    "LanRoomMeta",
  ]);
  assert.equal(keyFor("LanRoom"), "code");
  assert.equal(keyFor("LanPendingPackage"), "bundleId");
  assert.equal(keyFor("LanCampaignKey"), "campaignId");
  assert.equal(keyFor("LanAccount"), "id");
  assert.equal(keyFor("LanArchive"), "id");
  assert.equal(keyFor("LanRoomMeta"), "key");
});

test("codec round-trips rooms, pending packages, campaign keys, accounts and archives losslessly", () => {
  const input = {
    rooms: {
      M1: {
        ...emptyRoomState(),
        startedAt: "2026-12-24T01:00:00Z",
        bundle: {
          bundleId: "b-1",
          campaign: { id: "c-1", name: "Kỳ cuối", subjectName: "CSDL" },
          room: { id: "r-1", code: "M1", physicalCode: "LAB-1" },
          students: [{ code: "SV1" }, { code: "SV2" }],
        },
        attempts: { SV1: { status: "SUBMITTED" } },
      },
    },
    pendingPackages: [
      {
        bundleId: "b-2",
        campaignId: "c-1",
        subjectName: "CTDL",
        stagedAt: "2026-12-24T00:00:00Z",
        bundle: {
          bundleId: "b-2",
          campaign: { id: "c-1", subjectName: "CTDL" },
          room: { id: "r-2", physicalCode: "LAB-2" },
        },
      },
    ],
    accounts: {
      campaignKeys: { "c-1": { rooms: [{ roomId: "r-1", physicalCode: "LAB-1" }] } },
      proctors: { GT1: { code: "GT1", bundleId: "b-1", roomCode: "M1" } },
      featureFlag: true,
    },
    archived: [
      {
        kind: "CLOSED",
        roomCode: "M2",
        reason: "done",
        at: "2026-12-23T10:00:00Z",
        state: {
          bundle: {
            bundleId: "b-0",
            campaign: { id: "c-0" },
            room: { id: "r-0", physicalCode: "LAB-0" },
          },
          exports: [{ exportId: "ex-0", internalOnly: false }],
        },
      },
    ],
  };

  const encoded = encodeMultiRoomData(input);
  assert.equal(encoded.LanRoom.length, 1);
  assert.equal(encoded.LanRoom[0].studentCount, 2);
  assert.equal(encoded.LanRoom[0].submittedCount, 1);
  assert.equal(encoded.LanPendingPackage.length, 1);
  assert.equal(encoded.LanCampaignKey.length, 1);
  assert.equal(encoded.LanAccount.length, 1);
  assert.equal(encoded.LanArchive.length, 1);
  assert.deepEqual(decodeMultiRoomData(encoded), input);
});

test("openMultiRoomStore migrates legacy AppMeta fallback and persists strictly to normalized tables", async () => {
  const legacyPayload = {
    rooms: {
      M1: {
        ...emptyRoomState(),
        bundle: {
          bundleId: "legacy-b1",
          campaign: { id: "c-legacy", name: "Kỳ cũ", subjectName: "MMT" },
          room: { id: "r-legacy", code: "M1", physicalCode: "P101" },
          students: [{ code: "SV01" }],
        },
      },
    },
    pendingPackages: [],
    accounts: {
      campaignKeys: { "c-legacy": { rooms: [{ roomId: "r-legacy", physicalCode: "P101" }] } },
      proctors: { GT01: { code: "GT01", bundleId: "legacy-b1", roomCode: "M1" } },
    },
    archived: [],
  };
  const db = createMemoryDb({
    AppMeta: [{ key: LEGACY_STATE_KEY, value: JSON.stringify(legacyPayload) }],
  });

  const store = await openMultiRoomStore(db);
  assert.equal(db.store.LanRoom.length, 5);
  assert.equal(db.store.LanCampaignKey.length, 1);
  assert.equal(db.store.LanAccount.length, 1);
  assert.equal(db.store.AppMeta.length, 1);
  const rooms = await store.roomList();
  assert.equal(rooms.find((r) => r.code === "M1")?.bundleId, "legacy-b1");
});
