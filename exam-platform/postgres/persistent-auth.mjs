// Database-backed JWT/refresh sessions. Rotate with a conditional update: only one
// concurrent refresh can consume a given hash. Never store plaintext tokens.
import { createHmac } from "node:crypto";
import { createSessionRegistry } from "./auth-session.mjs";
const invalid = () =>
  Object.assign(Error("Phiên đăng nhập không hợp lệ hoặc đã hết hạn"), {
    status: 401,
  });
const fromRow = (r) => ({
  sid: r.id,
  code: r.code,
  role: r.role,
  bundleId: r.bundleId,
  ...(r.campaignId == null ? {} : { campaignId: r.campaignId }),
  exp: new Date(r.expiresAt).getTime(),
  refreshHash: r.refreshHash,
});
const toRow = (s, app) => {
  const row = {
    id: s.sid,
    code: s.code,
    role: s.role,
    bundleId: s.bundleId ?? null,
    expiresAt: new Date(s.exp),
    refreshHash: s.refreshHash,
  };
  // Only the Thi LAN schema has campaign-scoped sessions (for Chair).
  if (app === "thi") row.campaignId = s.campaignId ?? null;
  return row;
};
export function createPersistentRegistry(model, app, secret, options = {}) {
  if (!model) throw Error("AuthSession migration required");
  const clock = options.clock ?? Date.now;
  const credentialTag = createHmac("sha256", secret)
    .update(app + ":" + (options.credentialVersion ?? ""))
    .digest("hex");
  const core = () => createSessionRegistry(app, secret, options);
  async function load(id) {
    const c = core();
    if (!id) return c;
    const row = await model.findUnique({ where: { id } });
    if (row?.credentialTag === credentialTag) c.sessions.set(id, fromRow(row));
    return c;
  }
  return {
    async create(identity) {
      await model.deleteMany({
        where: { expiresAt: { lte: new Date(clock()) } },
      });
      if ((await model.count()) >= 5000)
        throw Object.assign(Error("Quá nhiều phiên đăng nhập"), {
          status: 503,
        });
      const result = core().create(identity);
      await model.create({
        data: { ...toRow(result.session, app), credentialTag },
      });
      return result;
    },
    async access(token, opts = {}) {
      const c = core().claims(token, opts.allowExpired);
      if (!c) return null;
      return (await load(c.sid)).access(token, opts);
    },
    async rotate(token, validate) {
      if (typeof token !== "string" || token.length > 256) throw invalid();
      const id = token.split(".")[0],
        c = await load(id),
        prior = c.sessions.get(id)?.refreshHash;
      const result = c.rotate(token, validate);
      const next = c.sessions.get(id);
      const changed = await model.updateMany({
        where: {
          id,
          credentialTag,
          refreshHash: prior,
          expiresAt: { gt: new Date(clock()) },
        },
        data: { refreshHash: next.refreshHash },
      });
      if (changed.count !== 1) throw invalid();
      return result;
    },
    async revoke(token) {
      const c = core().claims(token, true);
      if (!c) return null;
      const old = await load(c.sid),
        s = old.access(token, { allowExpired: true });
      if (s) await model.deleteMany({ where: { id: s.sid } });
      return s;
    },
    async revokeWhere(where) {
      return model.deleteMany({ where });
    },
  };
}
