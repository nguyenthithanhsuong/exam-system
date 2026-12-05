import { setTimeout as delay } from "node:timers/promises";

// A slow Windows/Docker startup is not an API failure. Still require the real
// health contract within a finite deadline, and report which server failed.
export async function waitForServer(
  base,
  child,
  expectedApp,
  { timeoutMs = 120_000, intervalMs = 200, fetchImpl = fetch } = {},
) {
  const deadline = performance.now() + timeoutMs;
  const label = `${expectedApp} at ${base} (PID ${child.pid ?? "unknown"})`;
  let last = "no response",
    spawnError;
  const onError = (error) => {
    spawnError = error;
  };
  child.on("error", onError);
  const checkChild = () => {
    if (spawnError)
      throw Error(`Server spawn failed: ${label}: ${spawnError.message}`);
    if (child.exitCode !== null || child.signalCode !== null) {
      throw Error(
        `Server exited before readiness: ${label}; code=${child.exitCode}; signal=${child.signalCode}; last=${last}`,
      );
    }
  };
  try {
    while (performance.now() < deadline) {
      checkChild();
      try {
        const remaining = Math.max(1, Math.ceil(deadline - performance.now()));
        const res = await fetchImpl(`${base}/api/health`, {
          signal: AbortSignal.timeout(Math.min(3000, remaining)),
        });
        last = `HTTP ${res.status}`;
        if (res.ok) {
          const body = await res.json();
          if (
            body.ok === true &&
            body.database === "postgresql" &&
            body.app === expectedApp
          ) {
            checkChild();
            return;
          }
          last = "HTTP success but wrong application/database health contract";
        } else {
          await res.body?.cancel();
        }
      } catch (error) {
        last = `${error.name}: ${error.cause?.code ?? error.message}`;
      }
      checkChild();
      const remaining = deadline - performance.now();
      if (remaining > 0) await delay(Math.min(intervalMs, remaining));
    }
    checkChild();
    throw Error(
      `Server startup timeout after ${timeoutMs}ms: ${label}; last=${last}`,
    );
  } finally {
    child.off("error", onError);
  }
}
