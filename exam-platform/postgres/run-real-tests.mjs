// Dedicated temporary PostgreSQL databases; no test writes to normal application DBs.
import pg from 'pg';
import {config} from 'dotenv';
import {randomBytes} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {join} from 'node:path';
const root=import.meta.dirname;config({path:join(root,'.env')});
const env={...process.env,EXAM_PG_ISOLATED_TEST:'YES',EXAM_PG_BROWSER:process.argv.includes('--browser')?'YES':'NO',NODE_ENV:'test'};
const created=[];let failure=null;
function run(args){const r=spawnSync(process.execPath,args,{cwd:root,env,stdio:'inherit'});if(r.status!==0)throw Error(`Test command failed: ${args.slice(0,3).join(' ')}`);}
try{
 for(const [app,key,expectedPort] of [['khao-thi','KHAO_THI_DATABASE_URL','5545'],['thi','THI_DATABASE_URL','5546']]){
  const base=new URL(env[key]);if(!['127.0.0.1','localhost'].includes(base.hostname)||base.port!==expectedPort||!['postgres:','postgresql:'].includes(base.protocol))throw Error('Tests require the dedicated local Compose database ports');
  const name='exam_test_'+(app==='thi'?'lan':'office')+'_'+randomBytes(8).toString('hex');const client=new pg.Client({connectionString:base.toString()});await client.connect();
  try{await client.query(`CREATE DATABASE "${name}"`);}catch(e){await client.end();throw e;}created.push({client,name});base.pathname='/'+name;env[key]=base.toString();
  run([join(root,'node_modules/prisma/build/index.js'),'migrate','deploy','--config',`${app}/prisma.config.ts`]);
 }
 run(['--test',join(root,'integration/flow.mjs')]);
}catch(e){failure=e;console.error(e.message);}
finally{for(const {client,name} of created.reverse()){try{await client.query(`DROP DATABASE "${name}" WITH (FORCE)`);}catch(e){failure||=e;console.error('Failed to drop isolated test DB',name,e.message);}finally{await client.end();}}}
if(failure)process.exitCode=1;
