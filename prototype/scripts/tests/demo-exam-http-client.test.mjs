import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { requestJson } from '../demo-exam/http-client.mjs';

test('http-client: GET, JSON POST/PATCH, errors and local restriction', async () => {
  const received = [];
  const server = createServer(async (req, res) => {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    received.push({ url: req.url, method: req.method, headers: req.headers, data: Buffer.concat(chunks).toString() });
    if (req.url === '/api/prototype/fail') {
      res.writeHead(409, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ message: ['Already entered', 'not allowed'] }));
    } else if (req.url === '/api/prototype/plain') {
      res.writeHead(500, { 'Content-Type': 'text/plain' }); res.end('Opaque server error');
    } else {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: true, method: req.method }));
    }
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const base = `http://127.0.0.1:${server.address().port}/api/prototype`;
  try {
    assert.deepEqual(await requestJson(base, '/read'), { ok: true, method: 'GET' });
    assert.deepEqual(await requestJson(base, '/save', 'PATCH', 'mock-token', { essay: 'A' }), { ok: true, method: 'PATCH' });
    assert.equal(received[1].headers.connection, 'close');
    assert.equal(received[1].headers.authorization, 'Bearer mock-token');
    assert.equal(JSON.parse(received[1].data).essay, 'A');
    await assert.rejects(() => requestJson(base, '/fail'), /HTTP 409: Already entered; not allowed/);
    await assert.rejects(() => requestJson(base, '/plain'), /HTTP 500: Opaque server error/);
    await assert.rejects(() => requestJson('http://example.org/api/prototype', '/read'), /localhost/);
    await assert.rejects(() => requestJson(base, '//evil.org/abc'), /Invalid API request path/);
  } finally {
    server.closeAllConnections();
    await new Promise(resolve => server.close(resolve));
  }
});
