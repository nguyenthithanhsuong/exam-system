import {
  createCipheriv,
  createDecipheriv,
  createHash,
  randomBytes,
} from "node:crypto";
import { deflateRawSync, inflateRawSync } from "node:zlib";

// .exam is a compact authenticated binary container. The payload is compressed
// before encryption so that compression remains effective without exposing data.
const MAGIC = Buffer.from("UHSXAM01", "ascii");
const HEADER_BYTES = MAGIC.length + 12 + 16;
const MAX_PLAIN_BYTES = 45_000_000;

function key() {
  const secret = process.env.EXAM_TRANSFER_KEY || "";
  if (secret.length < 32)
    throw Error("EXAM_TRANSFER_KEY phải chứa ít nhất 32 ký tự bí mật.");
  return createHash("sha256")
    .update("uhs-exam-file-v1\0")
    .update(secret)
    .digest();
}

export function encodeExamFile(kind, value) {
  if (!["exam-result", "exam-package"].includes(kind))
    throw Error("Loại tệp .exam không được hỗ trợ");
  const plain = Buffer.from(JSON.stringify(value), "utf8");
  if (!plain.length || plain.length > MAX_PLAIN_BYTES)
    throw Error("Dữ liệu .exam rỗng hoặc quá lớn");
  const compressed = deflateRawSync(plain, { level: 1 });
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key(), iv);
  cipher.setAAD(Buffer.from(`UHS-EXAM-1:${kind}`));
  const encrypted = Buffer.concat([cipher.update(compressed), cipher.final()]);
  return Buffer.concat([MAGIC, iv, cipher.getAuthTag(), encrypted]);
}

export function decodeExamFile(kind, input) {
  if (!["exam-result", "exam-package"].includes(kind))
    throw Error("Loại tệp .exam không được hỗ trợ");
  const bytes = Buffer.isBuffer(input) ? input : Buffer.from(input || []);
  if (
    bytes.length <= HEADER_BYTES ||
    bytes.length > MAX_PLAIN_BYTES ||
    !bytes.subarray(0, MAGIC.length).equals(MAGIC)
  )
    throw Error("Tệp .exam không hợp lệ hoặc quá lớn");
  const iv = bytes.subarray(MAGIC.length, MAGIC.length + 12);
  const tag = bytes.subarray(MAGIC.length + 12, HEADER_BYTES);
  const decipher = createDecipheriv("aes-256-gcm", key(), iv);
  decipher.setAAD(Buffer.from(`UHS-EXAM-1:${kind}`));
  decipher.setAuthTag(tag);
  const compressed = Buffer.concat([
    decipher.update(bytes.subarray(HEADER_BYTES)),
    decipher.final(),
  ]);
  const plain = inflateRawSync(compressed, { maxOutputLength: MAX_PLAIN_BYTES });
  if (!plain.length || plain.length > MAX_PLAIN_BYTES)
    throw Error("Nội dung .exam rỗng hoặc quá lớn");
  return JSON.parse(plain.toString("utf8"));
}
