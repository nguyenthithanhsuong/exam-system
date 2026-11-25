import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {openSqliteOfficeStore} from '../khao-thi/db-store.mjs';
import {openSqliteRoomStore} from '../thi/db-store.mjs';

test('office transaction rollback preserves the bank; restart and SQLite backup retain schema/data',()=>{
 const directory=mkdtempSync(join(tmpdir(),'uhs-office-integrity-'));let store,checkDb;
 const previous=process.env.KHAO_THI_DB_PATH;process.env.KHAO_THI_DB_PATH=join(directory,'khao-thi.sqlite');
 try{
  store=openSqliteOfficeStore(directory);
  store.data.subjects.push({id:'S',code:'TEST',name:'Original',outcomes:[{code:'CLO1',title:'One'}]});
  store.data.questions.push({id:'Q',subjectId:'S',outcomeCode:'CLO1',difficulty:1,type:'MCQ_SINGLE',stem:'Keep this question',choices:['A','B','C','D'],correctIndex:0,version:1});store.save();
  store.data.subjects[0].name='Should roll back';
  store.data.questions.push({id:'INVALID',subjectId:'MISSING',outcomeCode:'CLO1',difficulty:1,type:'MCQ_SINGLE',stem:'Invalid foreign key',choices:['A','B','C','D'],correctIndex:0,version:1});
  assert.throws(()=>store.save(),/FOREIGN KEY/);store.close();store=openSqliteOfficeStore(directory);
  assert.equal(store.data.subjects[0].name,'Original');assert.equal(store.data.questions.length,1);assert.equal(store.data.questions[0].id,'Q');
  checkDb=new DatabaseSync(store.dbPath);assert.equal(checkDb.prepare('PRAGMA quick_check').get().quick_check,'ok');assert.deepEqual(checkDb.prepare('PRAGMA foreign_key_check').all(),[]);
  const before=checkDb.prepare('SELECT value FROM AppMeta WHERE key=?').get('schema-version').value;
  const backup=join(directory,'snapshot.sqlite');checkDb.prepare('VACUUM INTO ?').run(backup);checkDb.close();checkDb=new DatabaseSync(backup,{readOnly:true});
  assert.equal(checkDb.prepare('SELECT COUNT(*) AS n FROM Question').get().n,1);assert.equal(checkDb.prepare('SELECT value FROM AppMeta WHERE key=?').get('schema-version').value,before);assert.equal(checkDb.prepare('PRAGMA quick_check').get().quick_check,'ok');
 }finally{checkDb?.close();store?.close();if(previous===undefined)delete process.env.KHAO_THI_DB_PATH;else process.env.KHAO_THI_DB_PATH=previous;rmSync(directory,{recursive:true,force:true,maxRetries:10,retryDelay:100});}
});
test('LAN atomic save rolls back header and attempts together when an incident row is invalid',()=>{
 const directory=mkdtempSync(join(tmpdir(),'uhs-lan-integrity-'));let store,db;
 const previous=process.env.THI_DB_PATH;process.env.THI_DB_PATH=join(directory,'thi-lan.sqlite');
 try{
  store=openSqliteRoomStore(directory);store.state.attempts.SV1={status:'IN_PROGRESS',enteredAt:'2026-11-26T00:00:00Z',answers:{Q1:2}};store.save();
  store.state.startedAt='2026-11-26T01:00:00Z';store.state.attempts.SV1.answers.Q1=0;store.state.incidents.push({id:'BAD',message:'Missing required timestamp'});
  assert.throws(()=>store.save(),/NOT NULL/);store.close();store=openSqliteRoomStore(directory);
  assert.equal(store.state.startedAt,null);assert.equal(store.state.attempts.SV1.answers.Q1,2);assert.equal(store.state.incidents.length,0);
  db=new DatabaseSync(store.dbPath,{readOnly:true});assert.equal(db.prepare('PRAGMA quick_check').get().quick_check,'ok');assert.deepEqual(db.prepare('PRAGMA foreign_key_check').all(),[]);
 }finally{db?.close();store?.close();if(previous===undefined)delete process.env.THI_DB_PATH;else process.env.THI_DB_PATH=previous;rmSync(directory,{recursive:true,force:true,maxRetries:10,retryDelay:100});}
});
