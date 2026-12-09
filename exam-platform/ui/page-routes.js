// URL contract for the original UI. No page grants API permissions.
const views = Object.freeze({
  "khao-thi": Object.freeze([
    "dashboard",
    "subjects",
    "questions",
    "matrices",
    "campaigns",
    "papers",
    "rooms",
    "handoff",
    "results",
    "incidents",
    "help",
  ]),
  thi: Object.freeze([
    "admin",
    "monitor",
    "incident-actions",
    "incidents",
    "timeline",
    "results",
    "help",
    "student",
    "exam",
  ]),
});

const roomSlug = (value) =>
  String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/gi, "d")
    .toUpperCase()
    .replace(/[^A-Z0-9-]/g, "");

// LAN URLs identify the scope before authentication. API authorization still
// binds the resulting session to the campaign or room in PostgreSQL.
export function lanRouteForPath(path) {
  if (typeof path !== "string" || !path.startsWith("/") || path.includes("%"))
    return null;
  if (path === "/" || path === "") return { view: "lobby", roomCode: null };
  if (path === "/login") return { view: "global-login", roomCode: null };
  if (path === "/admin") return { view: "system-admin", roomCode: null };
  if (path === "/chutich") return { view: "chair", roomCode: null };
  const match = /^\/([A-Za-z0-9-]+)(?:\/(giamthi|sinhvien))?\/?$/.exec(path);
  if (!match) return null;
  const roomCode = roomSlug(match[1]);
  if (!roomCode) return null;
  return {
    view:
      match[2] === "giamthi"
        ? "proctor-login"
        : match[2] === "sinhvien"
          ? "student-login"
          : "room-login",
    roomCode,
  };
}

export function pathForLanRole(role, roomCode = "") {
  const normalized = String(role || "").toUpperCase();
  if (normalized === "ADMIN") return "/admin";
  if (normalized === "CHAIR") return "/chutich";
  const slug = roomSlug(roomCode);
  if (!slug) return "/";
  if (normalized === "PROCTOR") return `/${slug.toLowerCase()}/giamthi`;
  if (normalized === "STUDENT") return `/${slug.toLowerCase()}/sinhvien`;
  return `/${slug.toLowerCase()}`;
}
export function viewForPath(app, path) {
  if (!Object.hasOwn(views, app) || typeof path !== "string") return null;
  const view = path.replace(/^\/([a-z-]+)\/?$/, "$1");
  if (app === "khao-thi" && view === "subject" && path.startsWith("/"))
    return "subjects";
  return path.startsWith("/") && views[app].includes(view) ? view : null;
}
export function pathForView(app, view) {
  return Object.hasOwn(views, app) && views[app].includes(view)
    ? `/${view}`
    : null;
}
export function syncPagePath(
  app,
  view,
  mode = "push",
  location = globalThis.location,
  history = globalThis.history,
) {
  const path = pathForView(app, view);
  if (!path || location.pathname === path) return;
  const replace = mode === "replace" || !viewForPath(app, location.pathname);
  history[replace ? "replaceState" : "pushState"](null, "", path);
}
export function lanViewForRole(requested, role, hasQuestions = false) {
  if (["admin", "chair", "proctor"].includes(role))
    return [
      "admin",
      "monitor",
      "incident-actions",
      "incidents",
      "timeline",
      "help",
    ].includes(requested)
      ? requested
      : "admin";
  if (role === "student")
    return requested === "exam" && hasQuestions ? "exam" : "student";
  return null;
}
