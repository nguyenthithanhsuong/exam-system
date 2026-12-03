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
