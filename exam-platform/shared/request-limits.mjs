// Bound expensive file operations without throttling exam answers or heartbeats.
const fileOperations = new Set([
  "/api/subjects/import/preview",
  "/api/subjects/import/apply",
  "/api/questions/import",
  "/api/questions/import/word",
  "/api/questions/import/excel",
  "/api/questions/import/draft/commit",
  "/api/matrices/import/excel",
  "/api/roster/import/excel",
  "/api/results/import",
  "/api/results/import/preview",
  "/api/results/receipt/recover",
  "/api/secure/exchange.xlsx",
  "/api/secure/exchange/decode",
  "/api/credentials/export.xlsx",
  "/api/admin/import",
  "/api/admin/import-xlsx",
  "/api/admin/receipt",
  "/api/admin/receipt-xlsx",
  "/api/admin/export-results",
  "/api/admin/export-results-xlsx",
  "/api/questions/import/batch",
  "/api/excel/import/batch",
  "/api/chair/package-batch-preview",
  "/api/chair/import-batch",
  "/api/chair/export-result",
  "/api/chair/receipt",
  "/api/admin/register-campaign",
]);
// The campaign and room IDs are dynamic; use exact route shapes, not a broad
// /api prefix that could throttle student answers or heartbeats.
const fileRoutePatterns = [
  /^\/api\/campaigns\/[^/]+\/(?:export\.zip|handoff-key)$/,
  /^\/api\/campaigns\/[^/]+\/rooms\/[^/]+\/pins\.xlsx$/,
  /^\/api\/export\/[^/]+\/[^/]+$/,
];
export function createRequestBudget({
  limit = 240,
  windowMs = 60_000,
  maxClients = 4096,
  clock = Date.now,
} = {}) {
  if (
    !Number.isInteger(limit) ||
    limit < 1 ||
    limit > 10000 ||
    !Number.isInteger(windowMs) ||
    windowMs < 1 ||
    !Number.isInteger(maxClients) ||
    maxClients < 1
  )
    throw Error("Invalid request budget configuration");
  const clients = new Map();
  return (key) => {
    const time = clock();
    let bucket = clients.get(key);
    if (!bucket || time >= bucket.until) {
      if (clients.size >= maxClients) {
        for (const [client, value] of clients)
          if (time >= value.until) clients.delete(client);
      }
      if (!bucket && clients.size >= maxClients)
        return { allowed: false, retryAfter: 1 };
      bucket = { count: 0, until: time + windowMs };
      clients.set(key, bucket);
    }
    if (bucket.count >= limit)
      return {
        allowed: false,
        retryAfter: Math.max(1, Math.ceil((bucket.until - time) / 1000)),
      };
    bucket.count++;
    return { allowed: true, remaining: limit - bucket.count };
  };
}
export function createFileRequestLimiter(options = {}) {
  const consume = createRequestBudget(options);
  return (path, req, res) => {
    if (req.method !== "POST" || !(fileOperations.has(path) || fileRoutePatterns.some(pattern => pattern.test(path)))) return false;
    // Direct LAN/local connection only. Untrusted forwarding headers cannot reset the budget.
    const result = consume(req.socket.remoteAddress || "local");
    if (result.allowed) return false;
    res.writeHead(429, {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      "Retry-After": String(result.retryAfter),
    });
    res.end(
      JSON.stringify({
        error: "Quá nhiều thao tác tệp. Vui lòng chờ một phút rồi thử lại.",
      }),
    );
    return true;
  };
}
