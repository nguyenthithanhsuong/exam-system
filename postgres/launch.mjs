// Backend-first cutover: Nest serves the original UI and API on the same origin.
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import net from "node:net";
import { join } from "node:path";
import { config } from "dotenv";
const root = import.meta.dirname,
  app = process.argv[2];
if (!["khao-thi", "thi"].includes(app)) throw Error("Choose khao-thi or thi");
if (
  Number(process.versions.node.split(".")[0]) !== 24 ||
  Number(process.versions.node.split(".")[1]) < 15
)
  throw Error("Use Node 24.15+ (major 24) for Exam Platform");
config({ path: join(root, "../", app, ".env") });
config({ path: join(root, ".env") });
if (
  app === "thi" &&
  Boolean(process.env.THI_TLS_CERT) !== Boolean(process.env.THI_TLS_KEY)
)
  throw Error("TLS requires both THI_TLS_CERT and THI_TLS_KEY");
const office = app === "khao-thi",
  port = Number(
    process.env[office ? "KHAO_THI_PORT" : "THI_PORT"] ||
      (office ? 3000 : 3001),
  );
const host =
  process.env.EXAM_WEB_HOST ||
  process.env[office ? "KHAO_THI_HOST" : "THI_HOST"] ||
  "127.0.0.1";
// Fail before loading Prisma/Nest if Docker or another process already owns the port.
if (!Number.isSafeInteger(port) || port < 1 || port > 65535)
  throw Error("Invalid application port");
await new Promise((resolve, reject) => {
  const probe = net.createServer();
  probe.once("error", (e) =>
    reject(
      Error(
        `Không thể mở ${host}:${port} (${e.code || e.message}). Kiểm tra Docker office-app/lan-app hoặc tiến trình đang dùng cổng; không dừng database.`,
      ),
    ),
  );
  probe.listen({ host, port, exclusive: true }, () =>
    probe.close((e) => (e ? reject(e) : resolve())),
  );
});
if (!existsSync(join(root, "generated", app, "client.ts")))
  throw Error("Run npm run pg:prepare first");
const p = spawn(
  process.execPath,
  [...(process.env.EXAM_LIVE_DEV === "1" ? ["--watch"] : []), "--import", "tsx", join(root, "start.mjs"), app],
  {
    cwd: root,
    env: {
      ...process.env,
      [office ? "OFFICE_PG_APP_PORT" : "LAN_PG_APP_PORT"]: String(port),
      PG_CANDIDATE_HOST:
        process.env.EXAM_WEB_HOST ||
        process.env[office ? "KHAO_THI_HOST" : "THI_HOST"] ||
        "127.0.0.1",
    },
    stdio: "inherit",
    windowsHide: true,
  },
);
p.on("error", (e) => {
  console.error(e);
  process.exitCode = 1;
});
p.on("exit", (code, signal) => {
  process.exitCode = code ?? (signal ? 1 : 0);
});
for (const signal of ["SIGINT", "SIGTERM"])
  process.once(signal, () => p.kill(signal));
