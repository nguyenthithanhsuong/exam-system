import { defineConfig } from 'prisma/config';
import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const dbPath = resolve(process.env.KHAO_THI_DB_PATH || resolve(here, 'data/khao-thi.sqlite'));

// The standalone Prisma Studio 7 SQLite connector expects a fully formed file URL.
// A relative `file:../data/...` URL can be rejected as an unsupported protocol.
// Point at exactly the same database as the standalone Khảo thí backend.
if (!existsSync(dbPath)) {
  throw new Error(`Khảo thí SQLite database does not exist: ${dbPath}. Start the Khảo thí server once to import legacy JSON into SQLite, then run Prisma Studio.`);
}

export default defineConfig({
  schema: resolve(here, 'prisma/schema.prisma'),
  datasource: { url: pathToFileURL(dbPath).href },
});
