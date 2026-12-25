// Resolve the subject of each room without relying on physical-room codes or SQL order.
const uniqueIds = (ids) => [
  ...new Set(ids.filter((id) => typeof id === "string" && id)),
];
export function reportRoomSubjectId(data, campaign, room, imports) {
  const snapshot = imports.find((i) => i.roomId === room.id)?.paperSnapshot;
  // Imported results describe the actual paper taken, even after the campaign is archived.
  return (
    snapshot?.subjectId ||
    room.subjectId ||
    data.papers.find(
      (p) => p.campaignId === campaign?.id && p.id === room.paperId,
    )?.subjectId ||
    data.papers.find(
      (p) =>
        p.campaignId === campaign?.id && p.id === room.exports?.[0]?.paperId,
    )?.subjectId ||
    ((campaign?.subjectIds || []).length === 1 ? campaign.subjectIds[0] : null)
  );
}
export function reportSubjectIds(data, campaign, rooms, imports) {
  return uniqueIds([
    ...(campaign?.subjectIds || []),
    ...rooms.map((room) => reportRoomSubjectId(data, campaign, room, imports)),
  ]);
}
function safeArchivedRecord(value) {
  if (Array.isArray(value)) return value.map(safeArchivedRecord);
  if (!value || typeof value !== "object") return value;
  const out = {};
  for (const [key, child] of Object.entries(value)) {
    if (/^(?:pin|pinHash|pinVault|password|passwordHash|accessToken|refreshToken|token|secret|ciphertext|packageEnvelope)$/i.test(key)) continue;
    out[key] = safeArchivedRecord(child);
  }
  return out;
}

export function archivedReportCampaigns(data) {
  const campaigns = new Map();
  for (const snapshot of data.archivedCampaigns || []) {
    if (!snapshot?.id) continue;
    const safe = safeArchivedRecord(snapshot);
    campaigns.set(snapshot.id, {
      ...safe,
      subjectIds: uniqueIds([...(snapshot.subjectIds || []), ...((snapshot.subjectExams || []).map((x) => x.subjectId))]),
      archivedSnapshot: true,
    });
  }
  for (const record of data.imports || []) {
    if (!record.campaignSnapshot) continue;
    const old = campaigns.get(record.campaignId);
    campaigns.set(record.campaignId, {
      ...(old || safeArchivedRecord(record.campaignSnapshot)),
      subjectIds: uniqueIds([
        ...(old?.subjectIds || []),
        ...(record.campaignSnapshot.subjectIds || []),
        record.paperSnapshot?.subjectId,
      ]),
    });
  }
  return [...campaigns.values()];
}
