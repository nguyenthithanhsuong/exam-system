// Run with both applications stopped and a database backup. No table is reset.
import { connect } from "./client.mjs";
import { officeTables, lanTables, lanMultiRoomTables, readTables, mediaRows, replaceTables, options } from "./tables.mjs";
import { config } from "dotenv";
import { fileURLToPath } from "node:url";
const app = process.argv.find(x=>x.startsWith("--app="))?.slice(6);
const preview = process.argv.includes("--preview"), apply = process.argv.includes("--apply");
if (!["khao-thi","thi"].includes(app) || preview === apply || (apply && !process.argv.includes("--confirm=ENCRYPT_QUESTION_MEDIA")))
  throw Error("Use --app=khao-thi|thi --preview OR --apply --confirm=ENCRYPT_QUESTION_MEDIA");
config({path:fileURLToPath(new URL(`../${app}/.env`,import.meta.url))});
const secret = process.env.EXAM_MEDIA_KEY || process.env.EXAM_TRANSFER_KEY || "";
if (secret.length < 32 || /^REPLACE_/i.test(secret)) throw Error("Configure the existing application's media/transfer key first");
const tables = app === "khao-thi" ? officeTables : [...lanTables,...lanMultiRoomTables];
const db = await connect(app);
try {
  const raw = await db.$transaction(tx=>readTables(tx,tables),options);
  const encrypted = mediaRows(raw,true);
  const changes = Object.fromEntries(tables.map(t=>[t,raw[t].filter((r,i)=>JSON.stringify(r)!==JSON.stringify(encrypted[t][i])).length]).filter(([,n])=>n));
  console.log(JSON.stringify({app,mode:preview?"preview":"apply",rowsToEncrypt:changes,total:Object.values(changes).reduce((a,b)=>a+b,0)},null,2));
  if (apply && Object.keys(changes).length) await replaceTables(db,tables,raw,encrypted);
  if (apply) {
    const verified = await db.$transaction(tx=>readTables(tx,tables),options);
    // Already-encrypted values are authenticated, not re-encrypted.
    if (JSON.stringify(mediaRows(verified,true))!==JSON.stringify(verified)) throw Error("Plaintext question media remains; stop and investigate");
    console.log("Verified: no remaining plaintext question media in the scanned tables.");
  }
} finally { await db.$disconnect(); }
