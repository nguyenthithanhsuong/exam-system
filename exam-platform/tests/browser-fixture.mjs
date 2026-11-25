import { spawn } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { randomBytes } from 'node:crypto';
import net from 'node:net';
import { encodeOfficePassword } from '../khao-thi/office-auth.mjs';
import { pinHash } from '../thi/secure.mjs';
import { stopTestServersAndRemoveTemp } from './process-cleanup.mjs';

const root=resolve(import.meta.dirname,'..');
async function freePort(){const listener=net.createServer();await new Promise(r=>listener.listen(0,'127.0.0.1',r));const port=listener.address().port;await new Promise(r=>listener.close(r));return port;}
export async function createBrowserFixture({fileLimit=240,prepareRoom=false}={}){
 const directory=mkdtempSync(join(tmpdir(),'uhs-browser-')),children=[];
 const random=()=>randomBytes(32).toString('hex'),officeSecret=random(),lanSecret=random(),transfer=random();
 const access={officeUsername:'ui-test',officePassword:random()};
 access.lanAdminCode='ADMIN';access.lanAdminPin=lanSecret;
 access.operatorCode='NVKT-TEST';access.operatorPin=random();
 let officePort=await freePort(),lanPort=await freePort();while(lanPort===officePort)lanPort=await freePort();
 const officeUrl=`http://127.0.0.1:${officePort}`,lanUrl=`http://127.0.0.1:${lanPort}`;
 const cleanup=()=>stopTestServersAndRemoveTemp(children,directory);
 async function start(app,url,env){
  const child=spawn(process.execPath,[join(root,app,'server.mjs')],{cwd:root,env:{...process.env,KHAO_THI_DB_PATH:join(directory,'office','khao-thi.sqlite'),THI_DB_PATH:join(directory,'lan','thi-lan.sqlite'),THI_TLS_CERT:'',THI_TLS_KEY:'',...env},stdio:'ignore'});children.push(child);
  let spawnError;child.on('error',error=>spawnError=error);
  for(let i=0;i<120;i++){if(spawnError)throw spawnError;if(child.exitCode!==null)throw Error(`${app} fixture exited`);try{if((await fetch(url+'/api/health')).ok)return;}catch{}await new Promise(r=>setTimeout(r,50));}
  throw Error(`${app} fixture startup timed out`);
 }
 try{
  await start('khao-thi',officeUrl,{KHAO_THI_HOST:'127.0.0.1',KHAO_THI_PORT:String(officePort),KHAO_THI_DATA_DIR:join(directory,'office'),OFFICE_ADMIN_TOKEN:officeSecret,OFFICE_ADMIN_USERNAME:access.officeUsername,OFFICE_ADMIN_PASSWORD_HASH:encodeOfficePassword(access.officePassword),EXAM_TRANSFER_KEY:transfer,FILE_REQUESTS_PER_MINUTE:String(fileLimit)});
  await start('thi',lanUrl,{THI_HOST:'127.0.0.1',THI_PORT:String(lanPort),THI_DATA_DIR:join(directory,'lan'),ROOM_ADMIN_TOKEN:lanSecret,EXAM_TRANSFER_KEY:transfer,FILE_REQUESTS_PER_MINUTE:String(fileLimit),ROOM_OPERATOR_CODE:access.operatorCode,ROOM_OPERATOR_PIN_HASH:pinHash(access.operatorPin)});
  const res=await fetch(officeUrl+'/api/demo/seed',{method:'POST',headers:{Authorization:`Bearer ${officeSecret}`,'Content-Type':'application/json'},body:'{}'});if(!res.ok)throw Error('Browser fixture seed failed');
  const seeded=await res.json();
  if(prepareRoom){
   const request=async(url,path,method,body,token)=>{const r=await fetch(url+'/api'+path,{method,headers:{Authorization:`Bearer ${token}`,...(body?{'Content-Type':'application/json'}:{})},body:body?JSON.stringify(body):undefined});if(!r.ok)throw Error('Exam fixture preparation failed: '+path);return r.json();};
   const state=await request(officeUrl,'/state','GET',undefined,officeSecret),campaign=state.campaigns.find(c=>c.id===seeded.campaignId),room=campaign.rooms[0];
   const student=seeded.students.find(s=>s.code===room.students[0]),proctor=seeded.proctors.find(p=>p.code===room.proctorCodes[0]);
   // One fictional student makes the complete export/receipt/purge flow testable.
   await request(officeUrl,`/campaigns/${campaign.id}/rooms/${room.id}`,'PATCH',{students:[student.code]},officeSecret);
   const bundle=await request(officeUrl,`/export/${campaign.id}/${room.id}`,'POST',{},officeSecret);
   await request(lanUrl,'/admin/import','POST',bundle.envelope,lanSecret);
   Object.assign(access,{studentCode:student.code,studentPin:student.pin,proctorCode:proctor.code,proctorPin:proctor.pin,roomCode:room.code});
  }
  return {officeUrl,lanUrl,access,cleanup};
 }catch(error){await cleanup();throw error;}
}
