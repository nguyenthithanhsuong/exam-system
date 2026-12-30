import { mediaRows } from "./tables.mjs";
import {
  createEvidenceWriter,
  createEvidenceReader,
} from "./evidence-storage.mjs";
const pack = JSON.stringify,
  parse = JSON.parse;
export const emptyRoomState = () => ({
  version: 1,
  bundle: null,
  startedAt: null,
  attempts: {},
  presence: {},
  studentLogins: {},
  incidents: [],
  extensions: {},
  audit: [],
  exports: [],
  acknowledged: null,
  lastPurge: null,
  lastCancellation: null,
  queue: [],
});
const answerId = (attemptId, questionId) =>
  Buffer.from(attemptId).toString("hex") +
  ":" +
  Buffer.from(questionId).toString("hex");
function encodeAnswers(id, answers, versions = {}) {
  if (answers == null) return [];
  if (typeof answers !== "object" || Array.isArray(answers))
    throw Error("Invalid attempt answers");
  return Object.entries(answers).map(([questionId, choice]) => {
    if (!Number.isInteger(choice) || choice < 0 || choice > 3)
      throw Error("Invalid original answer index");
    const version = Object.hasOwn(versions, questionId)
      ? versions[questionId]
      : 0;
    if (!Number.isInteger(version) || version < 0 || version > 2147483647)
      throw Error("Invalid answer version");
    return {
      id: answerId(id, questionId),
      attemptId: id,
      questionId,
      choice,
      version,
    };
  });
}
const presenceFields = [
  "lastSeenAt",
  "firstSeenAt",
  "visibility",
  "visibilityChanges",
];
const loginFields = {
  hash: "loginHash",
  bundleId: "loginBundleId",
  expiresAt: "loginExpiresAt",
  loginAt: "loginAt",
  lastSeenAt: "loginLastSeenAt",
};
const pick = (obj, fields) =>
  Object.fromEntries(
    fields.filter((k) => obj?.[k] != null).map((k) => [k, obj[k]]),
  );
function connectionRow(state, code) {
  const p = Object.hasOwn(state.presence || {}, code)
      ? state.presence[code]
      : null,
    l = Object.hasOwn(state.studentLogins || {}, code)
      ? state.studentLogins[code]
      : null;
  if (!p && !l) return null;
  return {
    id: code,
    hasPresence: !!p,
    hasLogin: !!l,
    ...Object.fromEntries(presenceFields.map((k) => [k, p?.[k] ?? null])),
    ...Object.fromEntries(
      Object.entries(loginFields).map(([k, column]) => [
        column,
        l?.[k] ?? null,
      ]),
    ),
  };
}
const connectionRows = (state) =>
  [
    ...new Set([
      ...Object.keys(state.presence || {}),
      ...Object.keys(state.studentLogins || {}),
    ]),
  ]
    .map((code) => connectionRow(state, code))
    .filter(Boolean);
// Upgrade exported pre-normalization snapshots after checksum verification. Never touch archived envelopes.
export function normalizeLanSnapshot(snapshot) {
  let answers = snapshot.AttemptAnswer,
    attempts = snapshot.StudentAttempt;
  if (!Array.isArray(answers)) {
    answers = [];
    attempts = attempts.map((row) => {
      const {
        answers: oldAnswers,
        answerVersions,
        ...detail
      } = parse(row.data);
      answers.push(...encodeAnswers(row.id, oldAnswers, answerVersions));
      return { ...row, data: pack(detail) };
    });
  } else if (answers.some((a) => !Object.hasOwn(a, "version"))) {
    answers = answers.map((a) => ({ ...a, version: a.version ?? 0 }));
  }
  let connections = snapshot.StudentPresence,
    main = snapshot.RoomSession;
  if (!Array.isArray(connections)) {
    connections = [];
    main = main.map((row) => {
      const { presence, studentLogins, ...header } = parse(row.data);
      connections.push(...connectionRows({ presence, studentLogins }));
      return { ...row, data: pack(header) };
    });
  }
  return {
    ...snapshot,
    StudentAttempt: attempts,
    AttemptAnswer: answers,
    RoomSession: main,
    StudentPresence: connections,
  };
}
const attemptRow = (id, x) => {
  const { answers, answerVersions, ...detail } = x;
  return {
    id,
    status: x.status,
    enteredAt: x.enteredAt || null,
    submittedAt: x.submittedAt || null,
    data: pack(detail),
  };
};
const auditRow = (x, i) => ({
  id: String(i).padStart(8, "0"),
  at: x.at || null,
  action: x.action || null,
  data: pack(x),
});
export function lanHeaderRow(state) {
  const {
      attempts,
      incidents,
      audit,
      exports,
      presence,
      studentLogins,
      ...header
    } = state,
    b = state.bundle;
  return {
    id: 1,
    bundleId: b?.bundleId || null,
    campaignId: b?.campaign?.id || null,
    roomCode: b?.room?.code || null,
    startedAt: state.startedAt || null,
    data: pack(header),
  };
}
// Only the selected attempt and newly appended audit events are encoded.
export function encodeStudentDelta(
  state,
  code,
  prior,
  { connection = false, questionId = null } = {},
) {
  const a = Object.hasOwn(state.attempts, code) ? state.attempts[code] : null;
  const count = prior.RoomAudit.length;
  if (state.audit.length < count)
    throw Error("Student delta cannot truncate audit history");
  const before = {
    StudentAttempt: prior.StudentAttempt.filter((x) => x.id === code),
    AttemptAnswer: prior.AttemptAnswer.filter(
      (x) =>
        x.attemptId === code &&
        (questionId === null || x.questionId === questionId),
    ),
    RoomAudit: [],
  };
  // A question-scoped update must never delete/replace unrelated answers.
  const selected =
    questionId === null
      ? a?.answers
      : a && Object.hasOwn(a.answers, questionId)
        ? { [questionId]: a.answers[questionId] }
        : {};
  const after = {
    StudentAttempt: a ? [attemptRow(code, a)] : [],
    AttemptAnswer: a ? encodeAnswers(code, selected, a.answerVersions) : [],
    RoomAudit: state.audit.slice(count).map((x, i) => auditRow(x, count + i)),
  };
  if (connection) {
    before.StudentPresence = prior.StudentPresence.filter((x) => x.id === code);
    const row = connectionRow(state, code);
    after.StudentPresence = row ? [row] : [];
  }
  return { before, after };
}
const rows = (state, evidence) => ({
  StudentAttempt: Object.entries(state.attempts).map(([id, x]) =>
    attemptRow(id, x),
  ),
  AttemptAnswer: Object.entries(state.attempts).flatMap(([id, x]) =>
    encodeAnswers(id, x.answers, x.answerVersions),
  ),
  StudentPresence: connectionRows(state),
  RoomIncident: state.incidents.map((x) => ({
    id: x.id,
    at: x.at,
    category: x.category || null,
    studentCode: x.studentCode || null,
    reportedBy: x.reportedBy || null,
    data: pack(evidence.incident(x)),
  })),
  RoomAudit: state.audit.map(auditRow),
  ResultExport: state.exports.map((x, i) => ({
    id: String(i).padStart(8, "0"),
    exportId: x.exportId,
    createdAt: x.createdAt || null,
    checksum: x.checksum || null,
    data: pack(x),
  })),
});

