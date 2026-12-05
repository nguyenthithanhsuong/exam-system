import { rmSync, existsSync, realpathSync } from "node:fs";
import { resolve, relative, isAbsolute, sep } from "node:path";
import { tmpdir } from "node:os";

// On Windows an SQLite file cannot be removed while its server process still
// has an open handle. child.kill() requests termination but does NOT await it.
// Wait for every server to close before deleting its temporary data directory.
async function stopServer(child) {
  if (!child || child.exitCode !== null || child.signalCode !== null) return;

  await new Promise((resolve, reject) => {
    let settled = false;
    let forceTimer;
    let timeoutTimer;
    const finish = (error) => {
      if (settled) return;
      settled = true;
      clearTimeout(forceTimer);
      clearTimeout(timeoutTimer);
      child.off("close", onClose);
      child.off("error", onError);
      if (error) reject(error);
      else resolve();
    };
    const onClose = () => finish();
    const onError = (error) => finish(error);
    child.once("close", onClose);
    child.once("error", onError);
    // Handle the race between the exitCode check above and attaching listeners.
    if (child.exitCode !== null || child.signalCode !== null) {
      finish();
      return;
    }
    forceTimer = setTimeout(() => {
      if (child.exitCode === null && child.signalCode === null)
        child.kill("SIGKILL");
    }, 3_000);
    timeoutTimer = setTimeout(
      () =>
        finish(
          new Error(
            `Test server PID ${child.pid ?? "?"} did not exit after termination; refusing to remove its data directory.`,
          ),
        ),
      8_000,
    );
    if (!child.kill("SIGTERM") && child.exitCode !== null) finish();
  });
}

export async function stopTestServersAndRemoveTemp(children, directory) {
  const target = resolve(directory),
    temp = realpathSync(tmpdir());
  const location = relative(
    temp,
    existsSync(target) ? realpathSync(target) : target,
  );
  if (
    !location ||
    isAbsolute(location) ||
    location === ".." ||
    location.startsWith(".." + sep)
  )
    throw Error(
      "Refusing to delete a test directory outside the temporary root.",
    );
  const results = await Promise.allSettled(
    (Array.isArray(children) ? children : [children]).map(stopServer),
  );
  const failed = results.find((result) => result.status === "rejected");
  if (failed) throw failed.reason;
  // Windows Defender and filesystem filter drivers may briefly retain handles
  // after a process closes. Native retry is scoped only to the test's temp dir.
  rmSync(target, {
    recursive: true,
    force: true,
    maxRetries: 20,
    retryDelay: 100,
  });
}
