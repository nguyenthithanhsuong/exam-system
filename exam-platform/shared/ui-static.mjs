import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ui = fileURLToPath(new URL("../ui/", import.meta.url));
const sharedFiles = new Map([
  ["/ui/design-system.css", ["design-system.css", "text/css; charset=utf-8"]],
  ["/ui/tokens.css", ["tokens.css", "text/css; charset=utf-8"]],
  ["/ui/components.css", ["components.css", "text/css; charset=utf-8"]],
  ["/ui/components.js", ["components.js", "text/javascript; charset=utf-8"]],
  [
    "/ui/question-tree.js",
    ["question-tree.js", "text/javascript; charset=utf-8"],
  ],
  ["/ui/local-date.js", ["local-date.js", "text/javascript; charset=utf-8"]],
  [
    "/ui/question-policy.js",
    ["question-policy.js", "text/javascript; charset=utf-8"],
  ],
  ["/ui/page-routes.js", ["page-routes.js", "text/javascript; charset=utf-8"]],
  ["/ui/assets/uhs-emblem.png", ["assets/uhs-emblem.png", "image/png"]],
  ["/ui/assets/uhs-wordmark.png", ["assets/uhs-wordmark.png", "image/png"]],
  [
    "/ui/assets/InterVariable.woff2",
    ["assets/InterVariable.woff2", "font/woff2"],
  ],
]);
export const uiPolicy =
  "default-src 'self'; script-src 'self'; style-src 'self'; font-src 'self'; connect-src 'self'; img-src 'self' data: blob:; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; frame-src 'self' blob:";

// Explicit public files only. Never expose the application/server/data directory.
export function serveUiAsset(path, req, res) {
  const entry = sharedFiles.get(path);
  if (!entry) return false;
  if (!["GET", "HEAD"].includes(req.method)) {
    res.writeHead(405, { Allow: "GET, HEAD" });
    res.end();
    return true;
  }
  const bytes = readFileSync(join(ui, entry[0]));
  res.writeHead(200, {
    "Content-Type": entry[1],
    "Content-Length": bytes.length,
    "Cache-Control": "no-cache",
    "Content-Security-Policy": uiPolicy,
    "X-Content-Type-Options": "nosniff",
  });
  res.end(req.method === "HEAD" ? undefined : bytes);
  return true;
}
