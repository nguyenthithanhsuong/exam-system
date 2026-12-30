#!/usr/bin/env node
import { serveUiAsset, uiPolicy } from "../shared/ui-static.mjs";
import { viewForPath, lanRouteForPath } from "../ui/page-routes.js";
import { createFileRequestLimiter } from "../shared/request-limits.mjs";
import { readFileSync, createReadStream, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { pipeline } from "node:stream/promises";
import {
  validateCampaignKey,
  assertPackageInKey,
  assertUniquePackages,
} from "../shared/campaign-handoff.mjs";
import { lanRouteAllowed } from "./role-policy.mjs";
import { normalizeProctorAccounts, proctorAccountKey } from "./proctor-accounts.mjs";
import { sessionCompletion } from "./session-lifecycle.mjs";
import { createLoginThrottle } from "../shared/login-throttle.mjs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  createId,
  isToken,
  seal,
  unseal,
  digestEnvelope,
  makePin,
  pinHash,
} from "./secure.mjs";
import { createHash, createHmac } from "node:crypto";
import { readJson, respond, fail } from "./io.mjs";
import { openLanStore, emptyRoomState } from "../postgres/stores.mjs";
import { openMultiRoomStore } from "../postgres/multi-room-store.mjs";
import { connect } from "../postgres/client.mjs";
import { verifyPin } from "../postgres/passwords.mjs";
import { createPersistentRegistry } from "../postgres/persistent-auth.mjs";
import {
  versionedAnswer,
  submittedResult,
  canReadSubmission,
} from "./student-exam-domain.mjs";
import {
  captureAttemptDetail,
  terminalStatus,
  RESULT_MAX_CIPHERTEXT,
} from "../shared/attempt-detail.mjs";
import {
  encodeExchangeXlsx,
  decodeExchangeXlsx,
} from "../shared/exchange-xlsx.mjs";
import { encodeExamFile, decodeExamFile } from "../shared/exam-file.mjs";
import { normalizeExamMedia } from "../shared/exam-media.mjs";
import { unzipOffice, zipOfficeToFile } from "../shared/office-xlsx.mjs";
const here = dirname(fileURLToPath(import.meta.url));
const limitFileRequest = createFileRequestLimiter({
  limit: Number(process.env.FILE_REQUESTS_PER_MINUTE || 240),
});
if (!process.env.ROOM_ADMIN_TOKEN || process.env.ROOM_ADMIN_TOKEN.length < 24)
  throw Error("Cần ROOM_ADMIN_TOKEN bí mật ít nhất 24 ký tự");
if (!process.env.EXAM_TRANSFER_KEY || process.env.EXAM_TRANSFER_KEY.length < 32)
  throw Error("Cần EXAM_TRANSFER_KEY ít nhất 32 ký tự");
const db = await connect("thi");
const legacyRoomStore = await openLanStore(db);
const roomStore = await openMultiRoomStore(db, legacyRoomStore.state);
await roomStore.select(roomStore.initialRoomCode);
let state = roomStore.state;
let reusableState = false;
const reusableRoutes = new Set([
  "GET /api/student/entry",
  "GET /api/student/attempt",
  "GET /api/student/incidents",
  "POST /api/student/answer",
  "POST /api/student/mark",
  "POST /api/student/navigate",
  "POST /api/student/heartbeat",
  "POST /api/student/submit",
]);
async function refreshState() {
  const reuse = reusableState;
  reusableState = false;
  await roomStore.refresh({ reuse });
  state = roomStore.state;
}
async function selectRoom(roomCode) {
  if (!roomStore.isConfiguredRoom(roomCode))
    error("Phòng thi không thuộc 5 phòng được cấu hình", 404);
  await roomStore.select(roomCode);
  state = roomStore.state;
}
if (state.bundle?.operator) {
  delete state.bundle.operator;
  roomStore.state = state;
  await roomStore.save();
}
const save = async () => {
  roomStore.state = state;
  await roomStore.save();
};
const registry = createPersistentRegistry(
    db.authSession,
    "thi",
    process.env.ROOM_ADMIN_TOKEN,
  ),
  failedLogins = createLoginThrottle({
  limit: 5,
  windowMs: 0,
});
const ONLINE_WINDOW_MS = 35_000;
const sessionHash = (token) => createHash("sha256").update(token).digest("hex");
const studentLogin = (code) => state.studentLogins?.[code];
const isLoginActive = (code) => {
  const login = studentLogin(code);
  return (
    !!login &&
    login.bundleId === state.bundle?.bundleId &&
    login.expiresAt > now() &&
    now() - Date.parse(login.lastSeenAt || login.loginAt) < 90_000 &&
    !["SUBMITTED", "AUTO_SUBMITTED", "ABSENT", "DISQUALIFIED"].includes(
      currentStatus(code),
    )
  );
};
function orderFor(code, questionId) {
  const stored = state.attempts[code]?.optionOrders?.[questionId];
  if (stored) return stored;
  return [0, 1, 2, 3].sort((a, b) => {
    const digest = (i) =>
      createHmac("sha256", process.env.EXAM_TRANSFER_KEY)
        .update(`${state.bundle.bundleId}|${code}|${questionId}|choice|${i}`)
        .digest("hex");
    return digest(a).localeCompare(digest(b));
  });
}
function arrangedQuestions(code) {
  const stored = state.attempts[code]?.questionOrder;
  if (stored) {
    const byId = new Map(state.bundle.paper.questions.map((q) => [q.id, q]));
    return stored.map((id) => byId.get(id));
  }
  return [...state.bundle.paper.questions].sort((a, b) => {
    const digest = (q) =>
      createHmac("sha256", process.env.EXAM_TRANSFER_KEY)
        .update(`${state.bundle.bundleId}|${code}|question|${q.id}`)
        .digest("hex");
    return digest(a).localeCompare(digest(b));
  });
}

const text = (x, n = 400) =>
  String(x ?? "")
    .trim()
    .slice(0, n);
const error = (message, status = 400) => fail(message, status);
const fullPin = (candidate, expected) => verifyPin(candidate, expected);
const proctorAccountFor = (campaignId, code) =>
  roomStore.accounts?.proctors?.[proctorAccountKey(campaignId, code)] ||
  Object.values(roomStore.accounts?.proctors || {}).find(
    (account) => account?.campaignId === campaignId &&
      String(account?.code || "").toUpperCase() === String(code || "").toUpperCase(),
  ) || null;
const bundleAssignsProctor = (bundle, code) =>
  (bundle?.proctors || []).some(
    (person) => String(person?.code || "").toUpperCase() === String(code || "").toUpperCase(),
  );
const now = () => Date.now();
const authHeader = (req) =>
  String(req.headers.authorization || "").replace(/^Bearer\s+/i, "");
const requestSessions = new WeakMap();
const sessionFor = (req) => {
  if (!requestSessions.has(req))
    requestSessions.set(req, registry.access(authHeader(req)));
  return requestSessions.get(req);
};
const asAdmin = async (req) => {
  const bearer = authHeader(req),
    s = await sessionFor(req);
  if (
    s?.exp > now() &&
    (s.role === "ADMIN" ||
      (s.role === "CHAIR" && s.campaignId === state.bundle?.campaign?.id))
  )
    return s;
  if (!isToken(bearer, process.env.ROOM_ADMIN_TOKEN))
    error("Cần quyền quản trị phòng thi", 401);
  return { role: "ADMIN", code: "ADMIN" };
};
const asRoomStaff = async (req, roles = ["ADMIN", "CHAIR", "PROCTOR"]) => {
  const session = await sessionFor(req);
  const token = authHeader(req);
  if (isToken(token, process.env.ROOM_ADMIN_TOKEN)) {
    if (!roles.includes("ADMIN"))
      error("Không đủ quyền nhân sự phòng thi", 403);
    return { role: "ADMIN", code: "ADMIN" };
  }
  if (!session || session.exp <= now() || !roles.includes(session.role))
    error("Cần quyền nhân sự phòng thi", 401);
  if (
    session.role === "CHAIR" &&
    !new URL(req.url, "http://localhost").pathname.startsWith("/api/chair/") &&
    session.campaignId !== state.bundle?.campaign?.id
  )
    error("Tài khoản Chủ tịch không thuộc kỳ thi của phòng này", 403);
  if (
    session.role === "PROCTOR" &&
    (session.bundleId !== state.bundle?.bundleId ||
      !state.bundle?.proctors?.some((p) => p.code === session.code))
  )
    error("Giám thị không được phân công tại phòng này", 403);
  return session;
};
const asUser = async (req, roles, { allowFinished = false } = {}) => {
  const s = await sessionFor(req);
  if (
    !s ||
    s.bundleId !== state.bundle?.bundleId ||
    s.exp < now() ||
    !roles.includes(s.role)
  )
    error("Phiên đăng nhập hết hạn hoặc không đủ quyền", 403);
  if (s.role === "STUDENT" && currentStatus(s.code) === "DISQUALIFIED")
    error("Sinh viên đã bị đình chỉ thi", 403);
  if (
    allowFinished &&
    canReadSubmission(s, state.bundle?.bundleId, state.attempts[s.code])
  )
    return s;
  if (
    s.role === "STUDENT" &&
    allowFinished &&
    currentStatus(s.code) === "ABSENT"
  )
    return s;
  if (
    s.role === "STUDENT" &&
    (!isLoginActive(s.code) ||
      studentLogin(s.code)?.hash !== sessionHash(s.sid))
  )
    error("Phiên đã đăng xuất hoặc bị quản trị viên thu hồi", 403);
  return s;
};
const asUserOrAdmin = async (req, options) => {
  try {
    return await asAdmin(req);
  } catch {}
  return await asUser(req, ["STUDENT"], options);
};
function authorizeLanRoute(role, method, path, session, bearer) {
  if (isToken(bearer, process.env.ROOM_ADMIN_TOKEN)) role = "ADMIN";
  if (
    !lanRouteAllowed({
      role,
      method,
      path,
      campaignId: session?.campaignId,
      roomCampaignId: state.bundle?.campaign?.id,
    })
  )
    error("Không có quyền truy cập chức năng hoặc phòng thi này", 403);
}
const ensureBundle = () => state.bundle || error("Chưa nhập gói thi");
const persist = () => save();
const persistStudent = async (code, options) => {
  roomStore.state = state;
  await roomStore.saveStudent(code, options);
};
const resultFor = (code) =>
  submittedResult(state.attempts[code], state.bundle?.paper.questions || []);
const event = (action, details = {}) =>
  state.audit.push({ at: new Date().toISOString(), action, ...details });
