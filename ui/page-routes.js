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
    "admin-devices",
    "admin-notices",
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
function isPortalPath(app, path) {
  if (typeof path !== "string") return false;
  if (app === "khao-thi") return /^\/office(?:\/|$)/.test(path);
  if (app === "thi")
    return path === "/" || /^\/(?:lan|admin|chair|proctor|student)(?:\/|$)/.test(path);
  return false;
}
// The React shell is one hydrated document per portal. Encode the old
// logical routes in its query so reload/back/forward keep the correct page.
export function portalPath(app, location = globalThis.location) {
  const path = location.pathname;
  if (!isPortalPath(app, path)) return path;
  const params = new URLSearchParams(location.search || "");
  if (app === "khao-thi") {
    const view = params.get("view");
    return pathForView(app, view) || "/";
  }
  const route = params.get("route");
  if (route && (lanRouteForPath(route) || viewForPath("thi", route))) return route;
  if (/^\/admin\/?$/.test(path)) return "/admin";
  if (/^\/chair\/?$/.test(path)) return "/chutich";
  const room = params.get("room") || "";
  if (/^[a-zA-Z0-9-]{1,32}$/.test(room)) {
    if (/^\/student\/?$/.test(path)) return pathForLanRole("STUDENT", room);
    if (/^\/proctor\/?$/.test(path)) return pathForLanRole("PROCTOR", room);
  }
  return "/";
}
export function writePortalPath(app, logicalPath, mode = "push", location = globalThis.location, history = globalThis.history) {
  let target = logicalPath;
  if (isPortalPath(app, location.pathname)) {
    // Retain the exact physical Next page to avoid remounting the workflow.
    const query = new URLSearchParams();
    if (app === "khao-thi") {
      const view = viewForPath(app, logicalPath);
      if (view) query.set("view", view);
    } else if (location.pathname !== "/" || logicalPath !== "/") {
      query.set("route", logicalPath);
    }
    const qs = query.toString();
    target = qs ? location.pathname + "?" + qs : location.pathname;
  } else if (new URLSearchParams(location.search || "").get("legacy") === "1") {
    target += "?legacy=1";
  }
  if (target !== location.pathname + (location.search || ""))
    history[mode === "replace" ? "replaceState" : "pushState"](null, "", target);
}
// Map old document entry URLs to React. Never route API, docs or assets.
export function reactEntryForPath(app, path, roomCodes = "M1,M2,M3,M4,M5") {
  if (app === "khao-thi") {
    if (path === "/" || path === "/index.html") return "/office/";
    const view = viewForPath(app, path);
    return view ? "/office/?view=" + encodeURIComponent(view) : null;
  }
  if (app !== "thi") return null;
  if (path === "/index.html") return "/";
  if (path === "/" || /^\/(lan|student|admin|chair|proctor)(?:\/|$)/.test(path))
    return null;
  const canonical = path.replace(/\/$/, "");
  if (["/chutich", "/login"].includes(canonical))
    return "/?route=" + encodeURIComponent(canonical);
  if (viewForPath("thi", canonical)) return "/";
  const route = lanRouteForPath(canonical);
  const allowed = String(roomCodes).toUpperCase().split(",").map(s => s.trim());
  if (route?.roomCode && (allowed.includes(route.roomCode) ||
      ["proctor-login", "student-login"].includes(route.view)))
    return "/?route=" + encodeURIComponent(canonical);
  return null;
}
export function syncPagePath(
  app,
  view,
  mode = "push",
  location = globalThis.location,
  history = globalThis.history,
) {
  const path = pathForView(app, view);
  const current = portalPath(app, location);
  if (!path || current === path) return;
  const replace = mode === "replace" || !viewForPath(app, current);
  writePortalPath(app, path, replace ? "replace" : "push", location, history);
}
export function lanViewForRole(requested, role, hasQuestions = false) {
  if (role === "admin")
    return ["admin", "admin-devices", "admin-notices"].includes(requested)
      ? requested
      : "admin";
  if (["chair", "proctor"].includes(role))
    return [
      "monitor",
      "incident-actions",
      "incidents",
      "help",
      ...(role === "chair" ? ["timeline"] : []),
    ].includes(requested)
      ? requested
      : "monitor";
  if (role === "student")
    return requested === "exam" && hasQuestions ? "exam" : "student";
  return null;
}

export function verifiedLanActor(prior, me) {
  const role = String(me?.role || "").toUpperCase();
  if (
    !["ADMIN", "CHAIR", "PROCTOR", "STUDENT"].includes(role) ||
    role !== String(prior?.role || "").toUpperCase() ||
    !me?.code ||
    me.code !== prior.code
  ) {
    throw Object.assign(Error("Phiên đăng nhập không khớp"), { status: 401 });
  }
  return { ...prior, role, code: me.code, name: me.name || prior.name };
}
export function lanRoleBadge(role) {
  return (
    {
      ADMIN: "Admin",
      CHAIR: "Chủ tịch",
      PROCTOR: "Giám thị",
      STUDENT: "Sinh viên",
    }[String(role || "").toUpperCase()] || ""
  );
}
