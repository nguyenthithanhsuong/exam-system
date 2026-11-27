export const officeTables=['Subject','Question','ExamMatrix','Campaign','Student','Proctor','CampaignOperator','ExamRoom','RoomStudent','RoomProctor','ExamPaper','ResultImport','AuditLog','AppMeta','EvidenceFile'];
export const lanTables=['RoomSession','StudentAttempt','RoomIncident','RoomAudit','ResultExport','CanceledPackage','AppMeta','EvidenceFile'];
export const keyFor=t=>t==='AppMeta'?'key':'id';
export const model=(db,t)=>db[t[0].toLowerCase()+t.slice(1)];
export const options={isolationLevel:'Serializable',maxWait:10000,timeout:120000};
export function canonical(rows,t){return [...rows].sort((a,b)=>String(a[keyFor(t)]).localeCompare(String(b[keyFor(t)]))).map(r=>Object.fromEntries(Object.entries(r).sort(([a],[b])=>a.localeCompare(b))));}
export function equalRows(a,b,t){return JSON.stringify(canonical(a,t))===JSON.stringify(canonical(b,t));}
export async function readTables(db,tables){const data={};for(const t of tables)data[t]=await model(db,t).findMany();return data;}
// Compare-and-swap against the state actually loaded by the application. Never overwrite external edits.
export async function replaceTables(db,tables,baseline,desired){
  return db.$transaction(async tx=>{
    const current=await readTables(tx,tables);
    for(const t of tables)if(!equalRows(current[t],baseline[t],t))throw Object.assign(Error('Database changed; retry the operation after refresh'),{status:409});
    // Remove obsolete children first, then add/update parents first. This honors the existing FK graph.
    for(const t of [...tables].reverse()){
      const k=keyFor(t),next=new Set(desired[t].map(x=>x[k])),ids=current[t].filter(x=>!next.has(x[k])).map(x=>x[k]);
      if(ids.length)await model(tx,t).deleteMany({where:{[k]:{in:ids}}});
    }
    for(const t of tables){
      const k=keyFor(t),old=new Map(current[t].map(x=>[x[k],x])),created=[];
      for(const row of desired[t]){
        const prior=old.get(row[k]);
        if(!prior){created.push(row);continue;}
        if(!equalRows([prior],[row],t)){const {[k]:id,...data}=row;await model(tx,t).update({where:{[k]:id},data});}
      }
      for(let i=0;i<created.length;i+=250)await model(tx,t).createMany({data:created.slice(i,i+250)});
    }
    return await readTables(tx,tables);
  },options);
}
