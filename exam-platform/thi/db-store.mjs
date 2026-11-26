// Local SQLite is the authoritative LAN room store. One room = one DB file.
// The legacy JSON is read only once, on first initialization, and is never deleted.
import { DatabaseSync } from 'node:sqlite';
import { existsSync, mkdirSync, openSync, closeSync, chmodSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { randomUUID } from 'node:crypto';

export const emptyRoomState=()=>({version:1,bundle:null,startedAt:null,attempts:{},presence:{},studentLogins:{},incidents:[],extensions:{},audit:[],exports:[],acknowledged:null,lastPurge:null,lastCancellation:null,queue:[]});
const pack=JSON.stringify,parse=JSON.parse;
const sql=`
CREATE TABLE IF NOT EXISTS "RoomSession"("id" INTEGER PRIMARY KEY, "bundleId" TEXT, "campaignId" TEXT, "roomCode" TEXT, "startedAt" TEXT, "data" TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS "StudentAttempt"("id" TEXT PRIMARY KEY, "status" TEXT NOT NULL, "enteredAt" TEXT, "submittedAt" TEXT, "data" TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS "RoomIncident"("id" TEXT PRIMARY KEY, "at" TEXT NOT NULL, "category" TEXT, "studentCode" TEXT, "reportedBy" TEXT, "data" TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS "RoomAudit"("id" TEXT PRIMARY KEY, "at" TEXT, "action" TEXT, "data" TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS "ResultExport"("id" TEXT PRIMARY KEY, "exportId" TEXT NOT NULL, "createdAt" TEXT, "checksum" TEXT, "data" TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS "CanceledPackage"("id" TEXT PRIMARY KEY, "bundleId" TEXT NOT NULL, "campaignId" TEXT, "roomCode" TEXT, "canceledAt" TEXT NOT NULL, "reason" TEXT NOT NULL, "startedAt" TEXT, "attemptCount" INTEGER NOT NULL, "resultExportCount" INTEGER NOT NULL, "data" TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS "AppMeta"("key" TEXT PRIMARY KEY,"value" TEXT NOT NULL);
`;
function transaction(db,fn){db.exec('BEGIN IMMEDIATE');try{const r=fn();db.exec('COMMIT');return r;}catch(e){db.exec('ROLLBACK');throw e;}}

export function openSqliteRoomStore(directory){
  mkdirSync(directory,{recursive:true});
  const file=process.env.THI_DB_PATH || join(directory,'thi-lan.sqlite');
  mkdirSync(dirname(file),{recursive:true});
  if(!existsSync(file))closeSync(openSync(file,'wx',0o600));
  chmodSync(file,0o600);
  const db=new DatabaseSync(file);
  db.exec('PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON; PRAGMA busy_timeout = 5000;');
  db.exec(sql);
  const meta=db.prepare('SELECT value FROM "AppMeta" WHERE key=?');
  const putMeta=db.prepare('INSERT INTO "AppMeta"("key","value") VALUES (?,?) ON CONFLICT("key") DO UPDATE SET "value"=excluded."value"');
  const session=db.prepare('INSERT INTO "RoomSession"("id","bundleId","campaignId","roomCode","startedAt","data") VALUES (1,?,?,?,?,?) ON CONFLICT("id") DO UPDATE SET "bundleId"=excluded."bundleId","campaignId"=excluded."campaignId","roomCode"=excluded."roomCode","startedAt"=excluded."startedAt","data"=excluded."data"');
  const sessionGet=db.prepare('SELECT * FROM "RoomSession" WHERE "id"=1');
  const tables={
    StudentAttempt:{columns:['id','status','enteredAt','submittedAt','data']},
    RoomIncident:{columns:['id','at','category','studentCode','reportedBy','data']},
    RoomAudit:{columns:['id','at','action','data']},
    ResultExport:{columns:['id','exportId','createdAt','checksum','data']},
  };
  for(const [name,t] of Object.entries(tables)){
    t.get=db.prepare(`SELECT * FROM "${name}"`);
    t.remove=db.prepare(`DELETE FROM "${name}" WHERE "id"=?`);
    t.upsert=db.prepare(`INSERT INTO "${name}" (${t.columns.map(x=>`"${x}"`).join(',')}) VALUES (${t.columns.map(()=>'?').join(',')}) ON CONFLICT("id") DO UPDATE SET ${t.columns.filter(x=>x!=='id').map(x=>`"${x}"=excluded."${x}"`).join(',')}`);
  }
  let state=emptyRoomState();
  const rows=()=>({
    StudentAttempt:Object.entries(state.attempts).map(([id,x])=>({id,status:x.status,enteredAt:x.enteredAt||null,submittedAt:x.submittedAt||null,data:pack(x)})),
    RoomIncident:state.incidents.map(x=>({id:x.id,at:x.at,category:x.category||null,studentCode:x.studentCode||null,reportedBy:x.reportedBy||null,data:pack(x)})),
    RoomAudit:state.audit.map((x,i)=>({id:String(i).padStart(8,'0'),at:x.at||null,action:x.action||null,data:pack(x)})),
    ResultExport:state.exports.map((x,i)=>({id:String(i).padStart(8,'0'),exportId:x.exportId,createdAt:x.createdAt||null,checksum:x.checksum||null,data:pack(x)})),
  });
  function saveInTransaction(){
    const {attempts,incidents,audit,exports,...header}=state,b=state.bundle;
    session.run(b?.bundleId||null,b?.campaign?.id||null,b?.room?.code||null,state.startedAt||null,pack(header));
    for(const [name,desired] of Object.entries(rows())){
      const t=tables[name],old=new Map(t.get.all().map(x=>[x.id,x])),seen=new Set();
      for(const row of desired){seen.add(row.id);if(!old.get(row.id)||t.columns.some(c=>(row[c]??null)!==(old.get(row.id)[c]??null)))t.upsert.run(...t.columns.map(c=>row[c]??null));}
      for(const id of old.keys())if(!seen.has(id))t.remove.run(id);
    }
    putMeta.run('schema-version','1');
  }
  const save=()=>transaction(db,saveInTransaction);
  function readAll(){
    const main=sessionGet.get(),header=main?parse(main.data):emptyRoomState();
    const result={...emptyRoomState(),...header,attempts:{},incidents:[],audit:[],exports:[]};
    for(const row of tables.StudentAttempt.get.all())result.attempts[row.id]={...parse(row.data),status:row.status,enteredAt:row.enteredAt,submittedAt:row.submittedAt};
    result.incidents=tables.RoomIncident.get.all().map(x=>({...parse(x.data),at:x.at,category:x.category,studentCode:x.studentCode,reportedBy:x.reportedBy}));
    result.audit=tables.RoomAudit.get.all().sort((a,b)=>a.id.localeCompare(b.id)).map(x=>parse(x.data));
    result.exports=tables.ResultExport.get.all().sort((a,b)=>a.id.localeCompare(b.id)).map(x=>({...parse(x.data),exportId:x.exportId,createdAt:x.createdAt,checksum:x.checksum}));
    state=result;
  }
  if(!meta.get('schema-version')){
    const oldFile=join(directory,'room.json');
    if(existsSync(oldFile))state={...emptyRoomState(),...parse(readFileSync(oldFile,'utf8'))};
    save();
    console.info('Thi LAN: đã nhập room.json (nếu có) vào SQLite; giữ JSON cũ làm bản sao lưu.');
  }
  readAll();
  let lastVersion=db.prepare('PRAGMA data_version').get().data_version;
  function refresh(){const v=db.prepare('PRAGMA data_version').get().data_version;if(v!==lastVersion){readAll();lastVersion=v;}}
  const cancelled=db.prepare('INSERT INTO "CanceledPackage"("id","bundleId","campaignId","roomCode","canceledAt","reason","startedAt","attemptCount","resultExportCount","data") VALUES (?,?,?,?,?,?,?,?,?,?)');
  function cancelBundle(reason,confirmation){
    const previous=state;
    if(!previous.bundle)throw Object.assign(Error('Không có gói thi đang hoạt động'),{status:409});
    const code=previous.bundle.room.code;
    if(confirmation!==`CANCEL_${code}`)throw Object.assign(Error(`Cần xác nhận chính xác CANCEL_${code}`),{status:400});
    if(typeof reason!=='string'||reason.trim().length<8||reason.trim().length>500)throw Object.assign(Error('Cần ghi lý do hủy từ 8 đến 500 ký tự'),{status:400});
    const at=new Date().toISOString();
    const record={id:randomUUID(),bundleId:previous.bundle.bundleId,campaignId:previous.bundle.campaign.id,roomCode:code,canceledAt:at,reason:reason.trim(),startedAt:previous.startedAt,attemptCount:Object.keys(previous.attempts).length,resultExportCount:previous.exports.length};
    state={...emptyRoomState(),lastPurge:previous.lastPurge,queue:previous.queue||[],lastCancellation:{...record,data:undefined}};
    try{transaction(db,()=>{
      cancelled.run(record.id,record.bundleId,record.campaignId,record.roomCode,record.canceledAt,record.reason,record.startedAt,record.attemptCount,record.resultExportCount,pack(previous));
      saveInTransaction();
    });}catch(e){state=previous;throw e;}
    return {canceled:true,...record};
  }
  function closeBundle(reason,confirmation,force=false){
    const previous=state;if(!previous.bundle)throw Object.assign(Error('Không có ca thi đang hoạt động'),{status:409});
    const code=previous.bundle.room.code;
    if(confirmation!==`CLOSE_${code}`)throw Object.assign(Error(`Cần xác nhận CLOSE_${code}`),{status:400});
    if(!previous.exports.length&&!force)throw Object.assign(Error('Chưa xuất kết quả'),{status:409});
    const at=new Date().toISOString();
    const record={id:randomUUID(),bundleId:previous.bundle.bundleId,campaignId:previous.bundle.campaign.id,roomCode:code,canceledAt:at,reason:`CLOSED: ${reason}`,startedAt:previous.startedAt,attemptCount:Object.keys(previous.attempts).length,resultExportCount:previous.exports.length};
    state={...emptyRoomState(),queue:previous.queue||[],lastPurge:previous.lastPurge,lastCancellation:previous.lastCancellation,lastClosure:{at,roomCode:code,bundleId:record.bundleId,exported:previous.exports.length>0,emergency:force}};
    try{transaction(db,()=>{
      previous.audit.push({at,action:'ROOM_CLOSED',reason,emergency:force,exported:previous.exports.length>0});
      cancelled.run(record.id,record.bundleId,record.campaignId,record.roomCode,record.canceledAt,record.reason,record.startedAt,record.attemptCount,record.resultExportCount,pack(previous));
      saveInTransaction();
    });}catch(e){state=previous;throw e;}
    return {closed:true,roomCode:code,archived:true,exported:previous.exports.length>0};
  }
  return {get state(){return state;},set state(next){state=next;},save,refresh,cancelBundle,closeBundle,dbPath:file,close:()=>db.close()};
}
