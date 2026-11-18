#!/usr/bin/env node
/** Single entry point for local, tagged operational exam fixtures. */
import { existsSync, readFileSync } from 'node:fs';
import { resolve, join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { spawnSync } from 'node:child_process';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const api = join(root, 'apps', 'api');
const raw = process.argv.slice(2);
const flags = new Map();
const switches = new Set(['--help','--list-campaigns','--list-runs','--apply','--cleanup','--purge-attempts']);
const options = new Set(['run-id','offsets','minutes','rooms','students','questions','incidents','confirm','output']);
for (const arg of raw) {
  if (switches.has(arg)) { if (flags.has(arg)) throw Error(`Duplicate flag: ${arg}`); flags.set(arg, true); continue; }
  const match = /^--([a-z-]+)=(.*)$/.exec(arg);
  if (!match || !options.has(match[1]) || flags.has(match[1])) throw Error(`Unknown/duplicate option: ${arg}`);
  flags.set(match[1], match[2]);
}
const has = key => flags.has(`--${key}`);
const get = (key, fallback) => flags.get(key) ?? fallback;
const runId = String(get('run-id', '')).toLowerCase();
const help = `LAB kỳ thi — chỉ database local/test, Node >= 24, npm ci + Prisma generate.

1) Danh sách LAB đã tạo:
   node scripts/demo-exam-lab.mjs --list-campaigns

2) Kiểm tra trước (không ghi DB):
   node scripts/demo-exam-lab.mjs --run-id=lab1311 --rooms=4 --students=24 --incidents=3 "--offsets=-1500,-90,5,50" --minutes=30

3) Tạo thật (mọi option phải giữ giống bước 2; phiên gần nhất bắt đầu +5 phút):
   node scripts/demo-exam-lab.mjs --run-id=lab1311 --rooms=4 --students=24 --incidents=3 "--offsets=-1500,-90,5,50" --minutes=30 --apply --confirm=SEED_LAB1311 --output=lab1311.json

4) Kiểm tra trước khi xóa:
   node scripts/demo-exam-lab.mjs --cleanup --run-id=lab1311

5) Xóa (chỉ sau khi đối chiếu preview):
   node scripts/demo-exam-lab.mjs --cleanup --run-id=lab1311 --apply --confirm=DELETE_LAB1311

Nếu DB có bài làm/vắng thi tự động, cần chủ động thêm --purge-attempts khi xóa.
Tất cả phiên/giờ bắt đầu tính từ LÚC CHẠY --apply, không phải lúc preview.
Tài khoản LAB dùng DEMO_PASSWORD (giống db:seed), mặc định password.
Không kết nối trực tiếp production. Không xóa hàng loạt DB. Không cần migration mới.
`;

function fail(msg) { throw Error(`${msg}\n\nDùng --help để xem cách sử dụng.`); }
if (has('help')) { console.log(help); process.exit(0); }
const listing = has('list-campaigns') || has('list-runs');
const cleanup = has('cleanup');
const applying = has('apply');
if (listing && (raw.length !== 1)) fail('Danh sách không nhận thêm tham số');
if (!listing && !/^[a-z0-9-]{3,18}$/.test(runId)) fail('Cần --run-id gồm 3–18 ký tự [a-z0-9-]');
if (has('purge-attempts') && (!cleanup || !applying)) fail('--purge-attempts chỉ dùng với --cleanup --apply');
if (cleanup && [...flags.keys()].some(k => ['offsets','minutes','rooms','students','questions','incidents','output'].includes(k))) fail('Cleanup không nhận tham số tạo dữ liệu');
if (!cleanup && get('confirm', '').startsWith('DELETE_')) fail('Không sử dụng xác nhận xóa ở chế độ seed');
if (!applying && flags.has('confirm')) fail('Không cần --confirm trong chế độ xem trước');
if (applying && get('confirm', '') !== `${cleanup?'DELETE':'SEED'}_${runId.toUpperCase()}`) fail(`Cần --confirm=${cleanup?'DELETE':'SEED'}_${runId.toUpperCase()}`);
if (flags.has('output') && (!applying || cleanup || !/^[a-zA-Z0-9][\w./-]{0,160}\.json$/.test(get('output')))) fail('Chỉ --apply seed hỗ trợ --output=<tên tương đối>.json');

// Guard must apply to preview, cleanup and apply. A localhost SSH tunnel to
// production cannot be detected automatically; check the printed target too.
function readLocalEnv(name) {
  if (process.env[name]) return process.env[name];
  const file = join(root, '.env');
  if (!existsSync(file)) return '';
  for (const line of readFileSync(file, 'utf8').split(/\r?\n/)) {
    const match = /^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/.exec(line);
    if (match?.[1] === name) return match[2].trim().replace(/^(['"])(.*)\1$/, '$2');
  }
  return '';
}
if (process.env.NODE_ENV === 'production') fail('NODE_ENV=production: từ chối');
const urlText = readLocalEnv('DATABASE_URL');
if (!urlText) fail('Chưa có DATABASE_URL trong root .env hoặc biến môi trường');
let dbUrl;
try { dbUrl = new URL(urlText); } catch { fail('DATABASE_URL không hợp lệ'); }
if (!['postgres:', 'postgresql:'].includes(dbUrl.protocol) || !['localhost','127.0.0.1','[::1]'].includes(dbUrl.hostname))
  fail('Chỉ cho phép PostgreSQL tại localhost/127.0.0.1/[::1]');
if (/(prod|production|live)/i.test(decodeURIComponent(dbUrl.pathname))) fail('Tên database trông giống production: từ chối');
console.log(`Database test target: ${dbUrl.hostname}:${dbUrl.port || '5432'}${decodeURIComponent(dbUrl.pathname)}`);
console.log('LƯU Ý: nếu đây là tunnel đến production, KHÔNG tiếp tục.');

let script;
let args;
if (cleanup) {
  script = join(api, 'scripts', 'cleanup-scenarios.ts');
  args = [`--run-id=${runId}`, ...(applying ? ['--apply'] : []), ...(has('purge-attempts') ? ['--purge-attempts'] : [])];
} else {
  script = join(api, 'scripts', 'seed-operations.ts');
  args = listing ? ['--list'] : [`--run-id=${runId}`,
    `--offsets=${get('offsets','-1500,-90,5,50')}`,
    `--minutes=${get('minutes','30')}`,
    `--rooms=${get('rooms','4')}`,
    `--students=${get('students','24')}`,
    `--questions=${get('questions','5')}`,
    `--incidents=${get('incidents','3')}`,
    ...(applying ? ['--apply'] : []),
    ...(flags.has('output') ? [`--output=${get('output')}`] : [])];
}
let cli;
try {
  const requireApi = createRequire(join(api, 'package.json'));
  try { cli = requireApi.resolve('tsx/cli'); }
  catch { cli = join(dirname(requireApi.resolve('tsx/package.json')), 'dist', 'cli.mjs'); }
} catch {
  fail('Thiếu tsx trong node_modules. Chạy npm ci tại root và thử lại.');
}
const result = spawnSync(process.execPath, [cli, script, ...args], {
  cwd: api, stdio: 'inherit', env: { ...process.env, ALLOW_EXAM_TEST_SEED: '1', DATABASE_URL: urlText },
});
if (result.error) throw result.error;
process.exitCode = result.status ?? 1;
