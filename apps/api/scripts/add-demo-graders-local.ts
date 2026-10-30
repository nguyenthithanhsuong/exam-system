/** Add only the requested demo graders, without re-seeding exam data. */
import { PrismaClient } from '../src/generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { config } from 'dotenv';
import { resolve } from 'node:path';
import * as argon2 from 'argon2';

config({ path: resolve(process.cwd(), process.cwd().endsWith('api') ? '../../.env' : '.env') });
const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw Error('DATABASE_URL is missing');
const url = new URL(connectionString);
if (process.env.NODE_ENV === 'production' || !['localhost', '127.0.0.1', '::1'].includes(url.hostname))
  throw Error('Script tạo tài khoản demo chỉ được chạy với PostgreSQL localhost, không dùng production.');
const db = new PrismaClient({ adapter: new PrismaPg({ connectionString }) });
async function main() {
  const faculty = await db.faculties.upsert({ where: { code: 'CNTT' }, update: {}, create: { code: 'CNTT', name: 'Khoa Công nghệ thông tin' } });
  const role = await db.roles.upsert({ where: { code: 'GV' }, update: {}, create: { code: 'GV', name: 'Giảng viên' } });
  const hashed = await argon2.hash('password');
  for (const [code, email, username, label] of [
    ['GV003', 'tuluanc@email.com', 'gvcham3', 'Giảng viên chấm tự luận C Demo'],
    ['GV004', 'tuluand@email.com', 'gvcham4', 'Giảng viên chấm tự luận D Demo'],
  ]) {
    const existing = await db.users.findFirst({ where: { email: { equals: email, mode: 'insensitive' } } });
    const user = existing
      ? await db.users.update({ where: { id: existing.id }, data: { password_hash: hashed, status: 'ACTIVE' } })
      : await db.users.create({ data: { email, username, full_name: label, password_hash: hashed, status: 'ACTIVE' } });
    await db.userRoles.upsert({ where: { user_id_role_id: { user_id: user.id, role_id: role.id } }, update: {}, create: { user_id: user.id, role_id: role.id } });
    await db.lecturers.upsert({ where: { lecturer_code: code }, update: { user_id: user.id, faculty_id: faculty.id }, create: { lecturer_code: code, user_id: user.id, faculty_id: faculty.id } });
    console.log(`${email} · GV · mật khẩu demo: password`);
  }
}
main().catch(e => { console.error(e); process.exitCode = 1; }).finally(async () => db.$disconnect());
