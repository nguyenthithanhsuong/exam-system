import { spawn, execFile } from "node:child_process";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { createServer, connect } from "node:net";
import { emitKeypressEvents } from "node:readline";
import { format } from "node:util";
import { createLiveGateway } from "./live-gateway.mjs";

const root = resolve(import.meta.dirname, "..");
const node = process.execPath;
const appConfigs = [
  { app: "khao-thi", tab: "Khao thi", gatewayPort: 3000, backendPort: 3200, portEnv: "KHAO_THI_PORT" },
  { app: "thi", tab: "Thi LAN", gatewayPort: 3001, backendPort: 3201, portEnv: "THI_PORT" },
];
const nextPort = 3100;
const nextBin = resolve(root, "frontend/node_modules/next/dist/bin/next");
const args = process.argv.slice(2);
const mode = args.includes("--all") ? "all" : args.includes("--studio") ? "studio" : "dev";
if (args.some(a => !["--all", "--studio", "--single-terminal", "--plan"].includes(a)) ||
    (args.includes("--all") && args.includes("--studio"))) throw Error("Invalid launcher options");
const withApps = mode !== "studio", withStudios = mode !== "dev";
const tui = Boolean(process.stdin.isTTY && process.stdout.isTTY) &&
  process.env.EXAM_DEV_TABS !== "0" && !args.includes("--single-terminal");
const studios = [
  { app: "khao-thi", tab: "Studio KT", port: 5555, title: "Prisma Studio - Khao thi" },
  { app: "thi", tab: "Studio LAN", port: 5556, title: "Prisma Studio - Thi LAN" },
];
const planned = [
  ...(withApps ? appConfigs.map(c => ({ name: c.app, port: c.gatewayPort })) : []),
  ...(withStudios ? studios.map(c => ({ name: "studio:" + c.app, port: c.port })) : []),
];
if (args.includes("--plan")) {
  console.log(JSON.stringify({ mode, services: planned, next: withApps ? nextPort : null, tabs: tui }, null, 2));
  process.exit(0);
}

function makeService(def) {
  return { options: {}, ...def, process: null, state: "waiting", exit: null, logs: [], partial: ["", ""], check: "checking", restarting: false };
}
const services = [];
if (withApps) {
  for (const c of appConfigs) services.push(makeService({
    tab: c.tab, port: c.backendPort, url: "http://localhost:" + c.gatewayPort + "/",
    args: [resolve(root, "postgres/launch.mjs"), c.app],
    options: { env: { ...process.env, [c.portEnv]: String(c.backendPort), EXAM_WEB_HOST: "127.0.0.1", EXAM_LIVE_DEV: "1", THI_TLS_CERT: "", THI_TLS_KEY: "" } },
  }));
  services.push(makeService({
    tab: "Next", port: nextPort, url: "http://127.0.0.1:" + nextPort,
    args: [nextBin, "dev", "--hostname", "127.0.0.1", "--port", String(nextPort)],
    options: { cwd: resolve(root, "frontend"), env: { ...process.env, EXAM_LIVE_DEV: "1" } },
  }));
}
if (withStudios) for (const c of studios) services.push(makeService({
  tab: c.tab, port: c.port, url: "http://localhost:" + c.port,
  args: [process.env.npm_execpath, "--prefix", "postgres", "run", "studio:" + c.app],
}));
const launcher = makeService({ tab: "Launcher", virtual: true });
services.push(launcher);

const gateways = [];
let active = 0, stopping = false, uiStarted = false, statusBusy = false;
let renderTimer = null, checkTimer = null;

