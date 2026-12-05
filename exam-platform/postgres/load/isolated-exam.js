// k6 script: one synthetic student per VU, one complete exam, no real-room access.
import http from "k6/http";
import { check, fail, sleep } from "k6";
import { Counter } from "k6/metrics";
const students = Number(__ENV.EXAM_LOAD_STUDENTS),
  questions = Number(__ENV.EXAM_LOAD_QUESTIONS),
  seed = __ENV.EXAM_LOAD_PIN_SEED;
if (
  !Number.isInteger(students) ||
  students < 1 ||
  students > 60 ||
  !Number.isInteger(questions) ||
  questions < 1 ||
  questions > 60 ||
  !/^[0-9a-f]{32}$/.test(seed)
)
  throw Error("Run isolated load runner");
const submitted = new Counter("exam_submitted");
export const options = {
  scenarios: {
    exam: {
      executor: "per-vu-iterations",
      vus: students,
      iterations: 1,
      maxDuration: "12m",
    },
  },
  thresholds: {
    http_req_failed: ["rate<0.01"],
    http_req_duration: ["p(95)<1500"],
    "http_req_duration{endpoint:answer}": ["p(95)<1500"],
    "http_req_duration{endpoint:login}": ["p(95)<5000"],
    checks: ["rate==1"],
    exam_submitted: [`count==${students}`],
  },
  summaryTrendStats: ["avg", "med", "p(90)", "p(95)", "p(99)", "max"],
};
const base = "http://load-app:3001/api";
function call(endpoint, path, method = "GET", body = null, token) {
  return http.request(
    method,
    base + path,
    body === null ? null : JSON.stringify(body),
    {
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: "Bearer " + token } : {}),
      },
      tags: { endpoint, name: method + " " + path },
      timeout: "30s",
    },
  );
}
function requireCheck(r, description, predicate) {
  if (!check(r, { [description]: predicate }))
    fail(description + " failed (HTTP " + r.status + ")");
}
export default function () {
  const n = __VU,
    code = "LOAD-SV-" + String(n).padStart(3, "0");
  // All users log in together; subsequent answers and heartbeats are paced.
  const login = call("login", "/auth", "POST", { code, pin: seed + "-" + n });
  requireCheck(
    login,
    "login 200",
    (r) =>
      r.status === 200 &&
      r.json("role") === "STUDENT" &&
      r.json("code") === code &&
      Boolean(r.json("token")),
  );
  const token = login.json("token");
  const attempt = call("attempt", "/student/attempt", "GET", null, token);
  requireCheck(
    attempt,
    "active attempt without correctIndex",
    (r) =>
      r.status === 200 &&
      r.json("status") === "IN_PROGRESS" &&
      Array.isArray(r.json("questions")) &&
      r.json("questions").length === questions &&
      r
        .json("questions")
        .every(
          (q) =>
            q.choices.length === 4 &&
            !Object.prototype.hasOwnProperty.call(q, "correctIndex"),
        ),
  );
  const qs = attempt.json("questions");
  let heartbeatAt = Date.now();
  for (let i = 0; i < qs.length; i++) {
    const q = qs[i],
      choice = (n + i) % 4;
    const a = call(
      "answer",
      "/student/answer",
      "POST",
      { questionId: q.id, choice, expectedVersion: 0 },
      token,
    );
    requireCheck(
      a,
      "answer saved",
      (r) =>
        r.status === 200 && r.json("saved") === true && r.json("version") === 1,
    );
    if (Date.now() - heartbeatAt >= 10000) {
      const h = call(
        "heartbeat",
        "/student/heartbeat",
        "POST",
        { visibility: "visible" },
        token,
      );
      requireCheck(h, "heartbeat 200", (r) => r.status === 200);
      heartbeatAt = Date.now();
    }
    sleep(1 + ((i + n) % 3));
  }
  const reread = call("attempt", "/student/attempt", "GET", null, token);
  requireCheck(
    reread,
    "all displayed answers persisted",
    (r) =>
      r.status === 200 &&
      qs.every((q, i) => r.json("answers")[q.id] === (n + i) % 4),
  );
  const finish = call("submit", "/student/submit", "POST", {}, token);
  requireCheck(
    finish,
    "submitted",
    (r) =>
      r.status === 200 &&
      r.json("status") === "SUBMITTED" &&
      r.json("result.total") === questions &&
      r.json("result.answered") === questions &&
      !r.json("questions"),
  );
  submitted.add(1);
}
