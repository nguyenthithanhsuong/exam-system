// Single local administrator account: configuration only, no user table, SSO or email store.
import { createHmac, randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';

export function encodeOfficePassword(password) {
  if (typeof password !== 'string' || password.length < 12) throw Error('Mật khẩu quản trị phải có ít nhất 12 ký tự');
  const salt = randomBytes(16);
  return `scrypt:${salt.toString('hex')}:${scryptSync(password, salt, 32).toString('hex')}`;
}
export function verifyOfficePassword(password, encoded) {
  if (typeof password !== 'string' || password.length > 256 || typeof encoded !== 'string') return false;
  const [algorithm,salt,digest,extra] = encoded.split(':');
  if (extra || algorithm !== 'scrypt' || !/^[a-f0-9]{32}$/i.test(salt||'') || !/^[a-f0-9]{64}$/i.test(digest||'')) return false;
  const actual = scryptSync(password, Buffer.from(salt,'hex'),32);
  return timingSafeEqual(actual,Buffer.from(digest,'hex'));
}
const signingKey = secret => createHmac('sha256',secret).update('exam-office-session-v1').digest();
function signature(payload,secret) {
  return createHmac('sha256',signingKey(secret)).update(payload).digest('base64url');
}
export function createOfficeSession(username,secret,now=Date.now()) {
  const expiresAt=now+8*60*60*1000;
  const payload=Buffer.from(JSON.stringify({ sub:username, exp:expiresAt, nonce:randomBytes(12).toString('hex') })).toString('base64url');
  return { token:`${payload}.${signature(payload,secret)}`, expiresAt:new Date(expiresAt).toISOString() };
}
export function verifyOfficeSession(token,username,secret,now=Date.now()) {
  if (!token || typeof token !== 'string' || token.length > 1024 || !secret || !username) return false;
  const parts=token.split('.');
  if(parts.length!==2 || !/^[A-Za-z0-9_-]+$/.test(parts[0]) || !/^[A-Za-z0-9_-]+$/.test(parts[1])) return false;
  const expected=signature(parts[0],secret), a=Buffer.from(parts[1]),b=Buffer.from(expected);
  if(a.length!==b.length || !timingSafeEqual(a,b)) return false;
  try {
    const data=JSON.parse(Buffer.from(parts[0],'base64url').toString('utf8'));
    return data.sub===username && Number.isFinite(data.exp) && data.exp>now && data.exp<=now+8*60*60*1000 && /^[a-f0-9]{24}$/.test(data.nonce||'');
  }catch {return false;}
}