const deadlineFor = (code) => {
  if (!state.startedAt) return null;
  return new Date(
    Date.parse(state.startedAt) +
      (state.bundle.campaign.durationMinutes + (state.extensions[code] || 0)) *
        60_000,
  ).toISOString();
};
const isPast = (code) => {
  const d = deadlineFor(code);
  return d && now() >= Date.parse(d);
};
async function finishExpired() {
  if (roomStore.isArchived || !state.bundle || !state.startedAt) return false;
  let dirty = false;
  for (const [code, a] of Object.entries(state.attempts)) {
    if (a.status === "IN_PROGRESS" && isPast(code)) {
      a.status = "AUTO_SUBMITTED";
      a.submittedAt = deadlineFor(code);
      delete (state.studentLogins || {})[code];
      event("ATTEMPT_AUTO_SUBMITTED", { studentCode: code });
      dirty = true;
    }
  }
  if (dirty) await persist();
  const closed = await autoCloseCompletedSession();
  return dirty || closed;
}
async function touchStudent(
  code,
  visibility = "unknown",
  { defer = false } = {},
) {
  if (
    roomStore.isArchived || !state.bundle ||
    ["SUBMITTED", "AUTO_SUBMITTED", "ABSENT", "DISQUALIFIED"].includes(
      currentStatus(code),
    )
  )
    return false;
  const at = new Date().toISOString();
  const prior = state.presence?.[code];
  state.presence ||= {};
  const valid = ["visible", "hidden", "blurred", "unknown"].includes(visibility)
    ? visibility
    : "unknown";
  if (
    prior &&
    now() - Date.parse(prior.lastSeenAt) < 5000 &&
    (valid === "unknown" || prior.visibility === valid)
  )
    return false;
  if (state.studentLogins?.[code]) state.studentLogins[code].lastSeenAt = at;
  state.presence[code] = {
    lastSeenAt: at,
    firstSeenAt: prior?.firstSeenAt || at,
    visibility: valid === "unknown" ? prior?.visibility || "unknown" : valid,
    visibilityChanges:
      (prior?.visibilityChanges || 0) +
      (prior &&
      prior.visibility !== "unknown" &&
      valid !== "unknown" &&
      prior.visibility !== valid
        ? 1
        : 0),
  };
  if (prior && valid !== "unknown" && prior.visibility !== valid)
    event("STUDENT_VISIBILITY_CHANGED", {
      studentCode: code,
      previous: prior.visibility,
      visibility: valid,
    });
  if (prior && now() - Date.parse(prior.lastSeenAt) > ONLINE_WINDOW_MS)
    event("STUDENT_RECONNECTED", {
      studentCode: code,
      previousLastSeenAt: prior.lastSeenAt,
    });
  if (!defer) await persistStudent(code, { connection: true });
  return true;
}
function studentMetrics(s) {
  const p = state.presence?.[s.code],
    a = state.attempts[s.code],
    status = currentStatus(s.code);
  const lastMs = Date.parse(p?.lastSeenAt || "");
  const online =
    Number.isFinite(lastMs) &&
    now() - lastMs <= ONLINE_WINDOW_MS &&
    !["SUBMITTED", "AUTO_SUBMITTED", "ABSENT", "DISQUALIFIED"].includes(status);
  const secondsLeft = deadlineFor(s.code)
    ? Math.max(0, Math.ceil((Date.parse(deadlineFor(s.code)) - now()) / 1000))
    : null;
  return {
    code: s.code,
    name: s.name,
    status,
    deadline: deadlineFor(s.code),
    enteredAt: a?.enteredAt || null,
    submittedAt: a?.submittedAt || null,
    lastSeenAt: p?.lastSeenAt || null,
    online,
    visibility: p?.visibility || "unknown",
    visibilityChanges: p?.visibilityChanges || 0,
    answered: Object.keys(a?.answers || {}).length,
    questionCount: state.bundle?.paper.questions.length || 0,
    secondsLeft,
    extensions: state.extensions[s.code] || 0,
    loginStatus: isLoginActive(s.code) ? "SIGNED_IN" : "SIGNED_OUT",
    loginAt: studentLogin(s.code)?.loginAt || null,
  };
}
function monitorData() {
  const students = state.bundle.students.map(studentMetrics);
  const count = (status) => students.filter((s) => s.status === status).length;
  const summary = {
    total: students.length,
    online: students.filter((s) => s.online).length,
    active: count("IN_PROGRESS"),
    waiting: count("WAITING") + count("NOT_STARTED"),
    submitted: count("SUBMITTED"),
    autoSubmitted: count("AUTO_SUBMITTED"),
    absent: count("ABSENT"),
    disqualified: count("DISQUALIFIED"),
    notConnected: students.filter(
      (s) =>
        !s.online &&
        !["SUBMITTED", "AUTO_SUBMITTED", "ABSENT", "DISQUALIFIED"].includes(
          s.status,
        ),
    ).length,
    answered: students.reduce((n, s) => n + s.answered, 0),
    totalAnswers: students.reduce((n, s) => n + s.questionCount, 0),
    newIncidents: state.incidents.filter((i) => i.status === "NEW" || !i.status)
      .length,
    signedIn: students.filter((s) => s.loginStatus === "SIGNED_IN").length,
  };
  return { students, summary };
}
const currentStatus = (code) => {
  const a = state.attempts[code];
  if (roomStore.isArchived) return terminalStatus(a?.status) ? a.status : "ABSENT";
  if (a?.status === "DISQUALIFIED") return a.status;
  if (!state.startedAt) return "NOT_STARTED";
  if (a?.status === "SUBMITTED") return "SUBMITTED";
  if (
    a?.status === "ABSENT" ||
    a?.status === "AUTO_SUBMITTED" ||
    a?.status === "DISQUALIFIED"
  )
    return a.status;
  if (isPast(code))
    return a?.status === "IN_PROGRESS" ? "AUTO_SUBMITTED" : "ABSENT";
  return a?.status || "WAITING";
};
function publicRoom(actor = null) {
  const b = ensureBundle();
  const monitor = monitorData();
  return {
    campaign: b.campaign,
    room: b.room,
    paper: {
      title: b.paper.title,
      questionCount: b.paper.questions.length,
      subjects: [...new Set(b.paper.questions.map((q) => q.subjectName))],
    },
    startedAt: state.startedAt,
    archived: roomStore.isArchived,
    primaryProctorCode: b.proctors[0]?.code || null,
    proctorRole: actor?.role === "PROCTOR"
      ? (actor.code === b.proctors[0]?.code ? "PRIMARY" : "SECONDARY")
      : null,
    ...monitor,
    incidents: state.incidents.map((i) => ({
      id: i.id,
      at: i.at,
      category: i.category,
      message: i.message,
      studentCode: i.studentCode,
      reportedBy: i.reportedBy,
      status: i.status || "NEW",
      hasAttachment: !!i.attachment || !!i.attachments?.length,
    })),
  };
}
function ensureAttempt(student) {
  const b = ensureBundle();
  if (!state.startedAt) return null;
  const status = currentStatus(student);
  if (terminalStatus(status)) return null;
  if (!state.attempts[student]) {
    state.attempts[student] = {
      answers: {},
      status: "IN_PROGRESS",
      enteredAt: new Date().toISOString(),
      recordedFrom: new Date().toISOString(),
    };
    event("ATTEMPT_STARTED", { studentCode: student });
  }
  const a = state.attempts[student];
  if (!a.questionOrder) {
    a.questionOrder = arrangedQuestions(student).map((q) => q.id);
    a.optionOrders = Object.fromEntries(
      a.questionOrder.map((id) => [id, orderFor(student, id)]),
    );
    if (!a.recordedFrom) a.recordedFrom = new Date().toISOString();
  }

  return a;
}
function getAttempt(student) {
  const b = ensureBundle();
  if (roomStore.isArchived) return resultFor(student) || {status:currentStatus(student),closed:true};
  if (!state.startedAt)
    return { status: "NOT_STARTED", plannedStart: b.campaign.plannedStart };
  const status = currentStatus(student);
  if (terminalStatus(status))
    return resultFor(student) || { status, closed: true };
  const a = ensureAttempt(student);
  const answers = Object.fromEntries(
    Object.entries(state.attempts[student].answers || {}).map(
      ([id, answer]) => [id, orderFor(student, id).indexOf(answer)],
    ),
  );
  return {
    status: "IN_PROGRESS",
    deadline: deadlineFor(student),
    answers,
    answerVersions: { ...(state.attempts[student].answerVersions || {}) },
    marked: state.attempts[student].marked || [],
    questions: arrangedQuestions(student).map(
      ({
        id,
        subjectName,
        outcomeCode,
        difficulty,
        stem,
        choices,
        attachments,
      }) => ({
        id,
        subjectName,
        outcomeCode,
        difficulty,
        stem,
        choices: orderFor(student, id).map((index) => choices[index]),
        attachments: attachments || [],
      }),
    ),
  };
}
function buildResult() {
  const b = ensureBundle();
  if (!state.startedAt) error("Phòng chưa bắt đầu thi");
  const notEnded = b.students.filter(
    (s) =>
      !["SUBMITTED", "AUTO_SUBMITTED", "ABSENT", "DISQUALIFIED"].includes(
        currentStatus(s.code),
      ),
  );
  if (notEnded.length)
    error(
      `Còn ${notEnded.length} sinh viên chưa hoàn thành hoặc chưa hết giờ; không được xuất kết quả sớm`,
    );
  const attempts = b.students.map((student) => {
    const status = currentStatus(student.code);
    return {
      studentCode: student.code,
      status,
      answers: ["ABSENT", "DISQUALIFIED"].includes(status)
        ? {}
        : { ...(state.attempts[student.code]?.answers || {}) },
      extensions: state.extensions[student.code] || 0,
      attemptDetail: captureAttemptDetail(
        state.attempts[student.code],
        deadlineFor(student.code),
        state.presence?.[student.code],
      ),
    };
  });
  const exportId = createId();
  const result = {
    version: 1,
    exportId,
    bundleId: b.bundleId,
    campaignId: b.campaign.id,
    roomId: b.room.id,
    exportedAt: new Date().toISOString(),
    startedAt: state.startedAt,
    attempts,
    incidents: state.incidents,
    audit: state.audit,
  };
  if (Buffer.byteLength(JSON.stringify(result), "utf8") > RESULT_MAX_CIPHERTEXT)
    error(
      "Gói kết quả vượt 32 MB dữ liệu gốc; cần hỗ trợ kỹ thuật để bàn giao an toàn",
      413,
    );
  return result;
}
const autoClosingBundles = new Set();
async function autoCloseCompletedSession() {
  const bundle = state.bundle;
  // A chair-triggered force-stop must retain the established export/close
  // workflow. Normal completion (all submitted/expired/absent/disqualified)
  // can close automatically; force-stop remains an explicit chair decision.
  if (roomStore.isArchived || state.operatorClosureRequired) return false;
  if (!bundle?.bundleId || !state.startedAt || !bundle.students?.length) return false;
  const completion = sessionCompletion(bundle, (code) => currentStatus(code));
  if (!completion.complete || autoClosingBundles.has(bundle.bundleId)) return false;
  const bundleId = bundle.bundleId;
  const roomCode = String(bundle.room?.code || roomStore.activeRoomCode || "").toUpperCase();
  if (!roomCode) return false;
  autoClosingBundles.add(bundleId);
  try {
    // Finalize an internal result before releasing the physical room. The
    // chair can download/hand it off later; the next scheduled session can
    // be promoted immediately without waiting for the planned end time.
    event("ROOM_AUTO_CLOSED", {
      by: "SYSTEM",
      bundleId,
      reason: "ALL_STUDENTS_TERMINAL",
    });
    if (!state.exports.length) {
      const results = buildResult();
      const envelope = seal("exam-result", results);
      state.exports.push({
        exportId: results.exportId,
        envelope,
        checksum: digestEnvelope(envelope),
        createdAt: results.exportedAt,
        internalOnly: true,
      });
      event("RESULT_FINALIZED_INTERNAL", {
        exportId: results.exportId,
        reason: "ALL_STUDENTS_TERMINAL",
      });
      roomStore.state = state;
    }
    const closure = await roomStore.closeBundle(
      "Tất cả sinh viên đã hoàn tất; hệ thống tự động chốt phiên và chuyển phòng sang phiên kế tiếp.",
      `CLOSE_${roomCode}`,
      false,
    );
    state = roomStore.state;
    // Keep existing credentials/tokens valid for the immutable archived session.
    return Boolean(closure?.closed);
  } finally {
    autoClosingBundles.delete(bundleId);
  }
}

