// The normalized current campaign schedule is authoritative. Historical exam
// packages and result snapshots remain immutable and are not rewritten.
import { normalizeSessions } from "../khao-thi/campaign-model.mjs";
const key = (campaignId, subjectId) =>
  Buffer.from(campaignId).toString("hex") +
  ":" +
  Buffer.from(subjectId).toString("hex");
export function campaignSubjectRows(c) {
  const ids = c.subjectIds,
    raw = c.subjectExams;
  if (
    !Array.isArray(ids) ||
    !ids.length ||
    ids.some((id) => typeof id !== "string" || !id)
  )
    throw Error("Invalid campaign subject IDs");
  const sessions = normalizeSessions(ids, raw, c);
  // Retain any additional fields found in a valid legacy schedule; new writes
  // contain the three normal fields. No original timestamps are recalculated.
  const source = Array.isArray(raw) ? raw : sessions;
  return ids.map((subjectId, position) => {
    const schedulePosition = sessions.findIndex(
        (s) => s.subjectId === subjectId,
      ),
      s = sessions[schedulePosition];
    const {
      subjectId: _,
      plannedStart: __,
      durationMinutes: ___,
      ...extra
    } = source[schedulePosition];
    return {
      id: key(c.id, subjectId),
      campaignId: c.id,
      subjectId,
      position,
      schedulePosition,
      plannedStart: s.plannedStart,
      durationMinutes: s.durationMinutes,
      metadata: JSON.stringify(extra),
    };
  });
}
export function normalizeOfficeSnapshot(snapshot) {
  if (Array.isArray(snapshot.CampaignSubject)) return snapshot;
  const subjects = [];
  const campaigns = snapshot.Campaign.map((row) => {
    const original = JSON.parse(row.data),
      { subjectIds, subjectExams, ...rest } = original;
    subjects.push(
      ...campaignSubjectRows({
        ...original,
        id: row.id,
        plannedStart: row.plannedStart ?? original.plannedStart,
        durationMinutes: row.durationMinutes ?? original.durationMinutes,
      }),
    );
    return { ...row, data: JSON.stringify(rest) };
  });
  return { ...snapshot, Campaign: campaigns, CampaignSubject: subjects };
}
export function hydrateCampaignSubjects(c, rows) {
  const own = rows.filter((r) => r.campaignId === c.id);
  const ids = [...own]
    .sort((a, b) => a.position - b.position)
    .map((r) => r.subjectId);
  const sessions = [...own]
    .sort((a, b) => a.schedulePosition - b.schedulePosition)
    .map((r) => ({
      ...JSON.parse(r.metadata),
      subjectId: r.subjectId,
      plannedStart: r.plannedStart,
      durationMinutes: r.durationMinutes,
    }));
  normalizeSessions(ids, sessions, c);
  return { subjectIds: ids, subjectExams: sessions };
}
