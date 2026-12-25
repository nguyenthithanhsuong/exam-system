import { isDeepStrictEqual as equal } from "node:util";
import { unseal, digestEnvelope, seal } from "./secure.mjs";
import { validateAttemptDetail } from "../shared/attempt-detail.mjs";
const conflict = () => {
  throw Object.assign(
    Error(
      "File kết quả gốc không khớp hồ sơ đã nhận; không thể khôi phục biên nhận",
    ),
    { status: 409 },
  );
};
export function recoverReceiptChecksum(record, envelope) {
  let p;
  try {
    p = unseal("exam-result", envelope);
  } catch {
    throw Object.assign(
      Error("File kết quả không hợp lệ hoặc sai khóa bàn giao"),
      { status: 400 },
    );
  }
  if (
    p.version !== 1 ||
    !record.exportId ||
    !record.bundleId ||
    !record.receivedAt ||
    ["exportId", "bundleId", "campaignId", "roomId"].some(
      (k) => p[k] !== record[k],
    )
  )
    conflict();
  const checksum = digestEnvelope(envelope);
  if (record.resultChecksum) {
    if (record.resultChecksum !== checksum) conflict();
    return checksum;
  }
  const qset = new Map(
    (record.paperSnapshot?.questions || []).map((q) => [q.id, q]),
  );
  const saved = record.results || [],
    attempts = p.attempts;
  if (
    !qset.size ||
    !saved.length ||
    !Array.isArray(attempts) ||
    attempts.length !== saved.length ||
    new Set(attempts.map((a) => a.studentCode)).size !== saved.length
  )
    conflict();
  for (const r of saved) {
    const a = attempts.find((x) => x.studentCode === r.studentCode);
    if (
      !a ||
      a.status !== r.status ||
      !equal(a.answers, r.answers) ||
      Number(a.extensions || 0) !== Number(r.extensions || 0) ||
      !equal(
        validateAttemptDetail(a.attemptDetail, qset, a.status, a.answers),
        r.attemptDetail || null,
      )
    )
      conflict();
  }
  if (
    !equal(p.incidents || [], record.incidents || []) ||
    !equal(p.audit || [], record.audit || [])
  )
    conflict();
  return checksum;
}
export function receiptFor(record) {
  return {
    exportId: record.exportId,
    receipt: seal("exam-receipt", {
      version: 1,
      exportId: record.exportId,
      bundleId: record.bundleId,
      campaignId: record.campaignId,
      roomId: record.roomId,
      receivedAt: record.receivedAt,
      checksum: record.resultChecksum,
    }),
  };
}

// Bundle every signed acknowledgement receipt for one campaign into a single
// portable ZIP. The archive intentionally contains no student roster or answers.
export async function buildCampaignReceiptsToFile({ campaign, imports, outputPath, zipOfficeToFile }) {
  if (!campaign?.id || typeof zipOfficeToFile !== "function")
    throw Error("Thiếu dữ liệu kỳ thi hoặc bộ tạo ZIP");
  const records = (imports || [])
    .filter((record) => record.campaignId === campaign.id && record.resultChecksum)
    .sort((a, b) => String(a.roomSnapshot?.code || a.roomId || "").localeCompare(String(b.roomSnapshot?.code || b.roomId || ""), "vi", { numeric: true }) || String(a.exportId || "").localeCompare(String(b.exportId || "")));
  if (!records.length)
    throw Object.assign(Error("Kỳ thi chưa có biên nhận kết quả nào để tải"), { status: 404 });
  const safe = (value) => String(value || "NA").replace(/[^A-Za-z0-9_-]+/g, "_").slice(0, 48) || "NA";
  const manifest = {
    format: "thi-lan-receipt-batch-v1",
    campaign: { id: campaign.id, code: campaign.code, name: campaign.name },
    createdAt: new Date().toISOString(),
    receiptCount: records.length,
    importedResultCount: (imports || []).filter((record) => record.campaignId === campaign.id).length,
    receipts: records.map((record) => ({
      exportId: record.exportId,
      room: record.roomSnapshot?.code || record.roomId,
      subject: record.paperSnapshot?.subjectName || record.subjectName || null,
      receivedAt: record.receivedAt,
      filename: `bien-nhan-${safe(record.roomSnapshot?.code || record.roomId)}-${safe(record.exportId)}.receipt.json`,
    })),
  };
  async function* entries() {
    yield ["manifest.json", JSON.stringify(manifest, null, 2)];
    for (let index = 0; index < records.length; index++) {
      const record = records[index];
      const receipt = receiptFor(record).receipt;
      yield [manifest.receipts[index].filename, JSON.stringify(receipt, null, 2)];
    }
  }
  const result = await zipOfficeToFile(entries(), outputPath, { maxBytes: 50_000_000 });
  return { ...result, receiptCount: records.length, missingCount: Math.max(0, manifest.importedResultCount - records.length) };
}
