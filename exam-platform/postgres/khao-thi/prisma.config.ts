import { defineConfig } from "prisma/config";
import { config } from "dotenv";
import { fileURLToPath } from "node:url";
config({ path: fileURLToPath(new URL("../.env", import.meta.url)) });
export default defineConfig({
  schema: fileURLToPath(new URL("./schema.prisma", import.meta.url)),
  migrations: { path: fileURLToPath(new URL("./migrations", import.meta.url)) },
  datasource: { url: process.env.KHAO_THI_DATABASE_URL || "" },
});
