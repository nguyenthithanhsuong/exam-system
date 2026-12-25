// Loopback-only development gateway. Keep UI, API, legacy, Socket.IO and
// Next Fast Refresh on one browser origin; never use this for production.
import http from "node:http";
import { statSync } from "node:fs";
import { resolve } from "node:path";
import { reactEntryForPath } from "../ui/page-routes.js";

const roleRoutes = {
  "khao-thi": new Set(["office"]),
  thi: new Set(["admin", "chair", "proctor", "student", "lan"]),
};
export function liveRoute(app, url, method = "GET") {
  const u = new URL(url, "http://localhost");
  const path = u.pathname;
  // A stale HTML document must never execute the retired workflow script.
  if (path === "/app.js") return { denied: true };
  if (path === "/next" || path.startsWith("/next/")) {
    if (!["GET", "HEAD"].includes(method)) return { denied: true };
    if (app === "khao-thi" && /^\/next\/?(?:office\/?)?$/.test(path))
      return { redirect: "/office/" + u.search };
    if (app === "thi" && /^\/next\/?$/.test(path))
      return { redirect: "/" + u.search };
    const nextRole = /^\/next\/(admin|chair|proctor|student|lan)\/?$/.exec(path)?.[1];
    if (app === "thi" && nextRole) return { redirect: `/${nextRole}/` + u.search };
    return { denied: true };
  }
  if (["GET", "HEAD"].includes(method)) {
    const entry = reactEntryForPath(app, path, process.env.LAN_ROOM_CODES);
    if (entry) return { redirect: entry };
  }
  if (app === "khao-thi" && path === "/") return { redirect: "/office/" };
  if (path.startsWith("/_next/") || path.startsWith("/__nextjs")) return { target: "next" };
  if (app === "thi" && path === "/") return { target: "next" };
  const role = /^\/(office|admin|chair|proctor|student|lan)(?:\/|$)/.exec(path)?.[1];
  if (role) {
    if (!roleRoutes[app].has(role)) return { denied: true };
    return { target: "next" };
  }
  return { target: "backend" };
}
// Next watches TSX itself; the shared original CSS/JS is served by the
// backend, so expose a loopback-only revision for automatic document reload.
export function liveAssetRevision(app, root = resolve(import.meta.dirname, "..")) {
  const files = [
    "frontend/runtime/" + (app === "khao-thi" ? "office" : "lan") + "-controller.js", app + "/public/styles.css", app + "/public/icons.svg",
    "ui/design-system.css", "ui/tokens.css", "ui/components.css",
    "ui/components.js", "ui/page-routes.js", "ui/question-tree.js",
    "ui/question-policy.js", "ui/local-date.js",
  ];
  return files.map(file => {
    try { const {mtimeMs,size} = statSync(resolve(root,file)); return mtimeMs+":"+size; }
    catch { return "missing"; }
  }).join("|");
}
export function createLiveGateway({ app, backendPort, nextPort }) {
  const upstreamPort = (req) => liveRoute(app, req.url, req.method).target === "next" ? nextPort : backendPort;
  const requestOptions = (req) => ({
    hostname: "127.0.0.1", port: upstreamPort(req), method: req.method,
    path: req.url, headers: { ...req.headers },
  });
  const server = http.createServer((req, res) => {
    if (req.method === "GET" && req.url === "/__exam_live_revision") {
      res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" }).end(liveAssetRevision(app));
      return;
    }
    let route;
    try { route = liveRoute(app, req.url, req.method); } catch { res.writeHead(400).end(); return; }
    if (route.redirect) { res.writeHead(302, { Location: route.redirect, "Cache-Control": "no-store", "X-Exam-Frontend": "react-next-live" }).end(); return; }
    if (route.denied) { res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", "X-Exam-Frontend": "react-next-live" }).end("Không tìm thấy giao diện"); return; }
    const upstream = http.request(requestOptions(req), (reply) => {
      res.writeHead(reply.statusCode, { ...reply.headers, ...(route.target === "next" ? { "X-Exam-Frontend": "react-next-live" } : {}) });
      reply.pipe(res);
    });
    upstream.on("error", () => {
      if (!res.headersSent) res.writeHead(502, { "Content-Type": "text/plain; charset=utf-8" }).end("Development server đang khởi động hoặc đã dừng.");
      else res.destroy();
    });
    req.on("aborted", () => upstream.destroy());
    res.on("close", () => { if (!res.writableFinished) upstream.destroy(); });
    req.pipe(upstream);
  });
  const upgraded = new Set();
  server.on("upgrade", (req, socket, head) => {
    let route;
    try { route = liveRoute(app, req.url, req.method); } catch { socket.destroy(); return; }
    if (!route.target) { socket.destroy(); return; }
    const proxy = http.request(requestOptions(req));
    socket.on("error", () => proxy.destroy());
    proxy.on("error", () => socket.destroy());
    proxy.on("response", (res) => { res.resume(); socket.destroy(); });
    proxy.on("upgrade", (reply, remote, upstreamHead) => {
      upgraded.add(socket); upgraded.add(remote);
      const status = "HTTP/1.1 " + reply.statusCode + " " + reply.statusMessage + "\r\n";
      let headers = "";
      for (let i = 0; i < reply.rawHeaders.length; i += 2)
        headers += reply.rawHeaders[i] + ": " + reply.rawHeaders[i+1] + "\r\n";
      socket.write(status + headers + "\r\n");
      if (upstreamHead.length) socket.write(upstreamHead);
      if (head.length) remote.write(head);
      socket.pipe(remote); remote.pipe(socket);
      socket.on("error", () => remote.destroy());
      remote.on("error", () => socket.destroy());
      socket.on("close", () => { upgraded.delete(socket); remote.destroy(); });
      remote.on("close", () => { upgraded.delete(remote); socket.destroy(); });
    });
    proxy.end();
  });
  server.on("close", () => { for (const socket of upgraded) socket.destroy(); });
  server.closeLiveConnections = () => { for (const socket of upgraded) socket.destroy(); server.closeAllConnections(); };
  return server;
}
