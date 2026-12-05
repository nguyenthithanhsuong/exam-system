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
  if (role === "admin")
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