const strip = s => s.replace(/\x1b\][^\x07]*\x07/g, "").replace(/\x1b\[[0-?]*[ -/]*[@-~]/g, "").replace(/\r/g, "");
function trimLine(s, n) {
  const chars = [...strip(String(s))];
  return chars.length > n ? chars.slice(0, Math.max(0, n - 1)).join("") + "…" : chars.join("");
}
function append(s, raw) {
  if (!uiStarted) return console.log("[" + s.tab + "] " + raw);
  for (const line of String(raw).split("\n")) {
    s.logs.push(strip(line));
    if (s.logs.length > 500) s.logs.shift();
  }
  scheduleRender();
}
function connectOutput(s, stream, index) {
  stream?.on("data", b => {
    s.partial[index] += b.toString("utf8").replace(/\r\n?/g, "\n");
    const lines = s.partial[index].split("\n");
    s.partial[index] = lines.pop();
    for (const line of lines) if (line.trim()) append(s, line);
  });
  stream?.on("end", () => {
    if (s.partial[index].trim()) append(s, s.partial[index]);
    s.partial[index] = "";
  });
}

function launch(s) {
  if (stopping || s.virtual || (s.process && s.exit === null)) return;
  s.exit = null;
  s.state = "STARTING";
  const child = spawn(node, s.args, {
    cwd: root,
    stdio: tui ? ["ignore", "pipe", "pipe"] : "inherit",
    windowsHide: tui,
    detached: tui && process.platform !== "win32",
    ...s.options,
  });
  s.process = child;
  if (tui) {
    connectOutput(s, child.stdout, 0);
    connectOutput(s, child.stderr, 1);
    append(s, "Starting " + s.tab + " on port " + s.port + " (PID " + (child.pid || "pending") + ")");
  }
  child.on("error", err => {
    s.state = "ERROR";
    s.exit = 1;
    append(s, "Launch failed: " + err.message);
    if (!tui) shutdown(1);
  });
  child.on("exit", (code, signal) => {
    s.exit = code ?? 1;
    s.state = stopping ? "STOPPED" : "EXIT " + (code ?? signal);
    if (stopping) return;
    append(s, "Process exited (" + (code ?? signal) + ")." + (tui ? " Press R to restart." : ""));
    if (!tui) shutdown(code || 1);
  });
}
function killTree(child) {
  if (!child?.pid) return;
  if (process.platform === "win32") {
    execFile("taskkill", ["/PID", String(child.pid), "/T", "/F"], { windowsHide: true }, err => { if (err) child.kill(); });
  } else if (tui) {
    try { process.kill(-child.pid, "SIGTERM"); } catch {}
  } else child.kill("SIGTERM");
}
function stopService(s) {
  if (s.process && s.exit === null) {
    s.state = "STOPPING";
    append(s, "Stop requested.");
    killTree(s.process);
  }
}
async function restartService(s) {
  if (s.virtual || s.restarting) return;
  s.restarting = true;
  try {
    if (s.process && s.exit === null) {
      const exited = new Promise(done => s.process.once("exit", done));
      stopService(s);
      await exited;
    }
    for (let attempt = 0; ; attempt++) {
      try { await checkPort(s.port); break; }
      catch (err) {
        if (attempt >= 20) throw err;
        await new Promise(done => setTimeout(done, 250));
      }
    }
    launch(s);
  } catch (err) {
    s.state = "ERROR";
    append(s, err.message);
  } finally {
    s.restarting = false;
  }
}
function shutdown(code = 0, reason = "") {
  if (stopping) return;
  stopping = true;
  clearTimeout(renderTimer);
  clearInterval(checkTimer);
  restoreTerminal();
  if (reason) process.stderr.write(reason + "\n");
  for (const gateway of gateways) { gateway.closeLiveConnections(); gateway.close(); }
  const running = services.filter(s => s.process && s.exit === null);
  for (const s of running) killTree(s.process);
  process.exitCode = code;
  if (!tui) return;
  const done = () => process.exit(code);
  Promise.all(running.map(s => new Promise(r => s.process.once("exit", r)))).then(done);
  setTimeout(() => {
    if (process.platform !== "win32")
      for (const s of running) if (s.exit === null) try { process.kill(-s.process.pid, "SIGKILL"); } catch {}
    done();
  }, 2500);
}

function restoreTerminal() {
  if (!uiStarted) return;
  uiStarted = false;
  process.stdin.removeAllListeners("keypress");
  process.stdin.setRawMode(false);
  process.stdin.pause();
  process.stdout.write("\x1b[?25h\x1b[0m\x1b[2J\x1b[H");
}
function scheduleRender() {
  if (stopping || !uiStarted || renderTimer) return;
  renderTimer = setTimeout(() => { renderTimer = null; render(); }, 100);
  renderTimer.unref();
}
function colorState(s) {
  return s.state === "RUNNING" ? "\x1b[32m" : s.state === "STARTING" ? "\x1b[33m" : "\x1b[31m";
}
function render() {
  if (stopping || !uiStarted) return;
  const w = Math.max(40, process.stdout.columns || 100), h = Math.max(16, process.stdout.rows || 30);
  const rule = "─".repeat(Math.min(w - 1, 120));
  const compact = services.reduce((n, s) => n + s.tab.length + 6, 0) > w;
  const s = services[active];
  const seq = [
    "\x1b[H\x1b[2J\x1b[1;36m EXAM SYSTEM / DEV LIVE \x1b[0m   " + new Date().toLocaleTimeString("vi-VN", { hour12: false }),
    " " + services.map((t, i) =>
      i === active ? "\x1b[7m " + (i + 1) + " " + t.tab + " \x1b[0m" : " " + (i + 1) + (compact ? " " : " " + t.tab + " ")).join("  "),
    rule,
    s.virtual
      ? " \x1b[36m● LAUNCHER\x1b[0m    mode: " + mode
      : " " + colorState(s) + "● " + s.state + "\x1b[0m    " + s.url + "    " + (s.process?.pid ? "PID " + s.process.pid : ""),
    " " + trimLine((s.virtual ? "" : "Port " + s.port + ": " + s.check + " | ") + "Last lines: " + s.logs.length + " / 500", w - 3),
    rule,
  ];
  for (const line of s.logs.slice(-(h - 8))) seq.push(" " + trimLine(line, w - 3));
  while (seq.length < h - 2) seq.push("");
  seq.push(rule);
  seq.push(trimLine(" 1-" + services.length + " / Tab / ← →: switch   R: restart   X: stop   S: refresh   Q / Ctrl+C: quit", w - 1));
  process.stdout.write(seq.slice(0, h).join("\n") + "\x1b[J");
}
function portOpen(port) {
  return new Promise(done => {
    // "localhost" also covers services that listen on ::1 only.
    const socket = connect({ host: "localhost", port });
    const finish = ok => { socket.destroy(); done(ok); };
    socket.setTimeout(1500, () => finish(false));
    socket.once("connect", () => finish(true));
    socket.once("error", () => finish(false));
  });
}
async function refreshStatus() {
  if (statusBusy) return;
  statusBusy = true;
  try {
    await Promise.all(services.filter(s => !s.virtual).map(async s => {
      const open = await portOpen(s.port);
      s.check = open ? "open" : "closed";
      if (open && s.exit === null && s.state === "STARTING") s.state = "RUNNING";
    }));
  } finally {
    statusBusy = false;
    scheduleRender();
  }
}
function startUi() {
  uiStarted = true;
  // Keep launcher/gateway messages from breaking the screen.
  for (const method of ["log", "info", "warn", "error"]) {
    const original = console[method].bind(console);
    console[method] = (...values) => uiStarted ? append(launcher, format(...values)) : original(...values);
  }
  emitKeypressEvents(process.stdin);
  process.stdin.setRawMode(true);
  process.stdin.resume();
  process.stdout.write("\x1b[?25l");
  process.stdin.on("keypress", (str, key) => {
    const ch = str?.toLowerCase();
    if ((key?.ctrl && key?.name === "c") || ch === "q") return shutdown();
    const n = services.length;
    if (key?.name === "tab" || key?.name === "right") active = (active + 1) % n;
    else if (key?.name === "left") active = (active + n - 1) % n;
    else if (/^[1-9]$/.test(str || "") && Number(str) <= n) active = Number(str) - 1;
    else if (ch === "s") return void refreshStatus();
    else if (ch === "x") return stopService(services[active]);
    else if (ch === "r") return void restartService(services[active]);
    else return;
    render();
  });
  process.stdout.on("resize", scheduleRender);
  process.on("exit", restoreTerminal);
  checkTimer = setInterval(() => { render(); void refreshStatus(); }, 3000);
  render();
}

/* ---------- Startup ---------- */
function checkPort(port) {
  return new Promise((done, reject) => {
    const server = createServer();
    server.once("error", () => reject(Error("Port " + port + " is occupied. Stop the old app (not the DB) first.")));
    server.listen(port, "127.0.0.1", () => server.close(done));
  });
}
function runDocker() {
  return new Promise((done, reject) => {
    const child = spawn("docker", ["compose", "up", "-d", "--wait", "office-db", "lan-db"], { cwd: root, stdio: "inherit" });
    child.on("error", reject);
    child.on("exit", code => code === 0 ? done() : reject(Error("Docker database startup failed: " + code)));
  });
}
process.on("SIGINT", () => shutdown());
process.on("SIGTERM", () => shutdown());
try {
  if (withApps && (!existsSync(nextBin) || !existsSync(resolve(root, "postgres/node_modules/tsx")))) throw Error("Run npm --prefix frontend ci and npm --prefix postgres ci first.");
  if (withApps) for (const file of ["frontend/components/parity/OfficePortal.tsx", "frontend/components/parity/LanPortal.tsx", "frontend/runtime/office-controller.js", "frontend/runtime/lan-controller.js"]) {
    if (!existsSync(resolve(root, file))) throw Error("React patch missing: " + file + ". Extract the full cumulative changes-only ZIP into this project root.");
  }
  for (const { app } of appConfigs) {
    if (!existsSync(resolve(root, app, ".env"))) throw Error("Missing " + app + "/.env; configure the original project first.");
    if (withApps && !existsSync(resolve(root, "postgres/generated", app, "client.ts"))) throw Error("Generate Prisma clients first: npm --prefix postgres run db:generate");
  }
  if (withStudios && (!process.env.npm_execpath || !existsSync(resolve(root, "postgres/node_modules/prisma"))))
    throw Error("Run npm --prefix postgres ci, then invoke through npm run all or npm run studio.");
  for (const port of [
    ...(withApps ? [nextPort, ...appConfigs.flatMap(c => [c.gatewayPort, c.backendPort])] : []),
    ...(withStudios ? studios.map(c => c.port) : []),
  ]) await checkPort(port);
  await runDocker();
  if (stopping) throw Error("Cancelled");
  if (tui) startUi();
  for (const s of services) launch(s);
  if (withApps) for (const c of appConfigs) {
    const gateway = createLiveGateway({ app: c.app, backendPort: c.backendPort, nextPort });
    gateways.push(gateway);
    gateway.on("error", err => shutdown(1, c.app + " gateway: " + err.message));
    gateway.listen(c.gatewayPort, "127.0.0.1", () => console.log(c.app + ": http://localhost:" + c.gatewayPort + "/ (Next dev; React UI)"));
  }
  if (withStudios) for (const c of studios) console.log(c.title + ": http://localhost:" + c.port);
  if (withApps) console.log("React-only gateway active. Verify with: node scripts/verify-react-live.mjs. Fast Refresh enabled.");
  console.log("Ctrl+C dừng toàn bộ dịch vụ local; Docker DB volumes remain.");
  if (tui) void refreshStatus();
} catch (error) {
  shutdown(1, error.message);
}