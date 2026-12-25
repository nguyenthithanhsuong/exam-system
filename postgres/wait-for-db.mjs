import pg from "pg";
import { awaitDatabase } from "./db-readiness.mjs";
const app = process.argv[2];
if (!["thi", "khao-thi"].includes(app)) throw Error("Specify thi or khao-thi");
const url = new URL(
  process.env[app === "thi" ? "THI_DATABASE_URL" : "KHAO_THI_DATABASE_URL"],
);
if (!["postgres:", "postgresql:"].includes(url.protocol))
  throw Error("Invalid PostgreSQL URL");
const attempts = await awaitDatabase(
  async () => {
    const db = new pg.Client({
      connectionString: url.toString(),
      connectionTimeoutMillis: 3000,
      query_timeout: 3000,
    });
    try {
      await db.connect();
      await db.query("SELECT 1");
    } finally {
      await db.end().catch(() => {});
    }
  },
  {
    onRetry: (n, code) =>
      console.warn(`PostgreSQL ${app} not ready (attempt ${n}, ${code})`),
  },
);
console.log(
  `PostgreSQL ${app} authenticated readiness PASS (${attempts} attempts)`,
);
