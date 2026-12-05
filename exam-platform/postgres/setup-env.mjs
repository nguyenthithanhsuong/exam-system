import { randomBytes } from "node:crypto";
import { existsSync, writeFileSync } from "node:fs";
const path = new URL("./.env", import.meta.url);
if (existsSync(path)) {
  console.log("postgres/.env already exists; not overwritten");
  process.exit(0);
}
const office = randomBytes(32).toString("hex"),
  lan = randomBytes(32).toString("hex");
const text = `OFFICE_PG_PASSWORD=${office}\nLAN_PG_PASSWORD=${lan}\nKHAO_THI_DATABASE_URL=postgresql://exam_office:${office}@127.0.0.1:5545/exam_office\nTHI_DATABASE_URL=postgresql://exam_lan:${lan}@127.0.0.1:5546/exam_lan\nOFFICE_CONTAINER_DATABASE_URL=postgresql://exam_office:${office}@office-db:5432/exam_office\nLAN_CONTAINER_DATABASE_URL=postgresql://exam_lan:${lan}@lan-db:5432/exam_lan\n`;
writeFileSync(path, text, { flag: "wx", mode: 0o600 });
console.log("Created postgres/.env (secrets not printed)");
