#!/usr/bin/env node
'use strict';
// A Studio tab may launch *before* dev:system creates its SQLite files.
// Wait for the correct database instead of opening an empty/missing DB.
const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');
const root = path.resolve(__dirname, '..');
const platform = path.join(root, 'exam-platform');
const target = process.argv[2];
const options = {
  'khao-thi': { file: path.join(platform, 'khao-thi', 'data', 'khao-thi.sqlite'), script: 'studio:khao-thi', port: 5555 },
  thi: { file: path.join(platform, 'thi', 'data', 'thi-lan.sqlite'), script: 'studio:thi', port: 5556 },
};
if (!(target in options)) {
  console.error('Usage: node scripts/wait-start-studio.cjs khao-thi|thi');
  process.exit(2);
}
const studio = options[target];
const timeout = 120000;
const started = Date.now();
let child;
let timer;
function existsAndNonempty(file) {
  try { return fs.statSync(file).size > 0; } catch { return false; }
}
function quit() {
  if (timer) clearTimeout(timer);
  if (child?.pid) child.kill('SIGINT');
}
process.on('SIGINT', quit);
process.on('SIGTERM', quit);
function launch() {
  console.log(`[Prisma ${target}] Starting at http://localhost:${studio.port}`);
  const command = process.platform === 'win32' ? 'cmd.exe' : 'npm';
  const args = process.platform === 'win32'
    ? ['/d', '/s', '/c', `npm run ${studio.script}`]
    : ['run', studio.script];
  child = spawn(command, args, { cwd: platform, stdio: 'inherit', env: process.env });
  child.once('error', error => { console.error(`[Prisma ${target}] ${error.message}`); process.exitCode = 1; });
  child.once('exit', (code, signal) => { if (process.exitCode == null) process.exitCode = signal ? 130 : (code ?? 1); });
}
function check() {
  if (existsAndNonempty(studio.file)) { launch(); return; }
  if (Date.now() - started > timeout) {
    console.error(`[Prisma ${target}] Database not found: ${studio.file}`);
    console.error('Start the corresponding exam-platform server once, then rerun npm run dev:all or dev:system.');
    process.exitCode = 1;
    return;
  }
  if (Date.now() - started < 1000) console.log(`[Prisma ${target}] Waiting for SQLite database to be initialized...`);
  timer = setTimeout(check, 1000);
}
check();
