import { PrismaPg } from "@prisma/adapter-pg";
import { config } from "dotenv";
import { fileURLToPath } from "node:url";
config({ path: fileURLToPath(new URL("./.env", import.meta.url)) });
export async function connect(app) {
  if (!["khao-thi", "thi"].includes(app)) throw Error("Invalid application");
  const url =
    process.env[
      app === "khao-thi" ? "KHAO_THI_DATABASE_URL" : "THI_DATABASE_URL"
    ];
  if (!url || !/^postgres(?:ql)?:\/\//.test(url) || /REPLACE_/.test(url))
    throw Error("Configure PostgreSQL connection URL in postgres/.env");
  const { PrismaClient } =
    app === "khao-thi"
      ? await import("./generated/khao-thi/client.ts")
      : await import("./generated/thi/client.ts");
  const db = new PrismaClient({
    adapter: new PrismaPg({ connectionString: url }),
  });
  await db.$connect();
  return db;
}
