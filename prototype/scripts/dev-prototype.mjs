#!/usr/bin/env node
import { spawn } from 'node:child_process';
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
const children=[launch('dev:api'),launch('dev:web')];
for (const signal of ['SIGINT','SIGTERM']) process.on(signal,()=>{
  for (const child of children) if(child.pid) child.kill(signal);
});
