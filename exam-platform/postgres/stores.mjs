import {randomUUID} from 'node:crypto';
import {officeTables,lanTables,readTables,replaceTables,options} from './tables.mjs';
import {encodeOffice,decodeOffice} from './office-codec.mjs';
import {encodeLan,decodeLan,emptyRoomState} from './lan-codec.mjs';
export {emptyRoomState};
const read=(db,tables)=>db.$transaction(tx=>readTables(tx,tables),options);
const metadata=(rows,key,value)=>[...rows.filter(r=>r.key!==key),{key,value:JSON.stringify(value)}];
export async function openOfficeStore(db){
 let baseline=await read(db,officeTables);
 const data=decodeOffice(baseline);
 const refresh=async()=>{baseline=await read(db,officeTables);Object.assign(data,decodeOffice(baseline));};
 const save=async()=>{
   const desired={...encodeOffice(data),AppMeta:[...baseline.AppMeta.filter(r=>r.key!=='schema-version'),{key:'schema-version',value:'1'}]};
   baseline=await replaceTables(db,officeTables,baseline,desired);
 };
 const metaRead=(key,fallback)=>{const row=baseline.AppMeta.find(r=>r.key===key);return row?JSON.parse(row.value):structuredClone(fallback);};
 const metaWrite=async(key,value)=>{baseline=await replaceTables(db,officeTables,baseline,{...baseline,AppMeta:metadata(baseline.AppMeta,key,value)});};
 return {data,refresh,save,metaRead,metaWrite,dbPath:'postgresql',checkDatabase:()=>db.$queryRaw`SELECT 1`,close:()=>db.$disconnect()};
}
export async function openLanStore(db){
 let baseline=await read(db,lanTables),state=decodeLan(baseline);
 const refresh=async()=>{baseline=await read(db,lanTables);state=decodeLan(baseline);};
 const save=async(extra=null)=>{
   const desired={...encodeLan(state),CanceledPackage:extra?[...baseline.CanceledPackage,extra]:baseline.CanceledPackage,AppMeta:[...baseline.AppMeta.filter(r=>r.key!=='schema-version'),{key:'schema-version',value:'1'}]};
   baseline=await replaceTables(db,lanTables,baseline,desired);
 };
 async function cancelBundle(reason,confirmation){
   const previous=state;
   if(!previous.bundle)throw Object.assign(Error('Không có gói thi đang hoạt động'),{status:409});
   const code=previous.bundle.room.code;
   if(confirmation!==`CANCEL_${code}`)throw Object.assign(Error(`Cần xác nhận chính xác CANCEL_${code}`),{status:400});
   if(typeof reason!=='string'||reason.trim().length<8||reason.trim().length>500)throw Object.assign(Error('Cần ghi lý do hủy từ 8 đến 500 ký tự'),{status:400});
   const at=new Date().toISOString();
   const record={id:randomUUID(),bundleId:previous.bundle.bundleId,campaignId:previous.bundle.campaign.id,roomCode:code,canceledAt:at,reason:reason.trim(),startedAt:previous.startedAt,attemptCount:Object.keys(previous.attempts).length,resultExportCount:previous.exports.length};
   state={...emptyRoomState(),lastPurge:previous.lastPurge,queue:previous.queue||[],lastCancellation:{...record}};
   try{await save({...record,data:JSON.stringify(previous)});}catch(e){state=previous;throw e;}
   return {canceled:true,...record};
 }
 async function closeBundle(reason,confirmation,force=false){
   const previous=state;if(!previous.bundle)throw Object.assign(Error('Không có ca thi đang hoạt động'),{status:409});
   const code=previous.bundle.room.code;
   if(confirmation!==`CLOSE_${code}`)throw Object.assign(Error(`Cần xác nhận CLOSE_${code}`),{status:400});
   if(!previous.exports.length&&!force)throw Object.assign(Error('Chưa xuất kết quả'),{status:409});
   const at=new Date().toISOString();
   const record={id:randomUUID(),bundleId:previous.bundle.bundleId,campaignId:previous.bundle.campaign.id,roomCode:code,canceledAt:at,reason:`CLOSED: ${reason}`,startedAt:previous.startedAt,attemptCount:Object.keys(previous.attempts).length,resultExportCount:previous.exports.length};
   state={...emptyRoomState(),queue:previous.queue||[],lastPurge:previous.lastPurge,lastCancellation:previous.lastCancellation,lastClosure:{at,roomCode:code,bundleId:record.bundleId,exported:previous.exports.length>0,emergency:force}};
   try{const archived=structuredClone(previous);archived.audit.push({at,action:'ROOM_CLOSED',reason,emergency:force,exported:previous.exports.length>0});await save({...record,data:JSON.stringify(archived)});}catch(e){state=previous;throw e;}
   return {closed:true,roomCode:code,archived:true,exported:previous.exports.length>0};
 }
 return {get state(){return state;},set state(next){state=next;},save,refresh,cancelBundle,closeBundle,dbPath:'postgresql',checkDatabase:()=>db.$queryRaw`SELECT 1`,close:()=>db.$disconnect()};
}
