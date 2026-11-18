/** Local-only operational fixture for exam campaigns, rooms, proctors and incidents.
 * Run via `node scripts/demo-exam-lab.mjs`, not directly.
 */
import { PrismaClient } from '../src/generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { config } from 'dotenv';
import * as argon2 from 'argon2';
import { access, writeFile } from 'node:fs/promises';
import { constants } from 'node:fs';
import { resolve } from 'node:path';

config({ path: resolve(process.cwd(), '../../.env') });
if (!process.env.DATABASE_URL || process.env.ALLOW_EXAM_TEST_SEED !== '1' || process.env.NODE_ENV === 'production')
  throw Error('Chỉ chạy bằng wrapper tại database dev/test local');
const dbTarget = new URL(process.env.DATABASE_URL);
if (!['localhost', '127.0.0.1', '[::1]'].includes(dbTarget.hostname) ||
    !['postgres:', 'postgresql:'].includes(dbTarget.protocol) ||
    /(prod|production|live)/i.test(decodeURIComponent(dbTarget.pathname)))
  throw Error('Từ chối database không phải localhost hoặc có tên production');
const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });
const input = process.argv.slice(2);
const flags = new Map<string,string>();
for (const arg of input) {
  if (arg === '--apply' || arg === '--list') { if (flags.has(arg)) throw Error('Trùng tham số'); flags.set(arg,'1'); continue; }
  const match = /^--([a-z-]+)=(.*)$/.exec(arg);
  if (!match || flags.has(match[1])) throw Error(`Tham số không hợp lệ: ${arg}`);
  flags.set(match[1],match[2]);
}
const list = flags.has('--list');
const apply = flags.has('--apply');
const get = (key:string, fallback:string) => flags.get(key) ?? fallback;
const runId = get('run-id','').toLowerCase();
const prefix = `QT${runId.toUpperCase()}`;
const intArg = (key:string, fallback:string, min:number, max:number) => {
  const text = get(key,fallback);
  if (!/^\d+$/.test(text)) throw Error(`${key}: phải là số nguyên`);
  const value = Number(text);
  if (value < min || value > max) throw Error(`${key}: giá trị từ ${min} đến ${max}`);
  return value;
};
const offsets = get('offsets','-1500,-90,5,50').split(',').map(s => /^-?\d+$/.test(s) ? Number(s) : NaN);
const minutes = intArg('minutes','30',10,180);
const roomsCount = intArg('rooms','4',1,10);
const studentsCount = intArg('students','24',roomsCount,200);
const questionsEach = intArg('questions','5',2,20);
const incidentsPerRoom = intArg('incidents','3',0,8);
const output = get('output','');
if (!list) {
  if (!/^[a-z0-9-]{3,18}$/.test(runId)) throw Error('run-id không hợp lệ');
  if (!offsets.length || offsets.length > 12 || offsets.some(x=>!Number.isInteger(x) || Math.abs(x)>10080))
    throw Error('offsets cần 1–12 số nguyên trong ±10080 phút');
  if (offsets.some((v,i)=>offsets.some((w,j)=>i!==j && v < w+minutes && w < v+minutes)))
    throw Error('Các phiên chồng giờ trên cùng phòng/giám thị. Hãy giãn các offsets.');
  if (studentsCount < roomsCount) throw Error('Số sinh viên phải >= số phòng');
}
const scenarios = [
  { note:'Không thể kết nối mạng trong khi làm bài', type:'INCIDENT', severity:'HIGH' },
  { note:'Máy tính bị treo, cần hỗ trợ đổi thiết bị', type:'INCIDENT', severity:'MEDIUM' },
  { note:'Sinh viên báo lỗi hiển thị câu hỏi', type:'INCIDENT', severity:'MEDIUM' },
  { note:'Phát hiện dấu hiệu trao đổi bài trong phòng', type:'CHEATING', severity:'HIGH' },
  { note:'Thí sinh mất kết nối tạm thời sau khi vào thi', type:'INCIDENT', severity:'HIGH' },
  { note:'Giám thị yêu cầu kiểm tra thời gian còn lại', type:'INCIDENT', severity:'LOW' },
  { note:'Sự cố thiết bị ngoại vi tại máy thi', type:'INCIDENT', severity:'MEDIUM' },
  { note:'Thí sinh cần được hỗ trợ đăng nhập', type:'INCIDENT', severity:'LOW' },
] as const;
const statusFor = (index:number) => (['NEW','REVIEWING','RESOLVED'] as const)[index % 3];
// The LAB barem is a reusable percentage-only template. Total question counts
// live in the paper snapshot for each subject, not in the library template.
function makePercentages(questionsPerSubject:number) {
  const difficulty: Record<string, number> = {};
  for (let level=1;level<=5;level++) {
    const count=Array.from({length:questionsPerSubject},(_,i)=>1+(i%5)).filter(x=>x===level).length;
    difficulty[String(level)] = count * 100 / questionsPerSubject;
  }
  const types = {MCQ_SINGLE:(questionsPerSubject-1)*100/questionsPerSubject,MCQ_MULTI:0,
    ESSAY:100/questionsPerSubject};
  return { difficulty, types };
}
const localTime = (date: Date) => new Intl.DateTimeFormat('vi-VN', {
  timeZone:'Asia/Ho_Chi_Minh', year:'numeric',month:'2-digit',day:'2-digit',
  hour:'2-digit',minute:'2-digit',hour12:false,
}).format(date);

