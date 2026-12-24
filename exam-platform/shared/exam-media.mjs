const ALLOWED = new Set([
  "image/png",
  "image/jpeg",
  "image/gif",
  "image/webp",
  "application/pdf",
]);
const MAX_FILE_BYTES = 3 * 1024 * 1024;
const MAX_TOTAL_BYTES = 5 * 1024 * 1024;
const invalid = (message) => {
  throw Object.assign(Error(message), { status: 400 });
};

function signatureMatches(mime, bytes) {
  if (mime === "image/png")
    return bytes
      .subarray(0, 8)
      .equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  if (mime === "image/jpeg")
    return bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255;
  if (mime === "image/gif")
    return ["GIF87a", "GIF89a"].includes(
      bytes.subarray(0, 6).toString("ascii"),
    );
  if (mime === "image/webp")
    return (
      bytes.subarray(0, 4).toString("ascii") === "RIFF" &&
      bytes.subarray(8, 12).toString("ascii") === "WEBP"
    );
  return (
    mime === "application/pdf" &&
    bytes.subarray(0, 5).toString("ascii") === "%PDF-"
  );
}

export function normalizeExamMedia(items = []) {
  if (!Array.isArray(items) || items.length > 5)
    invalid("A question can contain at most five attachments");
  let total = 0;
  return items.map((item) => {
    const name = String(item?.name || "attachment")
      .replace(/[\r\n\\/]/g, "_")
      .slice(0, 120);
    const mime = String(item?.mime || "").toLowerCase();
    const data = String(item?.data || "");
    if (!ALLOWED.has(mime) || !/^[A-Za-z0-9+/]+={0,2}$/.test(data))
      invalid("Unsupported or invalid exam attachment");
    const bytes = Buffer.from(data, "base64");
    if (
      !bytes.length ||
      bytes.length > MAX_FILE_BYTES ||
      bytes.toString("base64") !== data
    )
      invalid("Exam attachment is empty, too large, or malformed");
    total += bytes.length;
    if (total > MAX_TOTAL_BYTES || !signatureMatches(mime, bytes))
      invalid(
        "Exam attachment exceeds the limit or does not match its file type",
      );
    return { name, mime, data };
  });
}
