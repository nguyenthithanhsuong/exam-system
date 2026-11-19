#!/usr/bin/env node
// Prints the fixture account list from the original prototype seed-demo.ts.
// This does not verify accounts exist in the current DB, and does not modify anything.
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
const users=[
 ['ADM','admin','admin@example.test'],
 ['KT','khaothi','khaothi@email.com'],
 ['GT','giamthi','giamthia@email.com'],
 ['GT','giamthib','giamthib@email.com'],
 ['GT','giamthic','giamthic@email.com'],
 ['GV','gvcham1','tuluana@email.com'],
 ['GV','gvcham2','tuluanb@email.com'],
 ['GV','gvcham3','tuluanc@email.com'],
 ['GV','gvcham4','tuluand@email.com'],
 ['SV','sv001','sv001@example.test'],
 ['SV','sv002','sv002@example.test'],
];
console.table(users.map(([role,username,email])=>({role,username,email})));
const path=resolve('.env');
const line=existsSync(path)?readFileSync(path,'utf8').split(/\r?\n/).find(x=>/^DEMO_PASSWORD=/.test(x)):null;
const value=line?.slice('DEMO_PASSWORD='.length)?.trim().replace(/^("|')(.*)\1$/,'$2');
const pass=value??'password';
console.log('Demo password source:',value?'DEMO_PASSWORD from prototype/.env':'seed-demo.ts fallback (password)');
if(process.argv.includes('--show-password')){
  console.log('LOCAL DEMO PASSWORD:',pass);
  console.log('Only for disposable local test accounts. Do not share or paste this output into public logs.');
}else console.log('Run npm run db:seed:logins:info -- --show-password locally to show the configured demo password.');
console.log('These are fixture definitions, NOT a read of database users. db:seed may update passwords of existing demo usernames.');