async function importBundle(container, preview = false, options = {}) {
  let b;
  try {
    b = unseal("exam-package", container);
  } catch {
    error("Gói thi không hợp lệ hoặc không xác thực được", 400);
  }
  if (!b || typeof b !== "object" || Array.isArray(b))
    error("Gói thi không hợp lệ", 400);
  if (
    b.bundleId === state.bundle?.bundleId ||
    state.queue?.some((x) => x.bundleId === b.bundleId)
  )
    error("Gói thi đã được nhập hoặc đang trong danh sách chờ", 409);
  if (
    b.version !== 1 ||
    !b.bundleId ||
    !b.campaign?.id ||
    !b.room?.id ||
    !Array.isArray(b.paper?.questions) ||
    !b.paper.questions.length ||
    !Array.isArray(b.students) ||
    !b.students.length ||
    !Array.isArray(b.proctors) ||
    b.proctors.length !== 2
  )
    error("Gói thi thiếu thông tin bắt buộc");
  const targetRoomCode = options.deferAssignment
    ? ""
    : String(roomStore.activeRoomCode || "").toUpperCase();
  if (!options.deferAssignment && !roomStore.isConfiguredRoom(targetRoomCode))
    error("Chọn một trong năm phòng LAN trước khi nhập gói", 400);
  if (!options.deferAssignment && (await roomStore.hasPackage(b.bundleId)))
    error("This package is already imported in another room", 409);
  if (!options.deferAssignment) {
    await selectRoom(targetRoomCode);
    b.room = { ...b.room, code: targetRoomCode };
  }
  if (
    [...b.students, ...b.proctors].some(
      (p) =>
        !p ||
        typeof p.code !== "string" ||
        !p.code.trim() ||
        p.code !== p.code.toUpperCase(),
    )
  )
    error("Mã tài khoản gói thi không hợp lệ");
  if (b.paper.questions.some((q) => !q || typeof q.id !== "string" || !q.id))
    error("Câu hỏi không hợp lệ");
  const allCodes = [
    ...b.students.map((s) => s.code),
    ...b.proctors.map((p) => p.code),
  ];
  if (
    new Set(allCodes.map((code) => String(code).toUpperCase())).size !==
      allCodes.length ||
    allCodes.some((code) => String(code).toUpperCase() === "ADMIN")
  )
    error(
      "Trùng mã người dùng hoặc mã ADMIN được dành riêng cho quản trị phòng",
    );
  if (
    new Set(b.paper.questions.map((q) => q.id)).size !==
    b.paper.questions.length
  )
    error("Trùng câu hỏi");
  if (
    b.paper.questions.some(
      (q) =>
        !Array.isArray(q.choices) ||
        q.choices.length !== 4 ||
        !Number.isInteger(q.correctIndex) ||
        q.correctIndex < 0 ||
        q.correctIndex > 3,
    )
  )
    error("Đề không hỗ trợ câu hỏi ngoài trắc nghiệm một đáp án");
  for (const question of b.paper.questions)
    question.attachments = normalizeExamMedia(question.attachments || []);
  for (const p of b.students)
    if (!p.pinHash) error("Thiếu thông tin xác thực sinh viên");
  const onlyRuntimeIdentity = ({ code, name, className, pinHash }) => ({
    code,
    name,
    className,
    pinHash,
  });
  b.students = b.students.map(onlyRuntimeIdentity);
  b.proctors = b.proctors.map(({ code, name }) => ({ code, name }));
  delete b.operator;
  const summary = {
    bundleId: b.bundleId,
    campaignId: b.campaign.id,
    campaignName: b.campaign.name,
    subjectId: b.campaign.subjectId || b.room.subjectId || null,
    subjectName: b.campaign.subjectName || "",
    plannedStart: b.campaign.plannedStart || null,
    durationMinutes: b.campaign.durationMinutes || null,
    roomCode: b.room.code,
    physicalCode: b.room.physicalCode,
    paperTitle: b.paper.title,
    studentCount: b.students.length,
  };
  if (state.bundle && !options.deferAssignment)
    error(
      "Máy chủ này đã có gói thi. Chỉ được nhập một gói cho một phòng; hãy bàn giao và đóng ca cũ trước.",
      409,
    );
  if (preview)
    return {
      ...summary,
      questionCount: b.paper.questions.length,
      proctorCount: b.proctors.length,
      room: b.room,
      campaign: { name: b.campaign.name, code: b.campaign.code },
      paper: { title: b.paper.title },
      ...(options.includeBundle ? { validatedBundle: b } : {}),
    };
  if (options.deferAssignment)
    error("Gói chưa được gán phòng; dùng quy trình nhập nhiều gói", 409);
  state = {
    ...emptyRoomState(),
    bundle: b,
    queue: [],
    lastPurge: state.lastPurge || null,
    lastCancellation: state.lastCancellation || null,
  };
  await registry.revokeWhere({
    bundleId: b.bundleId,
    role: { in: ["STUDENT", "PROCTOR"] },
  });
  event("PACKAGE_IMPORTED", { bundleId: b.bundleId });
  await save();
  const credentials = await ensureRoleAccounts(b);
  return {
    bundleId: b.bundleId,
    room: b.room,
    campaign: b.campaign,
    studentCount: b.students.length,
    questionCount: b.paper.questions.length,
    proctorCount: b.proctors.length,
    credentials,
    queued: false,
  };
}

async function ensureRoleAccounts(
  bundle,
  { includeProctors = true, campaignKey = null, accountSnapshot = null } = {},
) {
  const accounts = structuredClone(accountSnapshot || roomStore.accounts || {});
  accounts.chairs ||= {};
  const normalizedProctors = normalizeProctorAccounts(accounts.proctors || {});
  accounts.proctors = normalizedProctors.proctors;
  accounts.campaignKeys ||= {};
  const campaignId = bundle.campaign.id;
  const newChairCode = `CT-${String(bundle.campaign.code || "KYTHI")
    .replace(/[^A-Z0-9-]/gi, "")
    .toUpperCase()}-${String(campaignId)
    .replace(/[^A-Z0-9-]/gi, "")
    .slice(-8)
    .toUpperCase()}`.slice(0, 50);
  const existingChair = Object.entries(accounts.chairs).find(
    ([, account]) => account.campaignId === campaignId,
  );
  const chairKey = existingChair?.[0] || `${campaignId}:${newChairCode}`;
  let chair = existingChair?.[1] || accounts.chairs[chairKey];
  if (campaignKey) {
    const previous = accounts.campaignKeys[campaignId];
    if (previous && JSON.stringify(previous) !== JSON.stringify(campaignKey))
      error("Key kỳ thi đã đăng ký với lịch khác; không được tự thay đổi", 409);
    accounts.campaignKeys[campaignId] = campaignKey;
  } else if (!chair || !accounts.campaignKeys[campaignId])
    error("Admin cần đăng ký key kỳ thi trước", 409);
  let chairPin;
  if (!chair || chair.campaignId !== campaignId) {
    chairPin = makePin();
    chair = {
      code: newChairCode,
      name: "Chủ tịch hội đồng",
      campaignId,
      pinHash: pinHash(chairPin),
      pinVault: seal("lan-role-pin", {
        role: "CHAIR",
        campaignId,
        code: newChairCode,
        pin: chairPin,
      }),
    };
    accounts.chairs[chairKey] = chair;
  } else if (campaignKey) {
    chairPin = unseal("lan-role-pin", chair.pinVault).pin;
  }
  const proctors = [];
  for (const [index, person] of (includeProctors ? bundle.proctors : []).entries()) {
    const code = String(person.code).toUpperCase();
    const role = index === 0 ? "PRIMARY" : "SECONDARY";
    const roomCode = String(bundle.room.code).toUpperCase();
    const key = proctorAccountKey(campaignId, code);
    let account = accounts.proctors[key];
    let pin;
    if (!account) {
      pin = makePin();
      account = {
        code,
        name: person.name,
        roomCode,
        roomCodes: [roomCode],
        bundleId: bundle.bundleId,
        bundleIds: [bundle.bundleId],
        campaignId,
        pinHash: pinHash(pin),
        pinVault: seal("lan-role-pin", {
          role: "PROCTOR",
          campaignId,
          code,
          pin,
        }),
      };
      accounts.proctors[key] = account;
    } else {
      pin = unseal("lan-role-pin", account.pinVault).pin;
      account.name = person.name || account.name || code;
      account.roomCodes = [...new Set([
        ...(Array.isArray(account.roomCodes) ? account.roomCodes : []),
        account.roomCode,
        String(bundle.room.code).toUpperCase(),
      ].filter(Boolean))].sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
      account.roomCode = account.roomCodes[0] || String(bundle.room.code).toUpperCase();
      account.bundleIds = [...new Set([
        ...(Array.isArray(account.bundleIds) ? account.bundleIds : []),
        account.bundleId,
        bundle.bundleId,
      ].filter(Boolean))];
      account.campaignId = campaignId;
      account.code = code;
    }
    const assignment = {
      bundleId: bundle.bundleId,
      roomCode,
      role,
      plannedStart: bundle.campaign?.plannedStart || null,
      subjectName: bundle.campaign?.subjectName || bundle.paper?.questions?.[0]?.subjectName || null,
    };
    account.assignments = [
      ...(Array.isArray(account.assignments) ? account.assignments : []).filter(
        (item) => item.bundleId !== bundle.bundleId,
      ),
      assignment,
    ];
    proctors.push({
      code,
      name: account.name || person.name,
      pin,
      roomCode,
      roomCodes: account.roomCodes || [account.roomCode],
      role,
      subjectName: assignment.subjectName,
      assignments: [assignment],
    });
  }
  if (!accountSnapshot) await roomStore.saveAccountData(() => accounts);
  return {
    ...(accountSnapshot ? { accounts } : {}),
    chair: campaignKey
      ? { code: chair.code, name: chair.name, pin: chairPin }
      : undefined,
    proctors,
  };
}

// One-time in-place migration from legacy bundle-scoped PINs to one stable
// campaign-scoped credential per proctor. One existing PIN is retained.
{
  const currentAccounts = roomStore.accounts || {};
  const migrated = normalizeProctorAccounts(currentAccounts.proctors || {});
  if (migrated.changed) {
    await roomStore.saveAccountData((accounts) => ({
      ...(accounts || {}),
      proctors: migrated.proctors,
    }));
  }
}

