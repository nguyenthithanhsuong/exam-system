#!/usr/bin/env node
import { readFileSync,writeFileSync,existsSync,copyFileSync } from 'node:fs';
import { join,dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root=dirname(dirname(fileURLToPath(import.meta.url)));
const specs=[
 ['exam-platform/khao-thi/.env',{KHAO_THI_PORT:'3000'}],
 ['exam-platform/thi/.env',{THI_PORT:'3001'}],
 ['prototype/.env',{API_PORT:'4001',WEB_PORT:'4000',WEB_ORIGIN:'http://localhost:4000',NEXT_PUBLIC_API_URL:'http://localhost:4001/api'}]
];
for(const [relative,vars] of specs){
 const file=join(root,relative);
 if(!existsSync(file)){console.warn(`Missing ${relative}; run setup:system or configure prototype/.env first`);continue;}
 const raw=readFileSync(file,'utf8'); let next=raw;
 for(const [key,value] of Object.entries(vars)){
  const pattern=new RegExp(`^${key}=.*$`,'m');next=pattern.test(next)?next.replace(pattern,`${key}=${value}`):`${next.trimEnd()}\n${key}=${value}\n`;
 }
 if(next!==raw){copyFileSync(file,file+'.ports-backup');writeFileSync(file,next);console.log(`Updated ${relative} (previous values backed up)`);}else console.log(`Already configured ${relative}`);
}
console.log('Configured ports: Khao Thi 3000, Thi LAN 3001, Prototype Web 4000, API 4001, pgAdmin 5050 (unchanged).');
