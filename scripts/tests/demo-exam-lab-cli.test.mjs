import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { resolve, dirname } from 'node:path';
const script = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'demo-exam-lab.mjs');
const run = (...args) => spawnSync(process.execPath, [script, ...args], { encoding:'utf8' });

test('hướng dẫn có seed +5 phút, dự phòng cleanup', () => {
  const result = run('--help');
  assert.equal(result.status, 0);
  assert.match(result.stdout, /--offsets=-1500,-90,5,50/);
  assert.match(result.stdout, /--purge-attempts/);
  assert.match(result.stdout, /DEMO_PASSWORD/);
});
test('ghi dữ liệu yêu cầu xác nhận đúng run-id', () => {
  const result = run('--run-id=demo-abc', '--apply', '--confirm=SEED_WRONG');
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /SEED_DEMO-ABC/);
});
test('xóa dữ liệu yêu cầu xác nhận đúng run-id và cấm purge khi preview', () => {
  const invalid = run('--cleanup', '--run-id=demo-abc', '--apply', '--confirm=DELETE_WRONG');
  assert.notEqual(invalid.status, 0);
  assert.match(invalid.stderr, /DELETE_DEMO-ABC/);
  const purgePreview = run('--cleanup', '--run-id=demo-abc', '--purge-attempts');
  assert.notEqual(purgePreview.status, 0);
  assert.match(purgePreview.stderr, /--purge-attempts/);
});
