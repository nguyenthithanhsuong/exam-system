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
    if (!ALLOWED.has(mime) || data.length > Math.ceil(MAX_FILE_BYTES / 3) * 4 || !/^[A-Za-z0-9+/]+={0,2}$/.test(data))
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
    if (mime.startsWith("image/")) imageDimensions(mime, bytes);
    return { name, mime, data };
  });
}

// Bound decoded pixel count as well as compressed byte count; no image decoder
// or remote lookup is invoked by the server.
export function imageDimensions(mime, b) {
  let width, height;
  if (mime === "image/png" && b.length >= 24 && b.toString("ascii",12,16) === "IHDR") {
    width = b.readUInt32BE(16); height = b.readUInt32BE(20);
  } else if (mime === "image/gif" && b.length >= 13) {
    width = b.readUInt16LE(6); height = b.readUInt16LE(8);
  } else if (mime === "image/jpeg") {
    for (let i = 2; i + 4 < b.length;) {
      if (b[i++] !== 255) break;
      while (b[i] === 255) i++;
      const marker = b[i++];
      if (marker === 0xd9 || marker === 0xda || i+2 > b.length) break;
      if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) continue;
      const len = b.readUInt16BE(i);
      if (len < 2 || i + len > b.length) break;
      if ([0xc0,0xc1,0xc2,0xc3,0xc5,0xc6,0xc7,0xc9,0xca,0xcb,0xcd,0xce,0xcf].includes(marker) && len >= 8) {
        height = b.readUInt16BE(i+3); width = b.readUInt16BE(i+5); break;
      }
      i += len;
    }
  } else if (mime === "image/webp" && b.length >= 25) {
    const kind = b.toString("ascii",12,16);
    if (kind === "VP8X" && b.length >= 30) { width = 1+b.readUIntLE(24,3); height = 1+b.readUIntLE(27,3); }
    else if (kind === "VP8 " && b.length >= 30 && b[23]===0x9d && b[24]===0x01 && b[25]===0x2a) {
      width = b.readUInt16LE(26)&0x3fff; height = b.readUInt16LE(28)&0x3fff;
    } else if (kind === "VP8L" && b[20] === 0x2f) {
      const bits=b.readUInt32LE(21); width=1+(bits&0x3fff); height=1+((bits>>>14)&0x3fff);
    }
  }
  if (!width || !height || width > 8192 || height > 8192 || width*height > 32_000_000)
    invalid("Kích thước ảnh không hợp lệ hoặc quá lớn (tối đa 8192 px mỗi chiều, 32 MP)");
  return {width,height};
}
