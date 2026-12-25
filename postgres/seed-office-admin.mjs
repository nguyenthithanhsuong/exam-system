#!/usr/bin/env node
// Generates a local username/password login backed by a salted password hash in .env.
// Does not write a user database or store the clear-text password.
import { readFileSync, writeFileSync, existsSync, chmodSync } from "node:fs";
import { resolve } from "node:path";
import { randomBytes } from "node:crypto";
import { encodeOfficePassword } from "./passwords.mjs";

const file = resolve(import.meta.dirname, "../khao-thi/.env");
const args = process.argv.slice(2),
  apply = args.includes("--apply"),
  rotate = args.includes("--rotate");
const confirm = args.find((x) => x.startsWith("--confirm="))?.slice(10);
const username = "khaothi";
if (!existsSync(file))
  throw Error("Chưa có khao-thi/.env. Chạy npm run setup trước.");
const src = readFileSync(file, "utf8");
const hasHash = /^OFFICE_ADMIN_PASSWORD_HASH=(?!REPLACE_).+$/m.test(src);
console.log(
  `Khảo thí: tài khoản local '${username}' | ${hasHash ? "đã thiết lập" : "chưa thiết lập"} | không lưu email/SSO/database người dùng`,
);
if (!apply) {
  console.log(
    "DRY-RUN: chưa ghi dữ liệu. Tạo lần đầu bằng: npm run seed:admin:apply",
  );
  process.exit(0);
}
if (
  rotate ? confirm !== "ROTATE_OFFICE_ADMIN" : confirm !== "SEED_OFFICE_ADMIN"
)
  throw Error("Xác nhận không đúng");
if (hasHash && !rotate)
  throw Error(
    "Tài khoản đã tồn tại. Không thay đổi mật khẩu; muốn cấp lại cần --rotate --apply --confirm=ROTATE_OFFICE_ADMIN",
  );
if (!hasHash && rotate)
  throw Error("Chưa có tài khoản để rotate. Hãy seed lần đầu.");
const password = randomBytes(20).toString("base64url");
const newValues = {
  OFFICE_ADMIN_USERNAME: username,
  OFFICE_ADMIN_PASSWORD_HASH: await encodeOfficePassword(password),
};
let output = src.replace(
  /^(OFFICE_ADMIN_USERNAME|OFFICE_ADMIN_PASSWORD_HASH)=.*(?:\r?\n|$)/gm,
  "",
);
output =
  output.trimEnd() +
  "\n" +
  Object.entries(newValues)
    .map(([k, v]) => `${k}=${v}`)
    .join("\n") +
  "\n";
writeFileSync(file, output, { encoding: "utf8", mode: 0o600 });
try {
  chmodSync(file, 0o600);
} catch {} // Windows ACLs are managed by the OS.
console.log("\nTÀI KHOẢN KHẢO THÍ (LOCAL DEV) — CHỈ HIỂN THỊ LẦN NÀY");
console.log(`Username: ${username}`);
console.log(`Password: ${password}`);
console.log(
  "LƯU NGAY MẬT KHẨU RIÊNG; file .env chỉ lưu password hash. Khởi động lại app Khảo thí để áp dụng.",
);
