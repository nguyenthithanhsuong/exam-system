import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve, join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { DatabaseSync } from 'node:sqlite';
import { openSqliteOfficeStore } from '../khao-thi/db-store.mjs';
import { openSqliteRoomStore, emptyRoomState } from '../thi/db-store.mjs';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const tablesOffice=['Subject','Question','ExamMatrix','Campaign','Student','Proctor','CampaignOperator','ExamRoom','RoomStudent','RoomProctor','ExamPaper','ResultImport','AuditLog'];
const tablesThi=['RoomSession','StudentAttempt','RoomIncident','RoomAudit','ResultExport','CanceledPackage'];
function counts(path,tables){const db=new DatabaseSync(path);try{return Object.fromEntries([...tables,'AppMeta'].map(t=>[t,db.prepare(`SELECT count(*) AS n FROM "${t}"`).get().n]));}finally{db.close();}}
function call(env,op,opts=[]){return spawnSync(process.execPath,[join(root,'scripts/testing-db.mjs'),op,...opts],{cwd:root,env:{...process.env,...env},encoding:'utf8',timeout:20000});}

test('snapshot → clean all business data → seed exact snapshot; keep .env/auth and JSON files',t=>{
  const temp=mkdtempSync(join(tmpdir(),'db-test-'));
  t.after(()=>rmSync(temp,{recursive:true,force:true}));
  const officeDir=join(temp,'khao-thi'),thiDir=join(temp,'thi');
  mkdirSync(officeDir,{recursive:true});mkdirSync(thiDir,{recursive:true});
  const officeDb=join(officeDir,'office.sqlite'),thiDb=join(thiDir,'room.sqlite');
  const secret=join(temp,'admin.env'),json=join(officeDir,'exam-workspace.json');
  writeFileSync(secret,'OFFICE_ADMIN_USERNAME=khaothi\nOFFICE_ADMIN_PASSWORD_HASH=TEST_ONLY\n');
  writeFileSync(json,'{"legacy": "must stay unchanged"}\n');
  const offEnv=process.env.KHAO_THI_DB_PATH,lanEnv=process.env.THI_DB_PATH;
  process.env.KHAO_THI_DB_PATH=officeDb;
  process.env.THI_DB_PATH=thiDb;
  try {
    const store=openSqliteOfficeStore(officeDir);
    store.data.subjects.push({id:'subject-1',code:'DEMO',name:'Demo subject',outcomes:[]});
    store.data.questions.push({id:'q-1',subjectId:'subject-1',outcomeCode:'CLO1',difficulty:1,type:'MCQ_SINGLE',version:1,stem:'Question A',choices:[{text:'A'},{text:'B'},{text:'C'},{text:'D'}],correctIndex:0});
    store.data.campaigns.push({id:'campaign-1',code:'2026A',name:'Demo exam',plannedStart:null,durationMinutes:60,exportedAt:null,students:[{code:'SV01',name:'Student A',className:'C1',pinHash:'hashed-student'}],proctors:[{code:'GT01',name:'Proctor A',pinHash:'hashed-proctor'}],operator:{code:'CB01',name:'Officer A',pinHash:'hashed-operator'},rooms:[{id:'room-1',code:'P1',physicalCode:'LAB1',lockedAt:null,students:['SV01'],proctorCodes:['GT01'],exports:[]} ]});
    store.data.papers.push({id:'paper-1',campaignId:'campaign-1',title:'Paper',status:'LOCKED'});
    store.data.imports.push({id:'import-1',campaignId:'campaign-1',roomId:'room-1',exportId:'ex1',receivedAt:'2026-11-20'});
    store.data.audits.push({at:'2026-11-20',action:'TEST'});
    store.data.matrices.push({id:'matrix-1',code:'M1',name:'Matrix 1'});
    store.save();store.metaWrite('ui-drafts',{version:1,sections:{subjects:{title:'draft'}}});store.close();
    const lan=openSqliteRoomStore(thiDir);
    lan.state={...emptyRoomState(),bundle:{bundleId:'b-1',campaign:{id:'campaign-1'},room:{code:'P1'}},startedAt:'2026-11-20',attempts:{SV01:{status:'IN_PROGRESS',enteredAt:'2026-11-20',answers:{'q-1':2}}},audit:[{at:'2026-11-20',action:'START'}],incidents:[{id:'incident-1',at:'2026-11-20',category:'TECH'}],exports:[{exportId:'ex1',createdAt:'2026-11-20',checksum:'sample'}]};
    lan.save();lan.close();
    const canceled=new DatabaseSync(thiDb);canceled.prepare('INSERT INTO CanceledPackage (id,bundleId,campaignId,roomCode,canceledAt,reason,startedAt,attemptCount,resultExportCount,data) VALUES (?,?,?,?,?,?,?,?,?,?)').run('cx1','b-0','campaign-1','P1','2026-11-20','Broken session','2026-11-20',1,1,'{}');canceled.close();
  } finally {
    if(offEnv===undefined)delete process.env.KHAO_THI_DB_PATH;else process.env.KHAO_THI_DB_PATH=offEnv;
    if(lanEnv===undefined)delete process.env.THI_DB_PATH;else process.env.THI_DB_PATH=lanEnv;
  }
  const env={KHAO_THI_DB_PATH:officeDb,THI_DB_PATH:thiDb,EXAM_TEST_SNAPSHOT_DIR:join(temp,'snapshots'),KHAO_THI_PORT:'61991',THI_PORT:'61992'};
  const beforeOffice=counts(officeDb,tablesOffice),beforeLan=counts(thiDb,tablesThi);
  assert.ok(beforeOffice.Campaign>0 && beforeLan.StudentAttempt>0 && beforeLan.CanceledPackage>0);
  const missing=call(env,'clean',['--confirm=CLEAN_TEST_DATA']);assert.notEqual(missing.status,0);assert.match(missing.stderr,/snapshot/i);
  assert.deepEqual(counts(officeDb,tablesOffice),beforeOffice);
  const snap=call(env,'snapshot');assert.equal(snap.status,0,snap.stderr);
  assert.ok(existsSync(join(temp,'snapshots','current','khao-thi.sqlite')));
  assert.ok(existsSync(join(temp,'snapshots','current','thi.sqlite')));
  const unsigned=call(env,'clean');assert.notEqual(unsigned.status,0);assert.match(unsigned.stderr,/xác nhận/i);
  const clean=call(env,'clean',['--confirm=CLEAN_TEST_DATA']);assert.equal(clean.status,0,clean.stderr);
  const afterOffice=counts(officeDb,tablesOffice),afterLan=counts(thiDb,tablesThi);
  for(const table of tablesOffice)assert.equal(afterOffice[table],0,`clean Office.${table}`);
  for(const table of tablesThi)assert.equal(afterLan[table],0,`clean Lan.${table}`);
  assert.equal(afterOffice.AppMeta,1);assert.equal(afterLan.AppMeta,1);
  assert.equal(readFileSync(secret,'utf8'),'OFFICE_ADMIN_USERNAME=khaothi\nOFFICE_ADMIN_PASSWORD_HASH=TEST_ONLY\n');
  assert.equal(readFileSync(json,'utf8'),'{"legacy": "must stay unchanged"}\n');
  const status=call(env,'status');assert.equal(status.status,0,status.stderr);
  assert.match(status.stdout,/Subject=0/);assert.match(status.stdout,/StudentAttempt=0/);
  const seed=call(env,'seed',['--confirm=RESTORE_TEST_SNAPSHOT']);assert.equal(seed.status,0,seed.stderr);
  assert.deepEqual(counts(officeDb,tablesOffice),beforeOffice);
  assert.deepEqual(counts(thiDb,tablesThi),beforeLan);
  const verifyOffice=new DatabaseSync(officeDb),verifyLan=new DatabaseSync(thiDb);
  try{
    assert.equal(JSON.parse(verifyOffice.prepare('SELECT data FROM Student').get().data).pinHash,'hashed-student');
    assert.equal(JSON.parse(verifyLan.prepare('SELECT data FROM StudentAttempt').get().data).answers['q-1'],2);
    assert.equal(verifyOffice.prepare('PRAGMA foreign_key_check').all().length,0);
    assert.equal(verifyLan.prepare('PRAGMA foreign_key_check').all().length,0);
    assert.equal(JSON.parse(verifyOffice.prepare('SELECT value FROM AppMeta WHERE key = ?').get('ui-drafts').value).sections.subjects.title,'draft');
  }finally{verifyOffice.close();verifyLan.close();}
  const resnap=call(env,'snapshot');assert.notEqual(resnap.status,0);assert.match(resnap.stderr,/đã tồn tại/i);
});
