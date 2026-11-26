#!/usr/bin/env node
// TEST DATA ONLY. Mutates only an explicitly confirmed local LAN SQLite room.
// Does not contact the network, email students, or overwrite completed submissions.
import {existsSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {createHash} from 'node:crypto';
import {openSqliteRoomStore} from '../thi/db-store.mjs';
const args=process.argv.slice(2);
const has=x=>args.includes(x),option=name=>args.find(x=>x.startsWith(`--${name}=`))?.slice(name.length+3);
const apply=has('--apply'),preview=has('--preview')||!apply;
if(has('--help')){
 console.log('Sử dụng: npm run simulate:lan:preview -- --data-dir=thi/data\n          npm run simulate:lan:apply -- --data-dir=thi/data --confirm=SIMULATE_LAN_RESULTS');process.exit(0);
}
if(process.env.NODE_ENV==='production')throw Error('Không cho phép tạo kết quả giả lập ở NODE_ENV=production');
const directory=resolve(option('data-dir')||process.env.THI_DATA_DIR||'thi/data');
const dbPath=resolve(process.env.THI_DB_PATH||join(directory,'thi-lan.sqlite'));
if(!existsSync(dbPath))throw Error(`Không thấy cơ sở dữ liệu phòng thi: ${dbPath}. Chỉ chạy khi đã nhập gói và bắt đầu ca.`);
if(apply&&option('confirm')!=='SIMULATE_LAN_RESULTS')throw Error('Chạy thử bằng --preview trước, khi đồng ý dùng --apply --confirm=SIMULATE_LAN_RESULTS');
const store=openSqliteRoomStore(directory);
try{
 const s=store.state;
 if(!s.bundle||!s.startedAt)throw Error('Cần có một gói thi đã mở ca trước khi giả lập');
 if(s.exports.length||s.acknowledged)throw Error('Ca đã xuất kết quả hoặc bàn giao; không được chỉnh bài thi');
 const students=s.bundle.students||[],questions=s.bundle.paper.questions||[];
 if(!students.length||!questions.length)throw Error('Gói thi không có sinh viên/câu hỏi');
 const eligible=students.filter(x=>!['SUBMITTED','AUTO_SUBMITTED','ABSENT'].includes(s.attempts[x.code]?.status));
 const answerFor=(code,q)=>{
  const hash=createHash('sha256').update(`${s.bundle.bundleId}|${code}|${q.id}`).digest();
  return hash[0]%10<7?q.correctIndex:(q.correctIndex+1+hash[1]%3)%4;
 };
 const summary={mode:preview?'PREVIEW':'APPLIED',campaign:s.bundle.campaign.code,room:s.bundle.room.code,studentsTotal:students.length,toSubmit:eligible.length,existingFinished:students.length-eligible.length,questionsPerStudent:questions.length,totalAnswers:eligible.length*questions.length,expectedApproximatelyCorrect:'70% (deterministic fictitious answers)'};
 console.log(JSON.stringify(summary,null,2));
 if(preview)process.exitCode=0;
 else {
  const at=new Date().toISOString();
  for(const student of eligible){
   const prior=s.attempts[student.code]||{};
   const answers=Object.fromEntries(questions.map(q=>[q.id,answerFor(student.code,q)]));
   s.attempts[student.code]={...prior,status:'SUBMITTED',answers,marked:[],enteredAt:prior.enteredAt||s.startedAt,submittedAt:at};
   delete s.studentLogins?.[student.code];
   s.audit.push({at,action:'TEST_SIMULATED_STUDENT_SUBMITTED',studentCode:student.code,questionCount:questions.length,source:'simulate-lan-submissions.mjs'});
  }
  store.state=s;store.save();console.log(`Đã ghi ${eligible.length} bài nộp giả lập vào SQLite local. Không thay đổi bài đã hoàn tất.`);
 }
}finally{store.close();}
