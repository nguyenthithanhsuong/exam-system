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
    campaignCancellations: [],
    scheduledSessions: [
      {
        bundleId: "b-scheduled",
        roomCode: "M1",
        campaignId: "c-1",
        assignedAt: "2026-12-24T00:00:00Z",
        state: {
          ...emptyRoomState(),
          bundle: {
            bundleId: "b-scheduled",
            campaign: { id: "c-1", plannedStart: "2026-12-26T08:00:00+07:00", durationMinutes: 60 },
            room: { id: "r-scheduled", code: "M1", physicalCode: "LAB-1" },
            students: [{ code: "SV3" }],
          },
        },
      },
    ],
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


test("one physical room supports multiple non-overlapping sessions and promotes the next session on close", async () => {
  const db = createMemoryDb();
  const store = await openMultiRoomStore(db);
  const makeBundle = (bundleId, roomId, plannedStart, durationMinutes = 90) => ({
    bundleId,
    campaign: {
      id: "campaign-multi",
      name: "Kỳ thi nhiều phiên",
      plannedStart,
      durationMinutes,
      subjectId: "subject-1",
    },
    room: { id: roomId, code: "", physicalCode: "LAB-MULTI" },
    paper: { title: `Đề ${bundleId}`, questions: [] },
    students: [{ code: `SV-${bundleId}` }],
    proctors: [],
  });
  const packages = [
    makeBundle("multi-1", "room-1", "2026-12-26T08:00:00+07:00"),
    makeBundle("multi-2", "room-2", "2026-12-26T09:30:00+07:00"),
    makeBundle("multi-overlap", "room-3", "2026-12-26T09:00:00+07:00", 30),
  ];
  await store.stagePackages(packages.map((bundle) => ({
    bundleId: bundle.bundleId,
    campaignId: bundle.campaign.id,
    subjectName: "Môn thử nghiệm",
    stagedAt: "2026-12-25T00:00:00.000Z",
    bundle,
  })));

  const first = await store.assignPendingPackage("multi-1", "M1");
  assert.equal(first.scheduled, false);
  const second = await store.assignPendingPackage("multi-2", "M1");
  assert.equal(second.scheduled, true);
  assert.equal((await store.scheduledPackages("campaign-multi")).length, 1);
  const persisted = decodeMultiRoomData({
    ...db.store,
    AppMeta: [],
  });
  assert.equal(persisted.scheduledSessions.length, 1, "queued session survives normalized metadata persistence");
  await assert.rejects(
    store.assignPendingPackage("multi-overlap", "M1"),
    (error) => error.status === 409 && /Trùng giờ/.test(error.message),
  );
  assert.equal((await store.pendingPackages()).length, 1, "overlapping package stays pending");

  await store.select("M1");
  await store.closeBundle("kết thúc phiên đầu", "CLOSE_M1", true);
  assert.equal(store.state.bundle?.bundleId, "multi-2", "next session is promoted without automatically opening the room");
  assert.equal(store.state.startedAt, null);
  assert.equal(store.state.lastClosure?.bundleId, "multi-1", "closure metadata remains tied to the completed session after promotion");
  assert.equal((await store.scheduledPackages("campaign-multi")).length, 0);
  const room = (await store.roomList()).find((item) => item.code === "M1");
  assert.equal(room.active, true);
  assert.equal(room.bundleId, "multi-2");
  assert.equal(room.retained, true);
  assert.deepEqual((await store.loginSessions("M1")).map(x=>[x.state.bundle.bundleId,x.archived]), [["multi-2",false],["multi-1",true]]);
  assert.equal(await store.selectForBundle("multi-1"),true);
  assert.equal(store.isArchived,true);
  assert.equal(store.state.bundle.bundleId,"multi-1");
  await assert.rejects(store.save(), {status:409});
  await store.refresh();
  assert.equal(store.state.bundle.bundleId,"multi-1");
  assert.equal((await store.stateForBundle("multi-2")).bundle.bundleId,"multi-2");
  await store.select("M1");
  assert.equal(store.isArchived,false);
  assert.equal(store.state.bundle.bundleId,"multi-2");
});

