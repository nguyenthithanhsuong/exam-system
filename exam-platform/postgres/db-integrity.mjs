import pg from 'pg';
import {config} from 'dotenv';
import {join} from 'node:path';
import {checks,localDatabaseUrl} from './db-integrity-contract.mjs';
config({path:join(import.meta.dirname,'.env'),quiet:true});
let failed=false,review=0;
for(const [app,key] of [['khao-thi','KHAO_THI_DATABASE_URL'],['thi','THI_DATABASE_URL']]){
  let db;
  try{
    db=new pg.Client({connectionString:localDatabaseUrl(process.env[key],app),connectionTimeoutMillis:10000});await db.connect();
    await db.query('BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY');
    await db.query("SET LOCAL statement_timeout = '15s'");
    const results=[];
    for(const check of checks[app]){
      await db.query('SAVEPOINT diagnostic');
      try{
        const {rows}=await db.query(check.sql);const count=Number(rows[0].count);if(!Number.isSafeInteger(count)||count<0)throw Error('invalid count');
        const result=check.level==='info'?'INFO':count===0?'PASS':check.level==='error'?'FAIL':'REVIEW';
        if(result==='FAIL')failed=true;if(result==='REVIEW')review++;
        results.push({check:check.name,count,result});
      }catch(e){failed=true;results.push({check:check.name,count:null,result:`BLOCKED (${e.code||'query error'})`});await db.query('ROLLBACK TO SAVEPOINT diagnostic');}
      await db.query('RELEASE SAVEPOINT diagnostic');
    }
    console.log('\n'+app);console.table(results);
    await db.query('ROLLBACK');
  }catch(e){failed=true;console.error(`${app}: diagnostic blocked (${e.code||'configuration/connection error'})`);}
  finally{if(db)await db.end().catch(()=>{});}
}
console.log(`Integrity gate: ${failed?'FAIL/BLOCKED':'PASS'}; review findings=${review}. Read-only; no records changed.`);
if(failed)process.exitCode=1;
