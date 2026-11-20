#!/usr/bin/env node
import { mkdirSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../',import.meta.url));
for (const app of ['khao-thi','thi']) {
  const env = resolve(root,app,'.env');
  if (!existsSync(env)) {
    console.error(`Missing ${env}. Run npm run setup before Docker.`);
    process.exitCode=1;
  }
  // Binds the same SQLite data directory as native Node mode; legacy JSON is imported once, not deleted.
  mkdirSync(resolve(root,app,'data'),{recursive:true});
}
if (!process.exitCode) console.log('Exam Platform Docker storage ready. Compose project: exam-platform-system. No data deleted.');
