import test from "node:test";
import assert from "node:assert/strict";
import {
  normalizeProctorAccounts,
  proctorAccountKey,
} from "../thi/proctor-accounts.mjs";

const account = (overrides = {}) => ({
  code: "GV3455",
  name: "Thái Quang Cường",
  campaignId: "CAMPAIGN-1",
  bundleId: "BUNDLE-1",
  roomCode: "M1",
  pinHash: "hash-first",
  pinVault: { pin: "FIRSTPIN01" },
  ...overrides,
});

test("same proctor across bundles in one campaign is normalized to one stable account", () => {
  const source = {
    "BUNDLE-1:GV3455": account(),
    "BUNDLE-2:GV3455": account({
      bundleId: "BUNDLE-2",
      roomCode: "M3",
      pinHash: "hash-duplicate",
      pinVault: { pin: "SECONDPIN2" },
    }),
    "BUNDLE-3:GV3455": account({
      bundleId: "BUNDLE-3",
      roomCode: "M2",
      pinHash: "hash-third",
      pinVault: { pin: "THIRDPIN03" },
    }),
  };

  const result = normalizeProctorAccounts(source);
  const key = proctorAccountKey("CAMPAIGN-1", "gv3455");
  assert.equal(result.changed, true);
  assert.deepEqual(Object.keys(result.proctors), [key]);
  assert.equal(result.proctors[key].pinHash, "hash-first");
  assert.deepEqual(result.proctors[key].roomCodes, ["M1", "M2", "M3"]);
  assert.deepEqual(result.proctors[key].bundleIds, ["BUNDLE-1", "BUNDLE-2", "BUNDLE-3"]);
});

test("same proctor code in different campaigns remains separate", () => {
  const result = normalizeProctorAccounts({
    "BUNDLE-1:GV3455": account(),
    "BUNDLE-2:GV3455": account({
      campaignId: "CAMPAIGN-2",
      bundleId: "BUNDLE-2",
      roomCode: "M2",
      pinHash: "hash-campaign-2",
      pinVault: { pin: "CAMPAIGN2PIN" },
    }),
  });
  assert.equal(Object.keys(result.proctors).length, 2);
  assert.equal(result.proctors[proctorAccountKey("CAMPAIGN-1", "GV3455")].pinHash, "hash-first");
  assert.equal(result.proctors[proctorAccountKey("CAMPAIGN-2", "GV3455")].pinHash, "hash-campaign-2");
});

test("normalization is idempotent and preserves an existing canonical PIN", () => {
  const source = {
    [proctorAccountKey("CAMPAIGN-1", "GV3455")]: account({
      pinHash: "canonical-hash",
      pinVault: { pin: "CANONICAL1" },
      roomCodes: ["M1", "M3"],
      bundleIds: ["BUNDLE-1", "BUNDLE-2"],
    }),
    "BUNDLE-3:GV3455": account({
      bundleId: "BUNDLE-3",
      roomCode: "M2",
      pinHash: "legacy-hash",
      pinVault: { pin: "LEGACYPIN03" },
    }),
  };
  const first = normalizeProctorAccounts(source);
  const second = normalizeProctorAccounts(first.proctors);
  const canonical = first.proctors[proctorAccountKey("CAMPAIGN-1", "GV3455")];
  assert.equal(canonical.pinHash, "canonical-hash");
  assert.deepEqual(canonical.roomCodes, ["M1", "M2", "M3"]);
  assert.equal(second.changed, false);
  assert.deepEqual(second.proctors, first.proctors);
});

test("unrecognized legacy records are preserved instead of silently deleted", () => {
  const source = { legacy: { code: "GVX", roomCode: "M5", legacy: true } };
  const result = normalizeProctorAccounts(source);
  assert.deepEqual(result.proctors, source);
  assert.equal(result.changed, false);
});

test("campaign-scoped proctor normalization preserves per-session primary/secondary assignments", () => {
  const result = normalizeProctorAccounts({
    [proctorAccountKey("CAMPAIGN-1", "GV3455")]: account({
      assignments: [
        { bundleId: "BUNDLE-1", roomCode: "M1", role: "PRIMARY" },
        { bundleId: "BUNDLE-2", roomCode: "M2", role: "SECONDARY" },
      ],
    }),
  });
  const normalized = result.proctors[proctorAccountKey("CAMPAIGN-1", "GV3455")];
  assert.deepEqual(normalized.assignments, [
    { bundleId: "BUNDLE-1", roomCode: "M1", role: "PRIMARY", plannedStart: null, subjectName: null },
    { bundleId: "BUNDLE-2", roomCode: "M2", role: "SECONDARY", plannedStart: null, subjectName: null },
  ]);
});
