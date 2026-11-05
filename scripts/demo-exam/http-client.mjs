// Dependency-free client for the local-only demo exam automation.
// We deliberately avoid native fetch/Undici, whose teardown has triggered
// UV_HANDLE_CLOSING assertions in some Node 24 builds on Windows.
import http from 'node:http';
import https from 'node:https';

const MAX_RESPONSE_BYTES = 16 * 1024 * 1024;
const REQUEST_TIMEOUT_MS = 20_000;

/** Request JSON using a non-pooled HTTP socket; never performs database writes itself. */
export function requestJson(baseUrl, path, method = 'GET', token = '', body = undefined) {
  if (!path.startsWith('/') || path.startsWith('//')) {
    return Promise.reject(new Error('Invalid API request path'));
  }
  const url = new URL(`${baseUrl.replace(/\/$/, '')}${path}`);
  if (!['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)) {
    return Promise.reject(new Error('Demo API requests must remain on localhost'));
  }
  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) {
    return Promise.reject(new Error('Invalid local API URL'));
  }

  const transport = url.protocol === 'https:' ? https : http;
  const payload = body === undefined ? undefined : JSON.stringify(body);
  const headers = {
    Accept: 'application/json',
    'Accept-Encoding': 'identity',
    Connection: 'close',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(payload === undefined ? {} : {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(payload),
    }),
  };
  return new Promise((resolve, reject) => {
    let settled = false;
    let timeoutId;
    const finish = (error, value) => {
      if (settled) return;
      settled = true;
      if (timeoutId) clearTimeout(timeoutId);
      if (error) reject(error);
      else resolve(value);
    };
    const req = transport.request(url, {
      method,
      headers,
      agent: false, // Never keep sockets in an Undici/HTTP client pool.
    }, res => {
      const chunks = [];
      let bytes = 0;
      res.on('data', chunk => {
        bytes += chunk.length;
        if (bytes > MAX_RESPONSE_BYTES) {
          req.destroy(new Error(`${method} ${path}: API response exceeded 16 MiB`));
          return;
        }
        chunks.push(chunk);
      });
      res.on('error', finish);
      res.on('aborted', () => finish(new Error(`${method} ${path}: response aborted`)));
      res.on('end', () => {
        const raw = Buffer.concat(chunks).toString('utf8');
        let data;
        try { data = raw ? JSON.parse(raw) : null; }
        catch { data = { message: raw.slice(0, 400) }; }
        if (res.statusCode < 200 || res.statusCode >= 300) {
          const message = Array.isArray(data?.message)
            ? data.message.join('; ')
            : (data?.message ?? res.statusMessage ?? 'Unknown API error');
          finish(new Error(`${method} ${path}: HTTP ${res.statusCode}: ${message}`));
          return;
        }
        finish(null, data);
      });
    });
    req.on('error', finish);
    timeoutId = setTimeout(() => {
      req.destroy(new Error(`${method} ${path}: request timed out after 20 seconds`));
    }, REQUEST_TIMEOUT_MS);
    req.end(payload);
  });
}
