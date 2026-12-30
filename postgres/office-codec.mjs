import { mediaRows } from "./tables.mjs";
import { cleanCampaign } from "../khao-thi/store.mjs";
import { officeTables } from "./tables.mjs";
import {
  campaignSubjectRows,
  hydrateCampaignSubjects,
  normalizeOfficeSnapshot,
} from "./campaign-subject-codec.mjs";
import {
  createEvidenceWriter,
  createEvidenceReader,
} from "./evidence-storage.mjs";
const parse = JSON.parse,
  pack = JSON.stringify;
const valueRow = (x, keys) =>
  Object.fromEntries(keys.map((k) => [k, x[k] ?? null]));
export const encodeOffice = (data) => {
  const result = Object.fromEntries(
    officeTables.filter((t) => t !== "AppMeta").map((t) => [t, []]),
  );
  for (const x of data.subjects)
    result.Subject.push({
      ...valueRow(x, ["id", "code", "name"]),
      data: pack(x),
    });
  for (const x of data.questions) {
    const q = {
      ...x,
      type: x.type || "MCQ_SINGLE",
      version: Number(x.version) || 1,
    };
    result.Question.push({
      ...valueRow(q, [
        "id",
        "subjectId",
        "outcomeCode",
        "difficulty",
        "type",
        "stem",
        "version",
      ]),
      data: pack(q),
    });
  }
  for (const x of data.matrices)
    result.ExamMatrix.push({
      ...valueRow(x, ["id", "code", "name", "archivedAt"]),
      data: pack(x),
    });
  for (const c of data.campaigns) {
    const safe = cleanCampaign(c),
      {
        students,
        proctors,
        operator,
        rooms,
        subjectIds,
        subjectExams,
        ...campaign
      } = safe;
    result.CampaignSubject.push(...campaignSubjectRows(safe));
    result.Campaign.push({
      ...valueRow(c, [
        "id",
        "code",
        "name",
        "plannedStart",
        "durationMinutes",
        "exportedAt",
      ]),
      data: pack(campaign),
    });
    for (const s of students)
      result.Student.push({
        id: `${c.id}:${s.code}`,
        campaignId: c.id,
        ...valueRow(s, ["code", "name", "className"]),
        data: pack(s),
      });
    for (const p of proctors)
      result.Proctor.push({
        id: `${c.id}:${p.code}`,
        campaignId: c.id,
        ...valueRow(p, ["code", "name"]),
        data: pack(p),
      });
    if (operator)
      result.CampaignOperator.push({
        id: c.id,
        campaignId: c.id,
        ...valueRow(operator, ["code", "name"]),
        data: pack(operator),
      });
    for (const r of rooms) {
      const { students: studentCodes, proctorCodes, ...room } = r;
      result.ExamRoom.push({
        ...valueRow(r, ["id", "code", "physicalCode", "lockedAt"]),
        campaignId: c.id,
        data: pack(room),
      });
      studentCodes.forEach((code, position) =>
        result.RoomStudent.push({
          id: `${r.id}:${code}`,
          roomId: r.id,
          campaignId: c.id,
          studentCode: code,
          position,
        }),
      );
      proctorCodes.forEach((code, position) =>
        result.RoomProctor.push({
          id: `${r.id}:${code}`,
          roomId: r.id,
          campaignId: c.id,
          proctorCode: code,
          position,
        }),
      );
    }
  }
  for (const x of data.papers)
    result.ExamPaper.push({
      ...valueRow(x, ["id", "campaignId", "title", "status"]),
      data: pack(x),
    });
  const evidence = createEvidenceWriter();
  for (const x of data.imports) {
    const stored = Array.isArray(x.incidents)
      ? { ...x, incidents: x.incidents.map(evidence.incident) }
      : x;
    result.ResultImport.push({
      ...valueRow(x, ["id", "campaignId", "roomId", "exportId", "receivedAt"]),
      data: pack(stored),
    });
  }
  result.ResultVersion = (data.scoreVersions || []).map((x) => ({ ...x }));
  result.EvidenceFile = evidence.rows();
  data.audits.forEach((x, i) =>
    result.AuditLog.push({
      id: String(i).padStart(7, "0"),
      at: x.at || null,
      action: x.action || null,
      data: pack(x),
    }),
  );
  return result;
};
export function decodeOffice(snapshot) {
  snapshot = mediaRows(snapshot, false);
  snapshot = normalizeOfficeSnapshot(snapshot);
  const records = (t) => snapshot[t];
  const next = {
    version: 2,
    subjects: [],
    questions: [],
    matrices: [],
    papers: [],
    campaigns: [],
    imports: [],
    audits: [],
  };
  const decode = (t, override) =>
    records(t).map((r) => ({ ...parse(r.data), ...valueRow(r, override) }));
  next.subjects = decode("Subject", ["id", "code", "name"]);
  next.questions = decode("Question", [
    "id",
    "subjectId",
    "outcomeCode",
    "difficulty",
    "type",
    "stem",
  ]).map((q) => {
    delete q.version;
    delete q.revisionHistory;
    return q;
  });
  next.matrices = decode("ExamMatrix", ["id", "code", "name", "archivedAt"]);
  next.papers = decode("ExamPaper", ["id", "campaignId", "title", "status"]);
  const hydrate = createEvidenceReader(snapshot.EvidenceFile);
  next.imports = decode("ResultImport", [
    "id",
    "campaignId",
    "roomId",
    "exportId",
    "receivedAt",
  ]).map((x) =>
    Array.isArray(x.incidents)
      ? { ...x, incidents: x.incidents.map(hydrate) }
      : x,
  );
  next.scoreVersions = (snapshot.ResultVersion || []).map((x) => ({ ...x }));
  next.audits = records("AuditLog")
    .sort((a, b) => a.id.localeCompare(b.id))
    .map((r) => parse(r.data));
  const campaignMap = new Map();
  for (const c of decode("Campaign", [
    "id",
    "code",
    "name",
    "plannedStart",
    "durationMinutes",
    "exportedAt",
  ])) {
    Object.assign(c, hydrateCampaignSubjects(c, records("CampaignSubject")));
    c.students = [];
    c.proctors = [];
    c.operator = null;
    c.rooms = [];
    next.campaigns.push(c);
    campaignMap.set(c.id, c);
  }
  for (const s of decode("Student", [
    "campaignId",
    "code",
    "name",
    "className",
  ]))
    campaignMap.get(s.campaignId)?.students.push(s);
  for (const p of decode("Proctor", ["campaignId", "code", "name"]))
    campaignMap.get(p.campaignId)?.proctors.push(p);
  for (const op of decode("CampaignOperator", ["campaignId", "code", "name"])) {
    const c = campaignMap.get(op.campaignId);
    if (c) c.operator = op;
  }
  const roomMap = new Map();
  for (const r of decode("ExamRoom", [
    "id",
    "campaignId",
    "code",
    "physicalCode",
    "lockedAt",
  ])) {
    r.students = [];
    r.proctorCodes = [];
    const c = campaignMap.get(r.campaignId);
    if (c) c.rooms.push(r);
    roomMap.set(r.id, r);
  }
  for (const [table, key, target] of [
    ["RoomStudent", "studentCode", "students"],
    ["RoomProctor", "proctorCode", "proctorCodes"],
  ]) {
    for (const x of records(table).sort((a, b) => a.position - b.position))
      roomMap.get(x.roomId)?.[target].push(x[key]);
  }
  // Preserve the exported state object reference used by the HTTP server.
  return next;
}