test("proctor assignments expose primary/secondary per room session, including the queued next session", async () => {
  const db = createMemoryDb();
  const store = await openMultiRoomStore(db);
  const makeBundle = (bundleId, roomCode, plannedStart, proctors) => ({
    bundleId,
    campaign: { id: "campaign-roles", subjectName: `Môn ${bundleId}`, plannedStart, durationMinutes: 60 },
    room: { id: `room-${bundleId}`, code: roomCode, physicalCode: "LAB-ROLES" },
    paper: { questions: [] },
    students: [{ code: `SV-${bundleId}` }],
    proctors,
  });
  const activeBundle = makeBundle("role-active", "M1", "2026-12-25T08:00:00+07:00", [
    { code: "GV01", name: "An" },
    { code: "GV02", name: "Bình" },
  ]);
  const queuedBundle = makeBundle("role-queued", "M1", "2026-12-25T09:00:00+07:00", [
    { code: "GV02", name: "Bình" },
    { code: "GV01", name: "An" },
  ]);
  await store.select("M1");
  store.state = { ...emptyRoomState(), bundle: activeBundle, startedAt: "2026-12-25T08:00:00+07:00" };
  await store.save();
  await store.stagePackages([{
    bundleId: queuedBundle.bundleId,
    campaignId: queuedBundle.campaign.id,
    subjectName: queuedBundle.campaign.subjectName,
    stagedAt: "2026-12-25T00:00:00.000Z",
    bundle: queuedBundle,
  }]);
  const assigned = await store.assignPendingPackage("role-queued", "M1");
  assert.equal(assigned.scheduled, true);

  const assignments = await store.proctorAssignments("campaign-roles");
  assert.deepEqual(
    assignments.map(({ bundleId, roomCode, code, role }) => ({ bundleId, roomCode, code, role })),
    [
      { bundleId: "role-active", roomCode: "M1", code: "GV01", role: "PRIMARY" },
      { bundleId: "role-active", roomCode: "M1", code: "GV02", role: "SECONDARY" },
      { bundleId: "role-queued", roomCode: "M1", code: "GV02", role: "PRIMARY" },
      { bundleId: "role-queued", roomCode: "M1", code: "GV01", role: "SECONDARY" },
    ],
  );
});


test("chair campaign cancellation removes only the selected campaign and preserves a PII-free tombstone", async () => {
  const targetBundle = {
    bundleId: "cancel-active", campaign: { id: "cancel-c1", code: "CANCEL-1", subjectName: "Toán", plannedStart: "2026-12-26T08:00:00+07:00", durationMinutes: 60 },
    room: { id: "cancel-room-1", code: "M1", physicalCode: "LAB-C1" }, students: [{ code: "SV-SECRET", name: "Student One" }], proctors: [{ code: "GV-SECRET", name: "Proctor One" }], paper: { questions: [] },
  };
  const otherBundle = {
    bundleId: "keep-active", campaign: { id: "keep-c2", code: "KEEP-2", subjectName: "Lý", plannedStart: "2026-12-26T08:00:00+07:00", durationMinutes: 60 },
    room: { id: "keep-room-2", code: "M2", physicalCode: "LAB-C2" }, students: [{ code: "SV-KEEP" }], proctors: [{ code: "GV-KEEP" }], paper: { questions: [] },
  };
  const targetQueued = {
    bundleId: "cancel-queued", campaign: { id: "cancel-c1", code: "CANCEL-1", plannedStart: "2026-12-26T10:00:00+07:00", durationMinutes: 60 },
    room: { id: "cancel-room-queued", code: "M1", physicalCode: "LAB-C1" }, students: [{ code: "SV-Q" }], proctors: [], paper: { questions: [] },
  };
  const otherQueued = {
    bundleId: "keep-queued", campaign: { id: "keep-c2", code: "KEEP-2", plannedStart: "2026-12-26T10:00:00+07:00", durationMinutes: 60 },
    room: { id: "keep-room-queued", code: "M2", physicalCode: "LAB-C2" }, students: [{ code: "SV-Q2" }], proctors: [], paper: { questions: [] },
  };
  const data = {
    rooms: {
      M1: { ...emptyRoomState(), bundle: targetBundle, startedAt: "2026-12-26T08:00:00+07:00" },
      M2: { ...emptyRoomState(), bundle: otherBundle, startedAt: "2026-12-26T08:00:00+07:00", queue: [
        { bundleId: "cancel-queued-in-other-room", campaignId: "cancel-c1", bundle: targetQueued },
        { bundleId: "keep-queued-in-other-room", campaignId: "keep-c2", bundle: otherQueued },
      ] },
    },
    archived: [
      { kind: "CLOSED", roomCode: "M1", state: { ...emptyRoomState(), bundle: { ...targetBundle, bundleId: "cancel-old" }, exports: [] } },
      { kind: "CLOSED", roomCode: "M2", state: { ...emptyRoomState(), bundle: { ...otherBundle, bundleId: "keep-old" }, exports: [] } },
    ],
    pendingPackages: [
      { bundleId: "cancel-pending", campaignId: "cancel-c1", bundle: { ...targetQueued, bundleId: "cancel-pending" } },
      { bundleId: "keep-pending", campaignId: "keep-c2", bundle: { ...otherQueued, bundleId: "keep-pending" } },
    ],
    scheduledSessions: [
      { bundleId: targetQueued.bundleId, campaignId: "cancel-c1", roomCode: "M1", state: { ...emptyRoomState(), bundle: targetQueued } },
      { bundleId: otherQueued.bundleId, campaignId: "keep-c2", roomCode: "M2", state: { ...emptyRoomState(), bundle: otherQueued } },
    ],
    accounts: {
      campaignKeys: { "cancel-c1": { campaignCode: "CANCEL-1" }, "keep-c2": { campaignCode: "KEEP-2" } },
      chairs: { chair1: { code: "CT1", campaignId: "cancel-c1" }, chair2: { code: "CT2", campaignId: "keep-c2" } },
      proctors: { proctor1: { code: "GV1", campaignId: "cancel-c1" }, proctor2: { code: "GV2", campaignId: "keep-c2" } },
    },
    campaignCancellations: [],
  };
  const encoded = encodeMultiRoomData(data);
  const db = createMemoryDb({ ...encoded, AppMeta: [] });
  const store = await openMultiRoomStore(db, emptyRoomState(), { initialize: false });
  await assert.rejects(store.cancelCampaign("cancel-c1", "Hủy kỳ thi do thay đổi lịch", "wrong"), { status: 400 });
  const result = await store.cancelCampaign("cancel-c1", "Hủy kỳ thi do thay đổi lịch", "CANCEL_CAMPAIGN_CANCEL-1");
  assert.equal(result.canceled, true);
  assert(result.bundleIds.includes("cancel-active"));
  const persisted = decodeMultiRoomData({ ...db.store, AppMeta: [] });
  assert.equal(persisted.rooms.M1.bundle, null);
  assert.equal(persisted.rooms.M2.bundle.bundleId, "keep-active");
  assert.deepEqual(persisted.rooms.M2.queue.map((item) => item.bundleId), ["keep-queued-in-other-room"], "canceled queued package is removed even when another campaign is active in that room");
  assert.deepEqual(persisted.pendingPackages.map((item) => item.bundleId), ["keep-pending"]);
  assert.deepEqual(persisted.scheduledSessions.map((item) => item.bundleId), ["keep-queued"]);
  assert.deepEqual(persisted.archived.map((item) => item.state.bundle.bundleId), ["keep-old"]);
  assert.deepEqual(Object.values(persisted.accounts.chairs).map((item) => item.campaignId), ["keep-c2"]);
  assert.deepEqual(Object.values(persisted.accounts.proctors).map((item) => item.campaignId), ["keep-c2"]);
  assert.equal(persisted.accounts.campaignKeys["cancel-c1"], undefined);
  assert.deepEqual(persisted.campaignCancellations.map(({ campaignId, campaignCode }) => ({ campaignId, campaignCode })), [{ campaignId: "cancel-c1", campaignCode: "CANCEL-1" }]);
  assert.equal(JSON.stringify(persisted.campaignCancellations).includes("SV-SECRET"), false);
});

