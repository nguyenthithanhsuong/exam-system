import { setTimeout as sleep } from "node:timers/promises";
// Bounded authenticated readiness: do not retry bad credentials or invalid configuration.
export async function awaitDatabase(
  probe,
  {
    timeoutMs = 90000,
    intervalMs = 1500,
    clock = Date.now,
    pause = sleep,
    onRetry = () => {},
  } = {},
) {
  const stop = clock() + timeoutMs;
  for (let attempt = 1; ; attempt++) {
    try {
      await probe();
      return attempt;
    } catch (e) {
      if (
        ["28P01", "28000", "3D000", "ERR_INVALID_URL"].includes(e?.code) ||
        clock() >= stop
      )
        throw Object.assign(
          Error(
            "PostgreSQL readiness failed: " +
              (e?.code || "connection unavailable"),
          ),
          { code: e?.code },
        );
      onRetry(attempt, e?.code || "connection unavailable");
      await pause(Math.min(intervalMs, Math.max(0, stop - clock())));
    }
  }
}
