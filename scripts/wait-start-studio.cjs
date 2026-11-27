#!/usr/bin/env node
'use strict';
// Wait for the dedicated PostgreSQL service, not an old SQLite file.
const fs = require('node:fs');
const net = require('node:net');
const path = require('node:path');
const { spawn } = require('node:child_process');
const root = path.resolve(__dirname, '..');
const platform = path.join(root, 'exam-platform');
const target = process.argv[2];
const options = {
  'khao-thi': { dbPort: 5545, script: 'studio:khao-thi', port: 5555 },
  thi: { dbPort: 5546, script: 'studio:thi', port: 5556 },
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
function dbReady() {
  if (!fs.existsSync(path.join(platform, 'postgres', '.env')) || !fs.existsSync(path.join(platform, 'postgres', 'generated', target, 'client.ts'))) return Promise.resolve(false);
  return new Promise(resolve => {
    const socket = net.createConnection({host:'127.0.0.1',port:studio.dbPort});
    const finish = ok => {socket.destroy(); resolve(ok);};
    socket.once('connect',()=>finish(true)); socket.once('error',()=>finish(false));
    socket.setTimeout(500,()=>finish(false));
  });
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
async function check() {
  if (await dbReady()) { launch(); return; }
  if (Date.now() - started > timeout) {
    console.error(`[Prisma ${target}] Database not found: PostgreSQL :${studio.dbPort}`);
    console.error('Run npm --prefix exam-platform run pg:prepare, then rerun npm run dev:all or dev:system.');
    process.exitCode = 1;
    return;
  }
  if (Date.now() - started < 1000) console.log(`[Prisma ${target}] Waiting for local PostgreSQL database and Prisma client...`);
  timer = setTimeout(check, 1000);
}
check();
