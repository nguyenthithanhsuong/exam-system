/** Stable proctor identity within one campaign, independent of bundle/session. */
export function proctorAccountKey(campaignId, code) {
  return `${String(campaignId ?? "").trim()}:${String(code ?? "").trim().toUpperCase()}`;
}

/**
 * Collapse legacy bundle-scoped proctor accounts into one campaign-scoped
 * account per (campaignId, proctorCode). The canonical record is preferred;
 * otherwise the first stored record is retained deterministically, so one
 * previously distributed PIN remains valid and duplicate PINs are retired.
 */
export function normalizeProctorAccounts(source = {}) {
  const entries = Object.entries(source || {});
  const groups = new Map();
  const passthrough = [];

  for (const [key, account] of entries) {
    const campaignId = String(account?.campaignId ?? "").trim();
    const code = String(account?.code ?? "").trim().toUpperCase();
    if (!campaignId || !code || !account?.pinHash || !account?.pinVault) {
      passthrough.push([key, account]);
      continue;
    }
    const groupKey = `${campaignId}\u0000${code}`;
    const group = groups.get(groupKey) || [];
    group.push({ key, account, campaignId, code });
    groups.set(groupKey, group);
  }

  const normalized = Object.fromEntries(passthrough);
  for (const group of groups.values()) {
    const { campaignId, code } = group[0];
    const canonicalKey = proctorAccountKey(campaignId, code);
    const chosen = group.find((item) => item.key === canonicalKey) || group[0];
    const roomCodes = [...new Set(group.flatMap(({ account }) => [
      ...(Array.isArray(account.roomCodes) ? account.roomCodes : []),
      account.roomCode,
    ]).map((value) => String(value ?? "").trim().toUpperCase()).filter(Boolean))].sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
    const bundleIds = [...new Set(group.flatMap(({ account }) => [
      ...(Array.isArray(account.bundleIds) ? account.bundleIds : []),
      account.bundleId,
    ]).map((value) => String(value ?? "").trim()).filter(Boolean))];
    const assignmentMap = new Map();
    for (const { account } of group) {
      for (const assignment of Array.isArray(account.assignments) ? account.assignments : []) {
        if (!assignment?.bundleId || !assignment?.roomCode || !["PRIMARY", "SECONDARY"].includes(assignment.role)) continue;
        assignmentMap.set(`${assignment.bundleId}:${assignment.roomCode}`, {
          bundleId: String(assignment.bundleId),
          roomCode: String(assignment.roomCode).toUpperCase(),
          role: assignment.role,
          plannedStart: assignment.plannedStart || null,
          subjectName: assignment.subjectName || null,
        });
      }
    }
    const assignments = [...assignmentMap.values()].sort((a, b) =>
      a.roomCode.localeCompare(b.roomCode, "vi", { numeric: true }) ||
      String(a.plannedStart || "").localeCompare(String(b.plannedStart || "")),
    );

    normalized[canonicalKey] = {
      ...chosen.account,
      code,
      campaignId,
      roomCode: roomCodes[0] || chosen.account.roomCode || null,
      roomCodes,
      bundleIds,
      ...(assignments.length ? { assignments } : {}),
    };
  }

  return {
    proctors: normalized,
    changed: JSON.stringify(entries) !== JSON.stringify(Object.entries(normalized)),
  };
}
