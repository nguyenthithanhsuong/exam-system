import {createEvidenceWriter,createEvidenceReader} from './evidence-storage.mjs';
const pack=JSON.stringify,parse=JSON.parse;
export const emptyRoomState=()=>({version:1,bundle:null,startedAt:null,attempts:{},presence:{},studentLogins:{},incidents:[],extensions:{},audit:[],exports:[],acknowledged:null,lastPurge:null,lastCancellation:null,queue:[]});
const answerId=(attemptId,questionId)=>Buffer.from(attemptId).toString('hex')+':'+Buffer.from(questionId).toString('hex');
function encodeAnswers(id,answers){
 if(answers==null)return [];
 if(typeof answers!=='object'||Array.isArray(answers))throw Error('Invalid attempt answers');
 return Object.entries(answers).map(([questionId,choice])=>{
  if(!Number.isInteger(choice)||choice<0||choice>3)throw Error('Invalid original answer index');
  return {id:answerId(id,questionId),attemptId:id,questionId,choice};
 });
}
// Upgrade exported pre-normalization snapshots after their checksum has been verified.
export function normalizeLanSnapshot(snapshot){
 if(Array.isArray(snapshot.AttemptAnswer))return snapshot;
 const AttemptAnswer=[],StudentAttempt=snapshot.StudentAttempt.map(row=>{
  const {answers,...detail}=parse(row.data);AttemptAnswer.push(...encodeAnswers(row.id,answers));return {...row,data:pack(detail)};
 });
 return {...snapshot,StudentAttempt,AttemptAnswer};
}
const rows=(state,evidence)=>({
  StudentAttempt:Object.entries(state.attempts).map(([id,x])=>{const {answers,...detail}=x;return {id,status:x.status,enteredAt:x.enteredAt||null,submittedAt:x.submittedAt||null,data:pack(detail)};}),
  AttemptAnswer:Object.entries(state.attempts).flatMap(([id,x])=>encodeAnswers(id,x.answers)),
  RoomIncident:state.incidents.map(x=>({id:x.id,at:x.at,category:x.category||null,studentCode:x.studentCode||null,reportedBy:x.reportedBy||null,data:pack(evidence.incident(x))})),
  RoomAudit:state.audit.map((x,i)=>({id:String(i).padStart(8,'0'),at:x.at||null,action:x.action||null,data:pack(x)})),
  ResultExport:state.exports.map((x,i)=>({id:String(i).padStart(8,'0'),exportId:x.exportId,createdAt:x.createdAt||null,checksum:x.checksum||null,data:pack(x)})),
});

export function encodeLan(state){
 const {attempts,incidents,audit,exports,...header}=state,b=state.bundle;
 const evidence=createEvidenceWriter();const result={RoomSession:[{id:1,bundleId:b?.bundleId||null,campaignId:b?.campaign?.id||null,roomCode:b?.room?.code||null,startedAt:state.startedAt||null,data:pack(header)}],...rows(state,evidence)};return {...result,EvidenceFile:evidence.rows()};
}
export function decodeLan(snapshot){
 snapshot=normalizeLanSnapshot(snapshot);
 const main=snapshot.RoomSession.find(x=>x.id===1),header=main?parse(main.data):emptyRoomState();
 const result={...emptyRoomState(),...header,attempts:{},incidents:[],audit:[],exports:[]};
 for(const row of snapshot.StudentAttempt)result.attempts[row.id]={...parse(row.data),answers:Object.create(null),status:row.status,enteredAt:row.enteredAt,submittedAt:row.submittedAt};
 for(const a of snapshot.AttemptAnswer){if(!Object.hasOwn(result.attempts,a.attemptId))throw Error('Orphan answer');Object.defineProperty(result.attempts[a.attemptId].answers,a.questionId,{value:a.choice,enumerable:true,writable:true,configurable:true});}
 // Retain plain-object API shape for existing callers and tests.
 for(const a of Object.values(result.attempts))a.answers={...a.answers};
 const hydrate=createEvidenceReader(snapshot.EvidenceFile);
 result.incidents=snapshot.RoomIncident.map(x=>hydrate({...parse(x.data),at:x.at,category:x.category,studentCode:x.studentCode,reportedBy:x.reportedBy}));
 result.audit=[...snapshot.RoomAudit].sort((a,b)=>a.id.localeCompare(b.id)).map(x=>parse(x.data));
 result.exports=[...snapshot.ResultExport].sort((a,b)=>a.id.localeCompare(b.id)).map(x=>({...parse(x.data),exportId:x.exportId,createdAt:x.createdAt,checksum:x.checksum}));
 return result;
}
