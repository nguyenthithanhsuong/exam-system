import { boundedCommand } from "../postgres/load/docker-command.mjs";
const [ms, cmd, ...args] = process.argv.slice(2);
try {
  await boundedCommand(cmd, args, {
    cwd: process.cwd(),
    env: process.env,
    timeoutMs: Number(ms),
  });
} catch (e) {
  console.error(e.message);
  process.exitCode = 1;
}
