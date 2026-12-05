import test from "node:test";
import assert from "node:assert/strict";
import { seal, unseal, digestEnvelope } from "../../khao-thi/secure.mjs";
import {
  recoverReceiptChecksum,
  receiptFor,
} from "../../khao-thi/receipt-recovery.mjs";
process.env.EXAM_TRANSFER_KEY = "test-only-receipt-recovery-secret-123456";
const p = {
  version: 1,
  exportId: "e",
  bundleId: "b",
  campaignId: "c",
  roomId: "r",
  attempts: [
    {
      studentCode: "SV1",
      status: "SUBMITTED",
      answers: { q: 0 },
      extensions: 0,
    },
  ],
  incidents: [],
  audit: [],
};
const record = {
  exportId: "e",
  bundleId: "b",
  campaignId: "c",
  roomId: "r",
  receivedAt: "2026-12-04T00:00:00Z",
  paperSnapshot: { questions: [{ id: "q" }] },
  results: [
    {
      studentCode: "SV1",
      status: "SUBMITTED",
      answers: { q: 0 },
      extensions: 0,
      attemptDetail: null,
    },
  ],
  incidents: [],
  audit: [],
};
test("legacy recovery verifies original envelope and produces LAN-compatible receipt without rewriting results", () => {
  const e = seal("exam-result", p),
    r = structuredClone(record);
  const sum = recoverReceiptChecksum(r, e);
  assert.equal(sum, digestEnvelope(e));
  assert.deepEqual(r, record);
  r.resultChecksum = sum;
  const ack = unseal("exam-receipt", receiptFor(r).receipt);
  assert.equal(ack.checksum, digestEnvelope(e));
  assert.equal(ack.receivedAt, r.receivedAt);
  assert.equal(ack.exportId, p.exportId);
  assert.equal(recoverReceiptChecksum(r, e), sum);
  assert.throws(() => recoverReceiptChecksum(r, seal("exam-result", p)), {
    status: 409,
  });
});
test("legacy recovery rejects wrong room, changed answers, incidents, and corrupted envelope", () => {
  for (const wrong of [
    { ...p, roomId: "other" },
    { ...p, attempts: [{ ...p.attempts[0], answers: { q: 1 } }] },
    { ...p, incidents: [{ id: "wrong" }] },
  ])
    assert.throws(
      () => recoverReceiptChecksum(record, seal("exam-result", wrong)),
      { status: 409 },
    );
  assert.throws(() => recoverReceiptChecksum(record, {}), { status: 400 });
});