function decodeBatchPackage(item) {
  if (!item || typeof item !== "object" || Array.isArray(item))
    error("Mỗi mục nhập phải là một gói thi");
  if (item.format === "exam") {
    const bytes = Buffer.from(String(item.content || ""), "base64");
    if (!bytes.length || bytes.length > 9_000_000) error("Gói .exam rỗng hoặc vượt giới hạn 9 MB", 413);
    try { return decodeExamFile("exam-package", bytes); }
    catch { error("Gói .exam không hợp lệ hoặc sai khóa chuyển giao", 400); }
  }
  if (item.format === "xlsx") {
    const bytes = Buffer.from(String(item.content || ""), "base64");
    if (!bytes.length || bytes.length > 9_000_000)
      error("Gói Excel rỗng hoặc vượt giới hạn 9 MB", 413);
    try {
      return decodeExchangeXlsx("package", bytes);
    } catch {
      error("Gói Excel không hợp lệ", 400);
    }
  }
  if (item.format === "zip") {
    const bytes = Buffer.from(String(item.content || ""), "base64");
    if (!bytes.length || bytes.length > 40_000_000)
      error("ZIP rỗng hoặc vượt giới hạn 40 MB", 413);
    let files;
    try {
      files = unzipOffice(bytes, {
        binary: true,
        maxInputBytes: 40_000_000,
        maxEntries: 100,
        maxTotalBytes: 45_000_000,
        maxEntryBytes: 9_000_000,
        maxPackedBytes: 40_000_000,
      });
    } catch (e) {
      error(`ZIP không hợp lệ: ${e.message}`, 400);
    }
    const packages = [...files.entries()]
      .filter(([name]) => /\.(json|exam)$/i.test(name))
      .map(([name, content]) => {
        try {
          return /\.exam$/i.test(name) ? decodeExamFile("exam-package", content) : JSON.parse(content.toString("utf8"));
        } catch {
          error("Một gói JSON/.exam trong ZIP bị hỏng hoặc sai khóa");
        }
      });
    if (!packages.length || packages.length !== files.size)
      error("ZIP chỉ được chứa gói JSON/.exam do Khảo thí xuất (tối đa 100)");
    return packages;
  }
  if (item.format === "json") return item.content?.envelope || item.content;
  return item.envelope || item;
}
async function verifyReceipt(container) {
  let ack;
  try {
    ack = unseal("exam-receipt", container);
  } catch {
    error("Biên nhận không hợp lệ", 400);
  }
  const current = state.exports[0];
  if (
    !state.bundle ||
    !current ||
    current.internalOnly ||
    !ack ||
    ack.version !== 1 ||
    ack.exportId !== current.exportId ||
    ack.bundleId !== state.bundle.bundleId ||
    ack.campaignId !== state.bundle.campaign.id ||
    ack.roomId !== state.bundle.room.id ||
    ack.checksum !== current.checksum
  )
    error("Biên nhận không khớp kết quả đã xuất");
  if (state.acknowledged) error("Đã nhận biên nhận trước đó");
  state.acknowledged = { at: new Date().toISOString(), exportId: ack.exportId };
  event("DELIVERY_ACKNOWLEDGED", { exportId: ack.exportId });
  await save();
  return state.acknowledged;
}
async function handle(req, res) {
  const path = new URL(req.url, `http://${req.headers.host || "localhost"}`)
    .pathname;
  if (limitFileRequest(path, req, res)) return;
  if (req.method === "GET" && path === "/api/health")
    return respond(res, 200, {
      ok: true,
      app: "thi",
      sourceRevision: "FINAL-QA-08",
      independent: true,
      hasBundle: roomStore.hasBundle(),
    });
  if (req.method === "GET" && path === "/api/public/rooms")
    return respond(res, 200, {
      rooms: (await roomStore.roomList()).map(({ code, active, started, retained }) => ({
        code,
        active,
        started,
        retained,
      })),
    });
  if (path.startsWith("/api/")) {
    if (
      !["/api/auth", "/api/auth/refresh", "/api/auth/logout"].includes(path)
    ) {
      const bearer = authHeader(req);
      if (
        !isToken(bearer, process.env.ROOM_ADMIN_TOKEN) &&
        !(await sessionFor(req))
      )
        error(
          "Phiên đăng nhập không hợp lệ",
          path.startsWith("/api/student/") ? 403 : 401,
        );
    }
    const currentSession = await sessionFor(req);
    authorizeLanRoute(
      currentSession?.role || null,
      req.method,
      path,
      currentSession,
      authHeader(req),
    );
    await refreshState();
    await finishExpired();
    // Expiry can archive a session before this request is serviced. Bind the
    // request back to its original bundle, never the newly promoted room.
    if (currentSession?.bundleId && state.bundle?.bundleId !== currentSession.bundleId) {
      if (!(await roomStore.selectForBundle(currentSession.bundleId))) error("Kỳ thi đã đóng hoặc không còn tồn tại",403);
      state = roomStore.state;
    }
    if (roomStore.isArchived && req.method !== "GET" &&
        !["/api/auth","/api/auth/refresh","/api/auth/logout","/api/student/heartbeat","/api/student/submit"].includes(path))
      error("Ca thi đã kết thúc; chỉ được xem trạng thái và hồ sơ",409);
    if (req.method === "GET" && path === "/api/chair/overview") {
      const chair = await asRoomStaff(req, ["CHAIR"]);
      const priorRoom = roomStore.activeRoomCode;
      const roomCodes = await roomStore.roomsForCampaign(chair.campaignId);
      const rooms = [];
      for (const code of roomCodes) {
        await selectRoom(code);
        await refreshState();
        await finishExpired();
        if (!state.bundle) continue;
        rooms.push({
          room: state.bundle.room,
          campaign: state.bundle.campaign,
          paper: {
            title: state.bundle.paper.title,
            questionCount: state.bundle.paper.questions.length,
            subjects: [
              ...new Set(
                state.bundle.paper.questions.map((q) => q.subjectName),
              ),
            ],
          },
          startedAt: state.startedAt,
          lastClosure: state.lastClosure || null,
          ...monitorData(),
          incidents: state.incidents.map(
            ({ attachment, attachments, ...item }) => ({
              ...item,
              hasAttachment: !!attachment || !!attachments?.length,
            }),
          ),
        });
      }
      await selectRoom(priorRoom);
      await refreshState();
      const configuredRooms = (await roomStore.roomList()).map((room) => {
        if (!room.active || room.campaignId === chair.campaignId) return room;
        // Preserve only room identity and schedule windows needed for conflict
        // checks; do not expose another campaign's package or subject details.
        return {
          code: room.code,
          physicalCode: room.physicalCode,
          active: true,
          plannedStart: room.plannedStart,
          durationMinutes: room.durationMinutes,
          scheduledCount: room.scheduledCount,
          nextSessions: (room.nextSessions || []).map((item) => ({
            plannedStart: item.plannedStart,
            durationMinutes: item.durationMinutes,
          })),
        };
      });
      return respond(res, 200, {
        campaignId: chair.campaignId,
        campaign: {
          id: chair.campaignId,
          code: roomStore.accounts.campaignKeys?.[chair.campaignId]?.campaignCode || null,
          name: roomStore.accounts.campaignKeys?.[chair.campaignId]?.campaignName || null,
        },
        rooms,
        pendingPackages: await roomStore.pendingPackages(chair.campaignId),
        scheduledSessions: await roomStore.scheduledPackages(chair.campaignId),
        configuredRooms,
      });
    }
    if (req.method === "GET" && path === "/api/chair/results") {
      const actor = await asRoomStaff(req, ["CHAIR"]);
      return respond(res, 200, {
        results: await roomStore.resultRecords(actor.campaignId),
      });
    }
    if (req.method === "GET" && path === "/api/admin/pending-packages") {
      await asRoomStaff(req, ["ADMIN"]);
      return respond(res, 200, {
        packages: await roomStore.pendingPackages(),
        rooms: await roomStore.roomList(),
      });
    }
    if (req.method === "GET" && path === "/api/admin/devices") {
      await asAdmin(req);
      const summary = await roomStore.adminSystemSummary();
      return respond(res, 200, { rooms: summary.rooms });
    }
    if (req.method === "GET" && path === "/api/admin/system-incidents") {
      await asAdmin(req);
      const summary = await roomStore.adminSystemSummary();
      return respond(res, 200, { incidents: summary.incidents });
    }
    if (req.method === "POST" && path === "/api/auth") {
      const ip = String(req.socket.remoteAddress);
      if (failedLogins.blocked(ip))
        error("Quá nhiều lần đăng nhập sai; thử lại sau 15 phút", 429);
      const body = await readJson(req, 10_000),
        code = text(body.code, 50).toUpperCase(),
        pin = text(body.pin, 200),
        requestedRole = text(body.role, 20).toUpperCase();
      let role = null,
        target = null,
        campaignId = null,
        sessionBundleId = null;
      if (
        (!requestedRole || requestedRole === "ADMIN") &&
        code === "ADMIN" &&
        isToken(pin, process.env.ROOM_ADMIN_TOKEN)
      )
        role = "ADMIN";
      else if (requestedRole === "CHAIR") {
        const candidates = Object.values(
          roomStore.accounts.chairs || {},
        ).filter((account) => account.code === code);
        let account = null;
        for (const candidate of candidates)
          if (await fullPin(pin, candidate.pinHash)) {
            account = candidate;
            break;
          }
        if (account) {
          role = "CHAIR";
          target = account;
          campaignId = account.campaignId;
        }
      } else if (["PROCTOR","STUDENT",""].includes(requestedRole)) {
        const wanted = requestedRole === "PROCTOR" ? "PROCTOR" : "STUDENT";
        const requestedBundle = text(body.bundleId,100);
        const choices = [], blocked = [], checked = new Map();
        for (const candidate of await roomStore.loginSessions(roomStore.activeRoomCode)) {
          const bundle = candidate.state.bundle;
          if (requestedBundle && bundle.bundleId!==requestedBundle) continue;
          const person = wanted === "PROCTOR"
            ? (bundleAssignsProctor(bundle,code) ? proctorAccountFor(bundle.campaign.id,code) : null)
            : bundle.students.find(student=>student.code===code);
          if (!person?.pinHash) continue;
          if (!checked.has(person.pinHash)) checked.set(person.pinHash, await fullPin(pin,person.pinHash));
          if (checked.get(person.pinHash)) {
            const disqualified = wanted==="STUDENT" && candidate.state.attempts?.[code]?.status==="DISQUALIFIED";
            (disqualified ? blocked : choices).push({candidate,person,bundle});
          }
        }
        if ((!choices.length && blocked.length) || (requestedBundle && blocked.some(x=>x.bundle.bundleId===requestedBundle)))
          error("Sinh viên đã bị đình chỉ thi, không được đăng nhập lại",403);
        if (!requestedBundle && choices.length > 1) {
          failedLogins.success(ip);
          return respond(res,200,{sessionChoices:choices.map(({candidate,bundle})=>({bundleId:bundle.bundleId,
            campaign:bundle.campaign.name,subject:bundle.campaign.subjectName||bundle.paper?.questions?.[0]?.subjectName,
            plannedStart:bundle.campaign.plannedStart,finished:candidate.archived}))});
        }
        const match = requestedBundle ? choices.find(x=>x.bundle.bundleId===requestedBundle) : choices[0];
        if (match && await roomStore.selectForBundle(match.bundle.bundleId)) {
          state=roomStore.state; role=wanted; target=match.person; sessionBundleId=match.bundle.bundleId;
        }
      }
      if (
        !role
      ) {
        failedLogins.failure(ip);
        error("Thông tin đăng nhập không hợp lệ", 401);
      }
      failedLogins.success(ip);
      if (role === "STUDENT" && currentStatus(code) === "DISQUALIFIED")
        error("Sinh viên đã bị đình chỉ thi, không được đăng nhập lại", 403);
      if (role === "STUDENT" && isLoginActive(code)) {
        event("STUDENT_DUPLICATE_LOGIN_BLOCKED", { studentCode: code });
        await persistStudent(code);
        error(
          "Tài khoản đang đăng nhập ở thiết bị/phiên khác. Hãy đăng xuất tại máy cũ hoặc nhờ giám thị thu hồi phiên.",
          409,
        );
      }
      const { session, ...tokens } = await registry.create({
          role,
          code,
          bundleId: sessionBundleId,
          campaignId,
        }),
        expiresAt = session.exp;
      if (role === "STUDENT" && !terminalStatus(currentStatus(code))) {
        state.studentLogins ||= {};
        state.studentLogins[code] = {
          hash: sessionHash(session.sid),
          bundleId: state.bundle.bundleId,
          expiresAt,
          loginAt: new Date().toISOString(),
          lastSeenAt: new Date().toISOString(),
        };
        event("STUDENT_LOGGED_IN", { studentCode: code });
        try {
          await persistStudent(code, { connection: true });
        } catch (e) {
          await registry.revoke(tokens.token).catch(() => {});
          throw e;
        }
      }
      return respond(res, 200, {
        ...tokens,
        role,
        code,
        name:
          target?.name ||
          (role === "ADMIN"
            ? "Quản trị hệ thống"
            : role === "CHAIR"
              ? "Chủ tịch hội đồng"
              : "Giám thị"),
        room:
          role === "ADMIN" || role === "CHAIR"
            ? null
            : state.bundle?.room || null,
        exam:
          role === "ADMIN"
            ? null
            : role === "CHAIR"
              ? roomStore.accounts.campaignKeys?.[campaignId]?.campaignName ||
                null
              : state.bundle?.campaign?.name || null,
      });
    }
    if (req.method === "POST" && path === "/api/auth/refresh") {
      const body = await readJson(req, 8192);
      return respond(
        res,
        200,
        await registry.rotate(
          body.refreshToken,
          (s) => {
            if (s.role==="ADMIN") return true;
            if (s.role==="CHAIR") return Object.values(roomStore.accounts.chairs || {}).some(a=>a.campaignId===s.campaignId && a.code===s.code);
            const room=roomStore.sessionState(s.bundleId);
            if (!room?.bundle) return false;
            if (s.role==="PROCTOR") return bundleAssignsProctor(room.bundle,s.code) && !!proctorAccountFor(room.bundle.campaign.id,s.code);
            const a=room.attempts?.[s.code], login=room.studentLogins?.[s.code];
            if (s.role!=="STUDENT" || a?.status==="DISQUALIFIED" || !room.bundle.students.some(p=>p.code===s.code)) return false;
            if (canReadSubmission(s,room.bundle.bundleId,a) || roomStore.isArchivedBundle(s.bundleId) || a?.status==="ABSENT") return true;
            return login?.bundleId===s.bundleId && login.hash===sessionHash(s.sid) && login.expiresAt>now() && now()-Date.parse(login.lastSeenAt||login.loginAt)<90000;
          },
        ),
      );
    }
    if (req.method === "POST" && path === "/api/auth/logout") {
      const t = authHeader(req),
        session = await registry.access(t, { allowExpired: true });
      if (
        session?.role === "STUDENT" && !roomStore.isArchived && session.bundleId === state.bundle?.bundleId &&
        studentLogin(session.code)?.hash === sessionHash(session.sid)
      ) {
        delete state.studentLogins[session.code];
        event("STUDENT_LOGGED_OUT", { studentCode: session.code });
        await persistStudent(session.code, { connection: true });
      }
      await registry.revoke(t);
      return respond(res, 200, { ok: true });
    }
    if (req.method === "GET" && path === "/api/me") {
      const session = await sessionFor(req);
      if (isToken(authHeader(req), process.env.ROOM_ADMIN_TOKEN))
        return respond(res, 200, {
          role: "ADMIN",
          code: "ADMIN",
          name: "Quản trị kỹ thuật",
        });
      if (session?.role === "CHAIR")
        return respond(res, 200, {
          role: "CHAIR",
          code: session.code,
          name: "Chủ tịch hội đồng",
        });
      if (session?.role === "PROCTOR") {
        const u = await asRoomStaff(req, ["PROCTOR"]);
        return respond(res, 200, {
          role: u.role,
          code: u.code,
          name: state.bundle.proctors.find((p) => p.code === u.code)?.name,
        });
      }
      const u = await asUserOrAdmin(req, { allowFinished: true });
      return respond(res, 200, {
        role: u.role,
        code: u.code || "ADMIN",
        name:
          u.role === "ADMIN"
            ? "Quản trị kỹ thuật"
            : state.bundle?.students.find((s) => s.code === u.code)?.name,
      });
    }
    if (req.method === "GET" && path === "/api/room") {
      const actor = await asRoomStaff(req);
      return respond(res, 200, publicRoom(actor));
    }
    if (req.method === "GET" && path === "/api/admin/package-details") {
      await asRoomStaff(req);
      const b = ensureBundle();
      return respond(res, 200, {
        bundleId: b.bundleId,
        campaign: {
          id: b.campaign.id,
          name: b.campaign.name,
          code: b.campaign.code,
          plannedStart: b.campaign.plannedStart,
          durationMinutes: b.campaign.durationMinutes,
        },
        room: { code: b.room.code, physicalCode: b.room.physicalCode },
        paper: {
          title: b.paper.title,
          questionCount: b.paper.questions.length,
        },
        students: b.students.map(({ code, name }) => ({ code, name })),
        proctors: b.proctors.map(({ code, name }) => ({ code, name })),
      });
    }
    if (req.method === "GET" && path === "/api/admin/audit") {
      await asRoomStaff(req, ["ADMIN", "CHAIR"]);
      return respond(res, 200, {
        events: state.audit
          .filter((e) =>
            [
              "ROOM_STARTED",
              "TIME_EXTENDED",
              "ROOM_TIME_EXTENDED",
              "ROOM_FORCE_STOPPED",
              "RESULT_EXPORTED",
              "INCIDENT_REPORTED",
              "INCIDENT_STATUS_CHANGED",
              "STUDENT_SUBMITTED",
              "STUDENT_LOGGED_IN",
              "STUDENT_LOGGED_OUT",
              "STUDENT_DUPLICATE_LOGIN_BLOCKED",
              "STUDENT_SESSION_RELEASED",
              "STUDENT_DISQUALIFIED",
            ].includes(e.action),
          )
          .slice()
          .reverse(),
      });
    }
    if (req.method === "GET" && path === "/api/student/entry") {
      const u = await asUser(req, ["STUDENT"], { allowFinished: true });
      await touchStudent(u.code);
      return respond(res, 200, {
        ...resultFor(u.code),
        status: currentStatus(u.code),
        plannedStart: state.bundle?.campaign?.plannedStart || null,
        startedAt: state.startedAt,
        deadline: deadlineFor(u.code),
        serverTime: new Date().toISOString(),
      });
    }
    if (req.method === "GET" && path === "/api/student/attempt") {
      const u = await asUser(req, ["STUDENT"], { allowFinished: true });
      const a = state.attempts[u.code],
        needsAttempt = !a || !a.questionOrder;
      const result = getAttempt(u.code);
      const touched = await touchStudent(u.code, "unknown", { defer: true });
      if (touched || (needsAttempt && result.status === "IN_PROGRESS"))
        await persistStudent(u.code, { connection: touched });
      return respond(res, 200, result);
    }
    if (req.method === "GET" && path === "/api/student/incidents") {
      const u = await asUser(req, ["STUDENT"], { allowFinished: true });
      return respond(res, 200, {
        incidents: state.incidents
          .filter((i) => i.studentCode === u.code)
          .map(({ id, at, category, status, updatedAt }) => ({
            id,
            at,
            category,
            status: status || "NEW",
            updatedAt: updatedAt || at,
          })),
      });
    }
    if (req.method === "GET" && path === "/api/admin/incidents") {
      await asRoomStaff(req);
      return respond(res, 200, {
        incidents: state.incidents
          .map(({ attachment, attachments, ...i }) => ({
            ...i,
            attachments: (attachments || [attachment].filter(Boolean)).map(
              ({ name, mime }) => ({ name, mime }),
            ),
            status: i.status || "NEW",
            reporterRole: i.reporterRole || "PROCTOR",
          }))
          .sort((a, b) => b.at.localeCompare(a.at)),
      });
    }
    if (req.method === "GET" && path.startsWith("/api/incidents/")) {
      const current = await sessionFor(req);
      const u =
        current?.role === "PROCTOR"
          ? await asRoomStaff(req, ["PROCTOR"])
          : await asUserOrAdmin(req, { allowFinished: true });
      const id = decodeURIComponent(path.slice("/api/incidents/".length));
      const i = state.incidents.find((x) => x.id === id);
      if (!i) error("Không tìm thấy sự cố", 404);
      if (u.role === "STUDENT") {
        if (i.studentCode !== u.code)
          error("Không được xem sự cố của người khác", 403);
        const { attachment, attachments, ...visible } = i;
        return respond(res, 200, visible);
      }
      return respond(res, 200, {
        ...i,
        reporterRole: i.reporterRole || "PROCTOR",
        status: i.status || "NEW",
        updatedAt: i.updatedAt || i.at,
        history: i.history || [],
      });
    }
    if (req.method === "GET" && path === "/api/admin/role-credentials") {
      await asRoomStaff(req, ["ADMIN"]);
      const accounts = roomStore.accounts || {};
      const campaigns = accounts.campaignKeys || {};
      const chairs = Object.values(accounts.chairs || {}).map((account) => ({
        campaignId: account.campaignId,
        campaignName: campaigns[account.campaignId]?.campaignName || account.campaignId,
        code: account.code,
        name: account.name || "Chủ tịch hội đồng",
        pin: unseal("lan-role-pin", account.pinVault).pin,
      }));
      return respond(res, 200, { chairs });
    }
    if (req.method === "GET" && path === "/api/chair/role-credentials") {
      const actor = await asRoomStaff(req, ["CHAIR"]);
      const accounts = roomStore.accounts || {};
      const normalized = normalizeProctorAccounts(accounts.proctors || {}).proctors;
      const assignments = await roomStore.proctorAssignments(actor.campaignId);
      const proctors = Object.values(normalized)
        .filter((account) => account.campaignId === actor.campaignId)
        .map((account) => {
          const personAssignments = assignments.filter((item) => item.code === account.code);
          const roomCodes = [...new Set(personAssignments.map((item) => item.roomCode).filter(Boolean))];
          return {
            bundleId: account.bundleId,
            bundleIds: account.bundleIds || (account.bundleId ? [account.bundleId] : []),
            roomCode: (roomCodes.length ? roomCodes : account.roomCodes || [account.roomCode].filter(Boolean)).join(", "),
            roomCodes: roomCodes.length ? roomCodes : account.roomCodes || [account.roomCode].filter(Boolean),
            assignments: personAssignments,
            code: account.code,
            name: account.name || account.code,
            pin: unseal("lan-role-pin", account.pinVault).pin,
          };
        });
      return respond(res, 200, { proctors });
    }
    if (req.method === "GET" && path === "/api/admin/status") {
      await asRoomStaff(req, ["CHAIR", "PROCTOR"]);
      return respond(res, 200, {
        hasBundle: !!state.bundle,
        bundleId: state.bundle?.bundleId,
        room: state.bundle?.room,
        campaign: state.bundle?.campaign,
        paper: state.bundle?.paper
          ? {
              title: state.bundle.paper.title,
              questionCount: state.bundle.paper.questions.length,
              subjects: [
                ...new Set(
                  state.bundle.paper.questions.map((q) => q.subjectName),
                ),
              ],
            }
          : null,
        monitor: state.bundle ? monitorData().summary : null,
        startedAt: state.startedAt,
        queued: [],
        exported: state.exports.length > 0,
        acknowledged: !!state.acknowledged,
        finished: state.bundle
          ? sessionCompletion(state.bundle, (code) => currentStatus(code)).complete
          : false,
        lastPurge: state.lastPurge,
        lastCancellation: state.lastCancellation,
        lastClosure: state.lastClosure || null,
      });
    }
    if (req.method === "POST") {
      const body = await readJson(
        req,
        [
          "/api/admin/package-preview",
          "/api/admin/package-preview-xlsx",
          "/api/admin/import",
          "/api/admin/import-xlsx",
          "/api/admin/package-batch-preview",
          "/api/admin/import-batch",
          "/api/chair/package-batch-preview",
          "/api/chair/import-batch",
          "/api/chair/receipt-batch",
        ].includes(path)
          ? 60_000_000
          : 3_000_000,
      );
      if (path === "/api/admin/register-campaign") {
        await asRoomStaff(req, ["ADMIN"]);
        let key;
        try {
          key = validateCampaignKey(
            unseal("exam-campaign-key", body.envelope || body),
          );
        } catch (e) {
          error(
            e.status
              ? e.message
              : "Key kỳ thi không hợp lệ hoặc sai khóa trao đổi",
            400,
          );
        }
        if (roomStore.isClosedCampaign(key.campaignId)) error("Kỳ thi đã đóng; không thể đăng ký lại key cũ",409);
        const credentials = await ensureRoleAccounts(
          {
            campaign: { id: key.campaignId, code: key.campaignCode },
            proctors: [],
          },
          { includeProctors: false, campaignKey: key },
        );
        return respond(res, 200, {
          campaignId: key.campaignId,
          campaignName: key.campaignName,
          roomCount: key.rooms.length,
          chair: credentials.chair,
        });
      }
      if (
        path === "/api/chair/package-batch-preview" ||
        path === "/api/chair/import-batch"
      ) {
        const actor = await asRoomStaff(req, ["CHAIR"]);
        const key = roomStore.accounts.campaignKeys?.[actor.campaignId];
        if (!key) error("Admin cần đăng ký key kỳ thi trước", 409);
        if (
          !Array.isArray(body.packages) ||
          body.packages.length < 1 ||
          body.packages.length > 100
        )
          error("Chọn từ 1 đến 100 gói/file để nhập cùng lúc");
        const batchStarted = performance.now();
        const validated = [];
        for (const item of body.packages) {
          const contents = decodeBatchPackage(item);
          for (const content of Array.isArray(contents)
            ? contents
            : [contents]) {
            if (validated.length >= 100)
              error("Mỗi lần chỉ nhập tối đa 100 gói thi", 413);
            const result = await importBundle(content, true, {
              deferAssignment: true,
              includeBundle: true,
            });
            assertPackageInKey(result.validatedBundle, key);
            validated.push(result);
          }
        }
        assertUniquePackages(validated.map((i) => i.validatedBundle));
        const summaries = validated.map(
          ({ validatedBundle, ...summary }) => summary,
        );
        const decodedAt = performance.now();
        const setBatchTiming = () =>
          res.setHeader(
            "Server-Timing",
            `validate;dur=${(decodedAt - batchStarted).toFixed(1)}, store;dur=${(performance.now() - decodedAt).toFixed(1)}`,
          );
        if (path === "/api/chair/package-batch-preview") {
          await roomStore.validateStagePackages(
            validated.map((i) => ({ bundle: i.validatedBundle })),
          );
          setBatchTiming();
          return respond(res, 200, { packages: summaries });
        }
        await roomStore.stagePackages(
          validated.map((item, index) => ({
            ...summaries[index],
            campaignCode: item.campaign?.code || "",
            importedAt: new Date().toISOString(),
            bundle: item.validatedBundle,
          })),
        );
        setBatchTiming();
        return respond(res, 200, { packages: summaries });
      }
      if (path === "/api/chair/assign-package") {
        const actor = await asRoomStaff(req, ["CHAIR"]);
        const bundleId = text(body.bundleId, 100),
          roomCode = text(body.roomCode, 32).toUpperCase();
        const pendingPackage = await roomStore.pendingPackage(bundleId);
        if (!pendingPackage)
          error("Không tìm thấy gói thi đang chờ phân phòng", 404);
        assertPackageInKey(
          pendingPackage.bundle,
          roomStore.accounts.campaignKeys?.[actor.campaignId],
        );
        if (!roomStore.isConfiguredRoom(roomCode))
          error("Phòng đích không nằm trong cấu hình LAN", 400);
        const assigned = await roomStore.assignPendingPackage(
          bundleId,
          roomCode,
          (bundle, accounts) =>
            ensureRoleAccounts(bundle, { accountSnapshot: accounts }),
        );
        if (!assigned.scheduled) {
          await selectRoom(roomCode);
          event("PACKAGE_ASSIGNED_TO_ROOM", {
            bundleId,
            roomCode,
            campaignId: assigned.summary.campaignId,
            by: actor.code,
            role: actor.role,
          });
          await persist();
        }
        const credentials = assigned.credentials;
        return respond(res, 200, {
          bundleId,
          room: assigned.bundle.room,
          campaign: assigned.bundle.campaign,
          scheduled: assigned.scheduled,
          credentials: { proctors: credentials?.proctors || [] },
        });
      }
      if (path === "/api/chair/results.zip") {
        const actor = await asRoomStaff(req, ["CHAIR"]);
        const entries = await roomStore.campaignResultFiles(
          actor.campaignId,
          (envelope) => encodeExamFile("exam-result", envelope),
        );
        const safe = (value) => String(value || "NA").replace(/[^A-Za-z0-9_-]+/g, "_").slice(0, 48) || "NA";
        const manifest = {
          format: "thi-lan-results-v1",
          campaignId: actor.campaignId,
          createdAt: new Date().toISOString(),
          resultCount: entries.length,
          results: entries.map(({ bundleId, roomCode, physicalCode, subjectName, exportId, createdAt }) => ({ bundleId, roomCode, physicalCode, subjectName, exportId, createdAt })),
        };
        const tempDir = mkdtempSync(join(tmpdir(), "thi-lan-results-"));
        const archivePath = join(tempDir, "results.zip");
        try {
          async function* files() {
            yield ["manifest.json", JSON.stringify(manifest, null, 2)];
            for (const entry of entries) yield [`ket-qua/${safe(entry.roomCode)}-${safe(entry.exportId)}.exam`, entry.file];
          }
          const archive = await zipOfficeToFile(files(), archivePath, { maxBytes: 300_000_000 });
          await roomStore.markCampaignResultsReleased(actor.campaignId, entries.map((entry) => entry.bundleId));
          res.statusCode = 200;
          res.setHeader("Content-Type", "application/zip");
          res.setHeader("Cache-Control", "no-store");
          res.setHeader("Content-Length", archive.size);
          res.setHeader("X-Result-Count", String(entries.length));
          res.setHeader("Content-Disposition", `attachment; filename="ket-qua-${safe(roomStore.accounts.campaignKeys?.[actor.campaignId]?.campaignCode || actor.campaignId)}.zip"`);
          await pipeline(createReadStream(archivePath), res);
        } finally {
          rmSync(tempDir, { recursive: true, force: true });
        }
        return;
      }
      if (path === "/api/chair/receipt-batch") {
        const actor = await asRoomStaff(req, ["CHAIR"]);
        const encoded = String(body.base64 || "");
        if (!encoded || encoded.length > 28_000_000) error("ZIP biên nhận trống hoặc vượt giới hạn 20 MB", 413);
        let files;
        try {
          files = unzipOffice(Buffer.from(encoded, "base64"), {
            maxInputBytes: 20_000_000, maxEntries: 501, maxTotalBytes: 30_000_000,
            maxEntryBytes: 256_000, maxPackedBytes: 20_000_000,
          });
        } catch (e) { error(e.message || "ZIP biên nhận không hợp lệ", 400); }
        const receiptFiles = [...files.entries()].filter(([name]) => name.endsWith(".receipt.json"));
        if (!receiptFiles.length || receiptFiles.length > 500) error("ZIP không có biên nhận hợp lệ hoặc vượt 500 mục", 400);
        const acknowledgements = [];
        try {
          for (const [, value] of receiptFiles) {
            const envelope = JSON.parse(Buffer.from(value).toString("utf8"));
            acknowledgements.push(unseal("exam-receipt", envelope?.receipt || envelope?.envelope || envelope));
          }
        } catch { error("Có biên nhận trong ZIP bị lỗi hoặc sai khóa xác thực", 400); }
        return respond(res, 200, await roomStore.acknowledgeArchivedBatch(actor.campaignId, acknowledgements));
      }
      if (["/api/chair/cancel-campaign","/api/chair/close-campaign"].includes(path)) {
        const actor = await asRoomStaff(req, ["CHAIR"]);
        const closing = path === "/api/chair/close-campaign";
        const canceled = closing ? await roomStore.closeCampaign(actor.campaignId,text(body.confirm,100)) : await roomStore.cancelCampaign(
          actor.campaignId,
          text(body.reason, 500),
          text(body.confirm, 100),
        );
        for (const bundleId of canceled.bundleIds) {
          await registry.revokeWhere({ bundleId, role: { in: ["STUDENT", "PROCTOR"] } });
        }
        await registry.revokeWhere({ campaignId: actor.campaignId, role: "CHAIR" });
        return respond(res, 200, { canceled: !closing, closed: closing, campaignCode: canceled.campaignCode, revokedBundles: canceled.bundleIds.length });
      }
      if (path === "/api/chair/export-result") {
        const actor = await asRoomStaff(req, ["CHAIR"]);
        const e = await roomStore.releaseArchived(
          actor.campaignId,
          text(body.bundleId, 100),
          (envelope) => encodeExamFile("exam-result", envelope),
        );
        return respond(res, 200, {
          exportId: e.exportId,
          examFileBase64: e.file.toString("base64"),
          checksum: e.checksum,
        });
      }
      if (path === "/api/chair/receipt") {
        const actor = await asRoomStaff(req, ["CHAIR"]);
        let ack;
        try {
          ack = unseal("exam-receipt", body.envelope || body);
        } catch {
          error("Biên nhận không hợp lệ", 400);
        }
        return respond(
          res,
          200,
          await roomStore.acknowledgeArchived(actor.campaignId, ack),
        );
      }
      if (path === "/api/staff/notify-device") {
        const actor = await asRoomStaff(req, ["CHAIR", "PROCTOR"]);
        if (state.exports.length)
          error("Ca đã chốt; không được thay đổi hồ sơ", 409);
        ensureBundle();
        const message = text(body.message, 500);
        if (message.length < 8) error("Mô tả kỹ thuật ít nhất 8 ký tự");
        const source = body.incidentId
          ? state.incidents.find((i) => i.id === body.incidentId)
          : null;
        if (body.incidentId && !source)
          error("Không tìm thấy sự cố thuộc ca", 404);
        if (
          source &&
          state.incidents.some(
            (i) => i.notifyAdmin && i.sourceIncidentId === source.id,
          )
        )
          error("Sự cố đã được chuyển Admin", 409);
        const at = new Date().toISOString();
        const item = {
          id: createId(),
          at,
          updatedAt: at,
          category: "Thiết bị",
          message,
          notifyAdmin: true,
          sourceIncidentId: source?.id || null,
          reporterRole: actor.role,
          reportedBy: actor.code,
          status: "NEW",
          history: [{ at, by: actor.code, status: "NEW" }],
        };
        state.incidents.push(item);
        event("SYSTEM_INCIDENT_REPORTED", {
          incidentId: item.id,
          by: actor.code,
          role: actor.role,
        });
        await persist();
        return respond(res, 200, { id: item.id, status: item.status });
      }
      if (path === "/api/admin/package-preview") {
        await asAdmin(req);
        return respond(res, 200, await importBundle(body.format === "exam" ? decodeBatchPackage(body) : body, true));
      }
      if (path === "/api/admin/release-student-login") {
        const admin = await asAdmin(req),
          code = text(body.studentCode, 50).toUpperCase(),
          reason = text(body.reason, 500);
        if (!state.bundle?.students.some((s) => s.code === code))
          error("Không tìm thấy sinh viên thuộc phòng", 404);
        if (reason.length < 8) error("Cần lý do thu hồi phiên ít nhất 8 ký tự");
        delete (state.studentLogins || {})[code];
        await registry.revokeWhere({
          role: "STUDENT",
          code,
          bundleId: state.bundle.bundleId,
        });
        event("STUDENT_SESSION_RELEASED", {
          studentCode: code,
          reason,
          by: admin.code,
        });
        await persistStudent(code, { connection: true });
        return respond(res, 200, { studentCode: code, released: true });
      }
      if (path === "/api/student/heartbeat") {
        const u = await asUser(req, ["STUDENT"], { allowFinished: true });
        await touchStudent(u.code, text(body.visibility, 20));
        return respond(res, 200, {
          ...resultFor(u.code),
          status: currentStatus(u.code),
          startedAt: state.startedAt,
          deadline: deadlineFor(u.code),
          serverTime: new Date().toISOString(),
        });
      }
      if (path === "/api/student/incidents") {
        const u = await asUser(req, ["STUDENT"]);
        ensureBundle();
        if (currentStatus(u.code) !== "IN_PROGRESS")
          error("Chỉ báo sự cố khi phòng đã mở và bài thi còn hiệu lực");
        const category = text(body.category, 70),
          message = text(body.message, 1000);
        if (!category || message.length < 8)
          error("Chọn loại sự cố và mô tả ít nhất 8 ký tự");
        const at = new Date().toISOString();
        const i = {
          id: createId(),
          at,
          updatedAt: at,
          category,
          message,
          studentCode: u.code,
          reportedBy: u.code,
          reporterRole: "STUDENT",
          status: "NEW",
          history: [{ at, by: u.code, status: "NEW" }],
        };
        state.incidents.push(i);
        event("INCIDENT_REPORTED", {
          incidentId: i.id,
          studentCode: u.code,
          by: u.code,
          reporterRole: "STUDENT",
        });
        await persist();
        return respond(res, 200, { id: i.id, status: i.status });
      }
      if (path === "/api/incidents/status") {
        const u = await asUserOrAdmin(req);
        if (state.exports.length)
          error("Đã xuất kết quả; không thể sửa biên bản", 409);
        if (!["ADMIN", "CHAIR"].includes(u.role))
          error("Incident handling requires Chair or Admin", 403);
        const i = state.incidents.find((x) => x.id === body.incidentId);
        if (!i) error("Không tìm thấy sự cố", 404);
        i.status ||= "NEW";
        i.history ||= [{ at: i.at, status: "NEW", by: i.reportedBy }];
        const requested = text(body.status, 30),
          resolution = text(body.resolution, 600);
        if (
          !(
            (i.status === "NEW" && requested === "ACKNOWLEDGED") ||
            (i.status === "ACKNOWLEDGED" && requested === "RESOLVED")
          )
        )
          error(
            "Chỉ được tiếp nhận sự cố mới, sau đó mới đánh dấu đã xử lý",
            409,
          );
        if (requested === "RESOLVED" && resolution.length < 8)
          error("Cần kết quả xử lý ít nhất 8 ký tự");
        const decision = body.decision || "record",
          release = decision === "release";
        if (!["record", "release"].includes(decision))
          error("Hướng xử lý không hợp lệ");
        if (
          release &&
          (requested !== "RESOLVED" ||
            !i.studentCode ||
            !state.bundle?.students.some((s) => s.code === i.studentCode) ||
            !["NOT_STARTED", "WAITING", "IN_PROGRESS"].includes(
              currentStatus(i.studentCode),
            ) ||
            body.confirm !== `RELEASE_${i.studentCode}`)
        )
          error(
            "Cần xác nhận thu hồi phiên của sinh viên chưa kết thúc bài",
            409,
          );
        i.status = requested;
        i.updatedAt = new Date().toISOString();
        i.handledBy = u.code;
        i.resolution =
          requested === "RESOLVED"
            ? release
              ? `Đã thu hồi phiên đăng nhập. ${resolution}`
              : resolution
            : i.resolution || null;
        i.history.push({
          at: i.updatedAt,
          by: u.code,
          status: requested,
          note: release ? i.resolution : resolution || null,
        });
        if (release) {
          delete (state.studentLogins || {})[i.studentCode];
          event("STUDENT_SESSION_RELEASED", {
            studentCode: i.studentCode,
            reason: resolution,
            by: u.code,
            incidentId: i.id,
          });
        }
        event("INCIDENT_STATUS_CHANGED", {
          incidentId: i.id,
          studentCode: i.studentCode,
          status: requested,
          by: u.code,
        });
        await persist();
        if (release)
          await registry.revokeWhere({
            role: "STUDENT",
            code: i.studentCode,
            bundleId: state.bundle.bundleId,
          });
        return respond(res, 200, {
          id: i.id,
          status: i.status,
          released: release,
        });
      }
      if (path === "/api/admin/activate-queued")
        error("Mỗi phòng chỉ nhận một gói thi; không hỗ trợ hàng đợi", 409);
      if (path === "/api/admin/remove-queued")
        error("Không hỗ trợ hàng đợi gói thi", 409);
      if (path === "/api/admin/import") {
        await asAdmin(req);
        return respond(res, 200, await importBundle(body.format === "exam" ? decodeBatchPackage(body) : body));
      }
      if (path === "/api/admin/package-preview-xlsx") {
        await asAdmin(req);
        const bytes = Buffer.from(body.base64 || "", "base64");
        if (!bytes.length || bytes.length > 6_000_000)
          error("File Excel không hợp lệ hoặc quá lớn");
        return respond(
          res,
          200,
          await importBundle(decodeExchangeXlsx("package", bytes), true),
        );
      }
      if (path === "/api/admin/import-xlsx") {
        await asAdmin(req);
        const bytes = Buffer.from(body.base64 || "", "base64");
        if (bytes.length > 6_000_000) error("File Excel quá lớn");
        return respond(
          res,
          200,
          await importBundle(decodeExchangeXlsx("package", bytes)),
        );
      }
      if (path === "/api/admin/export-results-xlsx") {
        await asAdmin(req);
        const candidate = ensureBundle();
        if (!state.exports.length) buildResult();
        if (!(await roomStore.releaseReady(candidate, true)))
          error(
            "Còn ca thi chưa hoàn thành trong phòng vật lý; hãy chốt ca và tiếp tục ca sau",
            409,
          );
        if (!state.exports.length) {
          const results = buildResult(),
            envelope = seal("exam-result", results),
            checksum = digestEnvelope(envelope);
          state.exports.push({
            exportId: results.exportId,
            envelope,
            checksum,
            createdAt: results.exportedAt,
          });
          event("RESULT_EXPORTED", { exportId: results.exportId });
          await persist();
        }
        const e = state.exports[0];
        return respond(res, 200, {
          exportId: e.exportId,
          base64: encodeExchangeXlsx("result", e.envelope).toString("base64"),
        });
      }
      if (path === "/api/admin/export-results") {
        await asAdmin(req);
        const candidate = ensureBundle();
        if (!state.exports.length) buildResult();
        if (!(await roomStore.releaseReady(candidate, true)))
          error(
            "Còn ca thi chưa hoàn thành trong phòng vật lý; hãy chốt ca và tiếp tục ca sau",
            409,
          );
        if (state.exports.length)
          return respond(res, 200, {
            exportId: state.exports[0].exportId,
            envelope: state.exports[0].envelope,
            examFileBase64: encodeExamFile(
              "exam-result",
              state.exports[0].envelope,
            ).toString("base64"),
            checksum: state.exports[0].checksum,
          });
        const results = buildResult(),
          envelope = seal("exam-result", results),
          checksum = digestEnvelope(envelope);
        state.exports.push({
          exportId: results.exportId,
          envelope,
          checksum,
          createdAt: results.exportedAt,
        });
        event("RESULT_EXPORTED", { exportId: results.exportId });
        await persist();
        return respond(res, 200, {
          exportId: results.exportId,
          envelope,
          examFileBase64: encodeExamFile("exam-result", envelope).toString(
            "base64",
          ),
          checksum,
        });
      }

      if (path === "/api/admin/receipt-xlsx") {
        await asAdmin(req);
        const bytes = Buffer.from(body.base64 || "", "base64");
        if (bytes.length > 6_000_000) error("File biên nhận quá lớn");
        return respond(
          res,
          200,
          await verifyReceipt(decodeExchangeXlsx("receipt", bytes)),
        );
      }
      if (path === "/api/admin/receipt") {
        await asAdmin(req);
        return respond(res, 200, await verifyReceipt(body));
      }
      if (path === "/api/admin/cancel-package") {
        await asAdmin(req);
        const bundleId = state.bundle?.bundleId;
        const cancelled = await roomStore.cancelBundle(
          body.reason,
          body.confirm,
        );
        state = roomStore.state;
        if (bundleId)
          await registry.revokeWhere({
            bundleId,
            role: { in: ["STUDENT", "PROCTOR"] },
          });
        return respond(res, 200, cancelled);
      }
      if (path === "/api/admin/purge") {
        await asAdmin(req);
        if (state.bundle?.campaign?.id && roomStore.accounts.campaignKeys?.[state.bundle.campaign.id])
          error("Kỳ thi đã đăng ký: chỉ Chủ tịch được đóng và xóa dữ liệu toàn kỳ thi",409);
        if (!state.acknowledged || !state.bundle)
          error("Cần biên nhận từ Khảo thí trước khi xóa dữ liệu phòng");
        if (body.confirm !== `PURGE_${state.bundle.room.code}`)
          error(`Cần xác nhận chính xác PURGE_${state.bundle.room.code}`);
        const receipt = {
          bundleId: state.bundle.bundleId,
          exportId: state.acknowledged.exportId,
          at: new Date().toISOString(),
        };
        const bundleId = state.bundle.bundleId;
        state = {
          version: 1,
          bundle: null,
          startedAt: null,
          attempts: {},
          incidents: [],
          extensions: {},
          audit: [],
          exports: [],
          acknowledged: null,
          lastPurge: receipt,
          lastCancellation: state.lastCancellation,
          queue: state.queue || [],
        };
        await registry.revokeWhere({
          bundleId,
          role: { in: ["STUDENT", "PROCTOR"] },
        });
        await save();
        return respond(res, 200, { purged: true, receipt });
      }
      if (path === "/api/room/start") {
        // Staff authorization is required here: Admin sessions are global and
        // do not carry a bundleId, while proctor sessions are room-bound.
        const u = await asRoomStaff(req, ["ADMIN", "PROCTOR"]);
        ensureBundle();
        if (u.role === "PROCTOR" && u.code !== state.bundle?.proctors?.[0]?.code)
          error("Chỉ giám thị chính được mở phòng thi", 403);
        if (state.startedAt) error("Phòng đã bắt đầu, không thể mở lại");
        if (state.exports.length) error("Đã xuất kết quả");
        state.startedAt = new Date().toISOString();
        event("ROOM_STARTED", { by: u.code });
        await persist();
        return respond(res, 200, { startedAt: state.startedAt });
      }
      if (path === "/api/student/answer") {
        const u = await asUser(req, ["STUDENT"]);
        const b = ensureBundle(),
          q = b.paper.questions.find((x) => x.id === body.questionId);
        if (
          !q ||
          !Number.isInteger(body.choice) ||
          body.choice < 0 ||
          body.choice > 3
        )
          error("Đáp án không hợp lệ");
        if (state.exports.length)
          error("Gói kết quả đã xuất; không thể sửa câu trả lời");
        const needsOrder = !state.attempts[u.code]?.questionOrder;
        const a = ensureAttempt(u.code);
        if (a?.status !== "IN_PROGRESS")
          error("Bài thi chưa mở hoặc đã hết giờ");
        const attempt = state.attempts[u.code],
          choice = orderFor(u.code, q.id)[body.choice],
          result = versionedAnswer(attempt, q.id, choice, body.expectedVersion);
        if (!result.duplicate) {
          const previous = result.previous;
          event("ANSWER_SAVED", {
            studentCode: u.code,
            questionId: q.id,
            previousChoice: previous,
            previousDisplayChoice:
              previous === null
                ? null
                : orderFor(u.code, q.id).indexOf(previous),
            choice,
            displayChoice: body.choice,
            displayNumber: attempt.questionOrder.indexOf(q.id) + 1,
            answerVersion: result.version,
          });
          await persistStudent(u.code, { questionId: q.id });
        } else if (needsOrder) await persistStudent(u.code);
        return respond(res, 200, { saved: true, version: result.version });
      }
      if (path === "/api/student/mark") {
        const u = await asUser(req, ["STUDENT"]),
          q = ensureBundle().paper.questions.find(
            (q) => q.id === body.questionId,
          );
        if (!q || typeof body.marked !== "boolean")
          error("Yêu cầu đánh dấu câu không hợp lệ");
        if (ensureAttempt(u.code)?.status !== "IN_PROGRESS")
          error("Bài thi đã kết thúc");
        const marked = new Set(state.attempts[u.code].marked || []);
        if (body.marked) marked.add(q.id);
        else marked.delete(q.id);
        state.attempts[u.code].marked = [...marked];
        event("QUESTION_MARKED", {
          studentCode: u.code,
          questionId: q.id,
          displayNumber: state.attempts[u.code].questionOrder.indexOf(q.id) + 1,
          marked: body.marked,
        });
        await persistStudent(u.code);
        return respond(res, 200, { marked: [...marked] });
      }
      if (path === "/api/student/navigate") {
        const u = await asUser(req, ["STUDENT"]),
          a = state.attempts[u.code];
        if (
          !a ||
          currentStatus(u.code) !== "IN_PROGRESS" ||
          state.exports.length
        )
          error("Bài thi không còn hiệu lực", 409);
        const order = arrangedQuestions(u.code).map((q) => q.id),
          number = order.indexOf(body.questionId) + 1;
        if (!number) error("Câu hỏi không thuộc đề");
        if (a.lastViewedQuestionId !== body.questionId) {
          a.lastViewedQuestionId = body.questionId;
          event("QUESTION_VIEWED", {
            studentCode: u.code,
            questionId: body.questionId,
            displayNumber: number,
          });
          await persistStudent(u.code);
        }
        return respond(res, 200, { ok: true });
      }
      if (path === "/api/student/submit") {
        const u = await asUser(req, ["STUDENT"], { allowFinished: true });
        ensureBundle();
        const a = state.attempts[u.code];
        const finished = resultFor(u.code);
        if (finished) return respond(res, 200, finished);
        if (roomStore.isArchived) error("Ca thi đã kết thúc",409);
        if (state.exports.length) error("Đã xuất kết quả");
        if (!a || a.status !== "IN_PROGRESS")
          error("Chưa bắt đầu bài thi hoặc bài đã được nộp");
        a.status = isPast(u.code) ? "AUTO_SUBMITTED" : "SUBMITTED";
        a.submittedAt =
          a.status === "AUTO_SUBMITTED"
            ? deadlineFor(u.code)
            : new Date().toISOString();
        delete (state.studentLogins || {})[u.code];
        event("STUDENT_SUBMITTED", { studentCode: u.code, status: a.status });
        await persistStudent(u.code, { connection: true });
        const response = resultFor(u.code);
        await autoCloseCompletedSession();
        return respond(res, 200, response);
      }
      if (path === "/api/admin/incident") {
        const u = await asRoomStaff(req);
        ensureBundle();
        if (state.exports.length)
          error("Đã xuất kết quả; không thể thêm biên bản", 409);
        const message = text(body.message, 1200),
          category = text(body.category, 70);
        if (!message || !category) error("Cần loại và nội dung sự cố");
        const studentCode = text(body.studentCode, 50).toUpperCase();
        const decision = body.decision || "record";
        if (
          u.role === "PROCTOR" &&
          (decision !== "record" || body.confirm || body.force)
        )
          error(
            "Giám thị chỉ được ghi nhận sự cố; Chủ tịch xử lý quyết định",
            403,
          );
        if (
          u.role === "ADMIN" &&
          (category !== "Thiết bị" || studentCode || decision !== "record")
        )
          error(
            "Admin chỉ được báo cáo sự cố thiết bị, không xem hoặc xử lý hồ sơ thí sinh",
            403,
          );
        if (
          studentCode &&
          !state.bundle.students.some((s) => s.code === studentCode)
        )
          error("Sinh viên không thuộc phòng");
        if (!["record", "extend", "disqualify", "release"].includes(decision))
          error("Hướng xử lý không hợp lệ");
        const suspend = category === "Đình chỉ" || decision === "disqualify";
        const release = decision === "release",
          extend = decision === "extend",
          minutes = Number(body.minutes);
        if (
          release &&
          (suspend ||
            !studentCode ||
            !["NOT_STARTED", "WAITING", "IN_PROGRESS"].includes(
              currentStatus(studentCode),
            ) ||
            message.length < 8 ||
            body.confirm !== `RELEASE_${studentCode}`)
        )
          error(
            "Cần sinh viên chưa kết thúc bài, xác nhận thu hồi và lý do ít nhất 8 ký tự",
            409,
          );
        if (
          extend &&
          (suspend ||
            !studentCode ||
            !state.startedAt ||
            !["WAITING", "IN_PROGRESS"].includes(currentStatus(studentCode)) ||
            !Number.isInteger(minutes) ||
            minutes < 1 ||
            minutes > 60 ||
            (state.extensions[studentCode] || 0) + minutes > 120)
        )
          error(
            "Không thể cộng giờ: cần bài đang thi, 1–60 phút và tổng không quá 120 phút",
            409,
          );
        if (suspend) {
          if (
            !studentCode ||
            !state.startedAt ||
            !["WAITING", "IN_PROGRESS"].includes(currentStatus(studentCode))
          )
            error(
              "Chỉ đình chỉ sinh viên thuộc ca đang thi, chưa kết thúc bài",
              409,
            );
          if (
            body.confirm !== `DISQUALIFY_${studentCode}` ||
            message.length < 8
          )
            error("Cần xác nhận đình chỉ và lý do ít nhất 8 ký tự");
        }
        const files = Array.isArray(body.attachments)
          ? body.attachments
          : body.attachment
            ? [body.attachment]
            : [];
        if (files.length > 5) error("Tối đa 5 file minh chứng trong một sự cố");
        let attachmentBytes = 0;
        const attachments = files.map((file) => {
          const { name, mime, data } = file || {};
          if (
            ![
              "image/png",
              "image/jpeg",
              "application/pdf",
              "text/plain",
              "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
            ].includes(mime) ||
            typeof name !== "string" ||
            !/^[\p{L}\p{N}_ .()\-]{1,120}$/u.test(name) ||
            typeof data !== "string" ||
            data.length > 1_500_000
          )
            error(
              "Minh chứng phải là PNG/JPG/PDF/TXT/DOCX, tối đa 1 MB mỗi file",
            );
          const bytes = Buffer.from(data, "base64");
          attachmentBytes += bytes.length;
          if (
            !bytes.length ||
            bytes.length > 1_000_000 ||
            attachmentBytes > 2_000_000
          )
            error("Tổng minh chứng không được vượt 2 MB");
          const signature = bytes.subarray(0, 8).toString("hex");
          if (
            mime === "application/pdf" &&
            !bytes.subarray(0, 5).equals(Buffer.from("%PDF-"))
          )
            error("Không phải PDF");
          if (mime === "image/png" && signature !== "89504e470d0a1a0a")
            error("Không phải PNG");
          if (mime === "image/jpeg" && signature.slice(0, 4) !== "ffd8")
            error("Không phải JPEG");
          if (
            mime ===
              "application/vnd.openxmlformats-officedocument.wordprocessingml.document" &&
            signature.slice(0, 4) !== "504b"
          )
            error("Không phải DOCX");
          return { name, mime, data };
        });
        const attachment = attachments[0] || null;
        const at = new Date().toISOString(),
          status = suspend || extend || release ? "RESOLVED" : "ACKNOWLEDGED";
        const incident = {
          id: createId(),
          at,
          updatedAt: at,
          category,
          message,
          studentCode: studentCode || null,
          reportedBy: u.code,
          reporterRole: u.role,
          status,
          handledBy: u.code,
          resolution: release
            ? "Đã thu hồi phiên đăng nhập; sinh viên có thể đăng nhập lại, bài thi và thời gian được giữ nguyên."
            : suspend
              ? "Đã đình chỉ thi; phiên làm bài bị thu hồi."
              : extend
                ? `Đã cộng ${minutes} phút.`
                : null,
          history: [
            {
              at,
              by: u.code,
              status,
              note: release
                ? "Quyết định thu hồi phiên"
                : suspend
                  ? "Quyết định đình chỉ"
                  : "Giám thị ghi nhận trực tiếp",
            },
          ],
          attachment,
          attachments,
        };
        state.incidents.push(incident);
        event("INCIDENT_REPORTED", {
          incidentId: incident.id,
          studentCode: studentCode || null,
          by: u.code,
          reporterRole: u.role,
          status,
        });
        if (extend) {
          state.extensions[studentCode] =
            (state.extensions[studentCode] || 0) + minutes;
          event("TIME_EXTENDED", {
            by: u.code,
            studentCode,
            minutes,
            reason: message,
            incidentId: incident.id,
          });
        }
        if (suspend) {
          const a = state.attempts[studentCode] || {
            answers: {},
            enteredAt: null,
          };
          a.status = "DISQUALIFIED";
          a.submittedAt = at;
          state.attempts[studentCode] = a;
          delete (state.studentLogins || {})[studentCode];
          event("STUDENT_DISQUALIFIED", {
            studentCode,
            by: u.code,
            incidentId: incident.id,
            reason: message,
          });
        }
        if (release) {
          delete (state.studentLogins || {})[studentCode];
          event("STUDENT_SESSION_RELEASED", {
            studentCode,
            reason: message,
            by: u.code,
            incidentId: incident.id,
          });
        }
        await persist();
        if (suspend || release)
          await registry.revokeWhere({
            role: "STUDENT",
            code: studentCode,
            bundleId: state.bundle.bundleId,
          });
        if (suspend) await autoCloseCompletedSession();
        return respond(res, 200, {
          id: incident.id,
          status,
          disqualified: suspend,
          released: release,
        });
      }
      if (path === "/api/admin/extend-room") {
        const u = await asAdmin(req),
          b = ensureBundle();
        if (!state.startedAt) error("Ca thi chưa bắt đầu");
        if (state.exports.length) error("Đã xuất kết quả; không được cộng giờ");
        const minutes = Number(body.minutes),
          reason = text(body.reason, 400);
        if (
          !Number.isInteger(minutes) ||
          minutes < 1 ||
          minutes > 60 ||
          reason.length < 8
        )
          error("Cần 1–60 phút và lý do ít nhất 8 ký tự");
        const eligible = b.students.filter((s) =>
          ["WAITING", "IN_PROGRESS"].includes(currentStatus(s.code)),
        );
        if (!eligible.length) error("Không còn sinh viên được gia hạn");
        if (
          eligible.some((s) => (state.extensions[s.code] || 0) + minutes > 120)
        )
          error(
            "Có sinh viên vượt giới hạn cộng giờ 120 phút, chưa thay đổi dữ liệu",
          );
        for (const student of eligible)
          state.extensions[student.code] =
            (state.extensions[student.code] || 0) + minutes;
        event("ROOM_TIME_EXTENDED", {
          by: u.code,
          category: text(body.category, 70) || "Thời gian",
          minutes,
          reason,
          studentCodes: eligible.map((s) => s.code),
        });
        await persist();
        return respond(res, 200, { minutes, studentCount: eligible.length });
      }
      if (path === "/api/admin/force-stop") {
        const u = await asAdmin(req),
          b = ensureBundle();
        if (!state.startedAt) error("Ca thi chưa bắt đầu");
        if (state.exports.length) error("Đã xuất kết quả");
        const reason = text(body.reason, 400);
        if (reason.length < 8 || body.confirm !== `STOP_${b.room.code}`)
          error(`Cần lý do và mã STOP_${b.room.code}`);
        let submitted = 0,
          absent = 0;
        const at = new Date().toISOString();
        for (const student of b.students) {
          const status = currentStatus(student.code);
          if (
            ["SUBMITTED", "AUTO_SUBMITTED", "ABSENT", "DISQUALIFIED"].includes(
              status,
            )
          )
            continue;
          const attempt = state.attempts[student.code];
          if (attempt?.status === "IN_PROGRESS") {
            attempt.status = "AUTO_SUBMITTED";
            attempt.submittedAt = at;
            submitted++;
          } else {
            state.attempts[student.code] = {
              answers: {},
              status: "ABSENT",
              submittedAt: at,
            };
            absent++;
          }
        }
        event("ROOM_FORCE_STOPPED", {
          by: u.code,
          category: text(body.category, 70) || "Khác",
          reason,
          autoSubmitted: submitted,
          absent,
        });
        // Keep the room active until the chair exports and explicitly closes
        // this force-stopped session; otherwise the internal auto-close would
        // bypass the established result handoff workflow.
        state.operatorClosureRequired = true;
        await persist();
        return respond(res, 200, {
          autoSubmitted: submitted,
          absent,
          ended: true,
        });
      }
      if (path === "/api/admin/close") {
        await asAdmin(req);
        const b = ensureBundle();
        const reason = text(body.reason, 400);
        if (body.confirm !== `CLOSE_${b.room.code}`)
          error(`Cần mã CLOSE_${b.room.code}`);
        const active = b.students.filter(
          (s) =>
            !["SUBMITTED", "AUTO_SUBMITTED", "ABSENT", "DISQUALIFIED"].includes(
              currentStatus(s.code),
            ),
        );
        if (active.length)
          error(
            `Không thể đóng ca: ${active.length} sinh viên chưa nộp và còn thời gian làm bài (bao gồm thời gian cộng thêm).`,
            409,
          );
        if (!state.exports.length) {
          const results = buildResult(),
            envelope = seal("exam-result", results);
          state.exports.push({
            exportId: results.exportId,
            envelope,
            checksum: digestEnvelope(envelope),
            createdAt: results.exportedAt,
            internalOnly: true,
          });
          event("RESULT_FINALIZED_INTERNAL", { exportId: results.exportId });
          roomStore.state = state;
        }
        const r = await roomStore.closeBundle(
          reason || "Đã chốt kết quả nội bộ và kết thúc ca",
          body.confirm,
          false,
        );
        state = roomStore.state;
        return respond(res, 200, r);
      }
      if (path === "/api/admin/extend") {
        const u = await asAdmin(req);
        const b = ensureBundle();
        if (!state.startedAt) error("Phòng chưa bắt đầu");
        const code = text(body.studentCode, 50).toUpperCase(),
          minutes = Number(body.minutes),
          reason = text(body.reason, 400);
        if (!b.students.some((s) => s.code === code))
          error("Sinh viên không thuộc phòng");
        if (
          !Number.isInteger(minutes) ||
          minutes < 1 ||
          minutes > 60 ||
          !reason
        )
          error("Thời gian gia hạn 1–60 phút và lý do là bắt buộc");
        if (
          ["SUBMITTED", "AUTO_SUBMITTED", "ABSENT", "DISQUALIFIED"].includes(
            currentStatus(code),
          )
        )
          error("Không được cộng giờ cho bài đã kết thúc");
        if ((state.extensions[code] || 0) + minutes > 120)
          error("Tổng cộng giờ vượt 120 phút");
        state.extensions[code] = (state.extensions[code] || 0) + minutes;
        event("TIME_EXTENDED", {
          by: u.code,
          studentCode: code,
          minutes,
          reason,
        });
        await persist();
        return respond(res, 200, {
          studentCode: code,
          deadline: deadlineFor(code),
          totalExtraMinutes: state.extensions[code],
        });
      }
    }
    error("API không tồn tại", 404);
  }
  if (serveUiAsset(path, req, res)) return;
  const roomRoute = lanRouteForPath(path);
  const pageRoute =
    viewForPath("thi", path) ||
    (roomRoute &&
    (!roomRoute.roomCode || roomStore.isConfiguredRoom(roomRoute.roomCode))
      ? roomRoute
      : null);
  if (pageRoute && !["GET", "HEAD"].includes(req.method)) {
    res.writeHead(405, { Allow: "GET, HEAD" });
    res.end();
    return;
  }
  if (path === "/" || pageRoute)
    return respond(res, 503, { error: "Frontend React chưa sẵn sàng. Chạy npm run dev hoặc npm run build:all." });
  const asset = path.slice(1);
  if (!["styles.css", "icons.svg", "favicon.svg"].includes(asset))
    return respond(res, 404, { error: "Not found" });
  const content = readFileSync(join(here, "public", asset));
  res.writeHead(200, {
    "Content-Type": asset.endsWith(".js")
      ? "text/javascript; charset=utf-8"
      : asset.endsWith(".css")
        ? "text/css; charset=utf-8"
        : asset.endsWith(".svg")
          ? "image/svg+xml"
          : "text/html; charset=utf-8",
    "Cache-Control": "no-store",
    "Content-Security-Policy": uiPolicy,
    "X-Content-Type-Options": "nosniff",
  });
  res.end(req.method === "HEAD" ? undefined : content);
}

