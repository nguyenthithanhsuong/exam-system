// Authenticated LAN envelope carried INSIDE Excel: XLSX is only a wrapper.
// No secrets/PIN/answers are stored as readable spreadsheet cells.
import { writeOfficeWorkbook, readOfficeWorkbook } from "./office-xlsx.mjs";
const HEADERS = ["Loại gói bảo mật", "Thứ tự", "Nội dung mã hóa"];
const TYPES = {
  package: "GOI_THI_LAN_V1",
  result: "KET_QUA_LAN_V1",
  receipt: "BIEN_NHAN_LAN_V1",
};
export function encodeExchangeXlsx(kind, envelope) {
  if (!TYPES[kind] || !envelope || envelope.format !== "exam-transfer-v1")
    throw Error("Gói bảo mật không hợp lệ");
  const source = JSON.stringify(envelope);
  if (source.length > 5_000_000) throw Error("Gói vượt giới hạn");
  const chunks = source.match(/[\s\S]{1,12000}/g) || [];
  return writeOfficeWorkbook(
    HEADERS,
    chunks.map((c, i) => [TYPES[kind], String(i + 1), c]),
    "Goi bao mat",
  );
}
export function decodeExchangeXlsx(kind, bytes) {
  if (!TYPES[kind]) throw Error("Loại gói không hợp lệ");
  const rows = readOfficeWorkbook(bytes, HEADERS);
  if (
    !rows.length ||
    rows.length > 500 ||
    rows.some(
      (r, i) =>
        r[0] !== TYPES[kind] ||
        Number(r[1]) !== i + 1 ||
        !r[2] ||
        r[2].length > 12000,
    )
  )
    throw Error("Excel gói bảo mật thiếu dữ liệu, sai thứ tự hoặc sai loại");
  const envelope = JSON.parse(rows.map((r) => r[2]).join(""));
  if (
    envelope.format !== "exam-transfer-v1" ||
    envelope.kind !==
      {
        package: "exam-package",
        result: "exam-result",
        receipt: "exam-receipt",
      }[kind]
  )
    throw Error("Excel không chứa đúng loại gói bảo mật");
  return envelope;
}
