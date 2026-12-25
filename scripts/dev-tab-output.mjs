// Windows Terminal receives log views, while the launcher owns every actual
// process so Ctrl+C in the original terminal reliably stops the whole stack.
import { spawn } from "node:child_process";
import { appendFileSync, closeSync, mkdtempSync, openSync, readSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { resolve } from "node:path";
import { StringDecoder } from "node:string_decoder";
import { setTimeout as delay } from "node:timers/promises";
import { fileURLToPath, pathToFileURL } from "node:url";

const viewer = fileURLToPath(import.meta.url);
export function terminalArgs({ title, root, node, log, done }) {
  return ["-w", "0", "new-tab", "--title", title, "--suppressApplicationTitle",
    "--startingDirectory", root, node, viewer, log, done];
}

export function createTabOutput({ enabled, root, terminal = "wt.exe", launch = spawn }) {
  const folder = enabled ? mkdtempSync(resolve(tmpdir(), "exam-dev-")) : null;
  const done = folder && resolve(folder, ".finished");
  let closed = false;
  return {
    attach(child, name, title) {
      if (!folder) return;
      const log = resolve(folder, name + ".log");
      writeFileSync(log, "");
      let fallback = false;
      const output = (chunk) => {
        if (closed) return;
        appendFileSync(log, chunk);
        if (fallback) process.stdout.write(chunk);
      };
      child.stdout.on("data", output);
      child.stderr.on("data", output);
      const onFailure = () => {
        if (fallback || closed) return;
        fallback = true;
        console.warn("Không mở được Windows Terminal cho " + title + "; log sẽ hiện ở terminal chính.");
        process.stdout.write(readFileSync(log));
      };
      try {
        const tab = launch(terminal, terminalArgs({
          title, root, node: process.execPath, log, done,
        }), { stdio: "ignore", windowsHide: true });
        tab.once("error", onFailure);
        tab.once("exit", code => { if (code !== 0) onFailure(); });
      } catch { onFailure(); }
    },
    close() {
      if (closed || !folder) return;
      closed = true;
      writeFileSync(done, "stopped");
      // Viewers have a short interval to drain; delete temporary logs later,
      // even if the original terminal closes immediately.
      const cleanup = spawn(process.execPath, [viewer, "--cleanup", folder], { detached: true, stdio: "ignore", windowsHide: true });
      cleanup.on("error", () => { try { rmSync(folder, { recursive: true, force: true }); } catch {} });
      cleanup.unref();
    },
  };
}
export async function followLog(log, done, write = chunk => process.stdout.write(chunk), wait = delay) {
  let offset = 0;
  const decoder = new StringDecoder("utf8");
  const buffer = Buffer.alloc(65536);
  while (true) {
    let fd;
    try { fd = openSync(log, "r"); } catch (e) { if (e.code === "ENOENT") break; throw e; }
    try {
      let count;
      while ((count = readSync(fd, buffer, 0, buffer.length, offset)) > 0) {
        offset += count;
        write(decoder.write(buffer.subarray(0, count)));
      }
    } finally { closeSync(fd); }
    try { readFileSync(done); break; } catch (e) { if (e.code !== "ENOENT") throw e; }
    await wait(250);
  }
  write(decoder.end());
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (process.argv[2] === "--cleanup") {
    await delay(1500);
    rmSync(process.argv[3], { recursive: true, force: true });
  } else {
    console.log("Log trực tiếp. Dừng toàn bộ dịch vụ bằng Ctrl+C ở terminal chạy npm.");
    await followLog(process.argv[2], process.argv[3]);
  }
}
