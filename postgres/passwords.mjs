import { verifyOfficePassword as verifyLegacy } from "../khao-thi/office-auth.mjs";
// Existing scrypt passwords remain usable during cutover; new admin seeds use Argon2id.
export async function encodeOfficePassword(password) {
  if (
    typeof password !== "string" ||
    password.length < 12 ||
    password.length > 256
  )
    throw Error("Mật khẩu phải có 12–256 ký tự");
  const module = await import("argon2");
  const argon2 = module.default ?? module;
  return argon2.hash(password, {
    type: argon2.argon2id,
    memoryCost: 19456,
    timeCost: 2,
    parallelism: 1,
  });
}
export async function verifyOfficePassword(password, hash) {
  if (
    typeof password !== "string" ||
    password.length > 256 ||
    typeof hash !== "string"
  )
    return false;
  if (hash.startsWith("scrypt:")) return verifyLegacy(password, hash);
  if (!hash.startsWith("$argon2id$")) return false;
  try {
    const module = await import("argon2");
    const argon2 = module.default ?? module;
    return await argon2.verify(hash, password);
  } catch {
    return false;
  }
}
import { verifyPin as verifyLegacyPin } from "../thi/secure.mjs";
export async function hashPin(pin) {
  const module = await import("argon2");
  const a = module.default ?? module;
  return a.hash(String(pin), {
    type: a.argon2id,
    memoryCost: 19456,
    timeCost: 2,
    parallelism: 1,
  });
}
export async function verifyPin(pin, hash) {
  if (typeof hash !== "string" || String(pin).length > 200) return false;
  if (hash.startsWith("scrypt:")) return verifyLegacyPin(pin, hash);
  if (!hash.startsWith("$argon2id$")) return false;
  try {
    const module = await import("argon2");
    const a = module.default ?? module;
    return await a.verify(hash, String(pin));
  } catch {
    return false;
  }
}
