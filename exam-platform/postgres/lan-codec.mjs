import {createEvidenceWriter,createEvidenceReader} from './evidence-storage.mjs';
const pack=JSON.stringify,parse=JSON.parse;
export const emptyRoomState=()=>({version:1,bundle:null,startedAt:null,attempts:{},presence:{},studentLogins:{},incidents:[],extensions:{},audit:[],exports:[],acknowledged:null,lastPurge:null,lastCancellation:null,queue:[]});
const rows=(state,evidence)=>({
  StudentAttempt:Object.entries(state.attempts).map(([id,x])=>({id,status:x.status,enteredAt:x.enteredAt||null,submittedAt:x.submittedAt||null,data:pack(x)})),
  RoomIncident:state.incidents.map(x=>({id:x.id,at:x.at,category:x.category||null,studentCode:x.studentCode||null,reportedBy:x.reportedBy||null,data:pack(evidence.incident(x))})),
  RoomAudit:state.audit.map((x,i)=>({id:String(i).padStart(8,'0'),at:x.at||null,action:x.action||null,data:pack(x)})),
  ResultExport:state.exports.map((x,i)=>({id:String(i).padStart(8,'0'),exportId:x.exportId,createdAt:x.createdAt||null,checksum:x.checksum||null,data:pack(x)})),
});

export function encodeLan(state){
 const {attempts,incidents,audit,exports,...header}=state,b=state.bundle;
 const evidence=createEvidenceWriter();const result={RoomSession:[{id:1,bundleId:b?.bundleId||null,campaignId:b?.campaign?.id||null,roomCode:b?.room?.code||null,startedAt:state.startedAt||null,data:pack(header)}],...rows(state,evidence)};return {...result,EvidenceFile:evidence.rows()};
}
export function decodeLan(snapshot){
 const main=snapshot.RoomSession.find(x=>x.id===1),header=main?parse(main.data):emptyRoomState();
 const result={...emptyRoomState(),...header,attempts:{},incidents:[],audit:[],exports:[]};
 for(const row of snapshot.StudentAttempt)result.attempts[row.id]={...parse(row.data),status:row.status,enteredAt:row.enteredAt,submittedAt:row.submittedAt};
 const hydrate=createEvidenceReader(snapshot.EvidenceFile);
 result.incidents=snapshot.RoomIncident.map(x=>hydrate({...parse(x.data),at:x.at,category:x.category,studentCode:x.studentCode,reportedBy:x.reportedBy}));
 result.audit=[...snapshot.RoomAudit].sort((a,b)=>a.id.localeCompare(b.id)).map(x=>parse(x.data));
 result.exports=[...snapshot.ResultExport].sort((a,b)=>a.id.localeCompare(b.id)).map(x=>({...parse(x.data),exportId:x.exportId,createdAt:x.createdAt,checksum:x.checksum}));
 return result;
}
