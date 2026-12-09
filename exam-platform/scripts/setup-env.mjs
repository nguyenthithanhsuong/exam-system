#!/usr/bin/env node
// Creates missing local-dev configs, never overwrites existing environment keys.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { randomBytes } from "node:crypto";
const office = "khao-thi/.env",
  room = "thi/.env",
  key = "EXAM_TRANSFER_KEY";
const extract = (file, k) =>
  existsSync(file)
    ? readFileSync(file, "utf8")
        .match(new RegExp(`^${k}=(.+)$`, "m"))?.[1]
        ?.trim()
    : null;
const k1 = extract(office, key),
  k2 = extract(room, key);
if (k1 && k2 && k1 !== k2) {
  console.error(
    "Khóa trao đổi đang khác nhau. Không sửa tự động vì có thể đã phát hành gói thi.",
  );
  process.exitCode = 1;
} else {
  const shared = k1 || k2 || randomBytes(48).toString("hex");
  if (!existsSync(office)) {
    writeFileSync(
      office,
      `# LOCAL DEV ONLY; do not commit\nKHAO_THI_HOST=127.0.0.1\nKHAO_THI_PORT=3000\nOFFICE_ADMIN_TOKEN=${randomBytes(32).toString("hex")}\nEXAM_TRANSFER_KEY=${shared}\n`,
      { mode: 0o600, flag: "wx" },
    );
    console.log("Created", office);
  }
  if (!existsSync(room)) {
    writeFileSync(
      room,
      `# LOCAL DEV ONLY; do not commit\nTHI_HOST=127.0.0.1\nTHI_PORT=3001\nLAN_ROOM_CODES=M1,M2,M3,M4,M5\nROOM_ADMIN_TOKEN=${randomBytes(32).toString("hex")}\nEXAM_TRANSFER_KEY=${shared}\n`,
      { mode: 0o600, flag: "wx" },
    );
    console.log("Created", room);
  }
  if (existsSync(office) && existsSync(room))
    console.log(
      "Khảo thí / Thi have independent configs and a matching transfer key.",
    );
}
