// Single local administrator account: configuration only, no user table, SSO or email store.
import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

export function encodeOfficePassword(password) {
  if (typeof password !== "string" || password.length < 12)
    throw Error("Mật khẩu quản trị phải có ít nhất 12 ký tự");
  const salt = randomBytes(16);
  return `scrypt:${salt.toString("hex")}:${scryptSync(password, salt, 32).toString("hex")}`;
}
export function verifyOfficePassword(password, encoded) {
  if (
    typeof password !== "string" ||
    password.length > 256 ||
    typeof encoded !== "string"
  )
    return false;
  const [algorithm, salt, digest, extra] = encoded.split(":");
  if (
    extra ||
    algorithm !== "scrypt" ||
    !/^[a-f0-9]{32}$/i.test(salt || "") ||
    !/^[a-f0-9]{64}$/i.test(digest || "")
  )
    return false;
  const actual = scryptSync(password, Buffer.from(salt, "hex"), 32);
  return timingSafeEqual(actual, Buffer.from(digest, "hex"));
}
