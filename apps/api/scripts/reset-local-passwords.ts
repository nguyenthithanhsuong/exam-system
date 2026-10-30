/** Explicit demo-only password reset. NEVER enable on a hosted/production database. */
import { PrismaClient } from '../src/generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { config } from 'dotenv';
import { resolve } from 'node:path';
import * as argon2 from 'argon2';

config({ path: resolve(process.cwd(), process.cwd().endsWith('api') ? '../../.env' : '.env') });
const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error('DATABASE_URL is missing');
const url = new URL(connectionString);
const localHost = ['localhost', '127.0.0.1', '::1'].includes(url.hostname);
if (process.env.NODE_ENV === 'production' || !localHost || process.env.CONFIRM_DEMO_PASSWORD_RESET !== 'RESET_LOCAL_DEMO') {
  throw new Error('Chỉ chạy trên PostgreSQL localhost và khi đã đặt CONFIRM_DEMO_PASSWORD_RESET=RESET_LOCAL_DEMO. Tuyệt đối không dùng cho production.');
}
const db = new PrismaClient({ adapter: new PrismaPg({ connectionString }) });
async function main() {
  const passwordHash = await argon2.hash('password');
  const result = await db.users.updateMany({ data: { password_hash: passwordHash } });
  console.log(`Đã cập nhật ${result.count} tài khoản local/demo. Mật khẩu: password`);
  console.log('LƯU Ý: Mọi tài khoản dùng chung mật khẩu yếu; chỉ sử dụng trong môi trường kiểm thử local.');
}
main().catch(err => { console.error(err); process.exitCode = 1; }).finally(async () => db.$disconnect());
