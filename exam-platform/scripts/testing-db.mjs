#!/usr/bin/env node
/**
 * Offline, repeatable testing DB reset: snapshot current SQLite state, clear all
 * examination data (never .env/admin login settings), restore the same snapshot.
 * Not a Prisma migration and never touches legacy JSON, PIN files or Prototype.
 */
import { DatabaseSync } from 'node:sqlite';
import { createHash, randomUUID } from 'node:crypto';
import { createConnection } from 'node:net';
import { parseEnv } from 'node:util';
import { existsSync, mkdirSync, readFileSync, writeFileSync, renameSync, rmSync, statSync, chmodSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const cmd = args[0] || 'status';
const get = key => args.find(arg => arg.startsWith(`--${key}=`))?.slice(key.length + 3);
const has = flag => args.includes(flag);
const rootSnapshots = resolve(process.env.EXAM_TEST_SNAPSHOT_DIR || join(root, 'outputs', 'testing-db'));
const baseline = join(rootSnapshots, 'current');
const confirmed = v => get('confirm') === v;
const officeTables = ['Subject','Question','ExamMatrix','Campaign','Student','Proctor','CampaignOperator','ExamRoom','RoomStudent','RoomProctor','ExamPaper','ResultImport','AuditLog'];
const lanTables = ['RoomSession','StudentAttempt','RoomIncident','RoomAudit','ResultExport','CanceledPackage'];
const defs = {
  'khao-thi': {folder:'khao-thi',database:'khao-thi.sqlite',dbEnv:'KHAO_THI_DB_PATH',dirEnv:'KHAO_THI_DATA_DIR',hostEnv:'KHAO_THI_HOST',portEnv:'KHAO_THI_PORT',port:3000,studioPort:5555,tables:officeTables},
  'thi': {folder:'thi',database:'thi-lan.sqlite',dbEnv:'THI_DB_PATH',dirEnv:'THI_DATA_DIR',hostEnv:'THI_HOST',portEnv:'THI_PORT',port:3001,studioPort:5556,tables:lanTables},
};
const selected = get('scope') || 'all';
if (!['all', 'khao-thi', 'thi'].includes(selected)) throw Error('Dùng --scope=all|khao-thi|thi');
const names = selected === 'all' ? Object.keys(defs) : [selected];
const hash = x => createHash('sha256').update(x).digest('hex');
const fileHash = path => hash(readFileSync(path));
const q = s => `'${String(s).replaceAll("'", "''")}'`;
function configFor(key){
  const spec = defs[key];
  const envFile = join(root, spec.folder, '.env');
  const diskEnv = existsSync(envFile) ? parseEnv(readFileSync(envFile,'utf8')) : {};
  const env = name => process.env[name] ?? diskEnv[name];
  const dir = resolve(env(spec.dirEnv) || join(root, spec.folder,'data'));
  const dbPath = resolve(env(spec.dbEnv) || join(dir, spec.database));
  const host = env(spec.hostEnv) || '127.0.0.1';
  const port = Number(env(spec.portEnv) || spec.port);
  if(!Number.isInteger(port)||port<1||port>65535) throw Error(`${key}: port không hợp lệ`);
  return {...spec, key, dbPath, host, port, snapshotPath:join(baseline, `${key}.sqlite`)};
}
const configs = names.map(configFor);
function openDatabase(config, readonly = true){
  if(!existsSync(config.dbPath)) throw Error(`${config.key}: chưa có SQLite tại ${config.dbPath}; khởi động server một lần để nhập JSON, rồi dừng server.`);
  if(!statSync(config.dbPath).isFile()) throw Error(`${config.key}: đường dẫn SQLite không phải file`);
  const db = new DatabaseSync(config.dbPath,{readOnly:readonly});
  db.exec('PRAGMA busy_timeout=5000; PRAGMA foreign_keys=ON;');
  return db;
}
function tableNames(db,schema='main'){
  return db.prepare(`SELECT name FROM ${schema}.sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name`).all().map(r=>r.name);
}
function cols(db,schema,table) {
  return db.prepare(`PRAGMA ${schema}.table_info("${table}")`).all().map(row=>({name:row.name,type:row.type,notnull:row.notnull,pk:row.pk}));
}
function verifySchema(db,cfg,schema='main') {
  const names=tableNames(db,schema), expected=[...cfg.tables,'AppMeta'].sort();
  if(JSON.stringify(names)!==JSON.stringify(expected)){
    throw Error(`${cfg.key}: cấu trúc DB ${schema} không khớp danh sách bảng đã kiểm tra. Actual=[${names.join(', ')}]. Dừng để tránh xóa nhầm tài khoản/bảng mới.`);
  }
  const result=db.prepare(`PRAGMA ${schema}.quick_check`).all();
  if(result.length!==1 || result[0].quick_check!=='ok') throw Error(`${cfg.key}: database ${schema} không đạt quick_check: ${JSON.stringify(result)}`);
  const meta=db.prepare(`SELECT value FROM ${schema}."AppMeta" WHERE key='schema-version'`).get();
  if(meta?.value!=='1')throw Error(`${cfg.key}: schema-version chưa được khởi tạo đúng (mong đợi 1). Không tự nhập lại JSON.`);
  return names;
}
function stats(db,cfg,schema='main'){
  return Object.fromEntries([...cfg.tables,'AppMeta'].map(t=>[t,Number(db.prepare(`SELECT count(*) AS total FROM ${schema}."${t}"`).get().total)]));
}
function display(cfg, counts){
  const totals=Object.entries(counts).filter(([k])=>k!=='AppMeta').reduce((sum,[,count])=>sum+count,0);
  console.log(`${cfg.key}: ${totals} bản ghi nghiệp vụ (${cfg.dbPath})`);
  console.log('  '+Object.entries(counts).map(([key,n])=>`${key}=${n}`).join('  '));
}
function assertAllAvailable(){
  for(const cfg of configs){const db=openDatabase(cfg);try{verifySchema(db,cfg);}finally{db.close();}}
}
function probe(host,port){
  return new Promise(resolveDone=>{
    const normalized=['0.0.0.0','::','localhost'].includes(host)?'127.0.0.1':host;
    const socket=createConnection({host:normalized,port});
    let settled=false;
    function done(isOpen){if(settled)return;settled=true;socket.destroy();resolveDone(isOpen);}
    socket.setTimeout(450,()=>done(false));socket.on('connect',()=>done(true));socket.on('error',()=>done(false));
  });
}
async function ensureStopped(){
  const checks=configs.flatMap(cfg=>[
    {name:`server ${cfg.key}`,host:cfg.host,port:cfg.port},
    {name:`Prisma Studio ${cfg.key}`,host:'127.0.0.1',port:cfg.studioPort},
  ]);
  const opened=(await Promise.all(checks.map(async c=>({...c,up:await probe(c.host,c.port)})))).filter(x=>x.up);
  if(opened.length) throw Error(`Đang có dịch vụ mở: ${opened.map(c=>`${c.name} (${c.host}:${c.port})`).join(', ')}. Dừng server và Prisma Studio (kể cả Docker) trước khi clean/seed/snapshot.`);
}
function vacuum(db,path){
  // SQLite VACUUM INTO is WAL-aware and writes a complete consistent copy.
  if(existsSync(path))throw Error(`Không ghi đè bản sao đã có: ${path}`);
  db.exec(`VACUUM INTO ${q(path)}`);
  try{chmodSync(path,0o600);}catch{}
}
function readManifest(){
  const manifestPath=join(baseline,'manifest.json');
  if(!existsSync(manifestPath))throw Error('Chưa có snapshot. Chạy npm run db:snapshot trước khi clean/seed.');
  const manifest=JSON.parse(readFileSync(manifestPath,'utf8'));
  if(manifest.version!==1)throw Error('Snapshot có định dạng không hỗ trợ.');
  for(const cfg of configs){
    const metadata=manifest.apps?.[cfg.key];
    if(!metadata || metadata.dbLocationHash!==hash(cfg.dbPath)) throw Error(`${cfg.key}: snapshot không thuộc đúng đường dẫn database hiện tại.`);
    if(!existsSync(cfg.snapshotPath) || fileHash(cfg.snapshotPath)!==metadata.sha256)throw Error(`${cfg.key}: snapshot thiếu hoặc checksum không khớp.`);
  }
  return manifest;
}
function ensureSnapshotSchema(db,cfg,snapshotPath){
  db.prepare('ATTACH DATABASE ? AS baseline').run(snapshotPath);
  try{
    verifySchema(db,cfg,'baseline');
    for(const table of [...cfg.tables,'AppMeta']) {
      if(JSON.stringify(cols(db,'main',table))!==JSON.stringify(cols(db,'baseline',table)))throw Error(`${cfg.key}: cột ${table} không khớp với snapshot; không thể restore an toàn.`);
    }
    const bad=db.prepare('PRAGMA baseline.foreign_key_check').all();
    if(bad.length)throw Error(`${cfg.key}: snapshot vi phạm ràng buộc khóa ngoại`);
    return stats(db,cfg,'baseline');
  }finally{db.exec('DETACH DATABASE baseline');}
}
function mutate(db,cfg,restorePath){
  if(restorePath)db.prepare('ATTACH DATABASE ? AS baseline').run(restorePath);
  try{
    db.exec('PRAGMA foreign_keys=OFF');
    try{
      db.exec('BEGIN IMMEDIATE');
      try{
        for(const table of cfg.tables)db.exec(`DELETE FROM "${table}"`);
        if(restorePath){
          db.exec('DELETE FROM "AppMeta"');
          for(const table of cfg.tables)db.exec(`INSERT INTO "${table}" SELECT * FROM baseline."${table}"`);
          db.exec('INSERT INTO "AppMeta" SELECT * FROM baseline."AppMeta"');
        }else{
          // Critical: retaining this marker prevents one-time import of stale JSON on reboot.
          db.exec(`DELETE FROM "AppMeta" WHERE "key" <> 'schema-version'`);
        }
        const bad=db.prepare('PRAGMA foreign_key_check').all();
        if(bad.length)throw Error(`${cfg.key}: kiểm tra khóa ngoại thất bại ${JSON.stringify(bad.slice(0,3))}`);
        db.exec('COMMIT');
      }catch(e){db.exec('ROLLBACK');throw e;}
    }finally{db.exec('PRAGMA foreign_keys=ON');}
  }finally{if(restorePath)db.exec('DETACH DATABASE baseline');}
}
function safeguard(cfg, action){
  const directory=join(rootSnapshots,'safety-backups');
  mkdirSync(directory,{recursive:true,mode:0o700});
  const file=join(directory,`${new Date().toISOString().replace(/[:.]/g,'-')}-${action}-${cfg.key}-${randomUUID().slice(0,8)}.sqlite`);
  const db=openDatabase(cfg);
  try{verifySchema(db,cfg);vacuum(db,file);}finally{db.close();}
  console.log(`  Sao lưu an toàn trước ${action}: ${file}`);
  return file;
}
async function snapshot(){
  if(has('--replace') && !confirmed('REPLACE_TEST_SNAPSHOT'))throw Error('Để thay snapshot cũ: --replace --confirm=REPLACE_TEST_SNAPSHOT');
  if(selected!=='all' && !existsSync(baseline))throw Error('Snapshot đầu tiên phải chứa CẢ HAI database. Chạy npm run db:snapshot trước, sau đó mới có thể --scope=... khi cập nhật.');
  if(existsSync(baseline) && !has('--replace'))throw Error(`Snapshot đã tồn tại tại ${baseline}. Dùng bản đang có để seed, hoặc thêm --replace --confirm=REPLACE_TEST_SNAPSHOT để cập nhật.`);
  await ensureStopped();assertAllAvailable();
  mkdirSync(rootSnapshots,{recursive:true,mode:0o700});
  const temp=join(rootSnapshots,`.creating-${randomUUID()}`);
  mkdirSync(temp,{mode:0o700});
  const manifest={version:1,createdAt:new Date().toISOString(),apps:{}};
  try{
    for(const cfg of configs){
      const dest=join(temp,`${cfg.key}.sqlite`);
      const db=openDatabase(cfg);
      let counts;
      try{verifySchema(db,cfg);counts=stats(db,cfg);vacuum(db,dest);}finally{db.close();}
      manifest.apps[cfg.key]={sha256:fileHash(dest),dbLocationHash:hash(cfg.dbPath),counts};
      display(cfg,counts);
    }
    if(selected!=='all' && existsSync(baseline)){
      // A partial replacement must preserve the other application's baseline.
      const old=JSON.parse(readFileSync(join(baseline,'manifest.json'),'utf8'));
      for(const key of Object.keys(defs))if(!manifest.apps[key]){
        const source=join(baseline,`${key}.sqlite`),target=join(temp,`${key}.sqlite`);
        if(!existsSync(source)||fileHash(source)!==old.apps?.[key]?.sha256)throw Error(`Không thể giữ snapshot của ${key}: bản gốc bị thiếu/thay đổi`);
        // VACUUM INTO on the offline snapshot protects against copy of partial files.
        const srcDb=new DatabaseSync(source,{readOnly:true});
        try{vacuum(srcDb,target);}finally{srcDb.close();}
        manifest.apps[key]={...old.apps[key],sha256:fileHash(target)};
      }
    }
    const mPath=join(temp,'manifest.json');
    writeFileSync(mPath,JSON.stringify(manifest,null,2)+'\n',{flag:'wx',mode:0o600});
    if(existsSync(baseline)){
      const prior=join(rootSnapshots,`previous-${new Date().toISOString().replace(/[:.]/g,'-')}-${randomUUID().slice(0,8)}`);
      renameSync(baseline,prior);
      try{renameSync(temp,baseline);}catch(e){renameSync(prior,baseline);throw e;}
      console.log(`Snapshot trước đó được giữ tại: ${prior}`);
    }else renameSync(temp,baseline);
    console.log(`SNAPSHOT OK: ${baseline}`);
  }catch(e){if(existsSync(temp))rmSync(temp,{recursive:true,force:true});throw e;}
}
async function status(){
  for(const cfg of configs){const db=openDatabase(cfg);try{verifySchema(db,cfg);display(cfg,stats(db,cfg));}finally{db.close();}}
  if(existsSync(join(baseline,'manifest.json'))){
    const m=JSON.parse(readFileSync(join(baseline,'manifest.json'),'utf8'));
    console.log(`Snapshot hiện có: ${m.createdAt} tại ${baseline}`);
  }else console.log('Chưa có snapshot; chạy npm run db:snapshot trước khi clean.');
}
async function change(action){
  const required=action==='clean'?'CLEAN_TEST_DATA':'RESTORE_TEST_SNAPSHOT';
  if(!confirmed(required))throw Error(`Chưa xác nhận. Dùng npm run db:${action} -- --confirm=${required}`);
  await ensureStopped();assertAllAvailable();
  if(!existsSync(baseline))throw Error('Chưa có snapshot để khôi phục. Chạy npm run db:snapshot trước khi clean.');
  readManifest();
  // Preflight all DBs and snapshot schemas before touching any DB.
  for(const cfg of configs){
    const db=openDatabase(cfg);
    try{verifySchema(db,cfg);ensureSnapshotSchema(db,cfg,cfg.snapshotPath);}finally{db.close();}
  }
  // Complete both safety backups BEFORE changing either DB. If the second app
  // fails mid-operation, restore already changed apps from their safety copy.
  const safety = new Map(configs.map(cfg => [cfg.key,safeguard(cfg,action)]));
  const altered=[];
  try{
    for(const cfg of configs){
      const db=openDatabase(cfg,false);
      try{
        verifySchema(db,cfg);
        // Include this DB even if mutation fails after committing; rollback from
        // its own safety copy will be attempted below.
        altered.push(cfg);
        mutate(db,cfg,action==='seed'?cfg.snapshotPath:null);
        const counts=stats(db,cfg);
        if(action==='clean' && cfg.tables.some(t=>counts[t]!==0))throw Error(`${cfg.key}: clean không xóa hết`);
        if(action==='seed'){
          const expected=JSON.parse(readFileSync(join(baseline,'manifest.json'),'utf8')).apps[cfg.key].counts;
          if(JSON.stringify(counts)!==JSON.stringify(expected))throw Error(`${cfg.key}: dữ liệu khôi phục lệch số bản ghi, cần kiểm tra bản safety-backup`);
        }
        display(cfg,counts);
      }finally{db.close();}
    }
  }catch(error){
    const failures=[];
    for(const cfg of altered.reverse()){
      const db=openDatabase(cfg,false);
      try{mutate(db,cfg,safety.get(cfg.key));console.warn(`${cfg.key}: đã khôi phục trạng thái trước ${action} từ safety-backup`);}
      catch(e){failures.push(`${cfg.key}: ${e.message}; bản sao tại ${safety.get(cfg.key)}`);}
      finally{db.close();}
    }
    throw Error(`${error.message}${failures.length?' | Phục hồi tự động thất bại: '+failures.join('; '):' | Đã phục hồi trạng thái trước thao tác.'}`);
  }
  console.log(action==='clean'?'CLEAN OK. .env/admin login không bị thay đổi.':'SEED OK. Đã khôi phục dữ liệu từ snapshot gốc; .env/admin login không bị thay đổi.');
}
function help(){console.log(`DB testing offline (Khảo thí + Thi LAN):
  npm run db:status
  npm run db:snapshot
  npm run db:clean -- --confirm=CLEAN_TEST_DATA
  npm run db:seed -- --confirm=RESTORE_TEST_SNAPSHOT
  npm run db:snapshot -- --replace --confirm=REPLACE_TEST_SNAPSHOT
  npm run db:status -- --scope=thi|khao-thi
Dừng server, Docker và Prisma Studio trước khi thực hiện. Snapshot chứa dữ liệu thi nhạy cảm.
Các lệnh chỉ tác động tới SQLite của exam-platform, không đụng .env / JSON / Prototype.
`);}
try{
  if(has('--help') || cmd==='help')help();
  else if(cmd==='snapshot')await snapshot();
  else if(cmd==='status')await status();
  else if(cmd==='clean'||cmd==='seed')await change(cmd);
  else throw Error(`Lệnh không hỗ trợ: ${cmd}. Dùng npm run db:status hoặc --help.`);
}catch(e){console.error('DB TEST ERROR:',e.message);process.exitCode=1;}
