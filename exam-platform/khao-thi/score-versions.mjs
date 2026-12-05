import { randomUUID } from "node:crypto";
const error = (message, status = 400) => {
  throw Object.assign(Error(message), { status });
};
export function scoreHistory(data, record, studentCode) {
  return (data.scoreVersions || [])
    .filter(
      (v) => v.resultImportId === record.id && v.studentCode === studentCode,
    )
    .sort((a, b) => a.version - b.version);
}
export function currentScore(data, record, studentCode) {
  const last = scoreHistory(data, record, studentCode).at(-1);
  return last
    ? {
        score: last.scoreHundredths / 100,
        maxScore: last.maxScoreHundredths / 100,
        version: last.version,
      }
    : null;
}
export function scorePublic(row) {
  return {
    ...row,
    score: row.scoreHundredths / 100,
    maxScore: row.maxScoreHundredths / 100,
  };
}
function hundredths(x, label) {
  if (
    typeof x !== "number" ||
    !Number.isFinite(x) ||
    x < 0 ||
    x > 1000 ||
    Math.abs(x * 100 - Math.round(x * 100)) > 1e-7
  )
    error(`${label} phải từ 0 đến 1000, tối đa 2 chữ số thập phân`);
  return Math.round(x * 100);
}
export function appendScoreVersion(
  data,
  record,
  result,
  body,
  actor,
  clock = () => new Date().toISOString(),
) {
  if (!["SUBMITTED", "AUTO_SUBMITTED"].includes(result.status))
    error("Chỉ ghi điểm cho bài đã nộp", 409);
  const history = scoreHistory(data, record, result.studentCode),
    last = history.at(-1),
    previous = last?.version || 0;
  if (!Number.isSafeInteger(body.expectedVersion) || body.expectedVersion < 0)
    error("Thiếu phiên bản điểm hợp lệ");
  if (body.expectedVersion !== previous)
    error("Điểm đã được cập nhật. Tải lại hồ sơ.", 409);
  const reason = typeof body.reason === "string" ? body.reason.trim() : "";
  if (reason.length < 8 || reason.length > 1000)
    error("Lý do phải từ 8 đến 1000 ký tự");
  const scoreHundredths = hundredths(body.score, "Điểm"),
    maxScoreHundredths = hundredths(body.maxScore, "Thang điểm");
  if (maxScoreHundredths === 0 || scoreHundredths > maxScoreHundredths)
    error("Điểm không nằm trong thang điểm");
  if (last && last.maxScoreHundredths !== maxScoreHundredths)
    error("Không được đổi thang điểm trong lịch sử phúc khảo", 409);
  if (last && last.scoreHundredths === scoreHundredths)
    error("Điểm mới phải khác điểm hiện tại", 409);
  const row = {
    id: randomUUID(),
    resultImportId: record.id,
    studentCode: result.studentCode,
    version: previous + 1,
    scoreHundredths,
    maxScoreHundredths,
    kind: last ? "APPEAL" : "INITIAL",
    reason,
    actor,
    createdAt: clock(),
  };
  (data.scoreVersions ??= []).push(row);
  return row;
}
