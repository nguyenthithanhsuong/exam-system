import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, copyFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

const root = mkdtempSync(join(tmpdir(),'exam-lab-cli-'));
const src = resolve(import.meta.dirname || new URL('.', import.meta.url).pathname, '../scripts/demo-exam-lab.mjs');
mkdirSync(join(root,'scripts'),{recursive:true});
mkdirSync(join(root,'apps/api/node_modules/tsx/dist'),{recursive:true});
copyFileSync(src,join(root,'scripts/demo-exam-lab.mjs'));
writeFileSync(join(root,'apps/api/package.json'),'{"name":"api","type":"module"}');
writeFileSync(join(root,'apps/api/node_modules/tsx/package.json'),JSON.stringify({
  name:'tsx',version:'1.0.0',type:'module',exports:{'./cli':'./dist/cli.mjs'}
}));
writeFileSync(join(root,'apps/api/node_modules/tsx/dist/cli.mjs'),
  'console.log("MOCK:",JSON.stringify(process.argv.slice(2)));');
writeFileSync(join(root,'.env'),'DATABASE_URL=postgresql://exam_admin:exam_password@localhost:5432/exam_system?schema=public\n');
function run(...args) {
  const r=spawnSync(process.execPath,[join(root,'scripts/demo-exam-lab.mjs'),...args],{
    cwd:root,encoding:'utf8',env:{...process.env,NODE_ENV:'test',DATABASE_URL:''}
  });
  return {...r,text:r.stdout+'\n'+r.stderr};
}
test('help works without DB or packages',()=>{
  const r=run('--help');assert.equal(r.status,0,r.text);assert.match(r.text,/--list-campaigns/);
});
test('list delegates to read-only backend script',()=>{
  const r=run('--list-campaigns');assert.equal(r.status,0,r.text);
  assert.match(r.text,/seed-operations.ts/);assert.match(r.text,/"--list"/);
});
test('seed preview does not set apply and passes options correctly',()=>{
  const r=run('--run-id=lab1311','--rooms=4','--students=24','--incidents=3','--offsets=-1500,-90,-5,45');
  assert.equal(r.status,0,r.text);assert.match(r.text,/seed-operations.ts/);
  assert.match(r.text,/--offsets=-1500,-90,-5,45/);assert.doesNotMatch(r.text,/"--apply"/);
});
test('cannot seed without exact confirmation',()=>{
  const r=run('--run-id=lab1311','--apply','--confirm=SEED_WRONG');
  assert.notEqual(r.status,0);assert.match(r.text,/--confirm=SEED_LAB1311/);
});
test('apply requires explicit flag and confirmation',()=>{
  const r=run('--run-id=lab1311','--apply','--confirm=SEED_LAB1311','--output=lab1311.json');
  assert.equal(r.status,0,r.text);assert.match(r.text,/"--apply"/);assert.match(r.text,/--output=lab1311.json/);
});
test('cleanup previews without apply, then requires delete confirmation',()=>{
  const preview=run('--cleanup','--run-id=lab1311');
  assert.equal(preview.status,0,preview.text);assert.match(preview.text,/cleanup-scenarios.ts/);
  assert.doesNotMatch(preview.text,/"--apply"/);
  const rejected=run('--cleanup','--run-id=lab1311','--apply','--confirm=SEED_LAB1311');
  assert.notEqual(rejected.status,0);
  const apply=run('--cleanup','--run-id=lab1311','--apply','--confirm=DELETE_LAB1311','--purge-attempts');
  assert.equal(apply.status,0,apply.text);assert.match(apply.text,/--purge-attempts/);
});
test('unknown parameters and unsafe purge are refused',()=>{
  assert.notEqual(run('--run-id=lab1311','--drop-all').status,0);
  assert.notEqual(run('--run-id=lab1311','--purge-attempts').status,0);
  assert.notEqual(run('--run-id=lab1311','--output=../../foo.json').status,0);
});
test('remote PostgreSQL URL is refused',()=>{
  const r=spawnSync(process.execPath,[join(root,'scripts/demo-exam-lab.mjs'),'--list-campaigns'],{
    encoding:'utf8',env:{...process.env,NODE_ENV:'test',DATABASE_URL:'postgresql://u:p@remote.example.com:5432/exam_system'}
  });
  assert.notEqual(r.status,0);assert.match(r.stdout+r.stderr,/localhost/);
});
test('production environment is refused',()=>{
  const r=spawnSync(process.execPath,[join(root,'scripts/demo-exam-lab.mjs'),'--list-campaigns'],{
    encoding:'utf8',env:{...process.env,NODE_ENV:'production',DATABASE_URL:'postgresql://u:p@localhost:5432/exam_system'}
  });
  assert.notEqual(r.status,0);assert.match(r.stdout+r.stderr,/NODE_ENV=production/);
});
process.on('exit',()=>rmSync(root,{recursive:true,force:true}));
