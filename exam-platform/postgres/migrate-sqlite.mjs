// One application at a time; never modifies the SQLite source.
import {DatabaseSync} from 'node:sqlite';
import {existsSync} from 'node:fs';
import {resolve} from 'node:path';
import {createHash} from 'node:crypto';
import {connect} from './client.mjs';
import {officeTables,lanTables,model,canonical,equalRows,readTables,options} from './tables.mjs';
const args=process.argv.slice(2),opt=k=>args.find(a=>a.startsWith(`--${k}=`))?.slice(k.length+3);
const app=opt('app'),source=opt('source'),apply=args.includes('--apply');
if(!['khao-thi','thi'].includes(app)||!source||!existsSync(resolve(source))||apply===args.includes('--preview'))throw Error('Use --app=khao-thi|thi --source=path --preview OR --apply --confirm=IMPORT_SQLITE --plan=token');
const tables=app==='khao-thi'?officeTables:lanTables;
const sqlite=new DatabaseSync(resolve(source),{readOnly:true});
let from;
try{
  sqlite.exec('BEGIN');
  if(sqlite.prepare('PRAGMA integrity_check').all().some(r=>Object.values(r)[0]!=='ok')||sqlite.prepare('PRAGMA foreign_key_check').all().length)throw Error('SQLite integrity check failed');
  from=Object.fromEntries(tables.map(t=>[t,t==='EvidenceFile'?[]:sqlite.prepare(`SELECT * FROM "${t}"`).all()]));
  sqlite.exec('COMMIT');
}finally{sqlite.close();}
const db=await connect(app);
try{
  const result=await db.$transaction(async tx=>{
    const to=await readTables(tx,tables);
    const matching=tables.every(t=>equalRows(from[t],to[t],t));
    const empty=tables.every(t=>to[t].length===0);
    const token=createHash('sha256').update(JSON.stringify([app,tables.map(t=>canonical(from[t],t)),tables.map(t=>canonical(to[t],t))])).digest('hex');
    const summary={app,counts:tables.map(t=>({table:t,source:from[t].length,target:to[t].length})),matching,empty,token};
    if(!apply)return summary;
    if(opt('confirm')!=='IMPORT_SQLITE'||opt('plan')!==token)throw Error('Confirmation or preview token invalid');
    if(!empty&&!matching)throw Error('Destination is not empty or identical; refusing overwrite');
    if(!matching){for(const t of tables)for(let i=0;i<from[t].length;i+=250)await model(tx,t).createMany({data:from[t].slice(i,i+250)});}
    const after=await readTables(tx,tables);
    if(!tables.every(t=>equalRows(from[t],after[t],t)))throw Error('PostgreSQL verification failed, rolling back');
    return {...summary,verified:true};
  },options);
  console.log(JSON.stringify(result,null,2));
}finally{await db.$disconnect();}
