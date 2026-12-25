// Serve only the compiled Next export on the same origin as the existing API.
// Never expose the frontend source, environment, server code or private storage.
import { readFileSync, statSync, realpathSync, existsSync } from "node:fs";
import { resolve, relative, sep, extname } from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { reactEntryForPath } from "../ui/page-routes.js";
const root = fileURLToPath(new URL("../frontend/out/", import.meta.url));
const routes = {
  "khao-thi": new Set(["office"]),
  thi: new Set(["lan", "student", "admin", "chair", "proctor"]),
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
  if (app === "thi") {
    if (path === "/") return "index.html";
    const rootMatch = /^\/(index\.html|index\.txt|__next\.[A-Za-z0-9_.-]+\.txt)$/.exec(path);
    if (rootMatch) return rootMatch[1];
  }
  const match =
    /^\/(office|lan|student|admin|chair|proctor)(?:\/(index\.html|index\.txt|__next\.[A-Za-z0-9_.-]+\.txt)?)?$/.exec(
      path,
    );
  if (match && routes[app].has(match[1]))
    return `${match[1]}/${match[2] || "index.html"}`;
  if (
    /^\/_next\/static\/[A-Za-z0-9_./-]+$/.test(path) &&
    !path.split("/").some((p) => p === ".." || p === "." || p.startsWith("."))
  ) {
    const rel = path.slice(1);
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
  return `default-src 'self'; script-src 'self' ${[...hashes].join(" ")}; style-src 'self' 'unsafe-inline'; font-src 'self'; connect-src 'self'; img-src 'self' data: blob:; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; frame-src 'self' blob:; form-action 'self'`;
}
const htmlCache = new Map();
const isParityBuild = html => /<meta\b[^>]*name="exam-react-parity"[^>]*content="3"/.test(html);
export function createFrontendHandler(app, { directory = root, preferNext = true } = {}) {
  return (req, res) => {
    const raw = String(req.url || "").split("?")[0];
    if (
      (raw.startsWith("/_next/") || /^\/(office|lan|student|admin|chair|proctor|next)(?:\/|$)/.test(raw)) &&
      (/%|\\/.test(raw) || raw.split("/").some((p) => p === "." || p === ".."))
    ) {
      res.writeHead(404, { "Cache-Control": "no-store" });
      res.end();
      return true;
    }
    const parsed = new URL(req.url, "http://localhost");
    const path = parsed.pathname;
    // Never allow a leftover public/app.js to reach a legacy static handler.
    if (path === "/app.js") {
      res.writeHead(404, { "Cache-Control": "no-store", "X-Exam-Frontend": "react-next-export" });
      res.end();
      return true;
    }
    const ensureParityBuild = () => {
      const target = app === "khao-thi" ? "office/index.html" : "index.html";
      try {
        const html = readFileSync(resolve(directory, target), "utf8");
        if (isParityBuild(html)) return true;
      } catch { /* Report required build rather than serving an obsolete page. */ }
      res.writeHead(503, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
      res.end(req.method === "HEAD" ? undefined : JSON.stringify({ error: "Frontend chưa build. Chạy npm run dev hoặc npm run build:all." }));
      return false;
    };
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
    // Redirect legacy /next/... links to the new root origin paths while keeping role isolation.
    if (path === "/next" || path.startsWith("/next/")) {
      if (!["GET", "HEAD"].includes(req.method)) {
        res.writeHead(405, { Allow: "GET, HEAD" });
        res.end();
        return true;
      }
      let target = null;
      if (app === "khao-thi" && /^\/next\/?(?:office\/?)?$/.test(path))
        target = "/office/" + parsed.search;
      else if (app === "thi" && /^\/next\/?$/.test(path))
        target = "/" + parsed.search;
      else if (app === "thi") {
        const nextRole = /^\/next\/(lan|student|admin|chair|proctor)\/?$/.exec(path);
        if (nextRole) target = `/${nextRole[1]}/${parsed.search}`;
      }
      if (!target) return sendError(404, "Không tìm thấy giao diện");
      if (ensureParityBuild()) {
        res.writeHead(308, { Location: target, "Cache-Control": "no-store", "X-Exam-Frontend": "react-next-export" });
        res.end();
      }
      return true;
    }
    // React is the only frontend. Reject missing or older builds.
    if (preferNext && ["GET", "HEAD"].includes(req.method)) {
      const entry = reactEntryForPath(app, path, process.env.LAN_ROOM_CODES);
      if (entry) {
        if (ensureParityBuild()) {
          res.writeHead(302, { Location: entry, "Cache-Control": "no-store", "X-Exam-Frontend": "react-next-export" });
          res.end();
        }
        return true;
      }
    }
    const isFrontendRoute =
      path.startsWith("/_next/") ||
      /^\/(office|lan|student|admin|chair|proctor)(?:\/|$)/.test(path) ||
      (app === "thi" && preferNext && (path === "/" || /^\/(index\.txt|__next\.[A-Za-z0-9_.-]+\.txt)$/.test(path)));
    if (!isFrontendRoute) return false;
    if (!["GET", "HEAD"].includes(req.method)) {
      res.writeHead(405, { Allow: "GET, HEAD" });
      res.end();
      return true;
    }
    if (/^\/(office|lan|student|admin|chair|proctor)$/.test(path)) {
      if (exportFile(path, app)) {
        res.writeHead(308, {
          Location: path + "/" + parsed.search,
          "Cache-Control": "no-store",
        });
        res.end();
        return true;
      }
    }
    const file = exportFile(path, app);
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
          if (!isParityBuild(bytes.toString("utf8")))
            return sendError(503, "Bản frontend cũ chưa được thay thế. Dùng npm run dev hoặc npm run build:all.");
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
      "Cache-Control": path.startsWith("/_next/static/")
        ? "public, max-age=31536000, immutable"
        : "no-store",
      "X-Content-Type-Options": "nosniff",
      "X-Exam-Frontend": "react-next-export",
      ...(policy ? { "Content-Security-Policy": policy } : {}),
    });
    res.end(req.method === "HEAD" ? undefined : bytes);
    return true;
  };
}
