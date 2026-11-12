/** Controlled, tagged examination test scenarios. Never run against production. */
import { PrismaClient } from '../src/generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { config } from 'dotenv';
import { resolve } from 'node:path';
config({ path: resolve(process.cwd(), process.cwd().endsWith('api') ? '../../.env' : '.env') });
if (!process.env.DATABASE_URL) throw Error('DATABASE_URL chưa cấu hình');
if (process.env.NODE_ENV === 'production' || process.env.ALLOW_EXAM_TEST_SEED !== '1')
  throw Error('Chỉ chạy ở môi trường test/dev với ALLOW_EXAM_TEST_SEED=1');
const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });
const flags = Object.fromEntries(process.argv.slice(2).map(arg => {
  const pair = arg.match(/^--([\w-]+)=(.*)$/);
  if (!pair) throw Error(`Tham số không hợp lệ: ${arg}; dùng --key=value`);
  return [pair[1],pair[2]];
}));
const runId = String(flags['run-id'] || `r${Date.now().toString(36)}`).toLowerCase();
if (!/^[a-z0-9-]{3,18}$/.test(runId)) throw Error('run-id phải gồm 3–18 ký tự a-z, 0-9, -');
const prefix = `QT${runId.toUpperCase()}`;
const offsets = String(flags.offsets || '-90,-5,60').split(',').map(Number);
const minutes = Number(flags.minutes || 30);
const nQuestions = Number(flags.questions || 4);
const nStudents = Number(flags.students || 2);
const nRooms = Number(flags.rooms || 2);
if (!offsets.length || offsets.length>12 || offsets.some(v=>!Number.isInteger(v)||Math.abs(v)>10080)) throw Error('offsets: 1–12 số nguyên phút trong ±7 ngày');
if (!Number.isInteger(minutes)||minutes<5||minutes>180) throw Error('minutes phải là số nguyên 5–180');
if (!Number.isInteger(nQuestions)||nQuestions<1||nQuestions>20) throw Error('questions phải từ 1–20 câu mỗi môn');
if (!Number.isInteger(nRooms)||nRooms<1||nRooms>10) throw Error('rooms phải từ 1–10');
if (!Number.isInteger(nStudents)||nStudents<nRooms||nStudents>200) throw Error('students phải từ rooms đến 200');
if (offsets.some((v,i)=>offsets.some((w,j)=>i!==j && v<w+minutes && w<v+minutes))) throw Error('Các offsets tạo phiên chồng thời gian cùng phòng; hãy giãn các mốc');
async function main() {
  const existing = await db.examCampaigns.findUnique({where:{code:prefix}});
  if (existing) throw Error(`Đã có dữ liệu run-id ${runId}; hãy sử dụng run-id khác hoặc dọn trước`);
  const actor = await db.users.findFirst({where:{status:'ACTIVE',user_roles_user_id_rel:{some:{role_id_relation:{code:'KT'}}}}});
  if (!actor) throw Error('Cần seed tài khoản KT trước: npm run db:seed');
  const candidates = await db.students.findMany({where:{user_id_relation:{status:'ACTIVE'}},orderBy:{student_code:'asc'},take:nStudents});
  if (candidates.length<nStudents) throw Error(`Cần ${nStudents} sinh viên có sẵn; hiện có ${candidates.length}. Tạo thêm trước khi chạy.`);
  const proctors = await db.lecturers.findMany({where:{user_id_relation:{status:'ACTIVE',user_roles_user_id_rel:{some:{role_id_relation:{code:'GT'}}}}},take:nRooms});
  const now = new Date();
  const output = await db.$transaction(async tx=>{
    const campaign = await tx.examCampaigns.create({data:{code:prefix,name:`[TEST ${runId}] Kỳ thi tổng hợp`,status:'READY',created_by:actor.id}});
    const subjects: string[]=[];
    const paperQs: Array<{question_version_id:string;section:'MCQ'|'ESSAY';original_sort_no:number;score:string}> = [];
    let order=0;
    for(let i=0;i<2;i++) {
      const subject = await tx.subjects.create({data:{code:`${prefix}-M${i+1}`,name:`[TEST ${runId}] Môn ${i+1}`,status:'ACTIVE'}});
      const cs = await tx.campaignSubjects.create({data:{campaign_id:campaign.id,subject_id:subject.id,status:'ACTIVE',has_essay:true}});
      subjects.push(cs.id);
      const pool = await tx.questionPools.create({data:{subject_id:subject.id,name:`[TEST ${runId}] Ngân hàng`,status:'ACTIVE'}});
      for(let q=0;q<nQuestions;q++) {
        const isEssay = q===nQuestions-1;
        const question = await tx.questions.create({data:{pool_id:pool.id,type:isEssay?'ESSAY':'MCQ_SINGLE',difficulty_level:1+(q%5),default_score:'1',status:'ACTIVE',created_by:actor.id,
          question_versions_question_id_rel:{create:{version:1,content:`[TEST ${runId}] Môn ${i+1}, câu ${q+1}: ${isEssay?'Trình bày giải pháp.':`Tính ${q+2}+${i+2}?`}`,
            options_snapshot:isEssay?undefined:[{key:'A',text:String(q+i+4),correct:true},{key:'B',text:'0',correct:false},{key:'C',text:'1',correct:false},{key:'D',text:'2',correct:false}],
            rubric_snapshot:isEssay?{description:'Barem tự luận demo',criteria:[{label:'Đúng ý',score:1}]}:undefined}}},include:{question_versions_question_id_rel:true}});
        paperQs.push({question_version_id:question.question_versions_question_id_rel[0].id, section:isEssay?'ESSAY':'MCQ',original_sort_no:++order,score:'1'});
      }
    }
    const paper = await tx.examPapers.create({data:{campaign_id:campaign.id,title:`[TEST ${runId}] Đề tổng hợp 2 môn`,create_mode:'MANUAL',total_score:String(paperQs.length),status:'LOCKED',created_by:actor.id,locked_by:actor.id,locked_at:now,
      exam_paper_subjects_paper_id_rel:{create:subjects.map(campaign_subject_id=>({campaign_subject_id}))},
      paper_questions_paper_id_rel:{create:paperQs}}});
    const rooms=[];
    for(let i=0;i<nRooms;i++) rooms.push(await tx.examRooms.create({data:{code:`${prefix}-P${i+1}`,name:`[TEST ${runId}] Phòng ${i+1}`,status:'ACTIVE',room_type:'COMPUTER',capacity:Math.ceil(nStudents/nRooms)+2}}));
    const sessions=[];
    for(let j=0;j<offsets.length;j++) {
      const start=new Date(now.getTime()+offsets[j]*60000), end=new Date(start.getTime()+minutes*60000);
      const session=await tx.examSessions.create({data:{campaign_id:campaign.id,code:`L${j+1}`,name:`[TEST] Lượt ${j+1}`,start_time:start,status:'READY'}});
      const ss=await tx.sessionSubjects.create({data:{session_id:session.id,paper_id:paper.id,end_time:end,status:'READY'}});
      for(let i=0;i<nRooms;i++) {
        const sr=await tx.sessionRooms.create({data:{session_subject_id:ss.id,room_id:rooms[i].id,status:'READY',opened_at:start,released_at:start}});
        const people=candidates.filter((_,idx)=>idx%nRooms===i);
        await tx.examRegistrations.createMany({data:people.map(person=>({session_room_id:sr.id,student_id:person.id,status:'REGISTERED',attendance:'UNKNOWN'}))});
        if (proctors[i]) await tx.roomProctors.create({data:{session_room_id:sr.id,lecturer_id:proctors[i].id,assigned_by:actor.id,status:'ACTIVE'}});
      }
      sessions.push({code:session.code,start:start.toISOString(),end:end.toISOString()});
    }
    return {runId,campaignId:campaign.id,campaignCode:prefix,paperId:paper.id,subjects:2,questions:paperQs.length,rooms:nRooms,students:nStudents,sessions};
  },{timeout:120000,maxWait:20000});
  console.log(JSON.stringify(output,null,2));
  console.log(`Dọn dữ liệu: ALLOW_EXAM_TEST_SEED=1 npm run db:cleanup:scenarios -- --run-id=${runId} --apply`);
}
main().catch(e=>{console.error(e);process.exitCode=1}).finally(async()=>db.$disconnect());
