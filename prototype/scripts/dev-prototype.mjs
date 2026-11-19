#!/usr/bin/env node
import { spawn, spawnSync } from 'node:child_process';
import { loadEnvFile } from 'node:process';
import { fileURLToPath } from 'node:url';
try { loadEnvFile(fileURLToPath(new URL('../.env', import.meta.url))); } catch (e) { if (e.code !== 'ENOENT') throw e; }
const win = process.platform === 'win32';
const launch = name => {
  const cmd = win ? 'cmd.exe' : 'npm';
  const args = win ? ['/d','/s','/c',`npm run ${name}`] : ['run',name];
  const child = spawn(cmd,args,{cwd:fileURLToPath(new URL('../',import.meta.url)),stdio:'inherit',env:process.env});
  child.on('error',e=>console.error(`${name}:`,e.message));
  return child;
};
// Prisma 7 generates types into src/generated/prisma. Clean ZIPs intentionally omit it.
// Regenerate BEFORE starting Nest watch, otherwise one missing client can cascade
// into hundreds of TS errors ($transaction, model delegates, implicit any).
const prototypeRoot=fileURLToPath(new URL('../',import.meta.url));
console.log('[PROTOTYPE] Verifying/generating Prisma Client before development servers...');
const preflight=process.platform==='win32'
  ? spawnSync('cmd.exe',['/d','/s','/c','npm run db:generate'],{cwd:prototypeRoot,stdio:'inherit',env:process.env})
  : spawnSync('npm',['run','db:generate'],{cwd:prototypeRoot,stdio:'inherit',env:process.env});
if(preflight.error||preflight.status!==0){
  console.error('[PROTOTYPE] Prisma Client generation failed. Run npm --prefix prototype run db:generate and review its error.');
  process.exit(1);
}
const children=[launch('dev:api'),launch('dev:web')];
for (const signal of ['SIGINT','SIGTERM']) process.on(signal,()=>{
  for (const child of children) if(child.pid) child.kill(signal);
});
