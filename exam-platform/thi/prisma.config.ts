import { defineConfig } from 'prisma/config';
import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const dbPath = resolve(process.env.THI_DB_PATH || resolve(here, 'data/thi-lan.sqlite'));

// Use a full file URL to avoid Prisma Studio 7 parsing `file:../data/...`
// as an unsupported protocol and to avoid opening a different SQLite file.
if (!existsSync(dbPath)) {
  throw new Error(`Thi LAN SQLite database does not exist: ${dbPath}. Start the Thi LAN server once to import legacy JSON into SQLite, then run Prisma Studio.`);
}

export default defineConfig({
  schema: resolve(here, 'prisma/schema.prisma'),
  datasource: { url: pathToFileURL(dbPath).href },
});
