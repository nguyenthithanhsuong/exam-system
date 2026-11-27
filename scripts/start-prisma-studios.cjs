#!/usr/bin/env node
'use strict';
// Windows dev launcher: two Prisma Studio tabs alongside existing root dev scripts.
// Does not stop/start Khảo thí or Thi LAN services and never changes database data.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const net = require('node:net');
const crypto = require('node:crypto');
const { spawn, spawnSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const platform = path.join(root, 'exam-platform');
const dryRun = process.argv.includes('--dry-run');
const studios = [
  { name: 'Prisma Khảo thí', script: 'studio:khao-thi', port: 5555 },
  { name: 'Prisma Thi LAN', script: 'studio:thi', port: 5556 },
];

function log(message) { console.log(`[Prisma tabs] ${message}`); }
function warn(message) { console.warn(`[Prisma tabs] ${message}`); }
function portOpen(port) {
  return new Promise(resolve => {
    const socket = net.createConnection({ host: '127.0.0.1', port });
    let done = false;
    const finish = open => {
      if (done) return;
      done = true;
      socket.destroy();
      resolve(open);
    };
    socket.once('connect', () => finish(true));
    socket.once('error', () => finish(false));
    socket.setTimeout(500, () => finish(false));
  });
}

const lockPath = path.join(os.tmpdir(), `exam-system-prisma-tabs-${crypto.createHash('sha256').update(root.toLowerCase()).digest('hex').slice(0, 16)}.lock`);
// Handles nested npm calls: dev:all may itself call dev:system.
function claimRecentLaunch() {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      fs.writeFileSync(lockPath, JSON.stringify({ created: Date.now(), pid: process.pid }), { flag: 'wx' });
      return true;
    } catch (error) {
      if (error.code !== 'EEXIST') { warn(`Cannot create launch lock: ${error.message}`); return true; }
      try {
        const existing = JSON.parse(fs.readFileSync(lockPath, 'utf8'));
        if (Date.now() - existing.created < 30000 && existing.created <= Date.now()) return false;
      } catch { /* stale or malformed lock */ }
      try { fs.unlinkSync(lockPath); } catch { return false; }
    }
  }
  return false;
}

function launchTabs(toLaunch, hasWindowsTerminal) {
  if (hasWindowsTerminal) {
    // One `wt` invocation prevents a race that could create two separate windows.
    // The named window is reused by future invocations.
    const args = ['-w', 'exam-system-prisma'];
    for (let i = 0; i < toLaunch.length; i++) {
      const studio = toLaunch[i];
      if (i) args.push(';');
      args.push('new-tab', '--title', studio.name, '--startingDirectory', root,
        'powershell.exe', '-NoExit', '-NoProfile', '-Command',
        `node scripts/wait-start-studio.cjs ${studio.script === 'studio:thi' ? 'thi' : 'khao-thi'}`);
    }
    const child = spawn('wt.exe', args, { cwd: root, stdio: 'ignore', detached: true, windowsHide: false });
    child.on('error', error => warn(`Windows Terminal launch failed: ${error.message}`));
    child.unref();
  } else {
    // Standalone PowerShell windows if Windows Terminal is not installed.
    for (const studio of toLaunch) {
      const target = studio.script === 'studio:thi' ? 'thi' : 'khao-thi';
      const command = `start "${studio.name}" /D "${root}" powershell.exe -NoProfile -NoExit -Command "node scripts/wait-start-studio.cjs ${target}"`;
      const child = spawn('cmd.exe', ['/d', '/s', '/c', command], { cwd: root, stdio: 'ignore', detached: true, windowsHide: true });
      child.on('error', error => warn(`${studio.name}: failed to open PowerShell: ${error.message}`));
      child.unref();
    }
  }
}

async function main() {
  if (!fs.existsSync(path.join(platform, 'package.json'))) {
    warn(`exam-platform/package.json not found at ${platform}. The other dev scripts will continue unchanged.`);
    return;
  }
  if (process.platform !== 'win32' && !dryRun) {
    log('Automatic terminal tabs require Windows. Run npm --prefix exam-platform run studio:khao-thi / studio:thi manually on this OS.');
    return;
  }
  const hasWt = process.platform === 'win32' && spawnSync('where.exe', ['wt.exe'], { windowsHide: true, timeout: 3000 }).status === 0;
  const toLaunch = [];
  for (const studio of studios) {
    const busy = await portOpen(studio.port);
    if (busy) log(`${studio.name}: port ${studio.port} already in use; keeping the existing session.`);
    else toLaunch.push(studio);
  }
  if (dryRun) {
    for (const studio of toLaunch) log(`[dry-run] ${studio.name}: npm --prefix exam-platform run ${studio.script} (port ${studio.port})`);
    log(`[dry-run] Terminal mode: ${hasWt ? 'Windows Terminal tabs' : 'PowerShell windows (Windows Terminal not found)'}`);
    return;
  }
  if (!toLaunch.length) return;
  if (!claimRecentLaunch()) { log('Recent launch found; avoiding duplicate tabs from nested dev commands.'); return; }
  if (!hasWt) warn('Windows Terminal not found; opening separate PowerShell windows instead of tabs.');
  for (const studio of toLaunch) log(`Opening ${studio.name} (http://localhost:${studio.port})...`);
  launchTabs(toLaunch, hasWt);
  log('Studio tabs are separate dev processes. Stop them with Ctrl+C in their respective tabs when finished.');
}

main().catch(error => { warn(error.stack || String(error)); process.exitCode = 1; });
