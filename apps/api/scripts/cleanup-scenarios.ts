/** Remove ONLY a tagged, explicitly selected test campaign and its generated records. */
import { PrismaClient } from '../src/generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { config } from 'dotenv';
import { resolve, join } from 'node:path';
import { unlink } from 'node:fs/promises';
config({path:resolve(process.cwd(),process.cwd().endsWith('api')?'../../.env':'.env')});
if (!process.env.DATABASE_URL) throw Error('DATABASE_URL chưa cấu hình');
if (process.env.NODE_ENV==='production'||process.env.ALLOW_EXAM_TEST_SEED!=='1') throw Error('Chỉ dọn dữ liệu test/dev với ALLOW_EXAM_TEST_SEED=1');
const target = new URL(process.env.DATABASE_URL);
if (!['postgres:', 'postgresql:'].includes(target.protocol) ||
    !['localhost', '127.0.0.1', '[::1]'].includes(target.hostname) ||
    /(prod|production|live)/i.test(decodeURIComponent(target.pathname)))
  throw Error('Cleanup chỉ hỗ trợ PostgreSQL local/test; kiểm tra lại DATABASE_URL');
const args=process.argv.slice(2);
const runId=args.find(s=>s.startsWith('--run-id='))?.slice('--run-id='.length).toLowerCase();
if (!runId||!/^[a-z0-9-]{3,18}$/.test(runId)) throw Error('Phải chỉ định --run-id=<3-18 chữ/số/gạch>');
if(args.some(s=>!s.startsWith('--run-id=')&&!['--apply','--purge-attempts'].includes(s)))throw Error('Tùy chọn không hợp lệ');
const apply=args.includes('--apply'),purgeAttempts=args.includes('--purge-attempts');
const prefix=`QT${runId.toUpperCase()}`;
const db=new PrismaClient({adapter:new PrismaPg({connectionString:process.env.DATABASE_URL})});
async function main(){
  const campaign=await db.examCampaigns.findUnique({where:{code:prefix}});
  if(!campaign||campaign.name!==`[TEST ${runId}] Kỳ thi tổng hợp`)throw Error('Không thấy campaign có mã và tên khớp marker do script tạo, từ chối xóa');
  const sessions=await db.examSessions.findMany({where:{campaign_id:campaign.id},select:{id:true}});
  const ids=sessions.map(s=>s.id);
  const sessionSubjects=await db.sessionSubjects.findMany({where:{session_id:{in:ids}},select:{id:true}});
  const subjectIds=sessionSubjects.map(x=>x.id);
  const sessionRooms=await db.sessionRooms.findMany({where:{session_subject_id:{in:subjectIds}},select:{id:true}});
  const roomIds=sessionRooms.map(x=>x.id);
  const registrations=await db.examRegistrations.findMany({where:{session_room_id:{in:roomIds}},select:{id:true}});
  const regIds=registrations.map(r=>r.id);
  const attempts=await db.examAttempts.findMany({where:{registration_id:{in:regIds}},select:{id:true}});
  const attemptIds=attempts.map(a=>a.id);
  // Synthetic accounts are created ONLY by demo-exam-lab, never by the older
  // seed-scenarios script. Match both username and full-name marker, not prefix alone.
  const generatedUsers = await db.users.findMany({where:{
    username:{startsWith:`qtdemo_${runId}_`},
  },select:{id:true,username:true,full_name:true,email:true}});
  if (generatedUsers.some(u=>!u.full_name.startsWith(`[TEST ${runId}] `) ||
      !u.email?.endsWith('@example.test')))
    throw Error('Có tài khoản mang username LAB nhưng marker tên/email đã bị đổi; từ chối xóa tài khoản.');
  const generatedUserIds = generatedUsers.map(u=>u.id);
  const generatedStudents = await db.students.findMany({where:{user_id:{in:generatedUserIds},
    student_code:{startsWith:`${prefix}-SV`}},select:{id:true,user_id:true}});
  const generatedProctors = await db.lecturers.findMany({where:{user_id:{in:generatedUserIds},
    lecturer_code:{startsWith:`${prefix}-GT`}},select:{id:true,user_id:true}});
  if (generatedStudents.length+generatedProctors.length!==generatedUsers.length)
    throw Error('Dữ liệu tài khoản LAB không còn khớp marker; từ chối cleanup để tránh xóa sai.');
  const baremNames = [`[TEST ${runId}] Barem phòng thi (tái sử dụng)`,
    `[TEST ${runId}] Barem phân bổ thay thế`, `[TEST ${runId}] Barem nháp`];
  const generatedBarems=await db.baremTemplates.findMany({where:{ name:{in:baremNames} },select:{id:true,name:true}});
  if (new Set(generatedBarems.map(b=>b.name)).size !== generatedBarems.length)
    throw Error('Trùng marker Barem LAB; cần kiểm tra thủ công trước khi cleanup');
  const relatedEvents = await db.roomEvents.findMany({where:{session_room_id:{in:roomIds}},select:{detail:true}});
  const attachmentIds = [...new Set(relatedEvents.flatMap(e => {
    const d = e.detail;
    if (!d || typeof d !== 'object' || Array.isArray(d)) return [];
    const attachment = (d as Record<string,unknown>).attachment;
    return attachment && typeof attachment === 'object' && !Array.isArray(attachment) && typeof (attachment as Record<string,unknown>).fileId === 'string'
      ? [String((attachment as Record<string,unknown>).fileId)] : [];
  }))];
  const attachments = attachmentIds.length ? await db.files.findMany({where:{id:{in:attachmentIds},file_type:{in:['GRADING_INCIDENT','PROCTOR_INCIDENT']}}}) : [];
  if (attachments.length !== attachmentIds.length || attachments.some(f=>
    !(['GRADING_INCIDENT','PROCTOR_INCIDENT'].includes(f.file_type)) ||
    f.storage_key !== `${f.file_type === 'GRADING_INCIDENT' ? 'grading-incidents' : 'proctor-incidents'}/${f.id}`))
    throw Error('Không thể xác minh file minh chứng thuộc LAB. Dừng cleanup để kiểm tra thủ công.');
  const [incidentCount, paperCount, subjectCount, physicalRoomCount]=await Promise.all([
    roomIds.length?db.roomEvents.count({where:{session_room_id:{in:roomIds}}}):Promise.resolve(0),
    db.examPapers.count({where:{campaign_id:campaign.id}}),
    db.campaignSubjects.count({where:{campaign_id:campaign.id}}),
    db.examRooms.count({where:{code:{startsWith:`${prefix}-P`},name:{startsWith:`[TEST ${runId}] Phòng `}}}),
  ]);
  const preview={runId,code:prefix,incidents:incidentCount,sessionCount:ids.length,roomAssignments:roomIds.length,
    paperCount,subjectCount,physicalRoomCount,registrations:regIds.length,attempts:attemptIds.length,
    syntheticStudents:generatedStudents.length,syntheticProctors:generatedProctors.length,generatedBarems:generatedBarems.length,attachments:attachments.length,
    willDelete:apply,attemptsAllowed:purgeAttempts};
  console.log(JSON.stringify(preview,null,2));
  if(!apply){console.log('Chế độ xem trước. Thêm --apply để thực sự dọn dữ liệu.');return;}
  if(attemptIds.length&&!purgeAttempts)throw Error('Đã có bài làm/thử nghiệm: cần thêm --purge-attempts mới cho phép xóa các bài thuộc run-id này.');
  await db.$transaction(async tx=>{
    const results=await tx.examResults.findMany({where:{attempt_id:{in:attemptIds}},select:{id:true}});
    const resultIds=results.map(x=>x.id);
    for(const id of resultIds) await tx.$executeRaw`DELETE FROM regrading_cases WHERE result_id = ${id}::uuid`;
    // Migrations may use a RESTRICT self-FK for previous_version_id. Clear the
    // chain only inside the tagged result set before deleting its versions.
    await tx.resultVersions.updateMany({where:{result_id:{in:resultIds}},data:{previous_version_id:null}});
    await tx.resultVersions.deleteMany({where:{result_id:{in:resultIds}}});
    await tx.examResults.deleteMany({where:{id:{in:resultIds}}});
    await tx.gradingReviews.deleteMany({where:{attempt_id:{in:attemptIds}}});
    const assigns=await tx.gradingAssignments.findMany({where:{attempt_id:{in:attemptIds}},select:{id:true}});
    await tx.essayGrades.deleteMany({where:{assignment_id:{in:assigns.map(x=>x.id)}}});
    await tx.gradingAssignments.deleteMany({where:{attempt_id:{in:attemptIds}}});
    const attemptQuestions=await tx.attemptQuestions.findMany({where:{attempt_id:{in:attemptIds}},select:{id:true}});
    const aqIds=attemptQuestions.map(x=>x.id);
    const answers=await tx.attemptAnswers.findMany({where:{attempt_question_id:{in:aqIds}},select:{id:true}});
    await tx.attemptAnswerOptions.deleteMany({where:{answer_id:{in:answers.map(x=>x.id)}}});
    await tx.attemptAnswers.deleteMany({where:{attempt_question_id:{in:aqIds}}});
    await tx.attemptEvents.deleteMany({where:{attempt_id:{in:attemptIds}}});
    await tx.timeAdjustmentRequests.deleteMany({where:{session_room_id:{in:roomIds}}});
    if (attachmentIds.length) await tx.files.deleteMany({where:{id:{in:attachmentIds},file_type:{in:['GRADING_INCIDENT','PROCTOR_INCIDENT']}}});
    await tx.roomEvents.deleteMany({where:{session_room_id:{in:roomIds}}});
    await tx.attemptQuestions.deleteMany({where:{attempt_id:{in:attemptIds}}});
    await tx.examAttempts.deleteMany({where:{id:{in:attemptIds}}});
    await tx.roomProctors.deleteMany({where:{session_room_id:{in:roomIds}}});
    await tx.examRegistrations.deleteMany({where:{session_room_id:{in:roomIds}}});
    await tx.sessionRooms.deleteMany({where:{id:{in:roomIds}}});
    await tx.sessionSubjects.deleteMany({where:{id:{in:subjectIds}}});
    await tx.examSessions.deleteMany({where:{id:{in:ids}}});
    const papers=await tx.examPapers.findMany({where:{campaign_id:campaign.id},select:{id:true}});
    const paperIds=papers.map(x=>x.id);
    await tx.examPaperSubjects.deleteMany({where:{paper_id:{in:paperIds}}});
    await tx.paperQuestions.deleteMany({where:{paper_id:{in:paperIds}}});
    await tx.examPapers.deleteMany({where:{id:{in:paperIds}}});
    await tx.campaignSubjects.deleteMany({where:{campaign_id:campaign.id}});
    await tx.examCampaigns.delete({where:{id:campaign.id}});
    // The Barem template contains only percentages. Remove only the exact LAB
    // marker after its paper is gone; never delete other published templates.
    if (generatedBarems.length) await tx.baremTemplates.deleteMany({where:{id:{in:generatedBarems.map(b=>b.id)}}});
    const generatedSubjects=await tx.subjects.findMany({where:{code:{startsWith:`${prefix}-M`},name:{startsWith:`[TEST ${runId}] Môn `}},select:{id:true}});
    const generatedSubjectIds=generatedSubjects.map(x=>x.id);
    const pools=await tx.questionPools.findMany({where:{subject_id:{in:generatedSubjectIds}},select:{id:true}});
    const poolIds=pools.map(p=>p.id);
    const qs=await tx.questions.findMany({where:{pool_id:{in:poolIds}},select:{id:true}});
    await tx.questionVersions.deleteMany({where:{question_id:{in:qs.map(q=>q.id)}}});
    await tx.questions.deleteMany({where:{pool_id:{in:poolIds}}});
    await tx.questionPools.deleteMany({where:{id:{in:poolIds}}});
    await tx.subjects.deleteMany({where:{id:{in:generatedSubjectIds}}});
    await tx.examRooms.deleteMany({where:{code:{startsWith:`${prefix}-P`},name:{startsWith:`[TEST ${runId}] Phòng `}}});
    // Only delete accounts created by this LAB script. If any synthetic user
    // was linked elsewhere, FK RESTRICT aborts the entire transaction safely.
    if (generatedUserIds.length) {
      await tx.authSessions.deleteMany({where:{user_id:{in:generatedUserIds}}});
      await tx.students.deleteMany({where:{id:{in:generatedStudents.map(s=>s.id)}}});
      await tx.lecturers.deleteMany({where:{id:{in:generatedProctors.map(p=>p.id)}}});
      await tx.userRoles.deleteMany({where:{user_id:{in:generatedUserIds}}});
      await tx.users.deleteMany({where:{id:{in:generatedUserIds}}});
    }
  },{timeout:120000,maxWait:20000});
  const attachmentDir = resolve(process.env.EXAM_PRIVATE_UPLOAD_DIR || join(process.cwd(), '.private_uploads', 'grading-incidents'));
  for (const file of attachments) {
    await unlink(join(attachmentDir, file.file_type === 'PROCTOR_INCIDENT' ? 'proctor' : '', file.id)).catch(error => {
      console.warn(`Không dọn được file vật lý của ${file.id}: ${error instanceof Error ? error.message : String(error)}`);
    });
  }
  console.log(`Đã dọn dữ liệu test run-id=${runId}; không thay đổi dữ liệu ngoài phạm vi marker.`);
}
main().catch(e=>{console.error(e);process.exitCode=1}).finally(async()=>db.$disconnect());
