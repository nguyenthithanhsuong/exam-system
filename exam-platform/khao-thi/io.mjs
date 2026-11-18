import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
export function loadState(file, fallback) {
  return existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : structuredClone(fallback);
}
export function saveState(file, state) {
  mkdirSync(dirname(file), { recursive: true });
  const temp = `${file}.${process.pid}.tmp`;
  writeFileSync(temp, JSON.stringify(state, null, 2), { mode: 0o600 });
  renameSync(temp, file);
}
export async function readJson(req, maxSize = 3_000_000) {
  const chunks = []; let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > maxSize) throw Object.assign(Error('Gói gửi lên vượt giới hạn'), { status: 413 });
    chunks.push(chunk);
  }
  try { return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}'); }
  catch { throw Object.assign(Error('JSON không hợp lệ'), { status: 400 }); }
}
export function respond(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
  res.end(JSON.stringify(data));
}
export function fail(message, status = 400) {
  throw Object.assign(Error(message), { status });
}