export const socketAdmin = async (token) =>
  (await registry.access(token))?.role === "ADMIN";
export async function socketIdentity(token) {
  const session = await registry.access(token);
  if (!session) return null;
  if (session.role === "ADMIN") return { role: "ADMIN" };
  if (session.role === "CHAIR") {
    const valid = Object.values(roomStore.accounts.chairs || {}).some(
      (account) =>
        account.campaignId === session.campaignId &&
        account.code === session.code,
    );
    return valid ? { role: "CHAIR" } : null;
  }
  if (!session.bundleId) return null;
  const room = await roomStore.stateForBundle(session.bundleId);
  if (!room?.bundle) return null;
  if (session.role === "PROCTOR")
    return bundleAssignsProctor(room.bundle, session.code) &&
      proctorAccountFor(room.bundle.campaign?.id, session.code)
      ? { role: "PROCTOR" }
      : null;
  if (session.role !== "STUDENT") return null;
  const attempt = room.attempts[session.code];
  if (attempt?.status === "DISQUALIFIED") return null;
  if (canReadSubmission(session, room.bundle.bundleId, attempt))
    return { role: "STUDENT" };
  const presence = room.presence?.[session.code];
  const login = room.studentLogins?.[session.code];
  if (
    !login ||
    login.bundleId !== room.bundle.bundleId ||
    login.hash !== sessionHash(session.sid) ||
    login.expiresAt <= now() ||
    now() - Date.parse(login.lastSeenAt || login.loginAt) >= 90000
  )
    return null;
  return { role: "STUDENT" };
}
export async function tick() {
  let changed=false;
  for (const room of await roomStore.roomList()) {
    if (!room.active) continue;
    await selectRoom(room.code);
    changed = (await finishExpired()) || changed;
  }
  reusableState = false;
  return changed;
}
export const hasBundle = () => roomStore.hasBundle();
export const closeStore = () => roomStore.close();
export const checkDatabase = () => roomStore.checkDatabase();
export async function dispatch(req, res) {
  let api = true;
  try {
    const path = new URL(req.url, "http://localhost").pathname;
    api = path.startsWith("/api/");
    if (api && !["/api/health", "/api/public/rooms"].includes(path)) {
      const token = authHeader(req);
      const session = token ? await registry.access(token) : null;
      const headerRoom = req.headers["x-exam-room"];
      const roomHint = Array.isArray(headerRoom) ? headerRoom[0] : headerRoom;
      if (session?.bundleId) {
        if (!(await roomStore.selectForBundle(session.bundleId))) error("Ca thi không tồn tại hoặc kỳ thi đã đóng",403);
        state=roomStore.state;
      } else {
        await selectRoom(roomHint || roomStore.initialRoomCode || "");
      }
    }
    await handle(req, res);
    if (api)
      reusableState =
        res.statusCode >= 200 &&
        res.statusCode < 300 &&
        reusableRoutes.has(`${req.method} ${path}`);
  } catch (e) {
    if (api) reusableState = false;
    const status = Number(e.status) || 500;
    if (!res.headersSent)
      respond(res, status >= 400 && status < 600 ? status : 500, {
        error: status === 500 ? "Lỗi nội bộ" : e.message,
      });
    else res.destroy();
    if (status === 500) console.error(e);
  }
}
