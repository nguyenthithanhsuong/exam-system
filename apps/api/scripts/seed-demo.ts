import { PrismaClient } from '../src/generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { config } from 'dotenv';
import { resolve } from 'node:path';
import * as argon2 from 'argon2';
config({ path: resolve(process.cwd(), process.cwd().endsWith('api') ? '../../.env' : '.env') });
if (!process.env.DATABASE_URL) throw new Error('root DATABASE_URL missing');
const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });
const pass = process.env.DEMO_PASSWORD || 'password';
async function account(username: string, email: string, name: string, roleCode: string) {
  const role = await db.roles.upsert({ where: { code: roleCode }, update: {}, create: { code: roleCode, name: roleCode } });
  const user = await db.users.upsert({ where: { username }, update: { email, password_hash: await argon2.hash(pass) }, create: { username, email, full_name: name, password_hash: await argon2.hash(pass), status: 'ACTIVE' } });
  await db.userRoles.upsert({ where: { user_id_role_id: { user_id: user.id, role_id: role.id } }, update: {}, create: { user_id: user.id, role_id: role.id } });
  return user;
}
async function main() {
  await account('admin', 'admin@example.test', 'Admin Demo', 'ADM');
  await db.roles.upsert({where:{code:'QLD'},update:{},create:{code:'QLD',name:'Quản lý đề'}});
  await db.roles.upsert({where:{code:'TK'},update:{},create:{code:'TK',name:'Trưởng khoa'}});
  const kt = await account('khaothi', 'khaothi@email.com', 'Cán bộ Khảo thí Demo', 'KT');
  const gtA = await account('giamthi', 'giamthia@email.com', 'Giám thị A Demo', 'GT');
  const gtB = await account('giamthib', 'giamthib@email.com', 'Giám thị B Demo', 'GT');
  const gtC = await account('giamthic', 'giamthic@email.com', 'Giám thị C Demo', 'GT');
  const gv1 = await account('gvcham1', 'tuluana@email.com', 'Giảng viên chấm tự luận A Demo', 'GV');
  const gv2 = await account('gvcham2', 'tuluanb@email.com', 'Giảng viên chấm tự luận B Demo', 'GV');
  const gv3 = await account('gvcham3', 'tuluanc@email.com', 'Giảng viên chấm tự luận C Demo', 'GV');
  const gv4 = await account('gvcham4', 'tuluand@email.com', 'Giảng viên chấm tự luận D Demo', 'GV');
  const sv1 = await account('sv001', 'sv001@example.test', 'Nguyễn Minh Anh', 'SV');
  const sv2 = await account('sv002', 'sv002@example.test', 'Trần Hoàng Nam', 'SV');
  const faculty = await db.faculties.upsert({ where: { code: 'CNTT' }, update: {}, create: { code: 'CNTT', name: 'Khoa Công nghệ thông tin' } });
  const group = await db.classes.upsert({ where: { code: 'DEMO01' }, update: {}, create: { code: 'DEMO01', name: 'Lớp demo 01', faculty_id: faculty.id } });
  for (const [u, code] of [[sv1,'SV001'],[sv2,'SV002']] as const) await db.students.upsert({ where: { student_code: code }, update: {}, create: { student_code: code, user_id: u.id, class_id: group.id } });
  await db.lecturers.upsert({ where: { lecturer_code: 'GT001' }, update: { user_id: gtA.id }, create: { lecturer_code: 'GT001', user_id: gtA.id, faculty_id: faculty.id } });
  await db.lecturers.upsert({ where: { lecturer_code: 'GT002' }, update: { user_id: gtB.id }, create: { lecturer_code: 'GT002', user_id: gtB.id, faculty_id: faculty.id } });
  await db.lecturers.upsert({ where: { lecturer_code: 'GT003' }, update: { user_id: gtC.id }, create: { lecturer_code: 'GT003', user_id: gtC.id, faculty_id: faculty.id } });
  await db.lecturers.upsert({ where: { lecturer_code: 'GV001' }, update: { user_id: gv1.id }, create: { lecturer_code: 'GV001', user_id: gv1.id, faculty_id: faculty.id } });
  await db.lecturers.upsert({ where: { lecturer_code: 'GV002' }, update: { user_id: gv2.id }, create: { lecturer_code: 'GV002', user_id: gv2.id, faculty_id: faculty.id } });
  await db.lecturers.upsert({ where: { lecturer_code: 'GV003' }, update: { user_id: gv3.id }, create: { lecturer_code: 'GV003', user_id: gv3.id, faculty_id: faculty.id } });
  await db.lecturers.upsert({ where: { lecturer_code: 'GV004' }, update: { user_id: gv4.id }, create: { lecturer_code: 'GV004', user_id: gv4.id, faculty_id: faculty.id } });
  const sub = await db.subjects.upsert({ where: { code: 'DEMO-MATH' }, update: {}, create: { code: 'DEMO-MATH', name: 'Toán cơ bản (Demo)', faculty_id: faculty.id, status: 'ACTIVE' } });
  let pool = await db.questionPools.findFirst({ where: { subject_id: sub.id, name: 'Ngân hàng demo' } });
  if (!pool) pool = await db.questionPools.create({ data: { subject_id: sub.id, name: 'Ngân hàng demo', status: 'ACTIVE' } });
  const samples = [
    ['2 + 3 = ?', '5', ['4','5','6','7']], ['10 - 4 = ?', '6', ['3','5','6','8']], ['3 × 4 = ?', '12', ['7','10','12','14']],
    ['20 / 5 = ?', '4', ['2','4','5','10']], ['9 + 8 = ?', '17', ['15','16','17','18']], ['7 × 7 = ?', '49', ['42','45','49','56']],
    ['15 - 6 = ?', '9', ['7','8','9','10']], ['5² = ?', '25', ['10','20','25','30']], ['√81 = ?', '9', ['7','8','9','10']], ['12 + 13 = ?', '25', ['23','24','25','26']]
  ] as const;
  if (await db.questions.count({ where: { pool_id: pool.id } }) === 0) {
    for (const [content, correct, answers] of samples) {
      await db.questions.create({ data: { pool_id: pool.id, type: 'MCQ_SINGLE', difficulty_level: 1, default_score: '1', status: 'ACTIVE', created_by: kt.id, question_versions_question_id_rel: { create: { version: 1, content, options_snapshot: answers.map((text, i) => ({ key: String.fromCharCode(65+i), text, correct: text === correct })) } } } });
    }
  }
  await db.examRooms.upsert({ where: { code: 'A101' }, update: {}, create: { code: 'A101', name: 'Phòng máy A101', capacity: 40, status: 'ACTIVE' } });
  console.log(`Seed complete. Accounts: khaothi@email.com, giamthia@email.com, giamthib@email.com, giamthic@email.com, tuluana@email.com, tuluanb@email.com, tuluanc@email.com, tuluand@email.com | seeded password: ${pass}`);
}
main().catch(e => { console.error(e); process.exitCode = 1; }).finally(async () => db.$disconnect());
