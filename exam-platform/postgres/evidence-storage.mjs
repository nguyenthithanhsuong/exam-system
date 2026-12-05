// Local PostgreSQL evidence storage, addressed by SHA-256 of the bytes. API and
// encrypted result packages retain the original attachment format. Existing
// inline legacy records remain readable; the next successful save normalizes them.
import { createHash } from "node:crypto";
const digest = (bytes) => createHash("sha256").update(bytes).digest("hex");
const pack = JSON.stringify;
function mapIncident(incident, convert) {
  if (!incident || typeof incident !== "object") return incident;
  const next = { ...incident };
  if (next.attachment) next.attachment = convert(next.attachment);
  if (Array.isArray(next.attachments))
    next.attachments = next.attachments.map(convert);
  return next;
}
export function createEvidenceWriter() {
  const blobs = new Map();
  function convert(file) {
    if (!file || typeof file.data !== "string") return file;
    const bytes = Buffer.from(file.data, "base64");
    if (!bytes.length || bytes.toString("base64") !== file.data) return file;
    const id = digest(bytes);
    blobs.set(id, { id, base64: file.data, byteLength: bytes.length });
    const { data, ...metadata } = file;
    return { ...metadata, storageRef: id };
  }
  return {
    incident: (i) => mapIncident(i, convert),
    rows: () => [...blobs.values()],
  };
}
export function createEvidenceReader(rows = []) {
  const blobs = new Map(rows.map((row) => [row.id, row]));
  return (incident) =>
    mapIncident(incident, (file) => {
      if (!file || typeof file.storageRef !== "string") return file;
      const blob = blobs.get(file.storageRef);
      if (!blob) throw Error("Missing local evidence blob");
      const bytes = Buffer.from(blob.base64, "base64");
      if (
        bytes.length !== blob.byteLength ||
        digest(bytes) !== blob.id ||
        bytes.toString("base64") !== blob.base64
      )
        throw Error("Corrupt local evidence blob");
      const { storageRef, ...metadata } = file;
      return { ...metadata, data: blob.base64 };
    });
}
// Cascade operates on persisted records; remove evidence that no surviving
// incident/result refers to, without changing encrypted result or history snapshots.
export function pruneEvidence(snapshot, app) {
  const refs = new Set();
  const collect = (file) => {
    if (typeof file?.storageRef === "string") refs.add(file.storageRef);
    return file;
  };
  for (const row of app === "thi"
    ? snapshot.RoomIncident
    : snapshot.ResultImport) {
    const data = JSON.parse(row.data);
    if (app === "thi") mapIncident(data, collect);
    else for (const i of data.incidents || []) mapIncident(i, collect);
  }
  snapshot.EvidenceFile = (snapshot.EvidenceFile || []).filter((r) =>
    refs.has(r.id),
  );
  return snapshot;
}