export function encodeLan(state) {
  const evidence = createEvidenceWriter();
  const result = {
    RoomSession: [lanHeaderRow(state)],
    ...rows(state, evidence),
  };
  return { ...result, EvidenceFile: evidence.rows() };
}
export function decodeLan(snapshot) {
  snapshot = mediaRows(snapshot, false);
  snapshot = normalizeLanSnapshot(snapshot);
  const main = snapshot.RoomSession.find((x) => x.id === 1),
    header = main ? parse(main.data) : emptyRoomState();
  const result = {
    ...emptyRoomState(),
    ...header,
    attempts: {},
    incidents: [],
    audit: [],
    exports: [],
  };
  for (const row of snapshot.StudentAttempt)
    result.attempts[row.id] = {
      ...parse(row.data),
      answers: Object.create(null),
      answerVersions: Object.create(null),
      status: row.status,
      enteredAt: row.enteredAt,
      submittedAt: row.submittedAt,
    };
  for (const a of snapshot.AttemptAnswer) {
    if (!Object.hasOwn(result.attempts, a.attemptId))
      throw Error("Orphan answer");
    Object.defineProperty(result.attempts[a.attemptId].answers, a.questionId, {
      value: a.choice,
      enumerable: true,
      writable: true,
      configurable: true,
    });
    Object.defineProperty(
      result.attempts[a.attemptId].answerVersions,
      a.questionId,
      {
        value: a.version,
        enumerable: true,
        writable: true,
        configurable: true,
      },
    );
  }
  // Retain plain-object API shape for existing callers and tests.
  for (const a of Object.values(result.attempts)) {
    a.answers = { ...a.answers };
    a.answerVersions = { ...a.answerVersions };
  }
  result.presence = {};
  result.studentLogins = {};
  for (const row of snapshot.StudentPresence) {
    if (row.hasPresence)
      Object.defineProperty(result.presence, row.id, {
        value: pick(row, presenceFields),
        enumerable: true,
        writable: true,
        configurable: true,
      });
    if (row.hasLogin)
      Object.defineProperty(result.studentLogins, row.id, {
        value: Object.fromEntries(
          Object.entries(loginFields)
            .filter(([k, col]) => row[col] != null)
            .map(([k, col]) => [k, row[col]]),
        ),
        enumerable: true,
        writable: true,
        configurable: true,
      });
  }
  const hydrate = createEvidenceReader(snapshot.EvidenceFile);
  result.incidents = snapshot.RoomIncident.map((x) =>
    hydrate({
      ...parse(x.data),
      at: x.at,
      category: x.category,
      studentCode: x.studentCode,
      reportedBy: x.reportedBy,
    }),
  );
  result.audit = [...snapshot.RoomAudit]
    .sort((a, b) => a.id.localeCompare(b.id))
    .map((x) => parse(x.data));
  result.exports = [...snapshot.ResultExport]
    .sort((a, b) => a.id.localeCompare(b.id))
    .map((x) => ({
      ...parse(x.data),
      exportId: x.exportId,
      createdAt: x.createdAt,
      checksum: x.checksum,
    }));
  return result;
}
