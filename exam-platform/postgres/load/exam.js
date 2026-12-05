// Demo room only. One unique student credential per VU. Does not submit unless explicitly enabled.
import http from "k6/http";
import { check, sleep, fail } from "k6";
import { SharedArray } from "k6/data";
if (__ENV.DEMO_ONLY !== "YES")
  throw Error("Set DEMO_ONLY=YES for an isolated demo room");
const roster = new SharedArray("students", () =>
  JSON.parse(open("./credentials.json")),
);
if (!roster.length || new Set(roster.map((s) => s.code)).size !== roster.length)
  throw Error("Unique demo student credentials required");
export const options = {
  scenarios: {
    room: {
      executor: "per-vu-iterations",
      vus: roster.length,
      iterations: 1,
      maxDuration: "5m",
    },
  },
  thresholds: {
    http_req_failed: ["rate<0.01"],
    http_req_duration: ["p(95)<1500"],
    checks: ["rate==1"],
  },
};
const base = __ENV.BASE_URL || "http://127.0.0.1:3001";
const call = (p, method, body, token) =>
  http.request(
    method,
    base + "/api" + p,
    body === null ? null : JSON.stringify(body),
    {
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: "Bearer " + token } : {}),
      },
    },
  );
export default function () {
  const student = roster[__VU - 1];
  const login = call("/auth", "POST", student, null);
  if (!check(login, { "login 200": (r) => r.status === 200 }))
    fail("login failed");
  const token = login.json("token");
  const attempt = call("/student/attempt", "GET", null, token);
  if (
    !check(attempt, {
      "active attempt": (r) =>
        r.status === 200 && r.json("status") === "IN_PROGRESS",
    })
  )
    fail("start demo room first");
  const questions = attempt.json("questions");
  for (const q of questions) {
    const a = call(
      "/student/answer",
      "POST",
      {
        questionId: q.id,
        choice: 0,
        expectedVersion: attempt.json("answerVersions")?.[q.id] ?? 0,
      },
      token,
    );
    check(a, { "answer saved": (r) => r.status === 200 });
    sleep(0.3);
    if (Math.random() < 0.15)
      check(
        call("/student/heartbeat", "POST", { visibility: "visible" }, token),
        { heartbeat: (r) => r.status === 200 },
      );
  }
  if (__ENV.SUBMIT === "YES")
    check(call("/student/submit", "POST", {}, token), {
      submitted: (r) => r.status === 200,
    });
  else call("/auth/logout", "POST", {}, token);
}
