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
