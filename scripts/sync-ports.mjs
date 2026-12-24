#!/usr/bin/env node
import { readFileSync, writeFileSync, existsSync, copyFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const root = dirname(dirname(fileURLToPath(import.meta.url)));
const specs = [
  ["exam-platform/khao-thi/.env", { KHAO_THI_PORT: "3000" }],
  ["exam-platform/thi/.env", { THI_PORT: "3001" }],
];
for (const [relative, vars] of specs) {
  const file = join(root, relative);
  if (!existsSync(file)) {
    console.warn(`Missing ${relative}; run setup:system first`);
    continue;
  }
  const raw = readFileSync(file, "utf8");
  let next = raw;
  for (const [key, value] of Object.entries(vars)) {
    const pattern = new RegExp(`^${key}=.*$`, "m");
    next = pattern.test(next)
      ? next.replace(pattern, `${key}=${value}`)
      : `${next.trimEnd()}\n${key}=${value}\n`;
  }
  if (next !== raw) {
    copyFileSync(file, file + "." + Date.now() + ".ports-backup");
    writeFileSync(file, next);
    console.log(`Updated ${relative} (previous values backed up)`);
  } else console.log(`Already configured ${relative}`);
}
console.log(
  "Configured application ports: Khao Thi 3000, Thi LAN 3001. PostgreSQL ports unchanged.",
);
