/** Runs the complete V3 test suite from the repository root.
 * Requires API and PostgreSQL running and demo accounts seeded.
 * Functional tests WRITE demo data. Load test is bounded and READ-only.
 * Override load profile via TEST_USERS / TEST_RPS / TEST_DURATION / TEST_P95_MS.
 */
import { spawn } from 'node:child_process';
import { access } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const api = (process.env.API_URL || 'http://localhost:4001/api/prototype').replace(/\/$/, '');
const required = [
  'scripts/test-security.mjs',
  'scripts/test-functional.mjs',
  'scripts/test-load.mjs',
  'tests/helpers.mjs',
  'examples/mau-import-gach-chan.docx',
];

function run(label, command, args, extraEnv = {}) {
  return new Promise((resolveRun, reject) => {
    console.log(`\n========== ${label} ==========`);
    const child = spawn(command, args, {
      cwd: root,
      env: { ...process.env, ...extraEnv },
      stdio: 'inherit',
      shell: process.platform === 'win32',
    });
    child.once('error', reject);
    child.once('exit', (code, signal) => {
      if (code === 0) resolveRun();
      else reject(new Error(`${label} failed (exit=${code ?? 'none'}, signal=${signal ?? 'none'})`));
    });
  });
}

async function main() {
  console.log('V3 complete suite — Jest + security + functional + bounded load');
  console.log('Warning: functional tests INSERT persistent demo records in PostgreSQL.');
  for (const file of required) {
    try { await access(resolve(root, file)); }
    catch { throw new Error(`Missing ${file}. Merge exam-v3-heavy-tests.zip and V3 sample DOCX into repository.`); }
  }
  // Avoid starting a partially meaningful suite that will fail for environmental reasons.
  try {
    const response = await fetch(`${api}/health`, { signal: AbortSignal.timeout(5000) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
  } catch (e) {
    throw new Error(`API not available at ${api}/health (${e.message}). Start DB and API first: npm run db:up; npm run db:seed; npm run dev`);
  }
  await run('1/4 NestJS unit tests', 'npm', ['run', 'test:unit']);
  await run('2/4 Authorization/security tests', process.execPath, ['scripts/test-security.mjs']);
  await run('3/4 Full functional workflow tests', process.execPath, ['scripts/test-functional.mjs']);
  await run('4/4 Bounded read-only load test', process.execPath, ['scripts/test-load.mjs'], {
    TEST_USERS: process.env.TEST_USERS || '10',
    TEST_RPS: process.env.TEST_RPS || '20',
    TEST_DURATION: process.env.TEST_DURATION || '30',
    TEST_P95_MS: process.env.TEST_P95_MS || '1500',
  });
  console.log('\nALL V3 TEST SUITES PASSED. See reports/ for functional and load reports.');
}

main().catch(e => { console.error(`\nTEST SUITE FAILED: ${e.message}`); process.exitCode = 1; });
