export const officeTables=['Subject','Question','ExamMatrix','Campaign','Student','Proctor','CampaignOperator','ExamRoom','RoomStudent','RoomProctor','ExamPaper','ResultImport','AuditLog','AppMeta','EvidenceFile'];
export const lanTables=['RoomSession','StudentAttempt','AttemptAnswer','RoomIncident','RoomAudit','ResultExport','CanceledPackage','AppMeta','EvidenceFile'];
export const keyFor=t=>t==='AppMeta'?'key':'id';
export const model=(db,t)=>db[t[0].toLowerCase()+t.slice(1)];
export const options={isolationLevel:'Serializable',maxWait:10000,timeout:120000};
export function canonical(rows,t){return [...rows].sort((a,b)=>String(a[keyFor(t)]).localeCompare(String(b[keyFor(t)]))).map(r=>Object.fromEntries(Object.entries(r).sort(([a],[b])=>a.localeCompare(b))));}
export function equalRows(a,b,t){return JSON.stringify(canonical(a,t))===JSON.stringify(canonical(b,t));}
export async function readTables(db,tables){const data={};for(const t of tables)data[t]=await model(db,t).findMany();return data;}
// Rows in these stores contain primitive scalar columns.
const rowEqual=(a,b)=>Object.keys(a).length===Object.keys(b).length&&Object.keys(a).every(k=>Object.is(a[k],b[k]));
const conflict=()=>Object.assign(Error('Database changed; retry the operation after refresh'),{status:409});
async function writeDiff(tx,tables,current,desired){
 for(const t of [...tables].reverse()){
  const k=keyFor(t),next=new Set(desired[t].map(x=>x[k])),ids=current[t].filter(x=>!next.has(x[k])).map(x=>x[k]);
  for(let i=0;i<ids.length;i+=250)await model(tx,t).deleteMany({where:{[k]:{in:ids.slice(i,i+250)}}});
 }
 for(const t of tables){
  const k=keyFor(t),old=new Map(current[t].map(x=>[x[k],x])),created=[];
  for(const row of desired[t]){
   const prior=old.get(row[k]);if(!prior){created.push(row);continue;}
   if(!rowEqual(prior,row)){const {[k]:id,...data}=row;await model(tx,t).update({where:{[k]:id},data});}
  }
  for(let i=0;i<created.length;i+=250)await model(tx,t).createMany({data:created.slice(i,i+250)});
 }
}
// Offline maintenance compares all records, including archived packages.
export async function replaceTables(db,tables,baseline,desired){
 return db.$transaction(async tx=>{
  const current=await readTables(tx,tables);
  for(const t of tables)if(!equalRows(current[t],baseline[t],t))throw conflict();
  await writeDiff(tx,tables,current,desired);return readTables(tx,tables);
 },options);
}
async function revision(tx){
 if(!tx.storeRevision?.findUnique&&process.env.EXAM_PG_COMPAT==='YES')return null;
 const r=await tx.storeRevision.findUnique({where:{id:1}});
 if(!r)throw Error('StoreRevision migration required');return r.revision;
}
export async function readRuntimeSnapshot(db,tables,prior){
 return db.$transaction(async tx=>{
  const version=await revision(tx);
  if(version!==null&&prior?.version===version)return prior;
  return {version,rows:await readTables(tx,tables)};
 },options);
}
export async function replaceRuntimeTables(db,tables,prior,desired,archive=null){
 try{return await db.$transaction(async tx=>{
  const version=await revision(tx);
  if(version!==null){if(version!==prior.version)throw conflict();}
  else {const current=await readTables(tx,tables);for(const t of tables)if(!equalRows(current[t],prior.rows[t],t))throw conflict();}
  await writeDiff(tx,tables,prior.rows,desired);
  if(archive)await model(tx,'CanceledPackage').createMany({data:[archive]});
  return {version:await revision(tx),rows:desired};
 },options);}catch(e){if(e?.code==='P2034')throw conflict();throw e;}
}
