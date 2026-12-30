import { createCipheriv, createDecipheriv, createHash, randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';

export const createId = () => cryptoRandomId();
function cryptoRandomId() { return randomBytes(16).toString('hex'); }
export const makePin = () => randomBytes(5).toString('hex').toUpperCase();
export const pinHash = pin => {
  const salt = randomBytes(16);
  return `scrypt:${salt.toString('hex')}:${scryptSync(String(pin), salt, 32).toString('hex')}`;
};
export function verifyPin(pin, encoded) {
  if (typeof encoded !== 'string') return false;
  const [algorithm, salt, digest] = encoded.split(':');
  if (algorithm !== 'scrypt' || !/^[0-9a-f]{32}$/.test(salt || '') || !/^[0-9a-f]{64}$/.test(digest || '')) return false;
  return timingSafeEqual(scryptSync(String(pin), Buffer.from(salt, 'hex'), 32), Buffer.from(digest, 'hex'));
}
export function isToken(candidate, expected) {
  if (!expected || !candidate) return false;
  const a = createHash('sha256').update(String(candidate)).digest();
  const b = createHash('sha256').update(String(expected)).digest();
  return timingSafeEqual(a, b);
}
function secretKey() {
  const secret = process.env.EXAM_TRANSFER_KEY || '';
  if (secret.length < 32) throw Error('EXAM_TRANSFER_KEY phải chứa ít nhất 32 ký tự bí mật.');
  return createHash('sha256').update('exam-offline-transfer-v1\0').update(secret).digest();
}
export function seal(kind, body) {
  const plain = JSON.stringify(body);
  // A package must fit the LAN JSON/ZIP entry limit before the room is published.
  if (kind === 'exam-package' && Buffer.byteLength(plain) > 6_500_000)
    throw Object.assign(Error('Gói thi quá lớn; giảm dung lượng ảnh hoặc số câu rồi xuất lại (tối đa 6,5 MB nội dung).'), { status: 413 });
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', secretKey(), iv);
  cipher.setAAD(Buffer.from(`EXAM-TRANSFER-V1:${kind}`));
  const encrypted = Buffer.concat([cipher.update(plain, 'utf8'), cipher.final()]);
  return { format: 'exam-transfer-v1', kind, iv: iv.toString('base64'), ciphertext: encrypted.toString('base64'), tag: cipher.getAuthTag().toString('base64') };
}
export function unseal(kind, container) {
  if (!container || container.format !== 'exam-transfer-v1' || container.kind !== kind) throw Error(`Sai định dạng gói ${kind}`);
  const iv = Buffer.from(container.iv || '', 'base64');
  const tag = Buffer.from(container.tag || '', 'base64');
  const ciphertext = Buffer.from(container.ciphertext || '', 'base64');
  if (iv.length !== 12 || tag.length !== 16 || ciphertext.length > (kind==='exam-result'?32_000_000:8_000_000)) throw Error('Gói dữ liệu không hợp lệ hoặc quá lớn');
  const decipher = createDecipheriv('aes-256-gcm', secretKey(), iv);
  decipher.setAAD(Buffer.from(`EXAM-TRANSFER-V1:${kind}`));
  decipher.setAuthTag(tag);
  return JSON.parse(Buffer.concat([decipher.update(ciphertext), decipher.final()]).toString('utf8'));
}
export function digestEnvelope(e) {
  return createHash('sha256').update(JSON.stringify(e)).digest('hex');
}
