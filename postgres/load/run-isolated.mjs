import { boundedCommand, verifyCleanup } from "./docker-command.mjs";
import { randomBytes } from "node:crypto";
import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { boundedInteger } from "./fixture-contract.mjs";
const args = process.argv.slice(2),
  values = {};
for (const a of args) {
  const m = /^--(students|questions)=(\d+)$/.exec(a);
  if (!m || m[1] in values)
    throw Error(
      "Usage: node postgres/load/run-isolated.mjs --students=30 --questions=40",
    );
  values[m[1]] = m[2];
}
const students = boundedInteger(values.students ?? 30, 1, 60, "students"),
  questions = boundedInteger(values.questions ?? 40, 1, 60, "questions");
const root = resolve(import.meta.dirname, "..");
const project = "exam-load-" + randomBytes(8).toString("hex");
const temp = mkdtempSync(join(tmpdir(), "exam-load-")),
  envFile = join(temp, "empty.env");
writeFileSync(envFile, "", { flag: "wx" });
// Explicit file, project and environment: no implicit .env or compose override from the repo.
const env = Object.fromEntries(
  Object.entries(process.env).filter(
    ([k]) => !/^COMPOSE_/i.test(k) && !/^EXAM_LOAD_/i.test(k),
  ),
);
Object.assign(env, {
  EXAM_LOAD_ROOT: root.replaceAll("\\", "/"),
  EXAM_LOAD_DB_PASSWORD: randomBytes(32).toString("hex"),
  EXAM_LOAD_ADMIN: randomBytes(32).toString("hex"),
  EXAM_LOAD_TRANSFER: randomBytes(32).toString("hex"),
  EXAM_LOAD_PIN_SEED: randomBytes(16).toString("hex"),
  EXAM_LOAD_STUDENTS: String(students),
  EXAM_LOAD_QUESTIONS: String(questions),
});
const compose = [
  "compose",
  "--project-directory",
  root,
  "--env-file",
  envFile,
  "-f",
  join(root, "load/isolated.compose.yaml"),
  "-p",
  project,
];
let child,
  interrupted = false,
  cleaning = false;
const interrupt = () => {
  if (!cleaning) {
    interrupted = true;
    child?.kill("SIGTERM");
  }
};
process.on("SIGINT", interrupt);
process.on("SIGTERM", interrupt);
async function run(
  args,
  { cleanup = false, timeoutMs = 300000, capture = false } = {},
) {
  if (interrupted && !cleanup) throw Error("Interrupted");
  return boundedCommand("docker", args, {
    cwd: root,
    env,
    timeoutMs,
    capture,
    onChild: (c) => {
      if (!cleanup) child = c;
    },
  });
}
let failed = false,
  started = false;
console.log(
  `Isolated project: ${project}; ${students} students × ${questions} questions. No published ports, no normal volumes.`,
);
try {
  await run(
    [
      "image",
      "inspect",
      "--format",
      "{{.Id}}",
      "exam-platform-postgres-candidate-lan-app:latest",
    ],
    { timeoutMs: 30000 },
  );
  await run([...compose, "config", "--quiet"], { timeoutMs: 30000 });
  started = true;
  console.log("START: isolated database and application");
  await run(
    [
      ...compose,
      "up",
      "-d",
      "--wait",
      "--wait-timeout",
      "300",
      "load-db",
      "load-app",
    ],
    { timeoutMs: 420000 },
  );
  if (students === 6 && questions === 10) {
    console.log("START: isolated health smoke");
    await run(
      [
        ...compose,
        "run",
        "--rm",
        "--no-deps",
        "k6",
        "run",
        "/scripts/smoke.js",
      ],
      { timeoutMs: 120000 },
    );
  }
  console.log("START: prepare synthetic exam");
  await run(
    [
      ...compose,
      "run",
      "--rm",
      "--no-deps",
      "fixture",
      "node",
      "load/fixture.mjs",
      "prepare",
    ],
    { timeoutMs: 420000 },
  );
  console.log("START: k6 exam");
  try {
    await run([...compose, "run", "--rm", "--no-deps", "k6"], {
      timeoutMs: 840000,
    });
  } catch (e) {
    if (!interrupted) {
      console.log("START: read-only failure diagnostics before cleanup");
      try {
        await run(
          [
            ...compose,
            "run",
            "--rm",
            "--no-deps",
            "fixture",
            "node",
            "load/fixture.mjs",
            "inspect",
          ],
          { timeoutMs: 60000 },
        );
      } catch (err) {
        console.error("Failure diagnostics unavailable:", err.message);
      }
    }
    throw e;
  }
  console.log("START: verify persisted exam");
  await run(
    [
      ...compose,
      "run",
      "--rm",
      "--no-deps",
      "fixture",
      "node",
      "load/fixture.mjs",
      "verify",
    ],
    { timeoutMs: 300000 },
  );
  console.log("PASS: isolated load and database verification");
} catch (e) {
  failed = true;
  console.error(e.message);
  if (started && !interrupted) {
    try {
      await run([...compose, "logs", "--tail=80", "load-app"], {
        timeoutMs: 20000,
      });
    } catch {}
  }
} finally {
  cleaning = true;
  // -v applies ONLY to our freshly randomized isolated project. Never use the normal compose file here.
  if (started) {
    console.log(`CLEANUP: ${project} (Docker down timeout: 60s)`);
    try {
      await run([...compose, "down", "--volumes", "--remove-orphans"], {
        cleanup: true,
        timeoutMs: 60000,
      });
    } catch (e) {
      console.warn(`Docker down did not finish successfully: ${e.message}`);
    }
    console.log(
      "CLEANUP: checking exact project containers, volumes and networks (20s timeout per probe)",
    );
    const result = await verifyCleanup(project, (args) =>
      run(args, { cleanup: true, timeoutMs: 20000, capture: true }),
    );
    if (result.ok)
      console.log(
        `PASS: cleanup verified; no containers, volumes or networks remain for ${project}`,
      );
    else {
      failed = true;
      for (const c of result.checks) {
        if (c.status === "rejected")
          console.error(
            `Cleanup inspection unavailable: ${c.reason?.message ?? c.reason}`,
          );
        else if (c.value.remaining)
          console.error(`Remaining ${c.value.kind}: ${c.value.remaining}`);
      }
      console.error(
        `Cleanup not verified for ${project}; inspect this exact project via docker ps -a --filter label=com.docker.compose.project=${project}`,
      );
    }
  }
  rmSync(temp, { recursive: true, force: true });
  process.off("SIGINT", interrupt);
  process.off("SIGTERM", interrupt);
}
if (failed || interrupted) process.exitCode = 1;
