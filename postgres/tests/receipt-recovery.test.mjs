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

test("campaign receipt ZIP contains one signed receipt per received result and a manifest", async (t) => {
  const { mkdtempSync, rmSync } = await import("node:fs");
  const { tmpdir } = await import("node:os");
  const { join } = await import("node:path");
  const { zipOfficeToFile, unzipOffice } = await import("../../shared/office-xlsx.mjs");
  const { buildCampaignReceiptsToFile } = await import("../../khao-thi/receipt-recovery.mjs");
  const dir = mkdtempSync(join(tmpdir(), "receipt-zip-test-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const input = [
    { ...record, exportId: "e1", resultChecksum: "sum1", roomSnapshot: { code: "M1" } },
    { ...record, exportId: "e2", resultChecksum: "sum2", roomId: "r2", bundleId: "b2", roomSnapshot: { code: "M2" } },
    { ...record, exportId: "e3", resultChecksum: null, roomSnapshot: { code: "M3" } },
  ];
  const outputPath = join(dir, "receipts.zip");
  const result = await buildCampaignReceiptsToFile({
    campaign: { id: "c", code: "C1", name: "Kỳ thi thử" },
    imports: input,
    outputPath,
    zipOfficeToFile,
  });
  assert.equal(result.receiptCount, 2);
  assert.equal(result.missingCount, 1);
  const files = unzipOffice(await import("node:fs").then(({ readFileSync }) => readFileSync(outputPath)));
  assert.equal(files.size, 3);
  const manifest = JSON.parse(files.get("manifest.json"));
  assert.equal(manifest.receiptCount, 2);
  const receiptFile = [...files.keys()].find((name) => name.endsWith("e1.receipt.json"));
  const envelope = JSON.parse(files.get(receiptFile));
  assert.equal(unseal("exam-receipt", envelope).exportId, "e1");
});
