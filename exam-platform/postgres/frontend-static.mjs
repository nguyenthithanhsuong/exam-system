// Serve only the compiled Next export on the same origin as the existing API.
// Never expose the frontend source, environment, server code or private storage.
import { readFileSync, statSync, realpathSync, existsSync } from "node:fs";
import { resolve, relative, sep, extname } from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
const root = fileURLToPath(new URL("../frontend/out/", import.meta.url));
const routes = {
  "khao-thi": new Set(["office"]),
  thi: new Set(["lan", "student"]),
};
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
};
export function exportFile(path, app) {
  if (!["khao-thi", "thi"].includes(app)) return null;
  if (path === "/next" || path === "/next/") return "index.html";
  const match =
    /^\/next\/(office|lan|student)(?:\/(index\.html|index\.txt|__next\.[A-Za-z0-9_.-]+\.txt)?)?$/.exec(
      path,
    );
  if (match && routes[app].has(match[1]))
    return `${match[1]}/${match[2] || "index.html"}`;
  if (
    /^\/next\/_next\/static\/[A-Za-z0-9_./-]+$/.test(path) &&
    !path.split("/").some((p) => p === ".." || p === "." || p.startsWith("."))
  ) {
    const rel = path.slice(6);
    if (Object.hasOwn(types, extname(rel)) && extname(rel) !== ".html")
      return rel;
  }
  return null;
}
export function htmlPolicy(html) {
  // App Router static export embeds script data for hydration. Authorize exactly
  // those inline scripts by their SHA-256 hashes; do not enable inline/eval JS.
  const hashes = new Set();
  for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi))
    if (!/\bsrc\s*=/i.test(m[1]) && m[2])
      hashes.add(
        `'sha256-${createHash("sha256").update(m[2]).digest("base64")}'`,
      );
  return `default-src 'self'; script-src 'self' ${[...hashes].join(" ")}; style-src 'self' 'unsafe-inline'; font-src 'self'; connect-src 'self'; img-src 'self' data: blob:; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'`;
}
const htmlCache = new Map();
export function createFrontendHandler(app, { directory = root } = {}) {
  return (req, res) => {
    const raw = String(req.url || "").split("?")[0];
    if (
      (raw === "/next" || raw.startsWith("/next/")) &&
      (/%|\\/.test(raw) || raw.split("/").some((p) => p === "." || p === ".."))
    ) {
      res.writeHead(404, { "Cache-Control": "no-store" });
      res.end();
      return true;
    }
    const path = new URL(req.url, "http://localhost").pathname;
    if (path !== "/next" && !path.startsWith("/next/")) return false;
    if (!["GET", "HEAD"].includes(req.method)) {
      res.writeHead(405, { Allow: "GET, HEAD" });
      res.end();
      return true;
    }
    // Retire the stale single-room Admin candidate, including previously built exports.
    if (app === "thi" && /^\/next\/lan(?:\/|\/index\.html)?$/.test(path)) {
      res.writeHead(308, { Location: "/admin", "Cache-Control": "no-store" });
      res.end();
      return true;
    }
    if (path === "/next" || /^\/next\/(office|lan|student)$/.test(path)) {
      if (exportFile(path, app)) {
        res.writeHead(308, {
          Location: path + "/",
          "Cache-Control": "no-store",
        });
        res.end();
        return true;
      }
    }
    const file = exportFile(path, app);
    const sendError = (status, message) => {
      res.writeHead(status, {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      });
      res.end(
        req.method === "HEAD" ? undefined : JSON.stringify({ error: message }),
      );
      return true;
    };
    if (!file) return sendError(404, "Không tìm thấy giao diện");
    if (!existsSync(directory))
      return sendError(
        503,
        "Chưa build frontend. Chạy npm --prefix frontend run build.",
      );
    let actual, info;
    try {
      const base = realpathSync(directory);
      actual = realpathSync(resolve(base, file));
      const rel = relative(base, actual);
      if (
        rel === ".." ||
        rel.startsWith(".." + sep) ||
        resolve(base, rel) !== actual ||
        !rel
      )
        return sendError(404, "Không tìm thấy tệp");
      info = statSync(actual);
      if (!info.isFile()) return sendError(404, "Không tìm thấy tệp");
    } catch {
      return sendError(404, "Không tìm thấy tệp");
    }
    const suffix = extname(actual),
      mime = types[suffix];
    if (!mime) return sendError(404, "Không tìm thấy tệp");
    let bytes, policy;
    try {
      if (suffix === ".html") {
        let cached = htmlCache.get(actual);
        if (
          !cached ||
          cached.mtime !== info.mtimeMs ||
          cached.size !== info.size
        ) {
          bytes = readFileSync(actual);
          cached = {
            bytes,
            policy: htmlPolicy(bytes.toString("utf8")),
            mtime: info.mtimeMs,
            size: info.size,
          };
          htmlCache.set(actual, cached);
        }
        ({ bytes, policy } = cached);
      } else bytes = readFileSync(actual);
    } catch {
      return sendError(500, "Không đọc được frontend");
    }
    res.writeHead(200, {
      "Content-Type": mime,
      "Content-Length": bytes.length,
      "Cache-Control": path.startsWith("/next/_next/static/")
        ? "public, max-age=31536000, immutable"
        : "no-store",
      "X-Content-Type-Options": "nosniff",
      ...(policy ? { "Content-Security-Policy": policy } : {}),
    });
    res.end(req.method === "HEAD" ? undefined : bytes);
    return true;
  };
}
