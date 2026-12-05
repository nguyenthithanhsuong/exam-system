// RFC 7519 HS256 access tokens, rotating opaque refresh tokens, scoped by app.
// In-memory signing/validation primitive; the runtime uses persistent-auth.mjs
// for durable session records and atomic refresh-token rotation.
import {
  createHmac,
  createHash,
  randomBytes,
  timingSafeEqual,
} from "node:crypto";
const b64 = (v) => Buffer.from(JSON.stringify(v)).toString("base64url");
const digest = (v) => createHash("sha256").update(v).digest("hex");
const safeEqual = (a, b) =>
  typeof a === "string" &&
  typeof b === "string" &&
  a.length === b.length &&
  timingSafeEqual(Buffer.from(a), Buffer.from(b));
const invalid = () =>
  Object.assign(Error("Phiên đăng nhập không hợp lệ hoặc đã hết hạn"), {
    status: 401,
  });
export function createSessionRegistry(
  app,
  secret,
  { clock = Date.now, accessMs = 15 * 60_000, sessionMs = 8 * 3600_000 } = {},
) {
  if (typeof secret !== "string" || secret.length < 24)
    throw Error("Session signing secret too short");
  const key = createHmac("sha256", secret)
    .update("exam-platform-jwt-v2:" + app)
    .digest();
  const sessions = new Map();
  const sign = (payload) => {
    const input = b64({ alg: "HS256", typ: "JWT" }) + "." + b64(payload);
    return (
      input + "." + createHmac("sha256", key).update(input).digest("base64url")
    );
  };
  function claims(token, allowExpired = false) {
    if (typeof token !== "string" || token.length > 4096) return null;
    const p = token.split(".");
    if (p.length !== 3 || p.some((x) => !/^[A-Za-z0-9_-]+$/.test(x)))
      return null;
    const expected = createHmac("sha256", key)
      .update(p[0] + "." + p[1])
      .digest("base64url");
    if (!safeEqual(p[2], expected)) return null;
    try {
      const h = JSON.parse(Buffer.from(p[0], "base64url")),
        c = JSON.parse(Buffer.from(p[1], "base64url"));
      if (
        h.alg !== "HS256" ||
        h.typ !== "JWT" ||
        c.iss !== "exam-platform:" + app ||
        c.aud !== app ||
        c.typ !== "access" ||
        typeof c.sid !== "string" ||
        !Number.isInteger(c.exp) ||
        !Number.isInteger(c.iat) ||
        c.iat > Math.floor(clock() / 1000) ||
        (!allowExpired && c.exp <= Math.floor(clock() / 1000))
      )
        return null;
      return c;
    } catch {
      return null;
    }
  }
  function issue(s) {
    const exp = Math.floor(Math.min(s.exp, clock() + accessMs) / 1000);
    const refreshToken = s.sid + "." + randomBytes(32).toString("base64url");
    s.refreshHash = digest(refreshToken);
    return {
      token: sign({
        iss: "exam-platform:" + app,
        aud: app,
        sub: s.code,
        role: s.role,
        sid: s.sid,
        typ: "access",
        iat: Math.floor(clock() / 1000),
        exp,
      }),
      refreshToken,
      expiresAt: new Date(exp * 1000).toISOString(),
    };
  }
  function prune() {
    for (const [id, s] of sessions) if (s.exp <= clock()) sessions.delete(id);
  }
  function create(identity) {
    prune();
    if (sessions.size >= 5000)
      throw Object.assign(Error("Quá nhiều phiên đăng nhập"), { status: 503 });
    const s = {
      ...identity,
      sid: randomBytes(24).toString("hex"),
      exp: clock() + sessionMs,
    };
    sessions.set(s.sid, s);
    return { session: s, ...issue(s) };
  }
  function access(token, { allowExpired = false } = {}) {
    const c = claims(token, allowExpired);
    const s = c && sessions.get(c.sid);
    return s && s.exp > clock() && c.sub === s.code && c.role === s.role
      ? s
      : null;
  }
  function rotate(refreshToken, validate = () => true) {
    if (typeof refreshToken !== "string" || refreshToken.length > 256)
      throw invalid();
    const id = refreshToken.split(".")[0],
      s = sessions.get(id);
    if (
      !s ||
      s.exp <= clock() ||
      !safeEqual(s.refreshHash, digest(refreshToken)) ||
      !validate(s)
    )
      throw invalid();
    return issue(s);
  }
  function revoke(token) {
    const s = access(token, { allowExpired: true });
    if (s) sessions.delete(s.sid);
    return s;
  }
  return { sessions, create, access, rotate, revoke, claims };
}
