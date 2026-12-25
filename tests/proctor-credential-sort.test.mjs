import test from "node:test";
import assert from "node:assert/strict";
import { sortProctorCredentialEntries } from "../frontend/runtime/proctor-credential-sort.js";

test("chair proctor PIN list sorts by room, then Vietnamese name", () => {
  const entries = [
    { label: "M3 · Trần Cẩm Hà", code: "GV1126", pin: "PIN-M3-2" },
    { label: "M2 · Lê Tuấn Hải", code: "GV1553", pin: "PIN-M2-2" },
    { label: "M2 · Đoàn Anh Quân", code: "GV1480", pin: "PIN-M2-1" },
    { label: "M3 · Cao Ngọc Đào", code: "GV3326", pin: "PIN-M3-1" },
    { label: "M1 · Thái Tường Quỳnh", code: "GV6186", pin: "PIN-M1-2" },
    { label: "M1 · Thái Quang Cường", code: "GV3455", pin: "PIN-M1-1" },
  ];

  const sorted = sortProctorCredentialEntries(entries);
  assert.deepEqual(
    sorted.map((entry) => entry.code),
    ["GV3455", "GV6186", "GV1480", "GV1553", "GV3326", "GV1126"],
  );
  assert.equal(entries[0].code, "GV1126", "sorting must not mutate the source list");
});

test("room sorting uses natural numeric order and supports multiple assigned rooms", () => {
  const sorted = sortProctorCredentialEntries([
    { label: "M10, M12 · Vũ Văn A", code: "GV0010" },
    { label: "M2 · Trần Văn B", code: "GV0002" },
    { label: "M1 (M1), M3 (M3) · Nguyễn Văn C", code: "GV0001" },
  ]);

  assert.deepEqual(sorted.map((entry) => entry.code), ["GV0001", "GV0002", "GV0010"]);
});
