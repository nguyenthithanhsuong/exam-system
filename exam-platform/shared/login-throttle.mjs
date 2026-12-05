// Bounded, expiring per-source login limiter. No credential storage.
export function createLoginThrottle({
  limit = 7,
  windowMs = 15 * 60_000,
  maxKeys = 4096,
  clock = Date.now,
} = {}) {
  const entries = new Map();
  function get(key) {
    const t = clock(),
      e = entries.get(key);
    if (e && e.until <= t) {
      entries.delete(key);
      return null;
    }
    return e ?? null;
  }
  return {
    blocked(key) {
      const e = get(key);
      return !!e && e.count >= limit;
    },
    failure(key) {
      let e = get(key);
      if (!e) {
        if (entries.size >= maxKeys) {
          const now = clock();
          for (const [k, v] of entries) if (v.until <= now) entries.delete(k);
          if (entries.size >= maxKeys)
            entries.delete(entries.keys().next().value);
        }
        e = { count: 0, until: clock() + windowMs };
        entries.set(key, e);
      }
      e.count++;
    },
    success(key) {
      entries.delete(key);
    },
  };
}
