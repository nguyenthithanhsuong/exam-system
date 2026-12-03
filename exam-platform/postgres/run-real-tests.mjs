// Dedicated temporary PostgreSQL databases; no test writes to normal application DBs.
import pg from 'pg';
import {config} from 'dotenv';
import {randomBytes} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {join} from 'node:path';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const root=import.meta.dirname;config({path:join(root,'.env')});
const env={...process.env,EXAM_PG_ISOLATED_TEST:'YES',EXAM_PG_BROWSER:process.argv.includes('--browser')?'YES':'NO',NODE_ENV:'test'};
const created=[];let failure=null;
function run(args){const r=spawnSync(process.execPath,args,{cwd:root,env,stdio:'inherit'});if(r.status!==0)throw Error(`Test command failed: ${args.slice(0,3).join(' ')}`);}
async function verifyLanUpgrade(url){
 if(!/^\/exam_test_lan_[a-z0-9]+$/.test(new URL(url).pathname))throw Error('Migration backfill test requires an isolated LAN database');
 const db=new pg.Client({connectionString:url});await db.connect();
 try{
  await db.query('BEGIN');
  const apply=async(name)=>{const sql=readFileSync(join(root,'thi/migrations',name,'migration.sql'),'utf8').trim().replace(/^BEGIN;\s*/i,'').replace(/\s*COMMIT;$/i,'');await db.query(sql);};
  await apply('20261127000000_initial');await apply('20261127010000_auth_sessions');await apply('20261127020000_evidence_files');
  const detail={status:'SUBMITTED',answers:{'q:é':0,q2:3},marked:['q2']};
  await db.query('INSERT INTO "StudentAttempt" (id,status,data) VALUES ($1,$2,$3)',['SV:é','SUBMITTED',JSON.stringify(detail)]);
  await apply('20261202000000_store_revision_indexes');await apply('20261202010000_normalize_attempt_answers');
  const a=await db.query('SELECT "questionId",choice FROM "AttemptAnswer" ORDER BY choice');assert.deepEqual(a.rows,[{questionId:'q:é',choice:0},{questionId:'q2',choice:3}]);
  const b=await db.query('SELECT data FROM "StudentAttempt"');assert.deepEqual(JSON.parse(b.rows[0].data),{status:'SUBMITTED',marked:['q2']});
  const oldRev=BigInt((await db.query('SELECT revision FROM "StoreRevision" WHERE id=1')).rows[0].revision);
  await db.query('UPDATE "AttemptAnswer" SET choice=2 WHERE choice=0');const newRev=BigInt((await db.query('SELECT revision FROM "StoreRevision" WHERE id=1')).rows[0].revision);assert(newRev>oldRev);
  console.log('PASS: isolated PostgreSQL populated migration backfill and revision trigger');
 }finally{try{await db.query('ROLLBACK');}finally{await db.end();}}
}
try{
 for(const [app,key,expectedPort] of [['khao-thi','KHAO_THI_DATABASE_URL','5545'],['thi','THI_DATABASE_URL','5546']]){
  const base=new URL(env[key]);if(!['127.0.0.1','localhost'].includes(base.hostname)||base.port!==expectedPort||!['postgres:','postgresql:'].includes(base.protocol))throw Error('Tests require the dedicated local Compose database ports');
  const name='exam_test_'+(app==='thi'?'lan':'office')+'_'+randomBytes(8).toString('hex');const client=new pg.Client({connectionString:base.toString()});await client.connect();
  try{await client.query(`CREATE DATABASE "${name}"`);}catch(e){await client.end();throw e;}created.push({client,name});base.pathname='/'+name;env[key]=base.toString();
  if(app==='thi')await verifyLanUpgrade(env[key]);
  run([join(root,'node_modules/prisma/build/index.js'),'migrate','deploy','--config',`${app}/prisma.config.ts`]);
 }
 run(['--test',join(root,'integration/flow.mjs')]);
}catch(e){failure=e;console.error(e.message);}
finally{for(const {client,name} of created.reverse()){try{await client.query(`DROP DATABASE "${name}" WITH (FORCE)`);}catch(e){failure||=e;console.error('Failed to drop isolated test DB',name,e.message);}finally{await client.end();}}}
if(failure)process.exitCode=1;
