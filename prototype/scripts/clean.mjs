import { rmSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const paths = [
  'apps/api/dist',
  'apps/api/coverage',
  'apps/api/tsconfig.tsbuildinfo',
  'apps/web/.next',
  'apps/web/out',
  'apps/web/coverage',
  'apps/web/tsconfig.tsbuildinfo',
];

if (process.argv.includes('--all')) {
  paths.push('node_modules', 'apps/api/node_modules', 'apps/web/node_modules');
}

for (const path of paths) {
  rmSync(resolve(root, path), { recursive: true, force: true });
  console.log(`Removed if present: ${path}`);
}
console.log('Done. Database volume, Prisma migrations, and generated Prisma Client were preserved.');