test("chair closes only an acknowledged campaign; retains unrelated archived sessions",async()=>{
  const bundle = (id,campaignId,roomId,code)=>({bundleId:id,campaign:{id:campaignId,code},room:{id:roomId,code:"M1",physicalCode:"LAB"},students:[],proctors:[],paper:{questions:[]}});
  const a=bundle("closed-1","c1","r1","C1"), b=bundle("closed-2","c2","r2","C2");
  const data={rooms:{M1:emptyRoomState()},archived:[
    {kind:"CLOSED",roomCode:"M1",state:{...emptyRoomState(),bundle:a,exports:[{exportId:"e1",internalOnly:false}]}},
    {kind:"CLOSED",roomCode:"M1",state:{...emptyRoomState(),bundle:b,exports:[{exportId:"e2",internalOnly:false}]}}
  ],pendingPackages:[],scheduledSessions:[],accounts:{campaignKeys:{c1:{campaignCode:"C1",rooms:[{roomId:"r1"}]},c2:{campaignCode:"C2",rooms:[{roomId:"r2"}]}},chairs:{},proctors:{}},campaignCancellations:[]};
  let db=createMemoryDb({...encodeMultiRoomData(data),AppMeta:[]}), store=await openMultiRoomStore(db,emptyRoomState(),{initialize:false});
  await assert.rejects(store.closeCampaign("c1","CLOSE_CAMPAIGN_C1"),{status:409});
  data.archived[0].state.acknowledged={exportId:"e1"};
  db=createMemoryDb({...encodeMultiRoomData(data),AppMeta:[]});
  store=await openMultiRoomStore(db,emptyRoomState(),{initialize:false});
  await assert.rejects(store.closeCampaign("c1","CLOSE_CAMPAIGN_C2"),{status:400});
  await store.closeCampaign("c1","CLOSE_CAMPAIGN_C1");
  assert.equal(await store.selectForBundle("closed-1"),false);
  assert.equal(await store.selectForBundle("closed-2"),true);
  assert.equal((await store.loginSessions("M1")).length,1);
});
