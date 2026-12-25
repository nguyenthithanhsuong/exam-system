import { createHash } from "node:crypto";
import { join } from "node:path";
import { config } from "dotenv";
import pg from "pg";
import {
  decodeMultiRoomData,
  encodeMultiRoomData,
  LEGACY_STATE_KEY,
  MIGRATION_SOURCE_KEY,
  unpackLegacyMeta,
} from "../lan-multi-room-codec.mjs";
import { localDatabaseUrl } from "../db-integrity-contract.mjs";

config({ path: join(import.meta.dirname, "..", ".env"), quiet: true });

const apply = process.argv.includes("--apply");
const checksum = (value) =>
  createHash("sha256").update(JSON.stringify(value)).digest("hex");

function normalizeForCompare(data) {
  return {
    rooms: Object.fromEntries(
      Object.entries(data.rooms || {}).sort(([a], [b]) => a.localeCompare(b)),
    ),
    pendingPackages: data.pendingPackages || [],
    accounts: data.accounts || {},
    archived: data.archived || [],
  };
}

async function run() {
  const url = localDatabaseUrl(process.env.THI_DATABASE_URL, "thi");
  const client = new pg.Client({ connectionString: url, connectionTimeoutMillis: 10000 });
  await client.connect();
  try {
    await client.query("BEGIN");
    if (apply) {
      if (!process.argv.includes("--confirm-empty-offline")) throw Error("Stop Thi LAN first and use --confirm-empty-offline only on an empty normalized database.");
      await client.query('LOCK TABLE "LanRoom", "LanPendingPackage", "LanCampaignKey", "LanAccount", "LanArchive", "LanRoomMeta" IN ACCESS EXCLUSIVE MODE');
      for (const table of ["LanRoom","LanPendingPackage","LanCampaignKey","LanAccount","LanArchive","LanRoomMeta"]) {
        const existing = await client.query('SELECT 1 FROM "' + table + '" LIMIT 1');
        if (existing.rowCount) throw Error("Normalized data already exists; do not replay legacy backup.");
      }
    }
    const appMeta = (await client.query('SELECT key, value FROM "AppMeta"')).rows;
    const legacy = unpackLegacyMeta(appMeta);
    const hasLegacy = appMeta.some((row) => row.key === LEGACY_STATE_KEY);
    if (!hasLegacy) {
      console.log("No legacy AppMeta['lan-multi-room-v1'] record found; nothing to backfill.");
      await client.query("ROLLBACK");
      return;
    }

    const encoded = encodeMultiRoomData(legacy);
    const decoded = decodeMultiRoomData({ ...encoded, AppMeta: appMeta });
    const legacyHash = checksum(normalizeForCompare(legacy));
    const roundTripHash = checksum(normalizeForCompare(decoded));
    if (legacyHash !== roundTripHash) {
      throw Error(`Lossless parity check failed (${legacyHash} !== ${roundTripHash})`);
    }

    console.table([
      { table: "LanRoom", rows: encoded.LanRoom.length },
      { table: "LanPendingPackage", rows: encoded.LanPendingPackage.length },
      { table: "LanCampaignKey", rows: encoded.LanCampaignKey.length },
      { table: "LanAccount", rows: encoded.LanAccount.length },
      { table: "LanArchive", rows: encoded.LanArchive.length },
      { table: "LanRoomMeta", rows: encoded.LanRoomMeta.length },
    ]);
    console.log(`Parity SHA-256: ${legacyHash} (mode=${apply ? "APPLY" : "PREVIEW"})`);

    if (!apply) {
      await client.query("ROLLBACK");
      console.log("Preview only; do not replay an already migrated database; --apply requires --confirm-empty-offline.");
      return;
    }

    for (const r of encoded.LanRoom) {
      await client.query(
        `INSERT INTO "LanRoom" ("code","bundleId","campaignId","roomId","physicalCode","startedAt","studentCount","submittedCount","updatedAt","data")
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
         ON CONFLICT ("code") DO NOTHING`,
        [r.code, r.bundleId, r.campaignId, r.roomId, r.physicalCode, r.startedAt, r.studentCount, r.submittedCount, r.updatedAt, r.data],
      );
    }
    for (const r of encoded.LanPendingPackage) {
      await client.query(
        `INSERT INTO "LanPendingPackage" ("bundleId","campaignId","roomId","physicalCode","subjectName","stagedAt","summary","bundle")
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
         ON CONFLICT ("bundleId") DO NOTHING`,
        [r.bundleId, r.campaignId, r.roomId, r.physicalCode, r.subjectName, r.stagedAt, r.summary, r.bundle],
      );
    }
    for (const r of encoded.LanCampaignKey) {
      await client.query(
        `INSERT INTO "LanCampaignKey" ("campaignId","updatedAt","data")
         VALUES ($1,$2,$3)
         ON CONFLICT ("campaignId") DO NOTHING`,
        [r.campaignId, r.updatedAt, r.data],
      );
    }
    for (const r of encoded.LanAccount) {
      await client.query(
        `INSERT INTO "LanAccount" ("id","scope","accountKey","code","bundleId","roomCode","campaignId","data")
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
         ON CONFLICT ("id") DO NOTHING`,
        [r.id, r.scope, r.accountKey, r.code, r.bundleId, r.roomCode, r.campaignId, r.data],
      );
    }
    for (const r of encoded.LanArchive) {
      await client.query(
        `INSERT INTO "LanArchive" ("id","seq","kind","roomCode","bundleId","campaignId","physicalCode","reason","at","exportId","internalOnly","acknowledgedAt","data")
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)
         ON CONFLICT ("id") DO NOTHING`,
        [r.id, r.seq, r.kind, r.roomCode, r.bundleId, r.campaignId, r.physicalCode, r.reason, r.at, r.exportId, r.internalOnly, r.acknowledgedAt, r.data],
      );
    }
    for (const r of encoded.LanRoomMeta) {
      await client.query(
        `INSERT INTO "LanRoomMeta" ("key","value") VALUES ($1,$2) ON CONFLICT ("key") DO NOTHING`,
        [r.key, r.value],
      );
    }
    await client.query(
      `INSERT INTO "LanRoomMeta" ("key","value") VALUES ($1,$2) ON CONFLICT ("key") DO NOTHING`,
      [
        MIGRATION_SOURCE_KEY,
        JSON.stringify({ fromKey: LEGACY_STATE_KEY, version: 1, sha256: legacyHash, backfilledAt: new Date().toISOString() }),
      ],
    );

    await client.query("COMMIT");
    console.log("Backfill committed successfully. AppMeta retained for rollback safety.");
  } catch (err) {
    await client.query("ROLLBACK").catch(() => {});
    throw err;
  } finally {
    await client.end().catch(() => {});
  }
}

run().catch((err) => {
  console.error("Backfill failed:", err.message);
  process.exitCode = 1;
});
