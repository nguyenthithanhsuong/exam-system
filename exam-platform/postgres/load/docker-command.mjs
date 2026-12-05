import { spawn } from "node:child_process";

// The Docker CLI can stall independently of Compose's own wait/stop timeouts.
// Bound the host process as well. A timeout does not prove daemon-side work stopped.
export function boundedCommand(
  executable,
  args,
  { cwd, env, timeoutMs, capture = false, onChild = () => {} } = {},
) {
  if (!Number.isSafeInteger(timeoutMs) || timeoutMs <= 0)
    throw Error("Invalid command timeout");
  return new Promise((resolve, reject) => {
    let settled = false,
      stdout = "",
      timer;
    const child = spawn(executable, args, {
      cwd,
      env,
      stdio: capture ? ["ignore", "pipe", "inherit"] : "inherit",
      windowsHide: true,
    });
    function finish(error) {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      onChild(null);
      if (error) reject(error);
      else resolve(stdout);
    }
    function abort(error) {
      // Unref/destroy our handles even if Docker or a Compose plugin does not exit.
      try {
        child.kill("SIGTERM");
      } catch {}
      child.stdout?.destroy();
      child.unref();
      finish(error);
    }
    timer = setTimeout(
      () =>
        abort(
          Error(
            `Command timed out after ${timeoutMs / 1000}s: ${executable} ${args.slice(-4).join(" ")}`,
          ),
        ),
      timeoutMs,
    );
    onChild(child);
    child.once("error", finish);
    child.once("close", (code, signal) =>
      finish(
        code === 0
          ? null
          : Error(
              `Command failed (${code ?? signal}): ${executable} ${args.slice(-4).join(" ")}`,
            ),
      ),
    );
    if (capture)
      child.stdout.on("data", (chunk) => {
        stdout += chunk.toString();
        if (stdout.length > 65536)
          abort(Error("Docker inspection output exceeds limit"));
      });
  });
}

export function cleanupChecks(project) {
  if (!/^exam-load-[a-f0-9]{16}$/.test(project))
    throw Error("Refusing cleanup verification outside isolated project");
  const label = `label=com.docker.compose.project=${project}`;
  return [
    ["containers", ["ps", "-aq", "--filter", label]],
    ["volumes", ["volume", "ls", "-q", "--filter", label]],
    ["networks", ["network", "ls", "-q", "--filter", label]],
  ];
}

export async function verifyCleanup(project, inspect) {
  const checks = await Promise.allSettled(
    cleanupChecks(project).map(async ([kind, args]) => ({
      kind,
      remaining: (await inspect(args)).trim(),
    })),
  );
  return {
    ok: checks.every((c) => c.status === "fulfilled" && !c.value.remaining),
    checks,
  };
}
