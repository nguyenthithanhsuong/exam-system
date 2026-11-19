#!/usr/bin/env node
import { spawn } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { existsSync } from 'node:fs';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const mode = process.argv[2] || 'all';
const useTurbo = process.argv.includes('--turbo');
const modes = new Set(['all', 'system', 'prototype']);
if (!modes.has(mode)) { console.error('Usage: node scripts/dev.mjs all|system|prototype [--turbo]'); process.exit(2); }
const office = join(root,'exam-platform','khao-thi');
const room = join(root,'exam-platform','thi');
const platform = join(root,'exam-platform');
const prototype = join(root,'prototype');
const required = [join(office,'.env'),join(room,'.env')].filter(p => !existsSync(p));
if (mode !== 'prototype' && required.length) {
 console.error('Missing app configs:', required.join(', '));
 console.error('Run: npm run setup:system');process.exit(1);
}
const defs=[];
if (mode !== 'prototype') {
 defs.push(['KHAO THI', process.execPath,['--env-file=khao-thi/.env','khao-thi/server.mjs'],platform]);
 defs.push(['THI LAN',process.execPath,['--env-file=thi/.env','thi/server.mjs'],platform]);
}
if (mode !== 'system') {
 if(useTurbo) {
  const turboBin = join(prototype,'node_modules','.bin',process.platform==='win32'?'turbo.cmd':'turbo');
  if(!existsSync(turboBin)){console.error('Turbo is not installed. Run: npm run install:prototype');process.exit(1);}
  defs.push(['PROTOTYPE TURBO',process.platform==='win32'?'cmd.exe':turboBin,process.platform==='win32'?['/d','/s','/c',`"${turboBin}" run dev --ui=tui`]:['run','dev','--ui=tui'],prototype]);
 }else{
  defs.push(['PROTOTYPE',process.execPath,['scripts/dev-prototype.mjs'],prototype]);
 }
}
const colors=['\x1b[36m','\x1b[35m','\x1b[33m'];
const children=[];
let shuttingDown=false;
function stop(code=0){if(shuttingDown)return;shuttingDown=true;for(const ch of children)if(ch.exitCode===null) ch.kill();setTimeout(()=>process.exit(code),500).unref();}
for(const [i,[name,cmd,args,cwd]] of defs.entries()){
 const ch=spawn(cmd,args,{cwd,env:process.env,stdio:useTurbo&&name==='PROTOTYPE TURBO'?'inherit':['ignore','pipe','pipe'],shell:false});
 children.push(ch);
 if(ch.stdout){for(const stream of [ch.stdout,ch.stderr]){
  let buf='';stream.on('data',chunk=>{buf+=chunk.toString();let ix;while((ix=buf.indexOf('\n'))!==-1){console.log(`${colors[i%colors.length]}[${name}]\x1b[0m ${buf.slice(0,ix)}`);buf=buf.slice(ix+1);}});
 }}
 ch.on('error',e=>{console.error(`[${name}] start failed: ${e.message}`);stop(1);});
 ch.on('exit',code=>{if(!shuttingDown){console.error(`[${name}] exited (${code}). Stopping other apps.`);stop(code||1);}});
}
console.log(`Starting ${defs.map(([n])=>n).join(' + ')}. Stop all: Ctrl+C.`);
for(const sig of ['SIGINT','SIGTERM'])process.on(sig,()=>stop(0));
