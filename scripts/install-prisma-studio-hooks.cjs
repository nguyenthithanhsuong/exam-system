#!/usr/bin/env node
'use strict';
// Add Prisma Studio startup hooks without replacing the existing dev commands.
// Run once from the exam-system root: node scripts/install-prisma-studio-hooks.cjs
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const packagePath = path.join(root, 'package.json');
const launcherPath = path.join(__dirname, 'start-prisma-studios.cjs');
const hook = 'node scripts/start-prisma-studios.cjs';
const requestedScripts = ['dev:all', 'dev:system'];

function fail(message) {
  console.error(`[Prisma tabs] ${message}`);
  process.exit(1);
}

if (!fs.existsSync(packagePath)) fail(`Missing root package.json: ${packagePath}`);
if (!fs.existsSync(launcherPath)) fail('Missing scripts/start-prisma-studios.cjs. Extract the complete patch.');
const platformPkgPath = path.join(root, 'exam-platform', 'package.json');
if (!fs.existsSync(platformPkgPath)) fail('Expected sibling directory exam-platform/ with package.json. Apply this patch at exam-system/ root.');

let pkg;
let platformPkg;
const original = fs.readFileSync(packagePath, 'utf8');
try {
  pkg = JSON.parse(original);
  platformPkg = JSON.parse(fs.readFileSync(platformPkgPath, 'utf8'));
} catch (error) {
  fail(`Invalid JSON in package.json: ${error.message}`);
}
if (!pkg.scripts || typeof pkg.scripts !== 'object') fail('No scripts found in root package.json.');
for (const name of requestedScripts) {
  if (typeof pkg.scripts[name] !== 'string') fail(`Root package.json is missing npm run ${name}. Nothing was changed.`);
}
for (const name of ['studio:khao-thi', 'studio:thi']) {
  if (typeof platformPkg.scripts?.[name] !== 'string') fail(`exam-platform/package.json is missing ${name}. Apply the previous Prisma update first.`);
}

let changed = false;
for (const name of requestedScripts) {
  const pre = `pre${name}`;
  const previous = pkg.scripts[pre];
  if (typeof previous === 'string' && previous.includes('start-prisma-studios.cjs')) {
    console.log(`[Prisma tabs] ${pre} already includes the Studio launcher; skipping.`);
    continue;
  }
  // Preserve any existing pre-hook, and keep the original dev:all/dev:system intact.
  pkg.scripts[pre] = previous ? `${previous} && ${hook}` : hook;
  changed = true;
  console.log(`[Prisma tabs] Installed ${pre} (original dev command untouched).`);
}
if (!changed) {
  console.log('[Prisma tabs] Already installed. No files changed.');
  process.exit(0);
}
const backup = path.join(root, 'package.json.before-prisma-tabs.bak');
if (!fs.existsSync(backup)) fs.copyFileSync(packagePath, backup, fs.constants.COPYFILE_EXCL);
const newline = original.includes('\r\n') ? '\r\n' : '\n';
const indentMatch = original.match(/\n([ \t]+)"[^"\r\n]+"\s*:/);
const indent = indentMatch ? indentMatch[1] : '  ';
const serialized = JSON.stringify(pkg, null, indent).replace(/\n/g, newline) + newline;
const temp = `${packagePath}.prisma-tabs.tmp`;
fs.writeFileSync(temp, serialized, { encoding: 'utf8', flag: 'wx' });
try {
  fs.renameSync(temp, packagePath);
} catch (error) {
  fs.rmSync(temp, { force: true });
  fail(`Cannot update root package.json: ${error.message}`);
}
console.log(`[Prisma tabs] Updated ${packagePath}`);
console.log('[Prisma tabs] Previous package.json backup: package.json.before-prisma-tabs.bak');
console.log('[Prisma tabs] Use npm run dev:all or npm run dev:system from the exam-system root.');
