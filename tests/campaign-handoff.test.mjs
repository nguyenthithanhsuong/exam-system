import test from "node:test";
import assert from "node:assert/strict";
import {
  validateCampaignKey,
  assertPackageInKey,
  assertUniquePackages,
  isEquipmentNotice,
  roomReleaseReady,
} from "../shared/campaign-handoff.mjs";
const room = (i, physicalCode = "LAB101") => ({
  roomId: `R${i}`,
  subjectId: `S${i}`,
  physicalCode,
  plannedStart: `2026-12-${10 + i}T08:00:00+07:00`,
  durationMinutes: 60,
});
const key = (id, rooms) =>
  validateCampaignKey({
    version: 1,
    campaignId: id,
    campaignCode: id,
    campaignName: "QA",
    rooms,
  });
const A = key("A", [room(1), room(2), room(3, "LAB102")]),
  B = key("B", [room(4)]);
const pkg = (k, r, bundleId = `${k.campaignId}-${r.roomId}`) => ({
  bundleId,
  campaign: {
    id: k.campaignId,
    subjectId: r.subjectId,
    plannedStart: r.plannedStart,
    durationMinutes: r.durationMinutes,
  },
  room: { id: r.roomId, physicalCode: r.physicalCode },
});
const [a, b, c] = A.rooms.map((r) => pkg(A, r)),
  d = pkg(B, B.rooms[0]);
test("key canonicalizes UTC and physical code, rejects invalid/missing/duplicate ca", () => {
  assert.equal(A.rooms[0].plannedStart, "2026-12-11T01:00:00.000Z");
  assert.throws(() => key("A", []));
  assert.throws(() => key("A", [room(1), room(1)]));
  assert.throws(() => key("A", [{ ...room(1), plannedStart: "bad" }]));
});

test("same physical room can appear more than once in a campaign key only when schedule windows do not overlap", () => {
  assert.doesNotThrow(() => key("MULTI", [
    { ...room(1), physicalCode: "LAB-M1", plannedStart: "2026-12-26T08:00:00+07:00", durationMinutes: 90 },
    { ...room(2), physicalCode: "LAB-M1", plannedStart: "2026-12-26T09:30:00+07:00", durationMinutes: 60 },
  ]));
  assert.throws(() => key("MULTI", [
    { ...room(1), physicalCode: "LAB-M1", plannedStart: "2026-12-26T08:00:00+07:00", durationMinutes: 90 },
    { ...room(2), physicalCode: "LAB-M1", plannedStart: "2026-12-26T09:00:00+07:00", durationMinutes: 60 },
  ]), /trùng giờ/);
});
test("package scope checks campaign, ca, subject, room, schedule", () => {
  assert.equal(assertPackageInKey(a, A).roomId, "R1");
  assert.throws(() => assertPackageInKey(d, A), { status: 403 });
  for (const change of [
    { room: { ...a.room, id: "UNKNOWN" } },
    { room: { ...a.room, physicalCode: "WRONG" } },
    { campaign: { ...a.campaign, subjectId: "WRONG" } },
    { campaign: { ...a.campaign, durationMinutes: 99 } },
  ])
    assert.throws(() => assertPackageInKey({ ...a, ...change }, A), {
      status: 409,
    });
});
test("rejects duplicate ca even if bundleId changed; supports >5 ca in batch", () => {
  assert.throws(
    () => assertUniquePackages([a, { ...a, bundleId: "reissued" }]),
    { status: 409 },
  );
  assert.throws(() => assertUniquePackages([a], [a]), { status: 409 });
  assert.doesNotThrow(() =>
    assertUniquePackages(
      Array.from({ length: 12 }, (_, i) => ({
        ...a,
        bundleId: "B" + i,
        room: { ...a.room, id: "R" + i },
      })),
    ),
  );
});
test("unimported declared ca and other registered campaign block result release; other physical room does not", () => {
  assert.equal(roomReleaseReady("LAB101", [A, B], [a]), false);
  assert.equal(roomReleaseReady("LAB101", [A, B], [a, b]), false);
  assert.equal(roomReleaseReady("LAB101", [A, B], [a, b, d]), true);
  assert.equal(roomReleaseReady("LAB102", [A, B], [c]), true);
  assert.equal(roomReleaseReady("LAB101", [A], [a, b], [d]), false);
  assert.equal(roomReleaseReady("LAB101", [], [a, b]), false);
});
test("only explicit equipment notice by chair/proctor reaches Admin", () => {
  for (const reporterRole of ["STUDENT", "ADMIN", "CHAIR", "PROCTOR"])
    assert.equal(
      isEquipmentNotice({
        category: "Thiết bị",
        notifyAdmin: true,
        reporterRole,
      }),
      ["CHAIR", "PROCTOR"].includes(reporterRole),
    );
  assert.equal(
    isEquipmentNotice({ category: "Thiết bị", reporterRole: "CHAIR" }),
    false,
  );
  assert.equal(
    isEquipmentNotice({
      category: "Mạng",
      notifyAdmin: true,
      reporterRole: "CHAIR",
    }),
    false,
  );
});
