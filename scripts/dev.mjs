// Non-interactive equivalent of the tabbed launcher; no extra windows.
import { spawn, execFile } from "node:child_process";
import { root, servicePlan, npmCommand } from "./service-plan.mjs";
const specs = servicePlan(process.argv[2] || "dev");
const children = [];
let stopping = false;
function terminate(p, force = false) {
  if (!p.pid) return;
  if (process.platform === "win32")
    execFile("taskkill", ["/PID", String(p.pid), "/T", "/F"], () => {});
  else
    try {
      process.kill(-p.pid, force ? "SIGKILL" : "SIGTERM");
    } catch {}
}
function stop(code) {
  if (stopping) return;
  stopping = true;
  process.exitCode = code;
  for (const p of children) terminate(p);
  setTimeout(() => {
    for (const p of children) if (p.exitCode === null) terminate(p, true);
  }, 2500).unref();
}
for (const spec of specs) {
  const { cmd, args } = npmCommand(spec.script);
  const p = spawn(cmd, args, {
    cwd: root,
    stdio: ["ignore", "pipe", "pipe"],
    env: process.env,
    detached: process.platform !== "win32",
    windowsHide: true,
  });
  children.push(p);
  for (const stream of [p.stdout, p.stderr]) {
    let buffer = "";
    stream.setEncoding("utf8");
    stream.on("data", (data) => {
      buffer += data;
      const lines = buffer.split("\n");
      buffer = lines.pop();
      for (const line of lines) console.log(`[${spec.title}] ${line}`);
    });
    stream.on("end", () => {
      if (buffer) console.log(`[${spec.title}] ${buffer}`);
    });
  }
  p.on("error", (e) => {
    console.error(e);
    stop(1);
  });
  p.on("exit", (code, signal) => {
    if (!stopping) {
      console.error(`${spec.title} exited (${code ?? signal})`);
      stop(code || 1);
    }
  });
}
for (const signal of ["SIGINT", "SIGTERM"])
  process.once(signal, () => stop(signal === "SIGINT" ? 130 : 143));
