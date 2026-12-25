import http from "k6/http";
import { check, sleep } from "k6";
export const options = {
  vus: 10,
  duration: "30s",
  thresholds: {
    http_req_failed: ["rate<0.01"],
    http_req_duration: ["p(95)<1000"],
    checks: ["rate==1"],
  },
};
const base = __ENV.BASE_URL || "http://127.0.0.1:3001";
export default function () {
  const r = http.get(base + "/api/health");
  check(r, {
    "real PostgreSQL health": (x) =>
      x.status === 200 &&
      x.json("ok") === true &&
      x.json("app") === "thi" &&
      x.json("database") === "postgresql",
  });
  sleep(1);
}
