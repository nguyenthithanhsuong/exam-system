// Local SQLite is the source of truth; Prisma Studio can inspect the same database.
// JSON is imported only once on first boot. Each app has its own independent database.
import { DatabaseSync } from 'node:sqlite';
import { existsSync, mkdirSync, openSync, closeSync, chmodSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { openOfficeStore, officePublicState, cleanCampaign } from './store.mjs';

const SQL = `
CREATE TABLE IF NOT EXISTS "Subject" ("id" TEXT PRIMARY KEY, "code" TEXT NOT NULL, "name" TEXT NOT NULL, "data" TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS "Question" ("id" TEXT PRIMARY KEY, "subjectId" TEXT NOT NULL REFERENCES "Subject"("id") ON DELETE RESTRICT, "outcomeCode" TEXT NOT NULL, "difficulty" INTEGER NOT NULL, "type" TEXT NOT NULL, "stem" TEXT NOT NULL, "version" INTEGER NOT NULL, "data" TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS "ExamMatrix" ("id" TEXT PRIMARY KEY, "code" TEXT NOT NULL, "name" TEXT NOT NULL, "archivedAt" TEXT, "data" TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS "Campaign" ("id" TEXT PRIMARY KEY, "code" TEXT NOT NULL, "name" TEXT NOT NULL, "plannedStart" TEXT, "durationMinutes" INTEGER, "exportedAt" TEXT, "data" TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS "Student" ("id" TEXT PRIMARY KEY, "campaignId" TEXT NOT NULL REFERENCES "Campaign"("id") ON DELETE CASCADE, "code" TEXT NOT NULL, "name" TEXT NOT NULL, "className" TEXT, "data" TEXT NOT NULL, UNIQUE("campaignId","code"));
CREATE TABLE IF NOT EXISTS "Proctor" ("id" TEXT PRIMARY KEY, "campaignId" TEXT NOT NULL REFERENCES "Campaign"("id") ON DELETE CASCADE, "code" TEXT NOT NULL, "name" TEXT NOT NULL, "data" TEXT NOT NULL, UNIQUE("campaignId","code"));
CREATE TABLE IF NOT EXISTS "CampaignOperator" ("id" TEXT PRIMARY KEY, "campaignId" TEXT NOT NULL REFERENCES "Campaign"("id") ON DELETE CASCADE, "code" TEXT NOT NULL, "name" TEXT NOT NULL, "data" TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS "ExamRoom" ("id" TEXT PRIMARY KEY, "campaignId" TEXT NOT NULL REFERENCES "Campaign"("id") ON DELETE CASCADE, "code" TEXT NOT NULL, "physicalCode" TEXT NOT NULL, "lockedAt" TEXT, "data" TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS "RoomStudent" ("id" TEXT PRIMARY KEY, "roomId" TEXT NOT NULL REFERENCES "ExamRoom"("id") ON DELETE CASCADE, "campaignId" TEXT NOT NULL, "studentCode" TEXT NOT NULL, "position" INTEGER NOT NULL, FOREIGN KEY("campaignId","studentCode") REFERENCES "Student"("campaignId","code") ON DELETE RESTRICT);
CREATE TABLE IF NOT EXISTS "RoomProctor" ("id" TEXT PRIMARY KEY, "roomId" TEXT NOT NULL REFERENCES "ExamRoom"("id") ON DELETE CASCADE, "campaignId" TEXT NOT NULL, "proctorCode" TEXT NOT NULL, "position" INTEGER NOT NULL, FOREIGN KEY("campaignId","proctorCode") REFERENCES "Proctor"("campaignId","code") ON DELETE RESTRICT);
CREATE TABLE IF NOT EXISTS "ExamPaper" ("id" TEXT PRIMARY KEY, "campaignId" TEXT NOT NULL REFERENCES "Campaign"("id") ON DELETE CASCADE, "title" TEXT NOT NULL, "status" TEXT NOT NULL, "data" TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS "ResultImport" ("id" TEXT PRIMARY KEY, "campaignId" TEXT NOT NULL, "roomId" TEXT, "exportId" TEXT, "receivedAt" TEXT, "data" TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS "AuditLog" ("id" TEXT PRIMARY KEY, "at" TEXT, "action" TEXT, "data" TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS "AppMeta" ("key" TEXT PRIMARY KEY, "value" TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS "Question_subject_idx" ON "Question"("subjectId");
CREATE INDEX IF NOT EXISTS "ExamRoom_campaign_idx" ON "ExamRoom"("campaignId");
CREATE INDEX IF NOT EXISTS "ResultImport_campaign_idx" ON "ResultImport"("campaignId");
`;
const parse = s => JSON.parse(s);
const pack = x => JSON.stringify(x);
const valueRow=(x,keys)=>Object.fromEntries(keys.map(k=>[k,x[k]??null]));
function withTransaction(db,fn){
  db.exec('BEGIN IMMEDIATE');
  try {const result=fn();db.exec('COMMIT');return result;}
  catch(e){db.exec('ROLLBACK');throw e;}
}
function ensureFile(path){
  mkdirSync(join(path,'..'),{recursive:true});
  if(!existsSync(path))closeSync(openSync(path,'wx',0o600));
  chmodSync(path,0o600);
}

export function openSqliteOfficeStore(directory){
  const file=process.env.KHAO_THI_DB_PATH || join(directory,'khao-thi.sqlite');
  ensureFile(file);
  const db=new DatabaseSync(file);
  db.exec('PRAGMA journal_mode = WAL; PRAGMA busy_timeout = 5000; PRAGMA foreign_keys = ON;');
  db.exec(SQL);
  const meta=db.prepare('SELECT value FROM "AppMeta" WHERE key = ?');
  const putMeta=db.prepare('INSERT INTO "AppMeta" ("key","value") VALUES (?,?) ON CONFLICT("key") DO UPDATE SET "value"=excluded."value"');
  const tables=['Subject','Question','ExamMatrix','Campaign','Student','Proctor','CampaignOperator','ExamRoom','RoomStudent','RoomProctor','ExamPaper','ResultImport','AuditLog'];
  const records=t=>db.prepare(`SELECT * FROM "${t}"`).all();
  const fields={
    Subject:['id','code','name','data'],
    Question:['id','subjectId','outcomeCode','difficulty','type','stem','version','data'],
    ExamMatrix:['id','code','name','archivedAt','data'],
    Campaign:['id','code','name','plannedStart','durationMinutes','exportedAt','data'],
    Student:['id','campaignId','code','name','className','data'],
    Proctor:['id','campaignId','code','name','data'],
    CampaignOperator:['id','campaignId','code','name','data'],
    ExamRoom:['id','campaignId','code','physicalCode','lockedAt','data'],
    RoomStudent:['id','roomId','campaignId','studentCode','position'],
    RoomProctor:['id','roomId','campaignId','proctorCode','position'],
    ExamPaper:['id','campaignId','title','status','data'],
    ResultImport:['id','campaignId','roomId','exportId','receivedAt','data'],
    AuditLog:['id','at','action','data']
  };
  const statements=Object.fromEntries(tables.map(t=>{
    const cols=fields[t],q=s=>`"${s}"`;
    const insert=`INSERT INTO "${t}" (${cols.map(q).join(',')}) VALUES (${cols.map(()=>'?').join(',')}) ON CONFLICT("id") DO UPDATE SET ${cols.filter(c=>c!=='id').map(c=>`${q(c)}=excluded.${q(c)}`).join(',')}`;
    return [t,{upsert:db.prepare(insert),del:db.prepare(`DELETE FROM "${t}" WHERE "id" = ?`)}];
  }));
  let data={version:2,subjects:[],questions:[],matrices:[],papers:[],campaigns:[],imports:[],audits:[]};
  const desiredRows=()=>{
    const result=Object.fromEntries(tables.map(t=>[t,[]]));
    for(const x of data.subjects)result.Subject.push({...valueRow(x,['id','code','name']),data:pack(x)});
    for(const x of data.questions){const q={...x,type:x.type||'MCQ_SINGLE',version:Number(x.version)||1};result.Question.push({...valueRow(q,['id','subjectId','outcomeCode','difficulty','type','stem','version']),data:pack(q)});}
    for(const x of data.matrices)result.ExamMatrix.push({...valueRow(x,['id','code','name','archivedAt']),data:pack(x)});
    for(const c of data.campaigns){
      const safe=cleanCampaign(c),{students,proctors,operator,rooms,...campaign}=safe;
      result.Campaign.push({...valueRow(c,['id','code','name','plannedStart','durationMinutes','exportedAt']),data:pack(campaign)});
      for(const s of students)result.Student.push({id:`${c.id}:${s.code}`,campaignId:c.id,...valueRow(s,['code','name','className']),data:pack(s)});
      for(const p of proctors)result.Proctor.push({id:`${c.id}:${p.code}`,campaignId:c.id,...valueRow(p,['code','name']),data:pack(p)});
      if(operator)result.CampaignOperator.push({id:c.id,campaignId:c.id,...valueRow(operator,['code','name']),data:pack(operator)});
      for(const r of rooms){
        const {students:studentCodes,proctorCodes,...room}=r;
        result.ExamRoom.push({...valueRow(r,['id','code','physicalCode','lockedAt']),campaignId:c.id,data:pack(room)});
        studentCodes.forEach((code,position)=>result.RoomStudent.push({id:`${r.id}:${code}`,roomId:r.id,campaignId:c.id,studentCode:code,position}));
        proctorCodes.forEach((code,position)=>result.RoomProctor.push({id:`${r.id}:${code}`,roomId:r.id,campaignId:c.id,proctorCode:code,position}));
      }
    }
    for(const x of data.papers)result.ExamPaper.push({...valueRow(x,['id','campaignId','title','status']),data:pack(x)});
    for(const x of data.imports)result.ResultImport.push({...valueRow(x,['id','campaignId','roomId','exportId','receivedAt']),data:pack(x)});
    data.audits.slice(-1000).forEach((x,i)=>result.AuditLog.push({id:String(i).padStart(7,'0'),at:x.at||null,action:x.action||null,data:pack(x)}));
    return result;
  };
  function save(){
    const desired=desiredRows();
    withTransaction(db,()=>{
      const obsolete={};
      for(const table of tables){
        const cols=fields[table],current=new Map(records(table).map(r=>[r.id,r]));
        const next=new Set();
        for(const row of desired[table]){
          next.add(row.id);
          const old=current.get(row.id);
          if(!old||cols.some(k=>(row[k]??null)!==(old[k]??null))) statements[table].upsert.run(...cols.map(k=>row[k]??null));
        }
        obsolete[table]=[...current.keys()].filter(id=>!next.has(id));
      }
      // Child first when removing records to honor FK constraints.
      for(const table of [...tables].reverse())for(const id of obsolete[table])statements[table].del.run(id);
      putMeta.run('schema-version','1');
    });
  }
  function readAll(){
    const next={version:2,subjects:[],questions:[],matrices:[],papers:[],campaigns:[],imports:[],audits:[]};
    const decode=(t,override)=>records(t).map(r=>({...parse(r.data),...valueRow(r,override)}));
    next.subjects=decode('Subject',['id','code','name']);
    next.questions=decode('Question',['id','subjectId','outcomeCode','difficulty','type','stem']).map(q=>{delete q.version;delete q.revisionHistory;return q;});
    next.matrices=decode('ExamMatrix',['id','code','name','archivedAt']);
    next.papers=decode('ExamPaper',['id','campaignId','title','status']);
    next.imports=decode('ResultImport',['id','campaignId','roomId','exportId','receivedAt']);
    next.audits=records('AuditLog').sort((a,b)=>a.id.localeCompare(b.id)).map(r=>parse(r.data));
    const campaignMap=new Map();
    for(const c of decode('Campaign',['id','code','name','plannedStart','durationMinutes','exportedAt'])){
      c.students=[];c.proctors=[];c.operator=null;c.rooms=[];next.campaigns.push(c);campaignMap.set(c.id,c);
    }
    for(const s of decode('Student',['campaignId','code','name','className']))campaignMap.get(s.campaignId)?.students.push(s);
    for(const p of decode('Proctor',['campaignId','code','name']))campaignMap.get(p.campaignId)?.proctors.push(p);
    for(const op of decode('CampaignOperator',['campaignId','code','name'])){const c=campaignMap.get(op.campaignId);if(c)c.operator=op;}
    const roomMap=new Map();
    for(const r of decode('ExamRoom',['id','campaignId','code','physicalCode','lockedAt'])){
      r.students=[];r.proctorCodes=[];const c=campaignMap.get(r.campaignId);if(c)c.rooms.push(r);roomMap.set(r.id,r);
    }
    for(const [table,key,target] of [['RoomStudent','studentCode','students'],['RoomProctor','proctorCode','proctorCodes']]){
      for(const x of records(table).sort((a,b)=>a.position-b.position))roomMap.get(x.roomId)?.[target].push(x[key]);
    }
    // Preserve the exported state object reference used by the HTTP server.
    for(const key of Object.keys(next))data[key]=next[key];
  }
  if(!meta.get('schema-version')){
    const previous=openOfficeStore(directory).data;
    data=previous;
    save();
    // Preserve existing UI drafts and staged imports during the one-time migration.
    for(const [key,name] of [['ui-drafts','ui-drafts.json'],['question-import-stage','question-import-stage.json']]){
      const oldFile=join(directory,name);
      if(existsSync(oldFile))metaWrite(key,JSON.parse(readFileSync(oldFile,'utf8')));
    }
    console.info('Khảo thí: đã nhập JSON (nếu có) vào SQLite; file JSON cũ được giữ nguyên làm bản sao lưu.');
  }
  readAll();
  // Allow a running app to observe Prisma Studio changes between requests.
  let lastVersion=db.prepare('PRAGMA data_version').get().data_version;
  function refresh(){
    const version=db.prepare('PRAGMA data_version').get().data_version;
    if(version!==lastVersion){readAll();lastVersion=version;}
  }
  function metaRead(key,fallback){const row=meta.get(key);return row?parse(row.value):structuredClone(fallback);}
  function metaWrite(key,value){putMeta.run(key,pack(value));}
  return {data,save,refresh,metaRead,metaWrite,dbPath:file,close:()=>db.close()};
}
export {officePublicState};
