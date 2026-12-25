import test from "node:test";
import assert from "node:assert/strict";
import {
  archivedReportCampaigns,
  reportRoomSubjectId,
  reportSubjectIds,
} from "../../khao-thi/report-subjects.mjs";
const campaign = { id: "c", subjectIds: ["s1", "s2", "s3"] };
const rooms = [
  { id: "r1", subjectId: "s1", physicalCode: "LAB1" },
  { id: "r2", paperId: "p2", physicalCode: "LAB1" },
  { id: "r3", exports: [{ paperId: "p3" }] },
];
const data = {
  papers: [
    { id: "p2", campaignId: "c", subjectId: "s2" },
    { id: "p3", campaignId: "c", subjectId: "s3" },
  ],
  imports: [],
};
test("report subject IDs distinguish reused physical rooms and include subjects without rooms", () => {
  assert.deepEqual(
    rooms.map((room) => reportRoomSubjectId(data, campaign, room, [])),
    ["s1", "s2", "s3"],
  );
  assert.deepEqual(reportSubjectIds(data, campaign, rooms.slice(0, 2), []), [
    "s1",
    "s2",
    "s3",
  ]);
  assert.equal(
    reportRoomSubjectId(data, campaign, { id: "unknown" }, []),
    null,
  );
  assert.equal(
    reportRoomSubjectId(
      data,
      { id: "single", subjectIds: ["s1"] },
      { id: "legacy" },
      [],
    ),
    "s1",
  );
});
test("archived subjects come from paper snapshots, not live papers or shared room codes", () => {
  const campaignSnapshot = { id: "c", code: "C1", name: "Lịch sử" };
  const imports = [
    {
      campaignId: "c",
      roomId: "r1",
      campaignSnapshot,
      roomSnapshot: { id: "r1", physicalCode: "LAB1" },
      paperSnapshot: { subjectId: "s1" },
    },
    {
      campaignId: "c",
      roomId: "r2",
      campaignSnapshot,
      roomSnapshot: { id: "r2", physicalCode: "LAB1" },
      paperSnapshot: { subjectId: "s2" },
    },
    {
      campaignId: "c",
      roomId: "r3",
      campaignSnapshot,
      roomSnapshot: { id: "r3" },
      paperSnapshot: { subjectId: "s1" },
    },
  ];
  const archived = { papers: [], imports };
  assert.deepEqual(archivedReportCampaigns(archived), [
    { ...campaignSnapshot, subjectIds: ["s1", "s2"] },
  ]);
  assert.deepEqual(
    reportSubjectIds(
      archived,
      undefined,
      imports.map((x) => x.roomSnapshot),
      imports,
    ),
    ["s1", "s2"],
  );
  assert.equal(
    reportRoomSubjectId(
      archived,
      undefined,
      { id: "r2", subjectId: "stale" },
      imports,
    ),
    "s2",
  );
  assert.equal(
    reportRoomSubjectId(archived, undefined, { id: "unknown" }, imports),
    null,
  );
});

test("archived campaign keeps student/proctor and room snapshots but never returns credential secrets", () => {
  const archived = archivedReportCampaigns({
    archivedCampaigns: [{
      id: "c-keep", code: "KEEP-01", name: "Kỳ thi lưu trữ", subjectIds: ["s1"],
      students: [{ code: "SV1", name: "Nguyễn A", className: "Y1", pinHash: "never-return" }],
      proctors: [{ code: "GV1", name: "Trần B", pinVault: "never-return" }],
      rooms: [{ id: "r1", code: "M1", physicalCode: "LAB1", students: ["SV1"], exports: [{ exportId: "e1", packageEnvelope: "never-return" }] }],
      papers: [{ id: "p1", title: "Đề đã lưu" }],
    }],
    imports: [],
  });
  assert.equal(archived.length, 1);
  assert.equal(archived[0].students[0].name, "Nguyễn A");
  assert.equal(archived[0].proctors[0].name, "Trần B");
  assert.equal(archived[0].rooms[0].physicalCode, "LAB1");
  assert.equal("pinHash" in archived[0].students[0], false);
  assert.equal("pinVault" in archived[0].proctors[0], false);
  assert.equal("packageEnvelope" in archived[0].rooms[0].exports[0], false);
});
