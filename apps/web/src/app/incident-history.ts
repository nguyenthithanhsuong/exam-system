// Normalizes legacy officeNotes and the newer status-change timeline without
// repeating notes that were written into both fields for compatibility.
export type IncidentHistoryEntry = {
  actorId?: string; actorName?: string; at?: string; note?: string | null;
  fromStatus?: string | null; toStatus?: string | null;
};
export function incidentHistory(detail: {
  officeNotes?: IncidentHistoryEntry[] | unknown;
  officeHistory?: IncidentHistoryEntry[] | unknown;
} | null | undefined): IncidentHistoryEntry[] {
  const newer = Array.isArray(detail?.officeHistory) ? detail.officeHistory : [];
  const notes = Array.isArray(detail?.officeNotes) ? detail.officeNotes : [];
  const toKey = (entry: IncidentHistoryEntry) => JSON.stringify([entry.at || '',entry.actorId || '',entry.note || '']);
  const matched = new Map<string,number>();
  newer.forEach(entry => { if(entry?.note) { const key=toKey(entry); matched.set(key,(matched.get(key)||0)+1); } });
  const history = [...newer];
  for (const note of notes) {
    if (!note || typeof note !== 'object') continue;
    const key = toKey(note);
    const remaining = matched.get(key) || 0;
    if (remaining) matched.set(key,remaining-1);
    else history.push({ ...note, fromStatus:null, toStatus:null });
  }
  return history.sort((a,b) => {
    const aa = Date.parse(a.at || '') || 0, bb = Date.parse(b.at || '') || 0;
    return aa - bb;
  });
}
