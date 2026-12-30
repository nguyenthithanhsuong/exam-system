// Question attachment encryption at PostgreSQL JSON boundaries. No public URL or
// separate writable filesystem is required; existing Docker PG volumes persist it.
// Independent domain from offline transfers; random nonce and row/path-bound AAD.
import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";
import { normalizeExamMedia } from "./exam-media.mjs";
const FORMAT = "question-media-aes-gcm-v1";
function key() {
  const secret = process.env.EXAM_MEDIA_KEY || process.env.EXAM_TRANSFER_KEY || "";
  if (secret.length < 32 || /^REPLACE_/i.test(secret)) throw Error("Question media encryption key missing (EXAM_MEDIA_KEY or EXAM_TRANSFER_KEY, >=32 chars)");
  return createHash("sha256").update("uhs-question-media-storage-v1\0").update(secret).digest();
}
const aad = context => Buffer.from(JSON.stringify([FORMAT, ...context]));
function protect(items, context) {
  const plain = Buffer.from(JSON.stringify(normalizeExamMedia(items)));
  const iv = randomBytes(12), cipher = createCipheriv("aes-256-gcm", key(), iv);
  cipher.setAAD(aad(context));
  const data = Buffer.concat([cipher.update(plain), cipher.final()]);
  return { format: FORMAT, iv: iv.toString("base64"), tag: cipher.getAuthTag().toString("base64"), ciphertext: data.toString("base64") };
}
function reveal(value, context) {
  try {
    const iv = Buffer.from(value.iv, "base64"), tag = Buffer.from(value.tag, "base64"), data = Buffer.from(value.ciphertext, "base64");
    if (iv.length !== 12 || tag.length !== 16 || data.length > 8_000_000) throw Error("Invalid encrypted media");
    const cipher = createDecipheriv("aes-256-gcm", key(), iv);
    cipher.setAAD(aad(context)); cipher.setAuthTag(tag);
    return normalizeExamMedia(JSON.parse(Buffer.concat([cipher.update(data), cipher.final()]).toString("utf8")));
  } catch { throw Error("Cannot decrypt question media: key mismatch or damaged data"); }
}
// Only question records, not unrelated incident evidence or arbitrary attachments.
function transform(value, context, encrypt) {
  if (!value || typeof value !== "object") return value;
  if (Array.isArray(value)) return value.map((v,i) => transform(v,[...context,i],encrypt));
  const question = typeof value.stem === "string" && Array.isArray(value.choices);
  return Object.fromEntries(Object.entries(value).map(([name,v]) => {
    const path = [...context,name];
    if (question && name === "attachments") {
      if (v?.format === FORMAT) {
        if (!encrypt) return [name,reveal(v,path)];
        // Validate already encrypted input before preserving it (restores).
        reveal(v,path); return [name,v];
      }
      if (encrypt && Array.isArray(v) && v.length) return [name,protect(v,path)];
      return [name,v];
    }
    return [name,transform(v,path,encrypt)];
  }));
}
const columns = ["data","value","bundle","summary","metadata"];
export function questionMediaRow(table, id, row, encrypt) {
  let result = row;
  for (const field of columns) {
    const text = row[field];
    if (typeof text !== "string" || !text.includes('"attachments"')) continue;
    let parsed;
    try { parsed = JSON.parse(text); } catch { continue; }
    const next = JSON.stringify(transform(parsed,[table,String(id),field],encrypt));
    if (next !== JSON.stringify(parsed)) result = {...result,[field]:next};
  }
  return result;
}