async function main() {
  if (list) {
    const campaigns = await db.examCampaigns.findMany({
      where:{code:{startsWith:'QT'},name:{startsWith:'[TEST '}},
      orderBy:{created_at:'desc'},take:60,
      include:{exam_sessions_campaign_id_rel:{select:{start_time:true,session_subjects_session_id_rel:{select:{end_time:true,session_rooms_session_subject_id_rel:{select:{id:true}}}}}}},
    });
    const rows = [];
    for (const c of campaigns.filter(c=>/^\[TEST [a-z0-9-]{3,18}\] Kỳ thi tổng hợp$/.test(c.name))) {
      const roomIds = c.exam_sessions_campaign_id_rel.flatMap(s=>s.session_subjects_session_id_rel.flatMap(x=>x.session_rooms_session_subject_id_rel.map(r=>r.id)));
      const marker=/^\[TEST ([a-z0-9-]{3,18})\] Kỳ thi tổng hợp$/.exec(c.name);
      const [papers,subjects,registrations,incidents,barems]=await Promise.all([
        db.examPapers.count({where:{campaign_id:c.id}}),
        db.campaignSubjects.count({where:{campaign_id:c.id}}),
        roomIds.length?db.examRegistrations.count({where:{session_room_id:{in:roomIds}}}):Promise.resolve(0),
        roomIds.length?db.roomEvents.count({where:{session_room_id:{in:roomIds}}}):Promise.resolve(0),
        db.baremTemplates.count({where:{name:{in:[`[TEST ${marker?.[1] || ''}] Barem phòng thi (tái sử dụng)`, `[TEST ${marker?.[1] || ''}] Barem phân bổ thay thế`, `[TEST ${marker?.[1] || ''}] Barem nháp`]}}}),
      ]);
      rows.push({id:c.id,code:c.code,subjects,papers,barems,sessions:c.exam_sessions_campaign_id_rel.length,
        assignedRooms:roomIds.length,registrations,incidents});
    }
    console.table(rows);
    if (!rows.length) console.log('Chưa có kỳ thi LAB từ seed-scenarios hoặc demo-exam-lab.');
    return;
  }
  const existing = await db.examCampaigns.findUnique({where:{code:prefix}});
  if (existing) throw Error(`Mã ${prefix} đã tồn tại. Chọn run-id khác hoặc cleanup run-id cũ.`);
  if (await db.users.findFirst({where:{username:{startsWith:`qtdemo_${runId}_`}},select:{id:true}}))
    throw Error('Có tài khoản LAB trùng run-id này; từ chối để không ghi đè');
  const [kt, svRole, gtRole, group, categoryRows] = await Promise.all([
    db.users.findFirst({where:{status:'ACTIVE',user_roles_user_id_rel:{some:{role_id_relation:{code:'KT'}}}},orderBy:{username:'asc'}}),
    db.roles.findUnique({where:{code:'SV'}}), db.roles.findUnique({where:{code:'GT'}}),
    db.classes.findFirst({where:{code:'DEMO01'},select:{id:true,faculty_id:true}}),
    db.incidentCategories.findMany({where:{status:'ACTIVE'},select:{id:true,code:true,name:true,severity:true},orderBy:{code:'asc'}}),
  ]);
  if (!kt || !svRole || !gtRole || !group?.faculty_id) throw Error('Thiếu tài khoản KT, role SV/GT hoặc lớp DEMO01. Chạy npm run db:seed trên DB dev trước.');
  const now = new Date();
  const times = offsets.map((offset,index)=>{
    const start = new Date(now.getTime()+offset*60000);
    const end = new Date(start.getTime()+minutes*60000);
    const phase = end<=now ? 'ENDED' : start<=now ? 'LIVE' : 'UPCOMING';
    return {index,offset,start,end,phase};
  });
  const incidentSessions = times.filter(t=>t.start<=now).length;
  const plan = {
    runId,campaignCode:prefix,referenceTime:now.toISOString(),
    timezone:'Asia/Ho_Chi_Minh',
    sessions:times.map(t=>({code:`L${t.index+1}`,start:t.start.toISOString(),end:t.end.toISOString(),localStart:localTime(t.start),localEnd:localTime(t.end),phase:t.phase})),
    roomsPerSession:roomsCount,studentsPerSession:studentsCount,generatedStudents:studentsCount,
    generatedProctors:roomsCount,questions:questionsEach*2,bankQuestions:questionsEach*2+4,subjects:2,
    registrations:studentsCount*times.length,estimatedIncidents:incidentSessions*roomsCount*incidentsPerRoom,
    baremTemplates:3,lockedPapers:1,examSubjects:2,physicalRooms:roomsCount,
    assignments:roomsCount*times.length,proctorAssignments:roomsCount*times.length,
    incidentStatuses:['NEW','REVIEWING','RESOLVED'],
  };
  console.log(JSON.stringify(plan,null,2));
  if (!apply) { console.log('DRY-RUN: chưa ghi bản ghi nào. Dùng --apply --confirm=SEED_<RUN-ID> trong wrapper để tạo.'); return; }
  const absoluteOutput = output ? resolve(process.cwd(),'../..', output) : '';
  if (absoluteOutput) {
    const root = resolve(process.cwd(),'../..');
    if (!absoluteOutput.startsWith(root+'/') && !absoluteOutput.startsWith(root+'\\'))
      throw Error('--output phải nằm trong root repository');
    try { await access(absoluteOutput,constants.F_OK); throw Error(`File log đã tồn tại: ${absoluteOutput}`); }
    catch (e) { if ((e as NodeJS.ErrnoException).code !== 'ENOENT') throw e; }
  }
  const password = process.env.DEMO_PASSWORD || 'password';
  if (password.length < 6) throw Error('Mật khẩu demo cần ít nhất 6 ký tự');
  const hash = await argon2.hash(password);
  const result = await db.$transaction(async tx => {
    const campaign = await tx.examCampaigns.create({data:{code:prefix,name:`[TEST ${runId}] Kỳ thi tổng hợp`,
      status:times.some(t=>t.phase==='LIVE')?'RUNNING':times.some(t=>t.phase==='UPCOMING')?'READY':'ENDED',created_by:kt.id}});
    const subjects:Array<{campaignSubjectId:string;subjectId:string}>=[];
    const questions:Array<{question_version_id:string;section:'MCQ'|'ESSAY';original_sort_no:number;score:string}>=[];
    let ordinal=0;
    for (let s=0;s<2;s++) {
      const subject = await tx.subjects.create({data:{code:`${prefix}-M${s+1}`,name:`[TEST ${runId}] Môn ${s+1}`,status:'ACTIVE'}});
      const cs = await tx.campaignSubjects.create({data:{campaign_id:campaign.id,subject_id:subject.id,has_essay:true,status:'ACTIVE'}});
      subjects.push({campaignSubjectId:cs.id,subjectId:subject.id});
      const pool = await tx.questionPools.create({data:{subject_id:subject.id,name:`[TEST ${runId}] Ngân hàng`,status:'ACTIVE'}});
      for (let i=0;i<questionsEach;i++) {
        const essay = i===questionsEach-1;
        const q = await tx.questions.create({data:{pool_id:pool.id,type:essay?'ESSAY':'MCQ_SINGLE',
          difficulty_level:1+(i%5),default_score:'1',status:'ACTIVE',created_by:kt.id,
          question_versions_question_id_rel:{create:{version:1,
            content:essay?`[TEST ${runId}] Môn ${s+1}: Phân tích một tình huống và đề xuất cách giải quyết.`:
              `[TEST ${runId}] Môn ${s+1}: ${i+2} + ${s+3} = ?`,
            options_snapshot:essay?undefined:[{key:'A',text:String(i+s+5),correct:true},{key:'B',text:'0',correct:false},{key:'C',text:'1',correct:false},{key:'D',text:'2',correct:false}],
            rubric_snapshot:essay?{description:'Barem tự luận dùng để test',criteria:[{label:'Phân tích',score:1}]}:undefined,
          }}},include:{question_versions_question_id_rel:true}});
        questions.push({question_version_id:q.question_versions_question_id_rel[0].id,
          section:essay?'ESSAY':'MCQ',original_sort_no:++ordinal,score:'1'});
      }
      // Independent MCQ_MULTI questions exercise question-bank filters without
      // changing the counts of the already locked exam paper.
      for (let extra = 0; extra < 2; extra++) await tx.questions.create({data:{
        pool_id:pool.id,type:'MCQ_MULTI',difficulty_level:2+extra,default_score:'1',
        status:'ACTIVE',created_by:kt.id,
        question_versions_question_id_rel:{create:{version:1,
          content:`[TEST ${runId}] Môn ${s+1} - mẫu ${extra+1}: Chọn các số chẵn trong danh sách.`,
          options_snapshot:[{key:'A',text:'2',correct:true},{key:'B',text:'3',correct:false},
            {key:'C',text:'4',correct:true},{key:'D',text:'5',correct:false}],
        }},
      }});
    }
    const percentages = makePercentages(questionsEach);
    const barem = await tx.baremTemplates.create({data:{
      name:`[TEST ${runId}] Barem phòng thi (tái sử dụng)`,
      difficulty_percentages:percentages.difficulty,type_percentages:percentages.types,
      status:'PUBLISHED',created_by:kt.id,published_by:kt.id,published_at:now,
    }});
    const secondaryBarem = await tx.baremTemplates.create({data:{
      name:`[TEST ${runId}] Barem phân bổ thay thế`,
      difficulty_percentages:{'1':20,'2':20,'3':20,'4':20,'5':20},
      type_percentages:{MCQ_SINGLE:60,MCQ_MULTI:20,ESSAY:20},
      status:'PUBLISHED',created_by:kt.id,published_by:kt.id,published_at:now,
    }});
    const draftBarem = await tx.baremTemplates.create({data:{
      name:`[TEST ${runId}] Barem nháp`,
      difficulty_percentages:{'1':40,'2':20,'3':20,'4':10,'5':10},
      type_percentages:{MCQ_SINGLE:50,MCQ_MULTI:30,ESSAY:20},
      status:'DRAFT',created_by:kt.id,
    }});
    const paper = await tx.examPapers.create({data:{campaign_id:campaign.id,title:`[TEST ${runId}] Đề tổng hợp 2 môn`,
      barem_snapshot:subjects.map(({campaignSubjectId,subjectId})=>({
        campaignSubjectId,subjectId,questionCount:questionsEach,
        baremId:barem.id,name:barem.name,
        difficultyPercentages:percentages.difficulty,typePercentages:percentages.types,
      })),
      create_mode:'MANUAL',total_score:String(questions.length),status:'LOCKED',created_by:kt.id,locked_by:kt.id,locked_at:now,
      exam_paper_subjects_paper_id_rel:{create:subjects.map(({campaignSubjectId})=>({campaign_subject_id:campaignSubjectId}))},
      paper_questions_paper_id_rel:{create:questions}}});
    const newRooms=[];
    for (let i=0;i<roomsCount;i++) newRooms.push(await tx.examRooms.create({data:{
      code:`${prefix}-P${i+1}`,name:`[TEST ${runId}] Phòng ${i+1}`,
      location:'Khu thi thử nghiệm',capacity:Math.ceil(studentsCount/roomsCount)+4,room_type:'COMPUTER',status:'ACTIVE',
    }}));
    const students=[];
    for (let i=0;i<studentsCount;i++) {
      const suffix=String(i+1).padStart(3,'0');
      const user=await tx.users.create({data:{username:`qtdemo_${runId}_sv_${suffix}`,
        email:`lab.${runId}.sv${suffix}@example.test`,full_name:`[TEST ${runId}] Sinh viên ${suffix}`,
        password_hash:hash,status:'ACTIVE'}});
      await tx.userRoles.create({data:{user_id:user.id,role_id:svRole.id}});
      students.push(await tx.students.create({data:{user_id:user.id,student_code:`${prefix}-SV${suffix}`,class_id:group.id}}));
    }
    const proctors=[];
    for (let i=0;i<roomsCount;i++) {
      const suffix=String(i+1).padStart(2,'0');
      const user=await tx.users.create({data:{username:`qtdemo_${runId}_gt_${suffix}`,
        email:`lab.${runId}.gt${suffix}@example.test`,full_name:`[TEST ${runId}] Giám thị ${suffix}`,
        password_hash:hash,status:'ACTIVE'}});
      await tx.userRoles.create({data:{user_id:user.id,role_id:gtRole.id}});
      const lecturer = await tx.lecturers.create({data:{user_id:user.id,lecturer_code:`${prefix}-GT${suffix}`,faculty_id:group.faculty_id}});
      proctors.push({lecturer,user});
    }
    const sessionDetails=[];
    let incidents=0;
    const seenStates = {NEW:0,REVIEWING:0,RESOLVED:0};
    for (const t of times) {
      const isPast=t.phase==='ENDED';
      const session=await tx.examSessions.create({data:{campaign_id:campaign.id,code:`L${t.index+1}`,
        name:`[TEST ${runId}] Lượt ${t.index+1}`,start_time:t.start,status:isPast?'CLOSED':'READY'}});
      const ss=await tx.sessionSubjects.create({data:{session_id:session.id,paper_id:paper.id,end_time:t.end,status:isPast?'CLOSED':'READY'}});
      const detailRooms=[];
      for (let i=0;i<roomsCount;i++) {
        const room=await tx.sessionRooms.create({data:{session_subject_id:ss.id,room_id:newRooms[i].id,
          status:isPast?'CLOSED':'READY',opened_at:t.start,released_at:t.start,closed_at:isPast?t.end:null}});
        const studentsHere=students.filter((_,idx)=>idx%roomsCount===i);
        const registrations=await Promise.all(studentsHere.map(person=>tx.examRegistrations.create({data:{
          session_room_id:room.id,student_id:person.id,status:'REGISTERED',attendance:'UNKNOWN',
        }})));
        await tx.roomProctors.create({data:{session_room_id:room.id,lecturer_id:proctors[i].lecturer.id,
          assigned_by:kt.id,status:'ACTIVE'}});
        // Incidents are only created for sessions that have begun. No future incidents.
        if (t.start<=now && registrations.length) for (let n=0;n<incidentsPerRoom;n++) {
          const sample=scenarios[(i*2+n+t.index)%scenarios.length];
          const status=statusFor(i+n+t.index);
          const elapsed=Math.max(1000,Math.min(t.end.getTime(),now.getTime())-t.start.getTime());
          const occurred=new Date(t.start.getTime()+Math.floor(elapsed*(n+1)/(incidentsPerRoom+1)));
          const history=[];
          if (status!=='NEW') history.push({fromStatus:'NEW',toStatus:'REVIEWING',note:'[TEST] Đã tiếp nhận',actorId:kt.id,
            actorName:kt.full_name,at:new Date(Math.min(now.getTime(),occurred.getTime()+2000)).toISOString()});
          if (status==='RESOLVED') history.push({fromStatus:'REVIEWING',toStatus:'RESOLVED',note:'[TEST] Đã xử lý',actorId:kt.id,
            actorName:kt.full_name,at:new Date(Math.min(now.getTime(),occurred.getTime()+4000)).toISOString()});
          const cat=sample.type==='INCIDENT' && categoryRows.length
            ? categoryRows[(i+n+t.index)%categoryRows.length] : null;
          await tx.roomEvents.create({data:{session_room_id:room.id,
            registration_id:registrations[n%registrations.length].id,proctor_id:proctors[i].lecturer.id,
            type:sample.type,created_at:occurred,
            detail:{note:`[TEST ${runId}] ${sample.note}`,demoRunId:runId,source:'DEMO_OPERATIONS',
              actor:proctors[i].user.id,timestamp:occurred.toISOString(),severity:sample.severity,
              officeStatus:status,officeHistory:history,officeNotes:[],
              ...(cat?{category:{id:cat.id,code:cat.code,name:cat.name,severity:cat.severity}}:{})},
          }});
          incidents++;
          seenStates[status]++;
        }
        detailRooms.push({roomId:room.id,code:newRooms[i].code,students:registrations.length,
          proctorEmail:proctors[i].user.email});
      }
      sessionDetails.push({code:session.code,start:t.start.toISOString(),end:t.end.toISOString(),phase:t.phase,rooms:detailRooms});
    }
    return {runId,campaignId:campaign.id,campaignCode:prefix,paperId:paper.id,baremId:barem.id,baremIds:[barem.id,secondaryBarem.id,draftBarem.id],
      generatedStudents:students.length,generatedProctors:proctors.length,studentsPerSession:studentsCount,
      sessions:sessionDetails,incidents,incidentStatuses:seenStates,
      demoStudentExample:`lab.${runId}.sv001@example.test`,demoProctorExample:`lab.${runId}.gt01@example.test`,
      note:'Tài khoản LAB dùng DEMO_PASSWORD giống seed-demo, mặc định password; không ghi mật khẩu vào manifest.'};
  },{timeout:180000,maxWait:30000});
  console.log('CREATED:',JSON.stringify(result,null,2));
  if (absoluteOutput) {
    try { await writeFile(absoluteOutput,JSON.stringify({createdAt:new Date().toISOString(),...result},null,2)+'\n',{flag:'wx'}); }
    catch (e) { console.error(`Đã commit DB thành công nhưng KHÔNG tạo được manifest ${absoluteOutput}:`,e); process.exitCode=2; }
  }
  console.log(`Cleanup preview: node scripts/demo-exam-lab.mjs --cleanup --run-id=${runId}`);
  console.log('Lưu ý: API có thể tự tạo kết quả VẮNG THI ở các phiên quá hạn; cleanup khi đó cần --purge-attempts.');
}
main().catch(e=>{console.error(e);process.exitCode=1;}).finally(async()=>{await db.$disconnect();});
