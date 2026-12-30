#!/usr/bin/env node
import { matrixOutsideQuestions } from "../ui/paper-matrix.js";
import { validateCampaignKey } from "../shared/campaign-handoff.mjs";
// Independent office application; no imports from Prototype or the LAN exam application.
import { serveUiAsset, uiPolicy } from "../shared/ui-static.mjs";
import { wordingSignature } from "../ui/question-policy.js";
import { viewForPath } from "../ui/page-routes.js";
import { createFileRequestLimiter } from "../shared/request-limits.mjs";
import { randomInt, createHash } from "node:crypto";
import { createReadStream, readFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { pipeline } from "node:stream/promises";
import { createLoginThrottle } from "../shared/login-throttle.mjs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  createId,
  makePin,
  isToken,
  seal,
  unseal,
  digestEnvelope,
} from "./secure.mjs";
import { readJson, respond, fail } from "./io.mjs";
import {
  prepareRoomPins as preparePins,
  prepareCampaignPins as prepareCampaignStudentPins,
} from "./room-pins.mjs";
import {
  buildCampaignExportToFile,
  buildCampaignPinsExportToFile,
} from "./campaign-export.mjs";
import { decodeExamFile, encodeExamFile } from "../shared/exam-file.mjs";
import { normalizeExamMedia } from "../shared/exam-media.mjs";
import { recoverReceiptChecksum, receiptFor, buildCampaignReceiptsToFile } from "./receipt-recovery.mjs";
import { publicRoom } from "./store.mjs";
import { openOfficeStore } from "../postgres/stores.mjs";
import { officePublicState } from "./store.mjs";
import { connect } from "../postgres/client.mjs";
import {
  zipOffice,
  readSubjectsWorkbook,
  writeSubjectsWorkbook,
  readOfficeWorkbook,
  writeOfficeWorkbook,
  planSubjectsImport,
  subjectsSha256,
} from "./subject-xlsx.mjs";
import { writeOfficeWorkbook as writeWorkbookWithIntro, zipOfficeToFile } from "../shared/office-xlsx.mjs";
import {
  writeQuestionsWord,
  readQuestionsWord,
  writePaperWord,
} from "./office-word.mjs";
import {
  writePublicRosterWord,
  writePublicResultsWord,
} from "./official-word.mjs";
import {
  normalizeSessions,
  upgradeCampaignModel,
  sessionFor,
  campaignCalendar,
} from "./campaign-model.mjs";
import {
  archivedReportCampaigns,
  reportRoomSubjectId,
  reportSubjectIds,
} from "./report-subjects.mjs";
import {
  scoreHistory,
  scorePublic,
  appendScoreVersion,
  currentScore,
} from "./score-versions.mjs";
import { archiveBlockReason } from "../postgres/archive-policy.mjs";
import {
  validateAttemptDetail,
  studentResultDetail,
  RESULT_MAX_JSON,
} from "../shared/attempt-detail.mjs";
import {
  encodeExchangeXlsx,
  decodeExchangeXlsx,
} from "../shared/exchange-xlsx.mjs";
import {
  verifyOfficePassword,
  hashPin as pinHash,
  verifyPin,
} from "../postgres/passwords.mjs";
import { createPersistentRegistry } from "../postgres/persistent-auth.mjs";
const here = dirname(fileURLToPath(import.meta.url));
const limitFileRequest = createFileRequestLimiter({
  limit: Number(process.env.FILE_REQUESTS_PER_MINUTE || 240),
});
if (
  !process.env.OFFICE_ADMIN_TOKEN ||
  process.env.OFFICE_ADMIN_TOKEN.length < 24
)
  throw Error("Cần OFFICE_ADMIN_TOKEN bí mật ít nhất 24 ký tự");
if (!process.env.EXAM_TRANSFER_KEY || process.env.EXAM_TRANSFER_KEY.length < 32)
  throw Error("Cần EXAM_TRANSFER_KEY ít nhất 32 ký tự");
const db = await connect("khao-thi");
const officeSessions = createPersistentRegistry(
  db.authSession,
  "khao-thi",
  process.env.OFFICE_ADMIN_TOKEN,
  {
    credentialVersion:
      process.env.OFFICE_ADMIN_USERNAME +
      ":" +
      process.env.OFFICE_ADMIN_PASSWORD_HASH,
  },
);
const officeStore = await openOfficeStore(db);
const { data } = officeStore;
const ARCHIVED_CAMPAIGNS_META_KEY = "campaign-archives-v1";
data.archivedCampaigns = officeStore.metaRead(ARCHIVED_CAMPAIGNS_META_KEY, []);
const persist = async () => {
  for (const c of data.campaigns) if(c.handoffKeyPlan) {
    const current=campaignKeyPlan(c);
    if(JSON.stringify(current)!==JSON.stringify(c.handoffKeyPlan)) fail("Danh sách ca/lịch đã cấp key kỳ thi; không thể sửa phạm vi đã phát hành",409);
  }
  return officeStore.save();
};
const upgraded = upgradeCampaignModel(data, createId);
// One-time, lossless-to-exam-logic migration: attribution is no longer part
// of the question or exam model. Do not touch questions, answers, schedules or PINs.
function removeLegacyAttribution() {
  let changed = false;
  const discard = (record, key) => {
    if (record && Object.hasOwn(record, key)) {
      delete record[key];
      changed = true;
    }
  };
  for (const q of data.questions) {
    discard(q, "author");
    discard(q, "version");
    discard(q, "revisionHistory");
  }
  for (const c of data.campaigns) discard(c, "instructorName");
  for (const c of data.archivedCampaigns || []) discard(c, "instructorName");
  for (const result of data.imports || [])
    for (const q of result.paperSnapshot?.questions || []) discard(q, "author");
  return changed;
}
const attributionMigrated = removeLegacyAttribution();
// Giám thị chỉ còn là thông tin phân công; bỏ mọi hash đăng nhập cũ.
let proctorAccountsRemoved = false;
for (const c of data.campaigns) {
  for (const p of c.proctors || [])
    if (Object.hasOwn(p, "pinHash")) {
      delete p.pinHash;
      proctorAccountsRemoved = true;
    }
}
if (upgraded.changed || attributionMigrated || proctorAccountsRemoved) {
  await persist();
  if (upgraded.changed)
    console.info(
      "Khảo thí: chuyển mô hình kỳ thi/môn thi; " +
        upgraded.warnings.join(" | "),
    );
  if (attributionMigrated)
    console.info(
      "Khảo thí: đã bỏ trường tác giả câu hỏi/giảng viên phụ trách khỏi dữ liệu nghiệp vụ cũ.",
    );
  if (proctorAccountsRemoved)
    console.info(
      "Khảo thí: đã loại bỏ mã PIN đăng nhập giám thị cũ; giữ hồ sơ phân công.",
    );
}
// Short-lived editing drafts are separate from the durable question bank and exam records.
// Drafts never publish a paper, assign students or change room allocation.
let uiDrafts = officeStore.metaRead("ui-drafts", { version: 1, sections: {} });
// Independently persisted, operator-controlled question import staging (no database migration).
let questionImportStage = officeStore.metaRead("question-import-stage", {
  version: 1,
  items: [],
  updatedAt: null,
});
// Existing draft rows may predate the change. Preserve edits and selection.
let legacyStageChanged = false;
for (const item of questionImportStage.items || [])
  if (item.question && Object.hasOwn(item.question, "author")) {
    delete item.question.author;
    legacyStageChanged = true;
  }
if (legacyStageChanged)
  await officeStore.metaWrite("question-import-stage", questionImportStage);
let oldUiDraftChanged = false;
for (const section of ["questions", "campaigns"]) {
  const form = uiDrafts.sections?.[section]?.payload?.form;
  const key = section === "questions" ? "author" : "instructorName";
  if (form && Object.hasOwn(form, key)) {
    delete form[key];
    oldUiDraftChanged = true;
  }
}
if (oldUiDraftChanged) await officeStore.metaWrite("ui-drafts", uiDrafts);

const editableSections = new Set([
  "questions",
  "subjects",
  "matrices",
  "campaigns",
  "papers",
  "rooms",
]);
const sensitiveFields = new Set([
  "pin",
  "password",
  "email",
  "ssotoken",
  "ssold",
  "accesstoken",
  "refreshtoken",
  "students",
  "proctors",
  "operator",
  "studentscsv",
  "proctorscsv",
  "pinvault",
  "pinhash",
]);
function validateDraftSection(section, value) {
  if (!editableSections.has(section)) fail("Mục bản nháp không hợp lệ");
  if (!value || typeof value !== "object" || Array.isArray(value))
    fail("Bản nháp không hợp lệ");
  const scan = (node, depth = 0) => {
    if (depth > 12) fail("Bản nháp quá sâu");
    if (Array.isArray(node)) {
      if (node.length > 600) fail("Bản nháp quá dài");
      for (const x of node) scan(x, depth + 1);
    } else if (node && typeof node === "object")
      for (const [key, val] of Object.entries(node)) {
        if (sensitiveFields.has(key.toLowerCase()))
          fail("Không lưu thông tin định danh hoặc mã đăng nhập vào bản nháp");
        scan(val, depth + 1);
      }
  };
  scan(value);
  if (JSON.stringify(value).length > 60_000) fail("Bản nháp vượt giới hạn");
}

// In-memory login throttling: no persistent account or email database.
const loginAttempts = createLoginThrottle({
  windowMs: 0,
});
const text = (s, max = 250) =>
  String(s ?? "")
    .trim()
    .slice(0, max);
const required = (v, label, max = 250) => {
  const x = text(v, max);
  if (!x) fail(`Thiếu ${label}`);
  return x;
};
const find = (arr, id, label) =>
  arr.find((x) => x.id === id) || fail(`${label} không tồn tại`, 404);
const findRoom = (c, id) =>
  c.rooms.find((r) => r.id === id) || fail("Phòng thi không tồn tại", 404);
const mustBeRoomDraft = (room) => {
  if (room.lockedAt || room.exports?.length)
    fail("Phòng đã khóa hoặc xuất gói; không thể chỉnh sửa phân công", 409);
};
const rosterFrozen = (c) =>
  Boolean(c.exportedAt || c.rooms.some((r) => r.lockedAt || r.exports?.length));
// A replay of the same shared roster is safe. Never replace existing rows or PINs after publication.
function reuseFrozenRoster(c, kind, incoming) {
  if (!rosterFrozen(c)) return false;
  const existing = c[kind],
    role = kind === "students" ? "student" : "proctor";
  const byCode = new Map(existing.map((p) => [p.code, p]));
  const same =
    existing.length === incoming.length &&
    incoming.every((p) => {
      const old = byCode.get(p.code);
      if (!old) return false;
      try {
        return (
          JSON.stringify(normalizePerson(old, role)) ===
          JSON.stringify(normalizePerson(p, role))
        );
      } catch {
        return false;
      }
    });
  if (!same)
    fail(
      "Danh sách đã phát hành không thể thay đổi. Hãy chọn môn chưa phân phòng và sử dụng danh sách hiện có, không cần nhập lại Excel.",
      409,
    );
  return true;
}
const jsonRoute = async (res, fn) => {
  const result = await fn();
  await persist();
  respond(res, 200, result);
};
async function readExcel(req) {
  if (
    !String(req.headers["content-type"] || "").includes(
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    )
  )
    fail("Chỉ nhận file .xlsx");
  const parts = [];
  let bytes = 0;
  for await (const chunk of req) {
    bytes += chunk.length;
    if (bytes > 8_000_000) fail("File Excel vượt 8 MB", 413);
    parts.push(chunk);
  }
  if (!bytes) fail("File Excel trống");
  return Buffer.concat(parts);
}
function sendExcel(res, name, buffer) {
  res.writeHead(200, {
    "Content-Type":
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    "Content-Disposition": `attachment; filename="${name}"`,
    "Content-Length": buffer.length,
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
  });
  res.end(buffer);
}
async function readWord(req) {
  if (
    !String(req.headers["content-type"] || "").includes(
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    )
  )
    fail("Chỉ nhận file Word .docx");
  const parts = [];
  let bytes = 0;
  for await (const chunk of req) {
    bytes += chunk.length;
    if (bytes > 8_000_000) fail("File Word quá 8MB", 413);
    parts.push(chunk);
  }
  return Buffer.concat(parts);
}
function sendWord(res, name, buffer) {
  res.writeHead(200, {
    "Content-Type":
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "Content-Disposition": `attachment; filename="${name}"`,
    "Content-Length": buffer.length,
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
  });
  res.end(buffer);
}
function subjectsExcelRows() {
  return data.subjects
    .filter((s) => !s.archivedAt)
    .flatMap((s) => s.outcomes.map((o) => [s.code, s.name, o.code, o.title]));
}
const QUESTION_HEADERS = [
  "Mã môn",
  "CĐR",
  "Độ khó",
  "Nội dung câu hỏi",
  "Phương án A",
  "Phương án B",
  "Phương án C",
  "Phương án D",
  "Đáp án đúng",
];
// Legacy 10-column Excel workbooks remain readable, but authorship is not retained.
const LEGACY_QUESTION_HEADERS = [...QUESTION_HEADERS, "Giảng viên"];
function readQuestionWorkbook(bytes) {
  try {
    return readOfficeWorkbook(bytes, QUESTION_HEADERS);
  } catch (error) {
    if (!/cột Excel phải đúng thứ tự/i.test(error.message)) throw error;
    return readOfficeWorkbook(bytes, LEGACY_QUESTION_HEADERS).map((row) =>
      row.slice(0, 9),
    );
  }
}
const MATRIX_HEADERS = [
  "Mã ma trận",
  "Tên ma trận",
  "Mã môn",
  "CĐR",
  "Độ khó",
  "Số câu",
];
const STUDENT_HEADERS = [
  "STT",
  "MSSV",
  "Họ",
  "Tên",
  "Ngày sinh",
  "Lớp",
  "SĐT",
  "Email",
];
const PROCTOR_HEADERS = ["STT", "Mã GV", "Họ", "Tên", "SĐT", "Email"];
const LEGACY_STUDENT_HEADERS = ["Mã sinh viên", "Họ tên", "Lớp"];
const LEGACY_PROCTOR_HEADERS = ["Mã giám thị", "Họ tên"];
const splitFullName = (value) => {
  const parts = String(value || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  return { ho: parts.slice(0, -1).join(" "), ten: parts.at(-1) || "" };
};
const field = (v, label, max = 250) => text(v, max);
function normalizePerson(raw, role) {
  const code = required(raw.code, "mã người dùng", 80).toUpperCase();
  const parts = splitFullName(raw.name);
  const ho = field(raw.ho ?? parts.ho, "họ", 120),
    ten = field(raw.ten ?? parts.ten, "tên", 80);
  if (!ho || !ten) fail(`Mã ${code}: cần đủ họ và tên`);
  const date = role === "student" ? field(raw.birthDate, "ngày sinh", 16) : "";
  if (
    date &&
    !/^\d{2}\/\d{2}\/\d{4}$/.test(date) &&
    !/^\d{4}-\d{2}-\d{2}$/.test(date)
  )
    fail(`Ngày sinh không đúng định dạng: ${code}`);
  const phone = field(raw.phone, "SĐT", 20),
    email = field(raw.email, "email", 150);
  if (phone && !/^[+\d][\d .()-]{7,19}$/.test(phone))
    fail(`SĐT không hợp lệ: ${code}`);
  if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))
    fail(`Email không hợp lệ: ${code}`);
  return {
    code,
    name: `${ho} ${ten}`,
    ho,
    ten,
    phone,
    email,
    ...(role === "student"
      ? { birthDate: date, className: field(raw.className, "lớp", 80) }
      : {}),
  };
}
function readRosterExcel(bytes, role) {
  const modern = role === "students" ? STUDENT_HEADERS : PROCTOR_HEADERS;
  const old =
    role === "students" ? LEGACY_STUDENT_HEADERS : LEGACY_PROCTOR_HEADERS;
  let rows,
    legacy = false;
  try {
    rows = readOfficeWorkbook(bytes, modern);
  } catch (e) {
    if (!/tiêu đề|cột|column|header/i.test(e.message)) throw e;
    rows = readOfficeWorkbook(bytes, old);
    legacy = true;
  }
  return rows.map((r, i) => {
    if (legacy)
      return normalizePerson(
        {
          code: r[0],
          name: r[1],
          ...(role === "students" ? { className: r[2] } : {}),
        },
        role === "students" ? "student" : "proctor",
      );
    if (String(r[0] || "").trim() && Number(r[0]) !== i + 1)
      fail(`STT dòng ${i + 2} phải là ${i + 1}`);
    return normalizePerson(
      {
        code: r[1],
        ho: r[2],
        ten: r[3],
        ...(role === "students"
          ? { birthDate: r[4], className: r[5], phone: r[6], email: r[7] }
          : { phone: r[4], email: r[5] }),
      },
      role === "students" ? "student" : "proctor",
    );
  });
}

const CREDENTIAL_HEADERS = [
  "Vai trò",
  "Mã đăng nhập",
  "Họ tên",
  "Mã PIN mới cấp",
];
const ROOM_PIN_HEADERS = ["STT", "MSSV", "Họ", "Tên", "Lớp", "PIN đăng nhập"];
// PIN rõ chỉ tồn tại trong Excel được tải và phong bì mã hóa tại SQLite.
// PIN theo sinh viên/kỳ thi, tái sử dụng cho nhiều môn và nhiều phòng ở các ngày khác.
const prepareRoomPins = (campaign, room, preserveLegacy = false, cache = new Map()) =>
  preparePins(campaign, room, preserveLegacy, { unseal, seal, makePin, pinHash, verifyPin, fail, cache });
const prepareCampaignPins = (campaign, studentCodes, preserveLegacy = false, cache = new Map()) =>
  prepareCampaignStudentPins(campaign, studentCodes, preserveLegacy, { unseal, seal, makePin, pinHash, verifyPin, fail, cache });

const answerIndex = (v) => {
  const i = ["A", "B", "C", "D"].indexOf(String(v).trim().toUpperCase());
  if (i < 0) fail("Đáp án phải là A, B, C hoặc D");
  return i;
};
const excelQuestionRows = (questions = data.questions.filter(questionActive), withMedia = false) =>
  questions.map((q) => [
    data.subjects.find((s) => s.id === q.subjectId)?.code || "",
    q.outcomeCode,
    q.difficulty,
    q.stem,
    ...q.choices,
    "ABCD"[q.correctIndex],
    ...(withMedia && q.attachments?.length ? [q.attachments] : []),
  ]);
function normalizeExcelQuestionRows(rows) {
  if (rows.length < 1 || rows.length > 300)
    fail(
      "Một lần nhập từ 1 đến 300 câu hỏi. Hãy chia thành nhiều file Excel.",
      400,
    );
  return rows.map((r, i) => {
    const subject = data.subjects.find(
      (s) => s.code === String(r[0]).trim().toUpperCase(),
    );
    if (!subject) fail(`Dòng ${i + 2}: mã môn ${r[0]} không tồn tại`);
    try {
      return {
        subjectId: subject.id,
        outcomeCode: String(r[1]).trim().toUpperCase(),
        difficulty: Number(r[2]),
        stem: r[3],
        choices: r.slice(4, 8),
        correctIndex: answerIndex(r[8]),
        attachments: normalizeExamMedia(Array.isArray(r[9]) ? r[9] : []),
      };
    } catch (e) {
      fail(`Dòng ${i + 2}: ${e.message}`);
    }
  });
}
function matrixRowsExcel() {
  return data.matrices.flatMap((m) =>
    m.rows.map((r) => [
      m.code,
      m.name,
      data.subjects.find((s) => s.id === r.subjectId)?.code || "",
      r.outcomeCode,
      r.difficulty,
      r.count,
    ]),
  );
}
function normalizeExcelMatrices(rows) {
  const grouped = new Map();
  if (rows.length > 5000) fail("Excel ma trận tối đa 5.000 dòng");
  for (const [i, r] of rows.entries()) {
    const code = required(r[0], `mã ma trận dòng ${i + 2}`).toUpperCase(),
      name = required(r[1], "tên ma trận");
    const subject = data.subjects.find(
      (s) => s.code === String(r[2]).trim().toUpperCase(),
    );
    if (!subject) fail(`Dòng ${i + 2}: mã môn không hợp lệ`);
    if (!grouped.has(code)) grouped.set(code, { code, name, rows: [] });
    const item = grouped.get(code);
    if (item.name !== name) fail(`Tên ma trận ${code} không thống nhất`);
    item.rows.push({
      subjectId: subject.id,
      outcomeCode: String(r[3]).trim().toUpperCase(),
      difficulty: Number(r[4]),
      count: Number(r[5]),
    });
  }
  return [...grouped.values()].map((m) => {
    const checked = validateMatrixRows(m.rows);
    if (checked.some((r) => r.count < 5))
      fail("Mỗi ô ma trận nhập Excel cần ít nhất 5 câu");
    if (new Set(checked.map((r) => r.subjectId)).size !== 1)
      fail("Một barem ma trận chỉ được thuộc một môn");
    return { code: m.code, name: m.name, rows: checked, minCriterion: 5 };
  });
}
function credentialRows(items, people, role) {
  return items.map((item) => [
    role,
    item.code,
    people.find((p) => p.code === item.code)?.name || "",
    item.pin,
  ]);
}
const sheet = (headers, rows, label) =>
  writeOfficeWorkbook(headers, rows, label);

function previewRoomExport(c, room) {
  const previous = room.exports?.[0];
  const paper = getPaper(c, room, previous);
  if (!paper || paper.status !== "LOCKED")
    fail("Cần khóa đề thi trước khi xuất");
  if (!room.students.length || room.proctorCodes.length !== 2)
    fail("Phòng phải có sinh viên và đúng 2 giám thị");
  const session =
    sessionFor(c, paper.subjectId) ||
    fail("Đề chưa thuộc môn thi có lịch hợp lệ");
  return {
    reexport: Boolean(previous),
    campaign: {
      code: c.code,
      name: c.name,
      plannedStart: session.plannedStart,
      durationMinutes: session.durationMinutes,
      subjectId: paper.subjectId,
      subjectName:
        data.subjects.find((s) => s.id === paper.subjectId)?.name || "—",
    },
    room: {
      code: room.code,
      physicalCode: room.physicalCode,
      students: room.students.map((code) => ({
        code,
        name: c.students.find((s) => s.code === code)?.name || "—",
      })),
      proctors: room.proctorCodes.map((code) => ({
        code,
        name: c.proctors.find((p) => p.code === code)?.name || "—",
      })),
    },
    paper: {
      title: paper.title,
      status: paper.status,
      questions: paper.selectedIds.length,
      templateCode:
        data.matrices.find((m) => m.id === paper.templateId)?.code || null,
      matrixCells: paper.matrix.length,
      questionsPreview: paper.selectedIds.map((id, index) => ({
        order: index + 1,
        stem: find(data.questions, id, "Câu hỏi").stem,
        outcomeCode: find(data.questions, id, "Câu hỏi").outcomeCode,
        difficulty: find(data.questions, id, "Câu hỏi").difficulty,
      })),
    },
    operator: null,
    warning:
      room.proctorCodes.length === 2
        ? null
        : "Phòng chưa có đúng hai giám thị theo quy định dự kiến",
  };
}
function previewResultImport(body) {
  let plain;
  try { plain = unseal("exam-result", body); }
  catch { fail("Gói kết quả không hợp lệ hoặc sai khóa trao đổi", 400); }
  const { c, room, matching, results } = validateResult(plain);
  if (
    matching.importedAt ||
    data.imports.some((i) => i.exportId === plain.exportId)
  )
    fail("Gói kết quả đã được nhập trước đó");
  return {
    exportId: plain.exportId,
    campaignId: c.id,
    roomId: room.id,
    subjectId: getPaper(c, room, matching).subjectId,
    campaignCode: c.code,
    campaignName: c.name,
    roomCode: room.code,
    physicalCode: room.physicalCode,
    studentCount: room.students.length,
    received: results.length,
    submitted: results.filter((r) =>
      ["SUBMITTED", "AUTO_SUBMITTED"].includes(r.status),
    ).length,
    disqualified: results.filter((r) => r.status === "DISQUALIFIED").length,
    absent: results.filter((r) => r.status === "ABSENT").length,
    incidents: (plain.incidents || []).length,
    proctors: room.proctorCodes.map((code) => ({
      code,
      name: c.proctors.find((p) => p.code === code)?.name || "—",
    })),
    results: results.map(
      ({ studentCode, status, answered, correct, wrong, total }) => ({
        studentCode,
        status,
        answered,
        correct,
        wrong,
        total,
      }),
    ),
    incidentDetails: (plain.incidents || []).map(
      ({
        id,
        at,
        category,
        message,
        studentCode,
        status,
        reportedBy,
        handledBy,
        resolution,
        updatedAt,
      }) => ({
        id,
        at,
        category,
        message,
        studentCode,
        status,
        reportedBy,
        handledBy,
        resolution,
        updatedAt,
      }),
    ),
    auditEvents: (plain.audit || [])
      .slice(-150)
      .map((x) => ({
        at: x.at || x.timestamp || null,
        action: x.action || x.type || "—",
        actor: x.actor || x.by || null,
        studentCode: x.studentCode || null,
        studentCodes: x.studentCodes || null,
        minutes: x.minutes || null,
        reason: x.reason || null,
      })),
    checksum: digestEnvelope(body),
  };
}

// Permanent bank is separate from editable exam workspace and retained results.
const subjectActive = (id) =>
  data.subjects.some((s) => s.id === id && !s.archivedAt);
const questionActive = (q) => !q.archivedAt && subjectActive(q.subjectId);
const assertUniqueQuestion = (q, excludeId = null, known = data.questions) => {
  if (
    known.some(
      (other) =>
        other.id !== excludeId &&
        wordingSignature(other) === wordingSignature(q),
    )
  )
    fail("Câu hỏi trùng 100% nội dung và phương án với ngân hàng", 409);
};
const questionIsReferenced = (id) =>
  data.papers.some((p) => p.selectedIds.includes(id));
function normalizeQuestion(body) {
  const subject = find(data.subjects, body.subjectId, "Môn học");
  if (subject.archivedAt) fail("Môn học đã lưu trữ", 409);
  const difficulty = Number(body.difficulty),
    correctIndex = Number(body.correctIndex);
  if (body.type && body.type !== "MCQ_SINGLE")
    fail("Chỉ hỗ trợ trắc nghiệm một đáp án");
  if (!subject.outcomes.some((o) => o.code === body.outcomeCode))
    fail("Chuẩn đầu ra không hợp lệ");
  if (!Number.isInteger(difficulty) || difficulty < 1 || difficulty > 6)
    fail("Độ khó 1–6");
  if (
    !Array.isArray(body.choices) ||
    body.choices.length !== 4 ||
    body.choices.some((x) => !text(x))
  )
    fail("Cần đúng bốn phương án");
  if (!Number.isInteger(correctIndex) || correctIndex < 0 || correctIndex > 3)
    fail("Đáp án đúng không hợp lệ");
  return {
    subjectId: subject.id,
    outcomeCode: body.outcomeCode,
    difficulty,
    type: "MCQ_SINGLE",
    stem: required(body.stem, "nội dung câu hỏi", 1600),
    choices: body.choices.map((x) => text(x, 500)),
    correctIndex,
    attachments: normalizeExamMedia(body.attachments || []),
  };
}

const questionSignature = wordingSignature;
const questionContentSignature = (q) =>
  JSON.stringify([
    q.subjectId,
    q.outcomeCode,
    q.difficulty,
    q.stem,
    q.choices,
    q.correctIndex,
    q.attachments || [],
  ]);
function checkImportItems(items) {
  if (!Array.isArray(items) || items.length > 12_000)
    fail("Tối đa 12.000 câu trong bản nháp nhập");
  const ids = new Set();
  return items.map((item, index) => {
    const rowId = text(item.rowId, 64) || `row-${index + 1}`;
    if (ids.has(rowId)) fail("Trùng mã dòng trong bản nháp");
    ids.add(rowId);
    const raw = item.question || {};
    const subjectId =
      raw.subjectId ||
      data.subjects.find((s) => s.code === raw.subjectCode)?.id;
    const question = normalizeQuestion({ ...raw, subjectId });
    return {
      rowId,
      selected: item.selected !== false,
      question,
      sourceId: text(item.sourceId, 48) || "legacy",
      sourceFile: text(item.sourceFile, 180) || "Bản nháp trước đây",
    };
  });
}
async function saveQuestionImportStage(items) {
  const checked = checkImportItems(items);
  if (Buffer.byteLength(JSON.stringify(checked)) > 35_000_000) fail("Bản nháp vượt 35 MB; hãy lưu từng đợt câu hỏi", 413);
  questionImportStage = {
    version: 1,
    items: checked,
    updatedAt: new Date().toISOString(),
  };
  await officeStore.metaWrite("question-import-stage", questionImportStage);
  return questionImportStage;
}
// A reusable matrix is an independent master record, not an exam paper.
// Validate subject and outcome codes against the permanent question bank.
function validateMatrixRows(matrix, allowedSubjects = null) {
  if (!Array.isArray(matrix) || matrix.length < 1 || matrix.length > 100)
    fail("Ma trận cần 1–100 dòng");
  const keys = new Set();
  return matrix.map((row) => {
    const subject = find(data.subjects, row.subjectId, "Môn học");
    if (subject.archivedAt) fail("Môn học đã lưu trữ", 409);
    if (allowedSubjects && !allowedSubjects.includes(subject.id))
      fail("Môn không thuộc kỳ thi");
    const outcomeCode = required(row.outcomeCode, "mã CĐR").toUpperCase();
    if (!subject.outcomes.some((x) => x.code === outcomeCode))
      fail(`Chuẩn đầu ra ${outcomeCode} không thuộc ${subject.name}`);
    const difficulty = Number(row.difficulty),
      count = Number(row.count);
    if (!Number.isInteger(difficulty) || difficulty < 1 || difficulty > 6)
      fail("Độ khó từ 1–6");
    if (!Number.isInteger(count) || count < 1 || count > 200)
      fail("Số câu mỗi ô ma trận phải là số nguyên dương");
    const k = `${subject.id}:${outcomeCode}:${difficulty}`;
    if (keys.has(k)) fail(`Trùng ô ma trận ${k}`);
    keys.add(k);
    return { subjectId: subject.id, outcomeCode, difficulty, count };
  });
}
function validateTemplate(body, existingId = null) {
  const code = required(body.code, "mã ma trận").toUpperCase();
  if (data.matrices.some((m) => m.id !== existingId && m.code === code))
    fail("Mã ma trận đã tồn tại");
  const rows = validateMatrixRows(body.rows);
  const minCriterion =
    body.minCriterion === 5
      ? 5
      : body.minCriterion === undefined
        ? null
        : fail("Chỉ hỗ trợ quy tắc tối thiểu 5 câu cho ô ma trận mới");
  if (minCriterion === 5 && rows.some((r) => r.count < 5))
    fail("Mỗi ô ma trận có câu hỏi phải có ít nhất 5 câu (ô không dùng để 0)");
  return {
    code,
    name: required(body.name, "tên ma trận"),
    rows,
    ...(minCriterion === 5 ? { minCriterion } : {}),
  };
}
function templateForCampaign(c, id) {
  const template = find(data.matrices, id, "Ma trận đề");
  if (template.archivedAt)
    fail("Ma trận đã lưu trữ, không thể áp dụng cho đề mới");
  return validateMatrixRows(template.rows, c.subjectIds);
}
function resolvePaperMatrix(c, body, fallback) {
  const requested = body.subjectId || fallback?.subjectId || null;
  if (requested && !c.subjectIds.includes(requested))
    fail("Môn đề thi không thuộc kỳ thi");
  let matrix = null,
    templateId = null;
  if (body.templateId) {
    matrix = templateForCampaign(c, body.templateId);
    templateId = body.templateId;
  } else if (body.matrix)
    matrix = validateMatrixRows(body.matrix, c.subjectIds);
  else if (fallback) {
    matrix = validateMatrixRows(fallback.matrix, c.subjectIds);
    templateId = fallback.templateId || null;
  }
  if (matrix) {
    const distinct = [...new Set(matrix.map((r) => r.subjectId))];
    const subjectId = requested || (distinct.length === 1 ? distinct[0] : null);
    if (subjectId && distinct.some((x) => x !== subjectId))
      fail("Mỗi đề của một môn chỉ được lấy câu hỏi của đúng môn đó");
    if (!subjectId)
      fail(
        "Mỗi đề phải thuộc một môn duy nhất; hãy chọn môn thi và ma trận của môn đó",
      );
    return { matrix, templateId, subjectId };
  }
  fail("Chưa chọn ma trận đề");
}
function normalizeOutcomes(outcomes) {
  if (!Array.isArray(outcomes) || outcomes.length < 1 || outcomes.length > 100)
    fail("Cần từ 1 đến 100 chuẩn đầu ra/chương");
  const list = outcomes.map((o) => ({
    code: required(o.code, "mã CĐR/chương").toUpperCase(),
    title: required(o.title, "tên CĐR/chương"),
  }));
  if (new Set(list.map((x) => x.code)).size !== list.length)
    fail("Mã CĐR/chương không được trùng");
  return list;
}
function outcomeIsReferenced(subjectId, code) {
  return (
    data.questions.some(
      (q) => q.subjectId === subjectId && q.outcomeCode === code,
    ) ||
    data.matrices.some((m) =>
      m.rows.some((r) => r.subjectId === subjectId && r.outcomeCode === code),
    ) ||
    data.papers.some((p) =>
      p.matrix.some((r) => r.subjectId === subjectId && r.outcomeCode === code),
    )
  );
}
function matrixStats(matrix, selectedIds) {
  const selected = selectedIds.map((id) => find(data.questions, id, "Câu hỏi"));
  return matrix.map((row) => {
    const actual = selected.filter(
      (q) =>
        q.subjectId === row.subjectId &&
        q.outcomeCode === row.outcomeCode &&
        q.difficulty === row.difficulty,
    ).length;
    return { ...row, actual, meets: actual === row.count };
  });
}
function pickMatrix(matrix) {
  const taken = new Set(),
    selectedIds = [],
    shortages = [];
  const shuffle = (items) => {
    for (let i = items.length - 1; i > 0; i--) {
      const j = randomInt(i + 1);
      [items[i], items[j]] = [items[j], items[i]];
    }
    return items;
  };
  for (const row of matrix) {
    const items = shuffle(
      data.questions.filter(
        (q) =>
          questionActive(q) &&
          q.subjectId === row.subjectId &&
          q.outcomeCode === row.outcomeCode &&
          q.difficulty === row.difficulty &&
          !taken.has(q.id),
      ),
    ).slice(0, row.count);
    for (const q of items) {
      taken.add(q.id);
      selectedIds.push(q.id);
    }
    if (items.length !== row.count)
      shortages.push({
        ...row,
        available: items.length,
        short: row.count - items.length,
      });
  }
  return { selectedIds, shortages, stats: matrixStats(matrix, selectedIds) };
}
function validateSelected(c, matrix, selectedIds, strict, subjectId = null) {
  if (
    !Array.isArray(selectedIds) ||
    selectedIds.length > 500 ||
    new Set(selectedIds).size !== selectedIds.length
  )
    fail("Giỏ câu hỏi bị trùng hoặc quá lớn");
  for (const id of selectedIds) {
    const q = find(data.questions, id, "Câu hỏi");
    if (!questionActive(q)) fail("Câu hỏi hoặc môn học đã lưu trữ", 409);
    if (
      !c.subjectIds.includes(q.subjectId) ||
      (subjectId && q.subjectId !== subjectId)
    )
      fail("Câu hỏi không thuộc môn của đề thi");
  }
  const outside = matrixOutsideQuestions(matrix, selectedIds.map(id=>find(data.questions,id,"Câu hỏi")));
  if (strict && outside.length) fail(`Có ${outside.length} câu ngoài ma trận CĐR × độ khó; không thể khóa đề`);
  const stats = matrixStats(matrix, selectedIds);
  if (
    strict &&
    (!stats.every((s) => s.meets) ||
      selectedIds.length !== matrix.reduce((v, r) => v + r.count, 0))
  )
    fail("Đề chưa khớp ma trận CĐR × độ khó");
  return stats;
}
function getCampaign(id) {
  return find(data.campaigns, id, "Kỳ thi");
}
// Một bản ghi phòng tương ứng đúng một môn/ca; các phòng vật lý có thể được tái sử dụng ở ngày khác.
function roomSubject(c, room) {
  return (
    room.subjectId ||
    data.papers.find((p) => p.id === room.paperId && p.campaignId === c.id)
      ?.subjectId ||
    data.papers.find(
      (p) => p.id === room.exports?.[0]?.paperId && p.campaignId === c.id,
    )?.subjectId ||
    (c.subjectIds.length === 1 ? c.subjectIds[0] : null)
  );
}
function campaignKeyPlan(c) {
  if(!c.subjectIds.every(id=>c.rooms.some(r=>roomSubject(c,r)===id))) fail("Cần phân phòng cho tất cả môn trước khi cấp key kỳ thi",409);
  return validateCampaignKey({version:1,campaignId:c.id,campaignCode:c.code,campaignName:c.name,
    rooms:c.rooms.map(r=>{const subjectId=roomSubject(c,r),session=sessionFor(c,subjectId);return {roomId:r.id,physicalCode:r.physicalCode,subjectId,plannedStart:session?.plannedStart,durationMinutes:session?.durationMinutes};})});
}
function sameSitting(c, a, b) {
  return roomSubject(c, a) && roomSubject(c, a) === roomSubject(c, b);
}
function sessionsOverlap(c, left, right) {
  if (!left || !right) return false;
  const a = sessionFor(c, left),
    b = sessionFor(c, right);
  const startA = Date.parse(a?.plannedStart || ""),
    startB = Date.parse(b?.plannedStart || "");
  if (!Number.isFinite(startA) || !Number.isFinite(startB)) return false;
  return (
    startA < startB + b.durationMinutes * 60000 &&
    startB < startA + a.durationMinutes * 60000
  );
}
function roomsConflict(c, room, other, subjectId = roomSubject(c, room)) {
  const otherSubject = roomSubject(c, other);
  return (
    subjectId &&
    otherSubject &&
    (subjectId === otherSubject || sessionsOverlap(c, subjectId, otherSubject))
  );
}
function assertNoSessionClash(c, room) {
  const subjectId = roomSubject(c, room);
  if (!subjectId) return;
  for (const other of c.rooms) {
    if (other.id === room.id || !roomsConflict(c, room, other, subjectId))
      continue;
    if (other.physicalCode.toUpperCase() === room.physicalCode.toUpperCase())
      fail("Phòng máy đã được sử dụng ở ca thi trùng thời gian", 409);
    for (const [kind, label] of [
      ["students", "Sinh viên"],
      ["proctorCodes", "Giám thị"],
    ]) {
      if (room[kind].some((code) => other[kind].includes(code)))
        fail(`${label} đã được phân vào ca thi trùng thời gian`, 409);
    }
  }
}

function getPaper(c, room = null, matching = null) {
  const items = data.papers.filter((p) => p.campaignId === c.id);
  const selectedId = matching?.paperId || room?.paperId;
  if (selectedId) {
    const p =
      items.find((p) => p.id === selectedId) ||
      fail("Đề được gán cho phòng không còn tồn tại");
    if (roomSubject(c, room) && p.subjectId !== roomSubject(c, room))
      fail("Đề không thuộc môn/ca thi đã phân cho phòng", 409);
    return p;
  }
  const subjectId = room && roomSubject(c, room);
  if (subjectId) {
    const candidates = items.filter(
      (p) => p.subjectId === subjectId && !p.legacyMultiSubject,
    );
    if (candidates.length === 1) return candidates[0];
    fail(
      "Môn của phòng chưa có đề thi riêng. Hãy tạo và khóa đề cho môn này trước khi xuất",
      409,
    );
  }
  if (items.length === 1 && c.subjectIds.length === 1) return items[0];
  if (items.length > 1 || c.subjectIds.length > 1)
    fail(
      `Phòng ${room?.code || "này"} chưa chọn đề thi. Vào Phân phòng hoặc Xuất gói, chọn đề theo môn và bấm Lưu đề cho phòng trước khi khóa/xuất gói`,
      409,
    );
  return null;
}
async function roomBundle(
  c,
  room,
  previous = null,
  exportedAt = new Date().toISOString(),
  pinCache = new Map(),
) {
  const paper = getPaper(c, room, previous);
  if (!paper || paper.status !== "LOCKED")
    fail("Cần khóa đề trước khi xuất gói thi");
  if (!room.students.length || room.proctorCodes.length !== 2)
    fail("Phòng cần sinh viên và đúng 2 giám thị");
  assertNoSessionClash(c, room);
  if (
    previous &&
    room.students.some(
      (code) => !c.students.find((s) => s.code === code)?.pinHash,
    )
  )
    fail(
      "Gói cũ thiếu PIN xác thực đã phát hành; không tự tạo PIN mới khi tải lại.",
      409,
    );
  await prepareRoomPins(c, room, true, pinCache); // Không đổi PIN cũ đã cấp. PIN mới có vault để tải Excel trước/sau gói.
  const proctors = room.proctorCodes.map(
    (code) =>
      c.proctors.find((p) => p.code === code) ||
      fail("Giám thị không thuộc kỳ thi"),
  );
  const session =
    sessionFor(c, paper.subjectId) || fail("Đề chưa được gán vào lịch môn thi");
  if (c.subjectIds.length > 1 && !session.plannedStart)
    fail("Cần đặt ngày và giờ thi của môn trước khi xuất gói", 409);
  if (
    paper.legacyMultiSubject ||
    new Set(paper.matrix.map((r) => r.subjectId)).size !== 1
  )
    fail("Đề tổng hợp cũ không thể xuất; hãy tạo đề riêng cho từng môn");
  const bundleId = previous?.bundleId || createId();
  const content = {
    version: 1,
    bundleId,
    exportedAt: previous?.at || exportedAt,
    campaign: {
      id: c.id,
      code: c.code,
      name: c.name,
      plannedStart: session.plannedStart,
      durationMinutes: session.durationMinutes,
      subjectId: paper.subjectId,
      subjectName:
        data.subjects.find((s) => s.id === paper.subjectId)?.name || "—",
    },
    room: {
      id: room.id,
      code: room.code,
      physicalCode: room.physicalCode,
      subjectId: paper.subjectId || null,
    },
    paper: {
      id: paper.id,
      title: paper.title,
      matrix: paper.matrix,
      questions: paper.selectedIds.map((id) => {
        const q = find(data.questions, id, "Câu hỏi");
        return {
          id: q.id,
          subjectId: q.subjectId,
          subjectName: find(data.subjects, q.subjectId, "Môn").name,
          outcomeCode: q.outcomeCode,
          difficulty: q.difficulty,
          stem: q.stem,
          choices: q.choices,
          correctIndex: q.correctIndex,
          attachments: q.attachments || [],
        };
      }),
    },
    students: room.students.map((code) => {
      const s =
        c.students.find((x) => x.code === code) ||
        fail("Sinh viên không thuộc kỳ thi");
      return {
        code: s.code,
        name: s.name,
        className: s.className,
        birthDate: s.birthDate || "",
        phone: s.phone || "",
        email: s.email || "",
        pinHash: s.pinHash,
      };
    }),
    proctors: proctors.map((p) => ({
      code: p.code,
      name: p.name,
      phone: p.phone || "",
      email: p.email || "",
    })),
  };
  return { bundleId, envelope: seal("exam-package", content) };
}
async function exportRoomPackage(c, room, audits = data.audits, pinCache = new Map()) {
  if (room.exports?.length) {
    if (room.exports.length !== 1)
      fail("Phòng có nhiều mã gói cũ; cần đối soát trước khi tải lại", 409);
    const previous = room.exports[0];
    if (!previous.bundleId || !previous.paperId || !previous.at)
      fail("Thiếu thông tin gói đã phát hành; không thể tải lại an toàn", 409);
    let envelope = previous.packageEnvelope;
    if (envelope) {
      let content;
      try {
        content = unseal("exam-package", envelope);
      } catch {
        fail("Không mở được gói đã lưu. Kiểm tra khóa EXAM_TRANSFER_KEY cũ.", 409);
      }
      if (
        content.bundleId !== previous.bundleId ||
        content.campaign?.id !== c.id ||
        content.room?.id !== room.id ||
        content.paper?.id !== previous.paperId
      )
        fail("Gói đã lưu không khớp phòng thi", 409);
      for (const pkgStudent of content.students || []) {
        const member = c.students.find((s) => s.code === pkgStudent.code);
        if (member) {
          if (member.pinHash && pkgStudent.pinHash !== member.pinHash)
            fail(
              `PIN của sinh viên ${pkgStudent.code} trong gói đã phát hành không khớp PIN chung của kỳ thi`,
              409,
            );
          if (!member.pinHash && pkgStudent.pinHash)
            member.pinHash = pkgStudent.pinHash;
        }
      }
    } else {
      if (!room.lockedAt)
        fail("Phòng cũ chưa khóa; không thể tái tạo gói an toàn", 409);
      envelope = (await roomBundle(c, room, previous, previous.at, pinCache)).envelope;
      previous.packageEnvelope = envelope;
    }
    audits.push({
      at: new Date().toISOString(),
      action: "PACKAGE_REDOWNLOADED",
      bundleId: previous.bundleId,
      roomId: room.id,
    });
    return {
      bundleId: previous.bundleId,
      campaignCode: c.code,
      roomCode: room.code,
      envelope,
      reexport: true,
    };
  }
  const at = new Date().toISOString();
  const { bundleId, envelope } = await roomBundle(c, room, null, at, pinCache);
  const paper = getPaper(c, room);
  room.lockedAt ||= at;
  room.exports.push({
    bundleId,
    paperId: paper.id,
    at,
    importedAt: null,
    packageEnvelope: envelope,
  });
  c.exportedAt ||= at;
  audits.push({
    at,
    action: "PACKAGE_EXPORTED",
    bundleId,
    roomId: room.id,
  });
  return {
    bundleId,
    campaignCode: c.code,
    roomCode: room.code,
    envelope,
    reexport: false,
  };
}
function questionsForResult(c, room, matching) {
  const paper = getPaper(c, room, matching);
  if (matching.packageEnvelope) {
    const original = unseal("exam-package", matching.packageEnvelope);
    if (
      original.bundleId !== matching.bundleId ||
      original.room.id !== room.id ||
      original.paper.id !== paper.id
    )
      fail("Bản chụp gói thi không khớp", 409);
    return original.paper.questions;
  }
  return paper.selectedIds.map((id) => ({
    ...find(data.questions, id, "Câu hỏi"),
  }));
}
function validateResult(p) {
  if (
    !p ||
    p.version !== 1 ||
    typeof p.bundleId !== "string" ||
    !Array.isArray(p.attempts)
  )
    fail("Gói kết quả thiếu dữ liệu");
  const c = getCampaign(p.campaignId);
  const room =
    c.rooms.find((x) => x.id === p.roomId) ||
    fail("Không tìm thấy phòng trong kỳ thi");
  const matching = (room.exports || []).find((e) => e.bundleId === p.bundleId);
  if (!matching) fail("Gói kết quả không thuộc gói thi đã xuất của phòng");
  const paper = getPaper(c, room, matching);
  const qset = new Map(
    questionsForResult(c, room, matching).map((q) => [q.id, q]),
  );
  const roster = new Set(room.students);
  if (p.attempts.length !== roster.size)
    fail("Kết quả chưa khớp số sinh viên của phòng");
  const seen = new Set();
  const results = p.attempts.map((a) => {
    if (!roster.has(a.studentCode) || seen.has(a.studentCode))
      fail("Mã sinh viên không đúng hoặc bị lặp");
    seen.add(a.studentCode);
    if (
      !["ABSENT", "SUBMITTED", "AUTO_SUBMITTED", "DISQUALIFIED"].includes(
        a.status,
      )
    )
      fail("Trạng thái bài thi không hợp lệ");
    if (!a.answers || typeof a.answers !== "object" || Array.isArray(a.answers))
      fail("Đáp án không hợp lệ");
    let correct = 0,
      answered = 0;
    for (const [qid, choice] of Object.entries(a.answers)) {
      if (
        !qset.has(qid) ||
        !Number.isInteger(choice) ||
        choice < 0 ||
        choice > 3
      )
        fail("Có đáp án ngoài đề thi");
      answered++;
      if (qset.get(qid).correctIndex === choice) correct++;
    }
    if (["ABSENT", "DISQUALIFIED"].includes(a.status) && answered)
      fail("Bài vắng thi hoặc đình chỉ không được tính đáp án");
    const attemptDetail = validateAttemptDetail(
      a.attemptDetail,
      qset,
      a.status,
      a.answers,
    );
    return {
      studentCode: a.studentCode,
      studentName:
        c.students.find((s) => s.code === a.studentCode)?.name || null,
      status: a.status,
      answers: a.answers,
      answered,
      correct,
      wrong: answered - correct,
      total: qset.size,
      extensions: a.extensions || 0,
      attemptDetail,
    };
  });
  return { c, room, matching, results };
}

async function seedDemo() {
  if (data.campaigns.some((c) => c.code.startsWith("DEMO-OFFLINE-")))
    fail("Đã có kỳ thi demo, tránh seed lặp");
  const a = {
    id: createId(),
    code: "LTP",
    name: "Kỹ thuật lập trình",
    outcomes: [
      { code: "CLO1", title: "Đọc hiểu cấu trúc lệnh" },
      { code: "CLO2", title: "Phân tích thuật toán" },
    ],
  };
  const b = {
    id: createId(),
    code: "CSDL",
    name: "Cơ sở dữ liệu",
    outcomes: [
      { code: "CLO1", title: "Mô hình dữ liệu" },
      { code: "CLO2", title: "Truy vấn dữ liệu" },
    ],
  };
  data.subjects.push(a, b);
  const matrix = [];
  for (const sub of [a, b])
    for (const o of sub.outcomes)
      for (const difficulty of [1, 3, 5]) {
        matrix.push({
          subjectId: sub.id,
          outcomeCode: o.code,
          difficulty,
          count: 1,
        });
        for (let j = 0; j < 3; j++) {
          data.questions.push({
            id: createId(),
            subjectId: sub.id,
            outcomeCode: o.code,
            difficulty,
            type: "MCQ_SINGLE",
            stem: `${sub.name} · ${o.title} · mức ${difficulty} · câu ${j + 1}?`,
            choices: [
              "Phương án A",
              "Phương án B",
              "Phương án C",
              "Phương án D",
            ],
            correctIndex: j % 4,
          });
        }
      }
  const c = {
    id: createId(),
    demoOwned: true,
    code: `DEMO-OFFLINE-${Date.now().toString(36).toUpperCase()}`,
    name: "Kỳ thi offline mẫu",
    plannedStart: new Date(Date.now() + 5 * 60_000).toISOString(),
    durationMinutes: 15,
    subjectIds: [a.id, b.id],
    subjectExams: [
      {
        subjectId: a.id,
        plannedStart: new Date(Date.now() + 5 * 60_000).toISOString(),
        durationMinutes: 15,
      },
      {
        subjectId: b.id,
        plannedStart: new Date(Date.now() + 75 * 60_000).toISOString(),
        durationMinutes: 30,
      },
    ],
    students: [],
    proctors: [],
    rooms: [],
    operator: null,
    createdAt: new Date().toISOString(),
    exportedAt: null,
  };
  for (const subject of [a, b]) subject.demoOwner = c.id;
  for (const question of data.questions)
    if ([a.id, b.id].includes(question.subjectId)) question.demoOwner = c.id;
  const studentCredentials = [];
  for (let i = 1; i <= 18; i++) {
    const pin = makePin(),
      code = `SV${String(i).padStart(3, "0")}`;
    c.students.push({
      code,
      name: `Sinh viên thử ${i}`,
      className: "SE-TEST",
      pinHash: await pinHash(pin),
      pinVault: seal("student-pin-vault", {
        campaignId: c.id,
        studentCode: code,
        pin,
      }),
    });
    studentCredentials.push({ code, pin });
  }
  for (let i = 1; i <= 6; i++) {
    const code = `GT${i}`;
    c.proctors.push({ code, name: `Giám thị ${i}` });
  }
  // Tài khoản vận hành chỉ tạo cục bộ trên máy Thi LAN; không xuất từ Khảo thí.
  for (let i = 0; i < 3; i++)
    c.rooms.push({
      id: createId(),
      code: `P${i + 1}`,
      physicalCode: `LAB${101 + i}`,
      students: c.students.slice(i * 6, i * 6 + 6).map((s) => s.code),
      proctorCodes: c.proctors.slice(i * 2, i * 2 + 2).map((p) => p.code),
      exports: [],
    });
  data.campaigns.push(c);
  const perSubjectPapers = [];
  for (const subject of [a, b]) {
    const rows = matrix.filter((r) => r.subjectId === subject.id);
    const template = {
      id: createId(),
      code: `MT-${c.code}-${subject.code}`,
      name: `Ma trận ${subject.name}`,
      rows,
      demoOwner: c.id,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      archivedAt: null,
    };
    data.matrices.push(template);
    const paper = {
      id: createId(),
      campaignId: c.id,
      subjectId: subject.id,
      title: `Đề ${subject.name}`,
      status: "LOCKED",
      matrix: rows.map((x) => ({ ...x })),
      templateId: template.id,
      selectedIds: pickMatrix(rows).selectedIds,
      createdAt: new Date().toISOString(),
    };
    data.papers.push(paper);
    perSubjectPapers.push(paper);
  }
  c.rooms.forEach(
    (r, i) => (r.paperId = perSubjectPapers[i % perSubjectPapers.length].id),
  );
  data.audits.push({
    at: new Date().toISOString(),
    action: "DEMO_SEEDED",
    campaignId: c.id,
  });
  return {
    campaignId: c.id,
    code: c.code,
    students: studentCredentials,
    proctors: [],
  };
}

function previewDemoCleanup(campaignId) {
  const c = getCampaign(campaignId);
  if (!c.demoOwned || !c.code.startsWith("DEMO-OFFLINE-"))
    fail("Chỉ được dọn kỳ thi demo tạo bởi script này");
  const subjects = data.subjects.filter((s) => s.demoOwner === c.id);
  const subjectIds = new Set(subjects.map((s) => s.id));
  const questions = data.questions.filter((q) => q.demoOwner === c.id);
  const matrices = data.matrices.filter((m) => m.demoOwner === c.id);
  const papers = data.papers.filter((p) => p.campaignId === c.id);
  const imported = data.imports.filter((i) => i.campaignId === c.id);
  const exported = !!c.exportedAt || c.rooms.some((r) => r.exports?.length);
  const subjectUsedElsewhere = data.campaigns.some(
    (other) =>
      other.id !== c.id && other.subjectIds.some((id) => subjectIds.has(id)),
  );
  const questionsUsedElsewhere = data.papers.some(
    (p) =>
      p.campaignId !== c.id &&
      p.selectedIds.some((id) => questions.some((q) => q.id === id)),
  );
  const matricesUsedElsewhere = data.papers.some(
    (p) => p.campaignId !== c.id && matrices.some((m) => m.id === p.templateId),
  );
  return {
    campaignId: c.id,
    code: c.code,
    subjects: subjects.length,
    questions: questions.length,
    matrices: matrices.length,
    papers: papers.length,
    rooms: c.rooms.length,
    students: c.students.length,
    imported: imported.length,
    exported,
    subjectUsedElsewhere,
    questionsUsedElsewhere,
    canDelete:
      !exported &&
      !imported.length &&
      !subjectUsedElsewhere &&
      !questionsUsedElsewhere &&
      !matricesUsedElsewhere,
  };
}
function cleanupDemo(campaignId, confirmation) {
  const p = previewDemoCleanup(campaignId);
  if (confirmation !== "DELETE_OFFICE_DEMO")
    fail("Cần xác nhận DELETE_OFFICE_DEMO");
  if (!p.canDelete)
    fail(
      "Đã xuất gói/nhận kết quả hoặc tài nguyên được sử dụng nơi khác; từ chối xóa để bảo vệ dữ liệu",
    );
  data.campaigns = data.campaigns.filter((c) => c.id !== campaignId);
  data.papers = data.papers.filter((p) => p.campaignId !== campaignId);
  data.questions = data.questions.filter((q) => q.demoOwner !== campaignId);
  data.matrices = data.matrices.filter((m) => m.demoOwner !== campaignId);
  data.subjects = data.subjects.filter((s) => s.demoOwner !== campaignId);
  data.audits.push({
    at: new Date().toISOString(),
    action: "DEMO_CLEANED",
    campaignId,
  });
  return { deleted: true, ...p };
}

async function handle(req, res) {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`),
    path = url.pathname;
  if (limitFileRequest(path, req, res)) return;
  if (req.method === "GET" && path === "/api/health")
    return respond(res, 200, { ok: true, app: "khao-thi", independent: true });
  if (req.method === "POST" && path === "/api/auth/login") {
    if (
      !process.env.OFFICE_ADMIN_USERNAME ||
      !process.env.OFFICE_ADMIN_PASSWORD_HASH
    )
      fail(
        "Chưa tạo tài khoản quản trị. Chạy npm run seed:admin trong exam-platform, sau đó khởi động lại app.",
        503,
      );
    const ip = req.socket.remoteAddress || "local";
    if (loginAttempts.blocked(ip))
      fail("Đăng nhập quá nhiều lần. Vui lòng thử lại sau.", 429);
    const body = await readJson(req, 8_192);
    const validUser =
      typeof body.username === "string" &&
      body.username === process.env.OFFICE_ADMIN_USERNAME;
    const validPassword = await verifyOfficePassword(
      body.password,
      process.env.OFFICE_ADMIN_PASSWORD_HASH,
    );
    if (!validUser || !validPassword) {
      loginAttempts.failure(ip);
      fail("Tên đăng nhập hoặc mật khẩu không đúng", 401);
    }
    loginAttempts.success(ip);
    const { session, ...tokens } = await officeSessions.create({
      role: "ADMIN",
      code: process.env.OFFICE_ADMIN_USERNAME,
    });
    return respond(res, 200, { username: session.code, ...tokens });
  }
  if (req.method === "POST" && path === "/api/auth/refresh") {
    const body = await readJson(req, 8192);
    return respond(
      res,
      200,
      await officeSessions.rotate(
        body.refreshToken,
        (s) => s.code === process.env.OFFICE_ADMIN_USERNAME,
      ),
    );
  }
  if (req.method === "POST" && path === "/api/auth/logout") {
    await officeSessions.revoke(
      String(req.headers.authorization || "").replace(/^Bearer\s+/i, ""),
    );
    return respond(res, 200, { ok: true });
  }
  if (path.startsWith("/api/")) {
    const bearer = (req.headers.authorization || "").replace(/^Bearer\s+/i, "");
    if (
      !isToken(bearer, process.env.OFFICE_ADMIN_TOKEN) &&
      (!process.env.OFFICE_ADMIN_USERNAME ||
        (await officeSessions.access(bearer))?.code !==
          process.env.OFFICE_ADMIN_USERNAME)
    )
      fail("Bạn chưa xác thực tài khoản Khảo thí", 401);
    await officeStore.refresh();
    data.archivedCampaigns = officeStore.metaRead(ARCHIVED_CAMPAIGNS_META_KEY, data.archivedCampaigns || []);
    uiDrafts = officeStore.metaRead("ui-drafts", { version: 1, sections: {} });
    questionImportStage = officeStore.metaRead("question-import-stage", {
      version: 1,
      items: [],
      updatedAt: null,
    });
    const receiptZipRoute = path.match(/^\/api\/campaigns\/([^/]+)\/receipts\.zip$/);
    if (req.method === "POST" && receiptZipRoute) {
      const campaignId = decodeURIComponent(receiptZipRoute[1]);
      const campaign = data.campaigns.find((item) => item.id === campaignId) ||
        (data.archivedCampaigns || []).find((item) => item.id === campaignId);
      if (!campaign) fail("Không tìm thấy kỳ thi cần xuất biên nhận", 404);
      const tempDir = mkdtempSync(join(tmpdir(), "exam-receipts-"));
      const archivePath = join(tempDir, "receipts.zip");
      try {
        const archive = await buildCampaignReceiptsToFile({
          campaign, imports: data.imports, outputPath: archivePath, zipOfficeToFile,
        });
        res.statusCode = 200;
        res.setHeader("Content-Type", "application/zip");
        res.setHeader("Cache-Control", "no-store");
        res.setHeader("Content-Length", archive.size);
        res.setHeader("X-Receipt-Count", String(archive.receiptCount));
        res.setHeader("X-Receipt-Missing", String(archive.missingCount));
        res.setHeader("Content-Disposition", `attachment; filename="bien-nhan-${String(campaign.code || campaign.id).replace(/[^A-Za-z0-9_-]/g, "_")}.zip"`);
        await pipeline(createReadStream(archivePath), res);
      } finally {
        rmSync(tempDir, { recursive: true, force: true });
      }
      return;
    }
    const receiptRoute = path.match(/^\/api\/results\/receipt\/([^/]+)$/);
    if (req.method === "GET" && receiptRoute) {
      const r = data.imports.find(
        (i) => i.id === decodeURIComponent(receiptRoute[1]),
      );
      if (!r?.resultChecksum)
        fail("Cần file kết quả gốc để khôi phục biên nhận", 409);
      return respond(res, 200, receiptFor(r));
    }
    if (req.method === "POST" && path === "/api/results/receipt/recover") {
      const body = await readJson(req, RESULT_MAX_JSON + 4096);
      return jsonRoute(res, () => {
        const r = data.imports.find((i) => i.id === body.id);
        if (!r) fail("Không tìm thấy hồ sơ kết quả", 404);
        const checksum = recoverReceiptChecksum(r, body.envelope);
        if (!r.resultChecksum) {
          r.resultChecksum = checksum;
          data.audits.push({
            at: new Date().toISOString(),
            action: "RESULT_RECEIPT_RECOVERED",
            exportId: r.exportId,
            roomId: r.roomId,
          });
        }
        return receiptFor(r);
      });
    }
    if (req.method === "GET" && path === "/api/state")
      return respond(res, 200, {
        ...officePublicState(data),
        archivedCampaigns: archivedReportCampaigns(data),
      });
    if (path === "/api/ui-drafts") {
      if (req.method === "GET") return respond(res, 200, uiDrafts.sections);
      if (req.method === "PUT") {
        const body = await readJson(req, 80_000);
        validateDraftSection(body.section, body.payload);
        uiDrafts.sections[body.section] = {
          payload: body.payload,
          savedAt: new Date().toISOString(),
        };
        await officeStore.metaWrite("ui-drafts", uiDrafts);
        return respond(res, 200, {
          savedAt: uiDrafts.sections[body.section].savedAt,
        });
      }
      if (req.method === "DELETE") {
        const section = url.searchParams.get("section");
        if (!editableSections.has(section)) fail("Mục bản nháp không hợp lệ");
        delete uiDrafts.sections[section];
        await officeStore.metaWrite("ui-drafts", uiDrafts);
        return respond(res, 200, { deleted: true });
      }
      fail("Phương thức không hỗ trợ", 405);
    }
    if (req.method === "POST" && path === "/api/secure/exchange.xlsx") {
      const payload = await readJson(req, 8_000_000);
      if (!["package", "result", "receipt"].includes(payload.kind))
        fail("Loại gói không được hỗ trợ");
      // Only authenticated Khảo thí staff can wrap already-authenticated internal envelope.
      return sendExcel(
        res,
        `ban-giao-${payload.kind}.xlsx`,
        encodeExchangeXlsx(payload.kind, payload.envelope),
      );
    }
    if (req.method === "POST" && path === "/api/secure/exchange/decode") {
      const payload = await readJson(req, 8_000_000);
      if (!["result", "receipt"].includes(payload.kind))
        fail("Loại gói nhập không hỗ trợ");
      const bytes = Buffer.from(payload.base64 || "", "base64");
      if (bytes.length > 6_000_000) fail("Excel quá lớn");
      return respond(res, 200, {
        envelope: decodeExchangeXlsx(payload.kind, bytes),
      });
    }
    const roomPins =
      req.method === "POST" &&
      path.match(/^\/api\/campaigns\/([^/]+)\/rooms\/([^/]+)\/pins\.xlsx$/);
    if (roomPins) {
      const campaign = getCampaign(roomPins[1]),
        room = findRoom(campaign, roomPins[2]);
      const entries = await prepareRoomPins(campaign, room);
      const subjectId = roomSubject(campaign, room),
        subject = data.subjects.find((s) => s.id === subjectId);
      const rows = entries.map(({ student, pin }, i) => [
        i + 1,
        student.code,
        student.ho || splitFullName(student.name).ho,
        student.ten || splitFullName(student.name).ten,
        student.className || "",
        pin,
      ]);
      const bytes = writeWorkbookWithIntro(
        ROOM_PIN_HEADERS,
        rows,
        "PIN sinh vien theo phong",
        {
          introRows: [
            ["Mã kỳ thi", campaign.code],
            ["Môn thi", subject?.name || "—"],
            ["Phòng thi", room.physicalCode],
          ],
        },
      );
      data.audits.push({
        at: new Date().toISOString(),
        action: "ROOM_STUDENT_PINS_EXPORTED",
        campaignId: campaign.id,
        roomId: room.id,
        count: rows.length,
      });
      await persist();
      const safeName = [
        campaign.code,
        subject?.code || "MON",
        room.physicalCode,
      ]
        .map((x) => String(x).replace(/[^A-Za-z0-9_-]/g, "_"))
        .join("-");
      return sendExcel(res, `PIN-${safeName}.xlsx`, bytes);
    }
    if (req.method === "POST" && path === "/api/credentials/export.xlsx") {
      const body = await readJson(req, 120_000);
      const role = body.role === "SINH VIÊN" ? body.role : null;
      if (!role || !Array.isArray(body.items) || body.items.length > 1000)
        fail("Yêu cầu in danh sách PIN không hợp lệ");
      const rows = body.items.map((x) => [
        role,
        required(x.code, "mã đăng nhập"),
        text(x.name),
        required(x.pin, "mã PIN"),
      ]);
      return sendExcel(
        res,
        "phieu-cap-ma-dang-nhap.xlsx",
        sheet(CREDENTIAL_HEADERS, rows, "Ma dang nhap"),
      );
    }
    // Excel and Word are the document formats exposed to faculty. JSON remains internal to authenticated APIs.
    if (
      req.method === "POST" &&
      ["/api/questions/export.xlsx", "/api/questions/export.docx"].includes(
        path,
      )
    ) {
      const body = await readJson(req);
      if (
        !Array.isArray(body.scope) ||
        !body.scope.length ||
        body.scope.length > 12000
      )
        fail("Phạm vi xuất không hợp lệ");
      const keys = new Set(
        body.scope.map((x) => {
          if (
            !x ||
            typeof x.subjectId !== "string" ||
            typeof x.outcomeCode !== "string" ||
            !Number.isInteger(x.difficulty)
          )
            fail("Phạm vi xuất không hợp lệ");
          return JSON.stringify([x.subjectId, x.outcomeCode, x.difficulty]);
        }),
      );
      const questions = data.questions.filter(
          (q) =>
            questionActive(q) &&
            keys.has(
              JSON.stringify([q.subjectId, q.outcomeCode, q.difficulty]),
            ),
        ),
        rows = excelQuestionRows(questions, path.endsWith(".docx"));
      if (!rows.length)
        fail("Không có câu hỏi đang sử dụng trong phạm vi đã chọn");
      if (path.endsWith(".xlsx"))
        return sendExcel(
          res,
          "ngan-hang-cau-hoi.xlsx",
          sheet(QUESTION_HEADERS, rows, "Cau hoi"),
        );
      const groups = new Map();
      for (const row of rows) {
        if (!groups.has(row[0])) groups.set(row[0], []);
        groups.get(row[0]).push(row);
      }
      const files = {};
      let index = 0;
      for (const group of groups.values()) {
        let chunk = [], bytes = 0;
        for (const row of group) {
          const size = (row[9] || []).reduce((n,a) => n + Math.ceil(a.data.length*3/4),0);
          if (chunk.length && (chunk.length >= 300 || bytes + size > 5_500_000)) {
            files[`cau-hoi-${++index}.docx`] = writeQuestionsWord(chunk);
            chunk = []; bytes = 0;
          }
          chunk.push(row); bytes += size;
        }
        if (chunk.length) files[`cau-hoi-${++index}.docx`] = writeQuestionsWord(chunk);
      }
      if (index === 1)
        return sendWord(res, "ngan-hang-cau-hoi.docx", Object.values(files)[0]);
      const zip = zipOffice(files);
      res.writeHead(200, {
        "Content-Type": "application/zip",
        "Content-Disposition": 'attachment; filename="ngan-hang-cau-hoi.zip"',
        "Content-Length": zip.length,
        "Cache-Control": "no-store",
      });
      return res.end(zip);
    }
    if (req.method === "GET" && path === "/api/questions/template.docx")
      return sendWord(res, "mau-cau-hoi.docx", writeQuestionsWord([]));
    if (req.method === "GET" && path === "/api/questions/export.docx") {
      const all = excelQuestionRows(undefined, true);
      const sample = all.find(
        (r) =>
          (!url.searchParams.get("subject") ||
            r[0] === url.searchParams.get("subject")) &&
          (!url.searchParams.get("outcome") ||
            r[1] === url.searchParams.get("outcome")) &&
          (!url.searchParams.get("difficulty") ||
            String(r[2]) === url.searchParams.get("difficulty")),
      );
      if (!sample) fail("Chưa có câu hỏi thuộc môn/CĐR/độ khó đã chọn");
      const rows = all
        .filter(
          (r) =>
            r[0] === sample[0] &&
            r[1] === sample[1] &&
            String(r[2]) === String(sample[2]),
        )
        .slice(0, 300);
      return sendWord(
        res,
        `ngan-hang-${sample[0]}-${sample[1]}-M${sample[2]}.docx`,
        writeQuestionsWord(rows),
      );
    }
    // Batch preview: validate every file before replacing/appending the persisted draft.
    // Each sourceId is stable across edits/restarts; file content is not published yet.
    if (req.method === "POST" && path === "/api/questions/import/batch") {
      const body = await readJson(req, 40_000_000);
      if (
        !Array.isArray(body.files) ||
        !body.files.length ||
        body.files.length > 200
      )
        fail("Chọn 1–200 file Word/Excel mỗi lượt");
      if (!["append", "replace"].includes(body.mode))
        fail("Chọn chế độ nhập hợp lệ");
      if ((body.updatedAt ?? null) !== (questionImportStage.updatedAt ?? null))
        fail(
          "Bản nháp đã được cập nhật ở nơi khác. Hãy tải lại trước khi nhập",
          409,
        );
      const previous = body.mode === "append" ? questionImportStage.items : [];
      let totalBytes = 0;
      let nextId = 0;
      const occupied = new Set(previous.map((item) => item.sourceId));
      const rows = [];
      const summaries = [];
      for (const file of body.files) {
        const name = text(file?.name, 180);
        if (!name || /[\/\\]/.test(name)) fail("Tên file không hợp lệ");
        const isWord = /\.docx$/i.test(name),
          isExcel = /\.xlsx$/i.test(name);
        if (!isWord && !isExcel) fail(`${name}: chỉ nhận .docx hoặc .xlsx`);
        const base64 = file?.data;
        if (
          typeof base64 !== "string" ||
          base64.length < 4 ||
          base64.length > 11_000_000 ||
          !/^([A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(
            base64,
          )
        )
          fail(`${name}: nội dung không hợp lệ`);
        const bytes = Buffer.from(base64, "base64");
        if (!bytes.length || bytes.length > 8_000_000)
          fail(`${name}: tệp rỗng hoặc lớn hơn 8 MB`);
        totalBytes += bytes.length;
        if (totalBytes > 24_000_000)
          fail("Tổng dung lượng các file tối đa 24 MB", 413);
        let questions;
        try {
          const fromName = data.subjects.find(
            (subject) =>
              name.toUpperCase() === subject.code + ".DOCX" ||
              name.toUpperCase().startsWith(subject.code + "_") ||
              name.toUpperCase().startsWith(subject.code + "-"),
          )?.code;
          const subjectCode = isWord
            ? file.subjectCode || body.subjectCode || fromName || ""
            : "";
          const excelRows = isWord
            ? readQuestionsWord(bytes, { subjectCode })
            : readQuestionWorkbook(bytes);
          questions = normalizeExcelQuestionRows(excelRows);
        } catch (error) {
          fail(`File ${name}: ${error.message}`, error.status || 400);
        }
        let sourceId;
        do {
          sourceId = `upload-${Date.now().toString(36)}-${++nextId}`;
        } while (occupied.has(sourceId));
        occupied.add(sourceId);
        summaries.push({ sourceId, name, count: questions.length });
        for (const [i, question] of questions.entries())
          rows.push({
            rowId: `${sourceId}-${i + 1}`,
            sourceId,
            sourceFile: name,
            selected: true,
            question,
          });
      }
      const seen = new Set(data.questions.map(questionSignature));
      let duplicateCount = 0;
      for (const row of rows) {
        const signature = questionSignature(row.question);
        row.duplicate = seen.has(signature);
        if (row.duplicate) duplicateCount++;
        seen.add(signature);
      }
      const items = [...previous, ...rows];
      if (items.length > 12_000)
        fail(
          "Bản nháp chỉ chứa tối đa 12.000 câu. Hãy nhập bớt câu rồi tiếp tục",
        );
      const stage = await saveQuestionImportStage(items);
      return respond(res, 200, {
        ...stage,
        files: summaries,
        added: rows.length,
        duplicates: duplicateCount,
      });
    }
    if (req.method === "POST" && path === "/api/questions/import/word") {
      const questions = normalizeExcelQuestionRows(
        readQuestionsWord(await readWord(req), {
          subjectCode: url.searchParams.get("subject") || "",
        }),
      );
      return respond(
        res,
        200,
        await saveQuestionImportStage(
          questions.map((question, i) => ({
            rowId: `word-${i + 1}`,
            sourceId: "legacy",
            sourceFile: "Tệp Word đã chọn",
            selected: true,
            question,
          })),
        ),
      );
    }
    const paperWord =
      req.method === "GET" && path.match(/^\/api\/papers\/([^/]+)\.docx$/);
    if (paperWord) {
      const p = find(data.papers, paperWord[1], "Đề thi");
      const c = getCampaign(p.campaignId);
      const s = data.subjects.find((x) => x.id === p.subjectId);
      return sendWord(
        res,
        `de-thi-${c.code}-${s?.code || "mon"}.docx`,
        writePaperWord(
          c,
          p,
          s,
          p.selectedIds.map((id) => find(data.questions, id, "Câu hỏi")),
        ),
      );
    }
    if (req.method === "GET" && path === "/api/questions/template.xlsx")
      return sendExcel(
        res,
        "mau-cau-hoi.xlsx",
        sheet(QUESTION_HEADERS, [], "Cau hoi"),
      );
    if (req.method === "GET" && path === "/api/questions/export.xlsx")
      return sendExcel(
        res,
        "ngan-hang-cau-hoi.xlsx",
        sheet(QUESTION_HEADERS, excelQuestionRows(), "Cau hoi"),
      );
    if (req.method === "GET" && path === "/api/matrices/template.xlsx")
      return sendExcel(
        res,
        "mau-ma-tran.xlsx",
        sheet(MATRIX_HEADERS, [], "Ma tran"),
      );
    if (req.method === "GET" && path === "/api/matrices/export.xlsx")
      return sendExcel(
        res,
        "danh-sach-ma-tran.xlsx",
        sheet(MATRIX_HEADERS, matrixRowsExcel(), "Ma tran"),
      );
    if (req.method === "GET" && path === "/api/students/template.xlsx")
      return sendExcel(
        res,
        "mau-sinh-vien.xlsx",
        sheet(STUDENT_HEADERS, [], "Sinh vien"),
      );
    if (req.method === "GET" && path === "/api/proctors/template.xlsx")
      return sendExcel(
        res,
        "mau-giam-thi.xlsx",
        sheet(PROCTOR_HEADERS, [], "Giam thi"),
      );
    if (req.method === "POST" && path === "/api/questions/import/excel") {
      const rows = readQuestionWorkbook(await readExcel(req)),
        questions = normalizeExcelQuestionRows(rows);
      return respond(
        res,
        200,
        await saveQuestionImportStage(
          questions.map((question, i) => ({
            rowId: `excel-${i + 1}`,
            sourceId: "legacy",
            sourceFile: "Tệp Excel đã chọn",
            selected: true,
            question,
          })),
        ),
      );
    }
    if (req.method === "POST" && path === "/api/matrices/import/excel") {
      const items = normalizeExcelMatrices(
        readOfficeWorkbook(await readExcel(req), MATRIX_HEADERS),
      );
      // Validate all duplicates before any write: no partial import.
      for (const m of items) {
        const old = data.matrices.find((x) => x.code === m.code);
        if (old && JSON.stringify(old.rows) !== JSON.stringify(m.rows))
          fail(`Ma trận ${m.code} đã tồn tại với nội dung khác`, 409);
      }
      const created = [];
      for (const m of items)
        if (!data.matrices.some((x) => x.code === m.code)) {
          const record = {
            id: createId(),
            ...m,
            minCriterion: 5,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            archivedAt: null,
          };
          data.matrices.push(record);
          created.push(record);
        }
      await persist();
      return respond(res, 200, {
        imported: created.length,
        unchanged: items.length - created.length,
      });
    }
    // Excel multi-file preview/commit for subject catalogues, matrix banks and rosters.
    // Preview never changes business records. Subject/matrix commit is atomic across files.
    if (req.method === "POST" && path === "/api/excel/import/batch") {
      const body = await readJson(req, 40_000_000),
        kind = body.kind;
      if (!["subjects", "matrices", "students", "proctors"].includes(kind))
        fail("Nhóm nhập Excel không hợp lệ");
      if (
        !Array.isArray(body.files) ||
        !body.files.length ||
        body.files.length > 200
      )
        fail("Chọn 1–200 file Excel");
      const reports = [],
        allRows = [];
      let totalBytes = 0;
      const digest = createHash("sha256");
      for (const input of body.files) {
        const name = text(input?.name, 180);
        if (
          !name ||
          /[\/\\]/.test(name) ||
          !name.toLowerCase().endsWith(".xlsx")
        )
          fail("Tên file Excel không hợp lệ");
        if (
          typeof input.data !== "string" ||
          input.data.length < 4 ||
          input.data.length > 11_000_000 ||
          !/^([A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(
            input.data,
          )
        )
          fail(`${name}: dữ liệu file không hợp lệ`);
        const bytes = Buffer.from(input.data, "base64");
        if (!bytes.length || bytes.length > 8_000_000)
          fail(`${name}: file quá lớn hoặc rỗng`);
        totalBytes += bytes.length;
        if (totalBytes > 24_000_000)
          fail("Tổng dung lượng không quá 24 MB", 413);
        digest.update(Buffer.from(name));
        digest.update(bytes);
        let parsed;
        try {
          if (kind === "subjects") parsed = readSubjectsWorkbook(bytes);
          else if (kind === "matrices")
            parsed = readOfficeWorkbook(bytes, MATRIX_HEADERS);
          else parsed = readRosterExcel(bytes, kind);
        } catch (error) {
          fail(`File ${name}: ${error.message}`, error.status || 400);
        }
        if (!parsed.length) fail(`File ${name}: không có dữ liệu`);
        allRows.push(...parsed);
        if (allRows.length > 20_000)
          fail("Một lượt Excel tối đa 20.000 dòng dữ liệu");
        reports.push({ name, count: parsed.length, preview: parsed });
      }
      const checksum = digest.digest("hex");
      let canApply = true,
        errors = [],
        summary = {},
        items = [];
      if (kind === "subjects") {
        const plan = planSubjectsImport(allRows, data.subjects);
        errors = plan.errors;
        canApply = !errors.length;
        summary = plan.summary;
        items = plan.subjects;
      } else if (kind === "matrices") {
        try {
          items = normalizeExcelMatrices(allRows);
          for (const item of items) {
            const old = data.matrices.find((x) => x.code === item.code);
            if (old && JSON.stringify(old.rows) !== JSON.stringify(item.rows))
              fail(`Ma trận ${item.code} đã tồn tại với nội dung khác`, 409);
          }
          summary = {
            rows: allRows.length,
            newMatrices: items.filter(
              (m) => !data.matrices.some((x) => x.code === m.code),
            ).length,
            unchanged: items.filter((m) =>
              data.matrices.some((x) => x.code === m.code),
            ).length,
          };
        } catch (error) {
          errors = [error.message];
          canApply = false;
        }
      } else {
        const codes = new Map();
        items = [];
        for (const person of allRows) {
          const old = codes.get(person.code);
          if (old) {
            if (JSON.stringify(old) !== JSON.stringify(person))
              errors.push(`Mã ${person.code} trùng nhưng thông tin khác nhau`);
            continue;
          }
          codes.set(person.code, person);
          items.push(person);
        }
        if (items.length > (kind === "students" ? 1000 : 100))
          errors.push(
            `Danh sách ${kind === "students" ? "sinh viên" : "giám thị"} vượt giới hạn`,
          );
        canApply = !errors.length;
        summary = {
          rows: allRows.length,
          unique: items.length,
          duplicates: allRows.length - items.length,
        };
      }
      if (body.apply) {
        if (kind === "students" || kind === "proctors")
          fail("Danh sách sinh viên/giám thị phải xác nhận tại kỳ thi");
        if (body.checksum !== checksum)
          fail("File đã thay đổi sau khi xem trước", 409);
        if (!canApply) fail(errors.slice(0, 5).join(" | "));
        if (kind === "subjects") {
          const applied = { newSubjects: 0, newOutcomes: 0 };
          for (const item of items) {
            let subject = data.subjects.find((s) => s.code === item.code);
            if (!subject) {
              subject = {
                id: createId(),
                code: item.code,
                name: item.name,
                outcomes: [],
              };
              data.subjects.push(subject);
              applied.newSubjects++;
            }
            for (const o of item.outcomes)
              if (!subject.outcomes.some((x) => x.code === o.code)) {
                subject.outcomes.push(o);
                applied.newOutcomes++;
              }
          }
          await persist();
          return respond(res, 200, { ...applied, skipped: summary.unchanged });
        }
        let imported = 0;
        for (const m of items)
          if (!data.matrices.some((x) => x.code === m.code)) {
            data.matrices.push({
              id: createId(),
              ...m,
              minCriterion: 5,
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
              archivedAt: null,
            });
            imported++;
          }
        await persist();
        return respond(res, 200, {
          imported,
          unchanged: items.length - imported,
        });
      }
      return respond(res, 200, {
        kind,
        files: reports,
        canApply,
        errors,
        summary,
        checksum,
        items: kind === "students" || kind === "proctors" ? items : undefined,
      });
    }
    if (req.method === "POST" && path === "/api/roster/import/excel") {
      const role = url.searchParams.get("role");
      if (!["students", "proctors"].includes(role))
        fail("Chọn sinh viên hoặc giám thị");
      const list = readRosterExcel(await readExcel(req), role);
      if (list.length < 1 || list.length > (role === "students" ? 1000 : 100))
        fail("Số dòng danh sách không hợp lệ");
      if (new Set(list.map((x) => x.code)).size !== list.length)
        fail("File có mã trùng");
      return respond(res, 200, { [role]: list });
    }
    if (path === "/api/questions/import/draft") {
      if (req.method === "GET") return respond(res, 200, questionImportStage);
      if (req.method === "PUT") {
        const body = await readJson(req, 40_000_000);
        if (
          (body.updatedAt ?? null) !== (questionImportStage.updatedAt ?? null)
        )
          fail("Bản nháp đã thay đổi. Hãy tải lại trước khi lưu", 409);
        return respond(res, 200, await saveQuestionImportStage(body.items));
      }
      if (req.method === "DELETE")
        return respond(res, 200, await saveQuestionImportStage([]));
      fail("Phương thức không hỗ trợ", 405);
    }
    if (
      path === "/api/questions/import/draft/commit" &&
      req.method === "POST"
    ) {
      const body = await readJson(req);
      if (!questionImportStage.items.length) fail("Không có bản nháp câu hỏi");
      if (body.updatedAt !== questionImportStage.updatedAt)
        fail("Bản xem trước đã thay đổi. Tải lại trước khi nhập", 409);
      const selected = questionImportStage.items.filter((x) => x.selected);
      if (!selected.length) fail("Chưa chọn câu hỏi nào để nhập");
      const known = new Set(data.questions.map(questionSignature));
      const incoming = [];
      let duplicates = 0;
      for (const item of selected) {
        const q = normalizeQuestion(item.question),
          signature = questionSignature(q);
        if (known.has(signature)) {
          duplicates++;
          continue;
        }
        known.add(signature);
        incoming.push({
          id: createId(),
          ...q,
          createdAt: new Date().toISOString(),
        });
      }
      data.questions.push(...incoming);
      await persist();
      // Return the revision of the emptied draft. The next batch must use this
      // revision, not null, or an immediate second import is rejected with 409.
      const cleared = await saveQuestionImportStage([]);
      return respond(res, 200, {
        imported: incoming.length,
        duplicates,
        selected: selected.length,
        updatedAt: cleared.updatedAt,
      });
    }
    if (
      req.method === "GET" &&
      (path === "/api/subjects/template.xlsx" ||
        path === "/api/subjects/export.xlsx")
    ) {
      return sendExcel(
        res,
        path.includes("template")
          ? "uhs-mon-hoc-cdr-mau.xlsx"
          : "uhs-mon-hoc-cdr.xlsx",
        writeSubjectsWorkbook(
          path.includes("template") ? [] : subjectsExcelRows(),
        ),
      );
    }
    if (
      req.method === "POST" &&
      (path === "/api/subjects/import/preview" ||
        path === "/api/subjects/import/apply")
    ) {
      const binary = await readExcel(req),
        rows = readSubjectsWorkbook(binary),
        plan = planSubjectsImport(rows, data.subjects),
        checksum = subjectsSha256(binary);
      if (rows.length === 0) fail("File Excel chưa có dữ liệu");
      if (path.endsWith("preview"))
        return respond(res, 200, {
          ...plan.summary,
          errors: plan.errors,
          checksum,
          canApply: plan.errors.length === 0,
        });
      if (plan.errors.length)
        fail("File có lỗi: " + plan.errors.slice(0, 5).join(" | "));
      if (req.headers["x-import-confirm"] !== checksum)
        fail("Chưa xác nhận đúng phiên bản Excel đã xem trước", 409);
      const applied = { newSubjects: 0, newOutcomes: 0 };
      for (const item of plan.subjects) {
        let subject = data.subjects.find((s) => s.code === item.code);
        if (!subject) {
          subject = {
            id: createId(),
            code: item.code,
            name: item.name,
            outcomes: [],
          };
          data.subjects.push(subject);
          applied.newSubjects++;
        }
        for (const o of item.outcomes) {
          if (!subject.outcomes.some((x) => x.code === o.code)) {
            subject.outcomes.push(o);
            applied.newOutcomes++;
          }
        }
      }
      await persist();
      return respond(res, 200, { ...applied, skipped: plan.summary.unchanged });
    }
    const exportInspect =
      req.method === "GET" &&
      path.match(/^\/api\/export\/([^/]+)\/([^/]+)\/preview$/);
    if (exportInspect) {
      const c = getCampaign(exportInspect[1]),
        room =
          c.rooms.find((r) => r.id === exportInspect[2]) ||
          fail("Không tìm thấy phòng");
      return respond(res, 200, previewRoomExport(c, room));
    }
    if (req.method === "GET" && path === "/api/matrices")
      return respond(res, 200, { matrices: data.matrices });
    const oneMatrix =
      req.method === "GET" && path.match(/^\/api\/matrices\/([^/]+)$/);
    if (oneMatrix)
      return respond(res, 200, find(data.matrices, oneMatrix[1], "Ma trận đề"));
    if (req.method === "GET" && path === "/api/demo/cleanup/preview")
      return respond(
        res,
        200,
        previewDemoCleanup(url.searchParams.get("campaignId")),
      );
    if (req.method === "GET" && path === "/api/summary")
      return respond(res, 200, {
        subjects: data.subjects.length,
        questions: data.questions.length,
        matrices: data.matrices.length,
        papers: data.papers.length,
        campaigns: data.campaigns.length,
        rooms: data.campaigns.reduce((n, c) => n + c.rooms.length, 0),
        importedResults: data.imports.length,
      });
    if (req.method === "POST") {
      const body = await readJson(
        req,
        ["/api/results/import", "/api/results/import/preview"].includes(path)
          ? Math.ceil(RESULT_MAX_JSON * 1.4)
          : path === "/api/questions" || /^\/api\/questions\/[^/]+$/.test(path)
            ? 12_000_000
          : 3_000_000,
      );
      const isResultExchange =
        path === "/api/results/import" ||
        path === "/api/results/import/preview";
      if (
        isResultExchange &&
        typeof body.examFileBase64 === "string" &&
        body.examFileBase64.length > Math.ceil(RESULT_MAX_JSON * 1.4)
      )
        fail("Tệp .exam quá lớn");
      let resultEnvelope = body;
      if (isResultExchange && typeof body.examFileBase64 === "string") {
        try {
          const decoded = decodeExamFile("exam-result", Buffer.from(body.examFileBase64, "base64"));
          // Preserve the original signed envelope: LAN verifies its checksum in the receipt.
          resultEnvelope = decoded?.format === "exam-transfer-v1"
            ? decoded : seal("exam-result", decoded); // older .exam payloads remain readable
        } catch {
          fail("Tệp .exam không hợp lệ hoặc sai khóa trao đổi", 400);
        }
      }
      const scorePath = path.match(
        /^\/api\/reports\/([^/]+)\/rooms\/([^/]+)\/students\/([^/]+)\/score-versions$/,
      );
      if (scorePath) {
        const [cid, rid, code] = scorePath.slice(1).map(decodeURIComponent),
          record = data.imports.find(
            (i) => i.campaignId === cid && i.roomId === rid,
          ),
          result = record?.results.find((r) => r.studentCode === code);
        if (!result) fail("Không tìm thấy bài làm đã nhận", 404);
        const actor = isToken(bearer, process.env.OFFICE_ADMIN_TOKEN)
          ? "ADMIN_TOKEN"
          : process.env.OFFICE_ADMIN_USERNAME;
        const version = appendScoreVersion(data, record, result, body, actor);
        data.audits.push({
          at: version.createdAt,
          action: "SCORE_VERSION_RECORDED",
          campaignId: cid,
          roomId: rid,
          studentCode: code,
          versionId: version.id,
          version: version.version,
          actor,
          reason: version.reason,
        });
        await persist();
        return respond(res, 200, { version: scorePublic(version) });
      }
      if (path === "/api/demo/seed") return jsonRoute(res, seedDemo);
      if (path === "/api/demo/cleanup")
        return jsonRoute(res, () => cleanupDemo(body.campaignId, body.confirm));
      if (path === "/api/subjects")
        return jsonRoute(res, () => {
          const code = required(body.code, "mã môn").toUpperCase();
          if (data.subjects.some((s) => s.code === code))
            fail("Mã môn đã tồn tại");
          const outcomes = normalizeOutcomes(body.outcomes);
          const subject = {
            id: createId(),
            code,
            name: required(body.name, "tên môn"),
            outcomes,
          };
          data.subjects.push(subject);
          return subject;
        });
      if (path === "/api/matrices")
        return jsonRoute(res, () => {
          const template = {
            id: createId(),
            ...validateTemplate(body),
            archivedAt: null,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };
          data.matrices.push(template);
          return template;
        });
      const cloneMatrix = path.match(/^\/api\/matrices\/([^/]+)\/clone$/);
      if (cloneMatrix)
        return jsonRoute(res, () => {
          const source = find(data.matrices, cloneMatrix[1], "Ma trận đề");
          const template = {
            id: createId(),
            ...validateTemplate({
              code: body.code,
              name: body.name,
              rows: source.rows,
            }),
            archivedAt: null,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };
          data.matrices.push(template);
          return template;
        });
      const archiveMatrix = path.match(/^\/api\/matrices\/([^/]+)\/archive$/);
      if (archiveMatrix)
        return jsonRoute(res, () => {
          const template = find(data.matrices, archiveMatrix[1], "Ma trận đề");
          if (template.archivedAt) fail("Ma trận đã lưu trữ");
          template.archivedAt = new Date().toISOString();
          template.updatedAt = template.archivedAt;
          return template;
        });
      if (path === "/api/questions")
        return jsonRoute(res, () => {
          const q = {
            id: createId(),
            ...normalizeQuestion(body),
            createdAt: new Date().toISOString(),
          };
          assertUniqueQuestion(q);
          data.questions.push(q);
          return q;
        });
      if (path === "/api/questions/import")
        return jsonRoute(res, () => {
          if (
            !Array.isArray(body.questions) ||
            !body.questions.length ||
            body.questions.length > 300
          )
            fail("Chọn 1–300 câu hỏi JSON");
          // Validate the entire batch before writing anything.
          const questions = body.questions.map((item) => {
            const subjectId =
              item.subjectId ||
              data.subjects.find((s) => s.code === item.subjectCode)?.id;
            return {
              id: createId(),
              ...normalizeQuestion({ ...item, subjectId }),
              createdAt: new Date().toISOString(),
            };
          });
          const signatures = new Set(data.questions.map(wordingSignature));
          for (const q of questions) {
            const sig = wordingSignature(q);
            if (signatures.has(sig))
              fail("Câu hỏi trùng 100% nội dung và phương án", 409);
            signatures.add(sig);
          }
          data.questions.push(...questions);
          return { imported: questions.length };
        });
      if (path === "/api/campaigns")
        return jsonRoute(res, () => {
          const subjectIds = body.subjectIds || [];
          if (!Array.isArray(subjectIds) || !subjectIds.length)
            fail("Chọn ít nhất một môn");
          for (const id of subjectIds)
            if (!subjectActive(id))
              fail("Môn không tồn tại hoặc đã lưu trữ", 409);
          const durationMinutes = Number(body.durationMinutes || 45);
          if (
            !Number.isInteger(durationMinutes) ||
            durationMinutes < 1 ||
            durationMinutes > 240
          )
            fail("Thời lượng không hợp lệ");
          const code = required(body.code, "mã kỳ thi").toUpperCase();
          if (data.campaigns.some((c) => c.code === code))
            fail("Mã kỳ thi bị trùng");
          const subjectExams = normalizeSessions(
            subjectIds,
            body.subjectExams,
            { plannedStart: body.plannedStart, durationMinutes },
          );
          const calendar = campaignCalendar(body, subjectExams);
          const c = {
            id: createId(),
            code,
            name: required(body.name, "tên kỳ thi"),
            plannedStart: body.plannedStart || null,
            durationMinutes,
            ...calendar,
            subjectIds,
            subjectExams,
            students: [],
            proctors: [],
            rooms: [],
            operator: null,
            createdAt: new Date().toISOString(),
            exportedAt: null,
          };
          data.campaigns.push(c);
          return c;
        });
      const resetRooms = path.match(
        /^\/api\/campaigns\/([^/]+)\/rooms\/reset$/,
      );
      if (resetRooms)
        return jsonRoute(res, () => {
          const c = getCampaign(resetRooms[1]);
          const subjectId =
            body.subjectId ||
            (c.subjectIds.length === 1 ? c.subjectIds[0] : null);
          if (
            !subjectId &&
            c.rooms.some((r) => r.lockedAt || r.exports?.length)
          )
            fail(
              "Đã có phòng khóa/xuất gói; chọn môn cụ thể để chỉ hủy phòng chưa khóa của môn khác",
              409,
            );
          if (!subjectId || !c.subjectIds.includes(subjectId))
            fail("Chọn môn thi cần hủy phân phòng", 400);
          const target = c.rooms.filter((r) => roomSubject(c, r) === subjectId);
          if (target.some((r) => r.lockedAt || r.exports?.length))
            fail(
              "Môn đã có phòng khóa/xuất gói; không được hủy phân phòng",
              409,
            );
          c.rooms = c.rooms.filter((r) => !target.includes(r));
          return { reset: true, removed: target.length, subjectId };
        });
      const archive = path.match(/^\/api\/campaigns\/([^/]+)\/archive$/);
      if (archive)
        return jsonRoute(res, async () => {
          const c = getCampaign(archive[1]);
          if (body.confirm !== `ARCHIVE_${c.code}`)
            fail(`Cần xác nhận ARCHIVE_${c.code}`);
          const reason = archiveBlockReason(c, data.imports, roomSubject);
          if (reason) fail(reason);
          // Preserve the full student/proctor roster and room allocation before removing
          // the campaign from active editing. Archiving is not a destructive cancellation.
          data.archivedCampaigns ||= [];
          const archivedSnapshot = {
            ...structuredClone(c),
            papers: structuredClone(data.papers.filter((p) => p.campaignId === c.id)),
            archivedAt: new Date().toISOString(),
          };
          data.archivedCampaigns = [
            ...data.archivedCampaigns.filter((item) => item.id !== c.id),
            archivedSnapshot,
          ];
          await officeStore.metaWrite(ARCHIVED_CAMPAIGNS_META_KEY, data.archivedCampaigns);
          data.campaigns = data.campaigns.filter((x) => x.id !== c.id);
          data.papers = data.papers.filter((p) => p.campaignId !== c.id);
          data.audits.push({
            at: new Date().toISOString(),
            action: "EXAM_ARCHIVED",
            campaignId: c.id,
          });
          return {
            archived: true,
            campaignId: c.id,
            resultCount: data.imports.filter((i) => i.campaignId === c.id)
              .length,
          };
        });
      if (path === "/api/papers/preview") {
        const c = getCampaign(body.campaignId);
        const saved = body.paperId
          ? find(data.papers, body.paperId, "Đề thi")
          : null;
        if (
          saved &&
          (saved.campaignId !== c.id ||
            saved.status !== "DRAFT" ||
            (body.subjectId && saved.subjectId !== body.subjectId))
        )
          fail("Đề nháp không khớp kỳ thi/môn thi hoặc đã khóa", 409);
        const { matrix, templateId, subjectId } = resolvePaperMatrix(
          c,
          body,
          saved,
        );
        if (
          c.rooms.some(
            (r) =>
              roomSubject(c, r) === subjectId &&
              (r.lockedAt || r.exports?.length),
          )
        )
          fail("Môn đã khóa hoặc xuất gói", 409);
        return respond(res, 200, {
          ...pickMatrix(matrix),
          matrix,
          templateId,
          subjectId,
        });
      }
      if (path === "/api/papers")
        return jsonRoute(res, () => {
          const c = getCampaign(body.campaignId);
          const { matrix, templateId, subjectId } = resolvePaperMatrix(c, body);
          if (
            c.rooms.some(
              (r) =>
                roomSubject(c, r) === subjectId &&
                (r.lockedAt || r.exports?.length),
            )
          )
            fail("Môn đã khóa hoặc xuất gói, không thể tạo đề mới", 409);
          const peers = data.papers.filter((p) => p.campaignId === c.id);
          if (peers.some((p) => p.legacyMultiSubject))
            fail(
              "Kỳ thi còn đề tổng hợp lịch sử, cần xử lý trước khi tạo đề mới",
            );
          if (peers.some((p) => p.subjectId === subjectId))
            fail("Môn này đã có đề; hãy chỉnh đề hiện tại hoặc chọn môn khác");
          const selectedIds =
            body.selectedIds || pickMatrix(matrix).selectedIds;
          validateSelected(c, matrix, selectedIds, false, subjectId);
          const p = {
            id: createId(),
            campaignId: c.id,
            subjectId,
            title: required(body.title, "tên đề"),
            status: "DRAFT",
            matrix,
            templateId,
            selectedIds,
            createdAt: new Date().toISOString(),
          };
          data.papers.push(p);
          return p;
        });
      const pLock = path.match(/^\/api\/papers\/([^/]+)\/lock$/);
      if (pLock)
        return jsonRoute(res, () => {
          const p = find(data.papers, pLock[1], "Đề");
          const c = getCampaign(p.campaignId);
          if (
            c.rooms.some(
              (r) => roomSubject(c, r) === p.subjectId && r.exports?.length,
            )
          )
            fail("Môn đã xuất gói không thể khóa lại đề", 409);
          if (p.status !== "DRAFT") fail("Chỉ khóa đề đang soạn");
          validateSelected(
            c,
            p.matrix,
            p.selectedIds,
            true,
            p.subjectId || null,
          );
          p.status = "LOCKED";
          p.lockedAt = new Date().toISOString();
          return p;
        });
      const lockSubjectRooms = path.match(
        /^\/api\/campaigns\/([^/]+)\/subjects\/([^/]+)\/rooms\/lock$/,
      );
      if (lockSubjectRooms)
        return jsonRoute(res, () => {
          const c = getCampaign(decodeURIComponent(lockSubjectRooms[1])),
            subjectId = decodeURIComponent(lockSubjectRooms[2]);
          if (!c.subjectIds.includes(subjectId))
            fail("Môn thi không thuộc kỳ thi", 404);
          const rooms = c.rooms.filter(
            (r) =>
              roomSubject(c, r) === subjectId &&
              !r.lockedAt &&
              !r.exports?.length,
          );
          const requested = body.roomIds;
          if (
            !Array.isArray(requested) ||
            !requested.length ||
            requested.some((id) => typeof id !== "string") ||
            new Set(requested).size !== requested.length
          )
            fail("Danh sách phòng cần khóa không hợp lệ");
          const ids = new Set(requested);
          if (rooms.length !== ids.size || rooms.some((r) => !ids.has(r.id)))
            fail(
              "Danh sách phòng chưa khóa đã thay đổi. Hãy tải lại và xác nhận lại.",
              409,
            );
          // Preflight every room before mutating any room or audit record.
          for (const room of rooms) {
            try {
              mustBeRoomDraft(room);
              previewRoomExport(c, room);
              assertNoSessionClash(c, room);
            } catch (e) {
              fail(`${room.code}: ${e.message}`, Number(e.status) || 400);
            }
          }
          const lockedAt = new Date().toISOString();
          for (const room of rooms) {
            room.lockedAt = lockedAt;
            data.audits.push({
              at: lockedAt,
              action: "ROOM_ASSIGNMENT_LOCKED",
              campaignId: c.id,
              roomId: room.id,
            });
          }
          return {
            subjectId,
            count: rooms.length,
            roomIds: rooms.map((r) => r.id),
            lockedAt,
          };
        });
      const lockRoom = path.match(
        /^\/api\/campaigns\/([^/]+)\/rooms\/([^/]+)\/lock$/,
      );
      if (lockRoom)
        return jsonRoute(res, () => {
          const c = getCampaign(lockRoom[1]),
            room = findRoom(c, lockRoom[2]);
          mustBeRoomDraft(room);
          previewRoomExport(c, room);
          room.lockedAt = new Date().toISOString();
          data.audits.push({
            at: room.lockedAt,
            action: "ROOM_ASSIGNMENT_LOCKED",
            campaignId: c.id,
            roomId: room.id,
          });
          return { id: room.id, lockedAt: room.lockedAt };
        });
      const reissueStudentPin = path.match(
        /^\/api\/campaigns\/([^/]+)\/students\/([^/]+)\/reissue-pin$/,
      );
      if (reissueStudentPin)
        return jsonRoute(res, async () => {
          const c = getCampaign(reissueStudentPin[1]);
          const code = decodeURIComponent(reissueStudentPin[2])
            .trim()
            .toUpperCase();
          const person = c.students.find((s) => s.code === code);
          if (!person) fail("Không tìm thấy sinh viên trong kỳ thi", 404);
          if (body.confirm !== `REISSUE_${code}`)
            fail(`Cần xác nhận REISSUE_${code}`);
          if (!c.rooms.some((r) => r.students.includes(code)))
            fail("Chỉ cấp lại PIN sau khi đã phân sinh viên vào phòng", 409);
          if (
            c.rooms.some((r) => r.students.includes(code) && r.exports?.length)
          )
            fail(
              "Sinh viên có gói thi đã phát hành. Không được đổi PIN vì máy LAN đang giữ PIN cũ; cần xử lý gói đã phát hành theo quy trình riêng.",
              409,
            );
          const pin = makePin();
          person.pinHash = await pinHash(pin);
          person.pinVault = seal("student-pin-vault", {
            campaignId: c.id,
            studentCode: code,
            pin,
          });
          data.audits.push({
            at: new Date().toISOString(),
            action: "STUDENT_PIN_REISSUED",
            campaignId: c.id,
            studentCode: code,
          });
          return { count: 1, students: [{ code, pin }], newPinsOnly: true };
        });
      const add = path.match(
        /^\/api\/campaigns\/([^/]+)\/(students|proctors|rooms\/auto)$/,
      );
      if (add)
        return jsonRoute(res, () => {
          const c = getCampaign(add[1]);
          const action = add[2];
          if (action === "students") {
            if (!Array.isArray(body.students) || body.students.length > 1000)
              fail("Danh sách sinh viên không hợp lệ");
            const codes = new Set();
            const existing = new Map(c.students.map((s) => [s.code, s]));
            const incoming = body.students.map((x) => {
              const code = required(x.code, "mã sinh viên").toUpperCase();
              if (
                codes.has(code) ||
                c.proctors.some((p) => p.code === code) ||
                c.operator?.code === code
              )
                fail("Trùng mã người dùng giữa các vai trò");
              codes.add(code);
              const prior = existing.get(code);
              return {
                ...normalizePerson(x, "student"),
                pinHash: prior?.pinHash || null,
                ...(prior?.pinVault ? { pinVault: prior.pinVault } : {}),
              };
            });
            if (reuseFrozenRoster(c, action, incoming))
              return {
                count: c.students.length,
                students: [],
                pinsIssued: false,
                reused: true,
              };
            const assigned = new Set(c.rooms.flatMap((r) => r.students));
            if ([...assigned].some((code) => !codes.has(code)))
              fail(
                "Phải gỡ sinh viên khỏi phòng trước khi xóa khỏi danh sách",
                409,
              );
            c.students = incoming;
            return {
              count: c.students.length,
              students: [],
              pinsIssued: false,
            };
          }
          if (action === "proctors") {
            if (!Array.isArray(body.proctors) || body.proctors.length > 100)
              fail("Danh sách giám thị không hợp lệ");
            const codes = new Set();
            const incoming = body.proctors.map((x) => {
              const code = required(x.code, "mã giám thị").toUpperCase();
              if (
                codes.has(code) ||
                c.students.some((s) => s.code === code) ||
                c.operator?.code === code
              )
                fail("Trùng mã người dùng giữa các vai trò");
              codes.add(code);
              // Giám thị là thông tin phân công, không có tài khoản/PIN đăng nhập.
              return normalizePerson(x, "proctor");
            });
            if (reuseFrozenRoster(c, action, incoming))
              return { count: c.proctors.length, proctors: [], reused: true };
            const assigned = new Set(c.rooms.flatMap((r) => r.proctorCodes));
            if ([...assigned].some((code) => !codes.has(code)))
              fail(
                "Phải gỡ giám thị khỏi phòng trước khi xóa khỏi danh sách",
                409,
              );
            c.proctors = incoming;
            return { count: c.proctors.length, proctors: [] };
          }
          const subjectId =
            body.subjectId ||
            (c.subjectIds.length === 1 ? c.subjectIds[0] : null);
          if (!subjectId || !c.subjectIds.includes(subjectId))
            fail("Hãy chọn môn thi/ca thi trước khi phân phòng", 400);
          const session = sessionFor(c, subjectId);
          if (!session) fail("Môn chưa được lên lịch thi");
          if (c.subjectIds.length > 1 && !session.plannedStart)
            fail(
              "Cần đặt ngày giờ thi riêng cho môn trước khi phân phòng",
              409,
            );
          if (c.rooms.some((r) => roomSubject(c, r) === subjectId))
            fail(
              "Môn này đã phân phòng; chỉ được tạo lại khi hủy các phòng chưa khóa của môn",
              409,
            );
          const count = Number(body.count),
            proctorsPerRoom = Number(body.proctorsPerRoom || 2);
          if (
            !Number.isInteger(count) ||
            count < 1 ||
            count > 50 ||
            proctorsPerRoom !== 2
          )
            fail("Mỗi phòng cần đúng 2 giám thị; số phòng 1–50");
          if (!c.students.length || c.proctors.length < count * proctorsPerRoom)
            fail("Thiếu sinh viên hoặc giám thị cho các phòng");
          const names =
            body.physicalCodes === undefined
              ? Array.from({ length: count }, (_, i) => `LAB${101 + i}`)
              : body.physicalCodes;
          if (
            !Array.isArray(names) ||
            names.length !== count ||
            names.some(
              (n) =>
                typeof n !== "string" || !n.trim() || n.trim().length > 250,
            )
          )
            fail("Cần đủ mã phòng máy, không để trống");
          const existing = c.rooms;
          const newRooms = [];
          const paper = data.papers.find(
            (p) =>
              p.campaignId === c.id &&
              p.subjectId === subjectId &&
              !p.legacyMultiSubject,
          );
          for (let i = 0; i < count; i++) {
            const begin = Math.floor((i * c.students.length) / count),
              end = Math.floor(((i + 1) * c.students.length) / count);
            const candidate = {
              id: createId(),
              subjectId,
              code: `P${i + 1}`,
              physicalCode: required(names[i], "mã phòng máy"),
              students: c.students.slice(begin, end).map((s) => s.code),
              proctorCodes: c.proctors
                .slice(i * 2, i * 2 + 2)
                .map((p) => p.code),
              paperId: paper?.id || null,
              lockedAt: null,
              exports: [],
            };
            if (
              newRooms.some(
                (r) =>
                  r.physicalCode.toUpperCase() ===
                  candidate.physicalCode.toUpperCase(),
              )
            )
              fail("Trùng mã phòng máy trong cùng môn");
            for (const room of existing) {
              if (!roomsConflict(c, candidate, room, subjectId)) continue;
              if (
                room.physicalCode.toUpperCase() ===
                candidate.physicalCode.toUpperCase()
              )
                fail("Phòng máy đang trùng ca với môn khác", 409);
              if (
                candidate.students.some((code) => room.students.includes(code))
              )
                fail("Sinh viên đang thi môn khác vào cùng thời điểm", 409);
              if (
                candidate.proctorCodes.some((code) =>
                  room.proctorCodes.includes(code),
                )
              )
                fail("Giám thị đang coi môn khác vào cùng thời điểm", 409);
            }
            newRooms.push(candidate);
          }
          c.rooms.push(...newRooms);
          return { rooms: newRooms, subjectId, allRoomCount: c.rooms.length };
        });
      const campaignKey = path.match(/^\/api\/campaigns\/([^/]+)\/handoff-key$/);
      if (campaignKey) {
        const c = getCampaign(campaignKey[1]);
        const key = campaignKeyPlan(c);
        if(c.handoffKeyPlan && JSON.stringify(c.handoffKeyPlan)!==JSON.stringify(key)) fail("Key đã phát hành khác danh sách ca hiện tại",409);
        if(!c.handoffKeyPlan){c.handoffKeyPlan=key;await persist();}
        return respond(res,200,{envelope:seal("exam-campaign-key",key)});
      }
      const campaignZip = path.match(/^\/api\/campaigns\/([^/]+)\/export\.zip$/);
      if (campaignZip)
        return (async () => {
          const c = getCampaign(campaignZip[1]);
          const timings = {};
          const tempDir = mkdtempSync(join(tmpdir(), "exam-campaign-export-"));
          const archivePath = join(tempDir, "campaign-export.zip");
          try {
            const archive = await buildCampaignExportToFile({
              campaign: c,
              papers: data.papers,
              resolvePaper: getPaper,
              exportRoom: exportRoomPackage,
              audits: data.audits,
              persist, timings,
              outputPath: archivePath,
              format: url.searchParams.get("format") === "exam" ? "exam" : "json",
            });
            res.statusCode = 200;
            res.setHeader("Content-Type", "application/zip");
            res.setHeader("Cache-Control", "no-store");
            res.setHeader("Content-Disposition", `attachment; filename="goi-thi-${String(c.code).replace(/[^A-Za-z0-9_-]/g, "_")}.zip"`);
            res.setHeader("Content-Length", archive.size);
            res.setHeader("Server-Timing", ["prepare", "zip", "persist"].map(name => `${name};dur=${timings[name].toFixed(1)}`).join(", "));
            res.setHeader("X-Exam-Package-Count", String(archive.entries));
            await pipeline(createReadStream(archivePath), res);
          } finally {
            rmSync(tempDir, { recursive: true, force: true });
          }
        })();
      const campaignPinsZip = path.match(/^\/api\/campaigns\/([^/]+)\/pins\.zip$/);
      if (campaignPinsZip)
        return (async () => {
          const c = getCampaign(campaignPinsZip[1]);
          const timings = {};
          const tempDir = mkdtempSync(join(tmpdir(), "exam-campaign-pins-"));
          const archivePath = join(tempDir, "campaign-pins.zip");
          try {
            const archive = await buildCampaignPinsExportToFile({
              campaign: c,
              subjects: data.subjects,
              resolveSubjectId: roomSubject,
              preparePins: prepareCampaignPins,
              writeWorkbook: writeWorkbookWithIntro,
              roomPinHeaders: ROOM_PIN_HEADERS,
              audits: data.audits,
              persist,
              outputPath: archivePath,
              timings,
            });
            res.statusCode = 200;
            res.setHeader("Content-Type", "application/zip");
            res.setHeader("Cache-Control", "no-store");
            res.setHeader(
              "Content-Disposition",
              `attachment; filename="pin-sinh-vien-${String(c.code).replace(/[^A-Za-z0-9_-]/g, "_")}.zip"`,
            );
            res.setHeader("Content-Length", archive.size);
            res.setHeader(
              "Server-Timing",
              ["prepare", "zip", "persist"]
                .map((name) => `${name};dur=${timings[name].toFixed(1)}`)
                .join(", "),
            );
            res.setHeader("X-Exam-Student-Count", String(archive.students));
            res.setHeader("X-Exam-Room-Count", String(archive.roomCount));
            await pipeline(createReadStream(archivePath), res);
          } finally {
            rmSync(tempDir, { recursive: true, force: true });
          }
        })();
      const exp = path.match(/^\/api\/export\/([^/]+)\/([^/]+)$/);
      if (exp)
        return jsonRoute(res, async () => {
          const c = getCampaign(exp[1]),
            room =
              c.rooms.find((r) => r.id === exp[2]) ||
              fail("Phòng thi không tồn tại");
          if (body.format !== "exam") return exportRoomPackage(c, room);
          const result = await exportRoomPackage(c, room);
          return { ...result, examFileBase64: encodeExamFile("exam-package", result.envelope).toString("base64") };
        });
      if (path === "/api/results/import/preview")
        return respond(res, 200, previewResultImport(resultEnvelope));
      const importResult = path === "/api/results/import";
      if (importResult)
        return jsonRoute(res, () => {
          previewResultImport(resultEnvelope);
          const p = unseal("exam-result", resultEnvelope),
            { c, room, matching, results } = validateResult(p);
          if (data.imports.some((x) => x.exportId === p.exportId))
            fail("Gói kết quả đã được nhập trước đó");
          if (matching.importedAt)
            fail("Phòng này đã nhập kết quả của gói thi khác");
          const checksum = digestEnvelope(resultEnvelope);
          const record = {
            id: createId(),
            exportId: p.exportId,
            bundleId: p.bundleId,
            campaignId: c.id,
            roomId: room.id,
            campaignSnapshot: {
              id: c.id,
              code: c.code,
              name: c.name,
              ...(c.plannedStartDate && c.plannedEndDate
                ? {
                    plannedStartDate: c.plannedStartDate,
                    plannedEndDate: c.plannedEndDate,
                  }
                : {}),
            },
            roomSnapshot: {
              id: room.id,
              code: room.code,
              physicalCode: room.physicalCode,
              proctorCodes: [...room.proctorCodes],
              proctors: room.proctorCodes.map((code) => ({
                code,
                name: c.proctors.find((p) => p.code === code)?.name || "—",
              })),
            },
            paperSnapshot: {
              id: getPaper(c, room, matching).id,
              title: getPaper(c, room, matching).title,
              subjectId: getPaper(c, room, matching).subjectId || null,
              questions: questionsForResult(c, room, matching),
            },
            receivedAt: new Date().toISOString(),
            results,
            incidents: p.incidents || [],
            audit: p.audit || [],
            resultChecksum: checksum,
          };
          data.imports.push(record);
          matching.importedAt = record.receivedAt;
          data.audits.push({
            at: record.receivedAt,
            action: "RESULT_IMPORTED",
            bundleId: p.bundleId,
            exportId: p.exportId,
          });
          return {
            summary: {
              exportId: p.exportId,
              room: room.code,
              received: results.length,
              correctCountAvailable: true,
              score: "NOT_CONVERTED",
            },
            receipt: seal("exam-receipt", {
              version: 1,
              exportId: p.exportId,
              bundleId: p.bundleId,
              campaignId: c.id,
              roomId: room.id,
              receivedAt: record.receivedAt,
              checksum,
            }),
          };
        });
      fail("API không tồn tại", 404);
    }
    if (req.method === "PATCH") {
      const body = await readJson(req, /^\/api\/questions\/[^/]+$/.test(path) ? 12_000_000 : 3_000_000);
      const roomEdit = path.match(
        /^\/api\/campaigns\/([^/]+)\/rooms\/([^/]+)$/,
      );
      if (roomEdit)
        return jsonRoute(res, () => {
          const c = getCampaign(roomEdit[1]),
            room = findRoom(c, roomEdit[2]);
          if (body.swapProctors) {
            const { otherRoomId, fromCode, toCode } = body.swapProctors;
            const other = findRoom(c, otherRoomId);
            mustBeRoomDraft(room);
            mustBeRoomDraft(other);
            if (
              room.id === other.id ||
              roomSubject(c, room) !== roomSubject(c, other) ||
              room.proctorCodes.length !== 2 ||
              other.proctorCodes.length !== 2 ||
              !room.proctorCodes.includes(fromCode) ||
              !other.proctorCodes.includes(toCode) ||
              fromCode === toCode
            )
              fail("Hai giám thị/phòng không hợp lệ", 409);
            const before = room.proctorCodes,
              otherBefore = other.proctorCodes;
            room.proctorCodes = before.map((x) =>
              x === fromCode ? toCode : x,
            );
            other.proctorCodes = otherBefore.map((x) =>
              x === toCode ? fromCode : x,
            );
            try {
              assertNoSessionClash(c, room);
              assertNoSessionClash(c, other);
            } catch (e) {
              room.proctorCodes = before;
              other.proctorCodes = otherBefore;
              throw e;
            }
            data.audits.push({
              at: new Date().toISOString(),
              action: "PROCTORS_SWAPPED",
              campaignId: c.id,
              roomId: room.id,
              otherRoomId: other.id,
              fromCode,
              toCode,
            });
            return { room, other };
          }
          // Phục hồi phòng cũ đã khóa nhưng chưa hề gán đề: chỉ cho gán một lần,
          // không được đổi danh sách sinh viên/giám thị, đề đã gán, hay gói đã xuất.
          const legacyPaperCorrection = Boolean(
            room.lockedAt &&
            !room.paperId &&
            !room.exports?.length &&
            body.paperId &&
            Object.keys(body).length === 1,
          );
          if (!legacyPaperCorrection) mustBeRoomDraft(room);
          if (
            !["physicalCode", "students", "proctorCodes", "paperId"].some(
              (key) => Object.hasOwn(body, key),
            )
          )
            fail("Chưa có nội dung cần chỉnh");
          const physicalCode =
            body.physicalCode === undefined
              ? room.physicalCode
              : required(body.physicalCode, "mã phòng máy");
          if (
            c.rooms.some(
              (r) =>
                r.id !== room.id &&
                roomsConflict(c, room, r) &&
                r.physicalCode.toUpperCase() === physicalCode.toUpperCase(),
            )
          )
            fail("Mã phòng máy đã được sử dụng ở ca thi trùng thời gian");
          const validateCodes = (input, current, people, key, max) => {
            if (input === undefined) return current;
            if (!Array.isArray(input) || input.length > max)
              fail("Danh sách phân phòng không hợp lệ");
            const codes = input.map((code) =>
              required(code, "mã người dùng").toUpperCase(),
            );
            if (new Set(codes).size !== codes.length)
              fail("Mã bị trùng trong cùng phòng");
            const known = new Set(people.map((p) => p.code));
            if (codes.some((code) => !known.has(code)))
              fail("Có mã chưa tồn tại trong danh sách kỳ thi");
            const elsewhere = new Set(
              c.rooms
                .filter((r) => r.id !== room.id && roomsConflict(c, room, r))
                .flatMap((r) => r[key]),
            );
            if (codes.some((code) => elsewhere.has(code)))
              fail("Có người đã được phân sang phòng khác");
            return codes;
          };
          const students = validateCodes(
            body.students,
            room.students,
            c.students,
            "students",
            1000,
          );
          const proctorCodes = validateCodes(
            body.proctorCodes,
            room.proctorCodes,
            c.proctors,
            "proctorCodes",
            2,
          );
          const paperId =
            body.paperId === undefined
              ? room.paperId || null
              : body.paperId || null;
          let subjectId = roomSubject(c, room);
          if (paperId) {
            const p = find(data.papers, paperId, "Đề thi");
            if (p.campaignId !== c.id) fail("Đề không thuộc kỳ thi này");
            if (subjectId && p.subjectId !== subjectId)
              fail(
                "Không thể gán đề của môn khác cho phòng đã phân theo môn",
                409,
              );
            if (legacyPaperCorrection && p.status !== "LOCKED")
              fail("Phòng đã khóa chỉ được gán đề đã khóa");
            subjectId ||= p.subjectId;
          }
          Object.assign(room, {
            subjectId: subjectId || null,
            physicalCode,
            students,
            proctorCodes,
            paperId,
          });
          assertNoSessionClash(c, room);
          data.audits.push({
            at: new Date().toISOString(),
            action: legacyPaperCorrection
              ? "LEGACY_ROOM_PAPER_FIXED"
              : "ROOM_ASSIGNMENT_UPDATED",
            campaignId: c.id,
            roomId: room.id,
          });
          return room;
        });
      const questionEdit = path.match(/^\/api\/questions\/([^/]+)$/);
      if (questionEdit)
        return jsonRoute(res, () => {
          const q = find(data.questions, questionEdit[1], "Câu hỏi");
          if (body.archive === true) {
            if (
              data.papers.some(
                (p) => p.status === "DRAFT" && p.selectedIds.includes(q.id),
              )
            )
              fail("Câu hỏi đang nằm trong đề nháp; hãy bỏ khỏi đề trước", 409);
            if (!q.archivedAt) {
              q.archivedAt = new Date().toISOString();
              data.audits.push({
                at: q.archivedAt,
                action: "QUESTION_ARCHIVED",
                questionId: q.id,
              });
            }
            return q;
          }
          if (!questionActive(q)) fail("Câu hỏi đã lưu trữ", 409);
          if (questionIsReferenced(q.id))
            fail("Câu hỏi đã nằm trong đề; không sửa để bảo toàn đáp án");
          const updated = normalizeQuestion({ ...q, ...body });
          const changed =
            questionContentSignature(updated) !== questionContentSignature(q);
          if (changed && wordingSignature(updated) !== wordingSignature(q))
            assertUniqueQuestion(updated, q.id);
          if (changed) {
            delete q.revisionHistory;
            Object.assign(q, updated, { updatedAt: new Date().toISOString() });
          }
          return q;
        });
      const subjectEdit = path.match(/^\/api\/subjects\/([^/]+)$/);
      if (subjectEdit)
        return jsonRoute(res, () => {
          const subject = find(data.subjects, subjectEdit[1], "Môn học");
          if (body.archive === true) {
            if (
              data.campaigns.some(
                (c) =>
                  c.subjectIds.includes(subject.id) &&
                  (!sessionFor(c, subject.id)?.plannedStart ||
                    Date.parse(sessionFor(c, subject.id).plannedStart) +
                      Number(sessionFor(c, subject.id).durationMinutes) *
                        60000 >
                      Date.now()),
              )
            )
              fail("Môn còn thuộc kỳ thi chưa kết thúc", 409);
            if (!subject.archivedAt) {
              subject.archivedAt = new Date().toISOString();
              data.audits.push({
                at: subject.archivedAt,
                action: "SUBJECT_ARCHIVED",
                subjectId: subject.id,
              });
            }
            return subject;
          }
          if (subject.archivedAt) fail("Môn học đã lưu trữ", 409);
          if (
            data.campaigns.some((c) =>
              c.rooms.some(
                (r) =>
                  (r.lockedAt || r.exports?.length) &&
                  (roomSubject(c, r) === subject.id ||
                    (!roomSubject(c, r) && c.subjectIds.includes(subject.id))),
              ),
            )
          )
            fail("Môn này có phòng đã khóa/xuất gói; không thể sửa", 409);
          const updated =
            body.outcomes !== undefined
              ? normalizeOutcomes(body.outcomes)
              : subject.outcomes;
          for (const old of subject.outcomes) {
            if (
              !updated.some((o) => o.code === old.code) &&
              outcomeIsReferenced(subject.id, old.code)
            )
              fail(
                `CĐR/chương ${old.code} đang được sử dụng; không được xóa hoặc đổi mã`,
              );
          }
          if (body.name !== undefined)
            subject.name = required(body.name, "tên môn");
          if (body.code !== undefined) {
            const code = required(body.code, "mã môn").toUpperCase();
            if (
              data.subjects.some((s) => s.id !== subject.id && s.code === code)
            )
              fail("Mã môn đã tồn tại");
            subject.code = code;
          }
          subject.outcomes = updated;
          return subject;
        });
      const matrixEdit = path.match(/^\/api\/matrices\/([^/]+)$/);
      if (matrixEdit)
        return jsonRoute(res, () => {
          const template = find(data.matrices, matrixEdit[1], "Ma trận đề");
          if (template.archivedAt) fail("Không thể sửa ma trận đã lưu trữ");
          Object.assign(
            template,
            validateTemplate({ ...template, ...body }, template.id),
            { updatedAt: new Date().toISOString() },
          );
          return template;
        });
      const campaignEdit = path.match(/^\/api\/campaigns\/([^/]+)$/);
      if (campaignEdit)
        return jsonRoute(res, () => {
          const c = getCampaign(campaignEdit[1]);
          if (
            c.exportedAt &&
            ((body.name !== undefined && body.name !== c.name) ||
              (body.plannedStart !== undefined &&
                (body.plannedStart || null) !== (c.plannedStart || null)) ||
              (body.durationMinutes !== undefined &&
                Number(body.durationMinutes) !== Number(c.durationMinutes)))
          )
            fail("Thông tin chung của kỳ thi đã phát hành, không thể đổi", 409);
          // Stage the edit before mutating the persistent state; invalid dates must not partially update it.
          const next = { ...c };
          if (body.name !== undefined)
            next.name = required(body.name, "tên kỳ thi");
          if (body.plannedStart !== undefined)
            next.plannedStart = body.plannedStart || null;
          if (body.durationMinutes !== undefined) {
            const minutes = Number(body.durationMinutes);
            if (!Number.isInteger(minutes) || minutes < 1 || minutes > 240)
              fail("Thời lượng 1–240 phút");
            next.durationMinutes = minutes;
          }
          if (body.subjectExams !== undefined) {
            if (!Array.isArray(body.subjectExams))
              fail("Lịch môn thi không hợp lệ");
            const lockedSubjects = new Set(
              c.rooms
                .filter((r) => r.lockedAt || r.exports?.length)
                .flatMap((r) => {
                  const sid = roomSubject(c, r);
                  return sid ? [sid] : c.subjectIds;
                }),
            );
            for (const id of lockedSubjects) {
              const old = sessionFor(c, id),
                incoming = body.subjectExams.find((s) => s.subjectId === id);
              const sameStart =
                old &&
                incoming &&
                ((incoming.plannedStart || null) ===
                  (old.plannedStart || null) ||
                  Date.parse(incoming.plannedStart) ===
                    Date.parse(old.plannedStart));
              if (
                !sameStart ||
                Number(incoming.durationMinutes) !== Number(old.durationMinutes)
              )
                fail("Không được đổi lịch của môn có phòng đã khóa/xuất", 409);
            }
            const ids = body.subjectExams.map((s) => s.subjectId);
            for (const id of ids)
              if (!subjectActive(id) && !c.subjectIds.includes(id))
                fail("Môn không tồn tại hoặc đã lưu trữ", 409);
            if (
              data.papers.some(
                (p) => p.campaignId === c.id && !ids.includes(p.subjectId),
              )
            )
              fail("Không được xóa môn đã có đề thi");
            if (c.rooms.some((r) => !ids.includes(roomSubject(c, r))))
              fail("Không được xóa môn đã phân phòng");
            next.subjectIds = ids;
            next.subjectExams = normalizeSessions(ids, body.subjectExams, next);
            // Preserve published timestamps and validate clashes introduced by editing an unlocked subject.
            next.subjectExams = next.subjectExams.map((session) =>
              lockedSubjects.has(session.subjectId)
                ? sessionFor(c, session.subjectId)
                : session,
            );
            const changed = new Set(
              next.subjectExams
                .filter((session) => {
                  const old = sessionFor(c, session.subjectId);
                  return (
                    !old ||
                    (old.plannedStart || null) !==
                      (session.plannedStart || null) ||
                    Number(old.durationMinutes) !==
                      Number(session.durationMinutes)
                  );
                })
                .map((session) => session.subjectId),
            );
            for (const room of next.rooms)
              if (changed.has(roomSubject(next, room)))
                assertNoSessionClash(next, room);
          }
          Object.assign(
            next,
            campaignCalendar(
              body,
              next.subjectExams ||
                normalizeSessions(next.subjectIds, null, next),
              c,
            ),
          );
          Object.assign(c, next);
          return { ...c, rooms: c.rooms.map(publicRoom) };
        });
      const edit = path.match(/^\/api\/papers\/([^/]+)$/);
      if (!edit) fail("API không tồn tại", 404);
      return jsonRoute(res, () => {
        const p = find(data.papers, edit[1], "Đề");
        const c = getCampaign(p.campaignId);
        if (
          c.rooms.some(
            (r) =>
              roomSubject(c, r) === p.subjectId &&
              (r.lockedAt || r.exports?.length),
          )
        )
          fail("Môn đã có phòng khóa/xuất gói, không thể sửa đề", 409);
        if (p.status !== "DRAFT") fail("Đề đã khóa không thể chỉnh sửa");
        const { matrix, templateId, subjectId } = resolvePaperMatrix(
          c,
          body,
          p,
        );
        const selectedIds =
          body.selectedIds ||
          (body.templateId && body.templateId !== p.templateId
            ? pickMatrix(matrix).selectedIds
            : p.selectedIds);
        if (
          subjectId !== (p.subjectId || null) &&
          !(
            p.subjectId == null &&
            !body.subjectId &&
            new Set(p.matrix.map((r) => r.subjectId)).size === 1 &&
            subjectId === p.matrix[0].subjectId
          )
        )
          fail("Không được đổi môn của đề đã tạo");
        validateSelected(c, matrix, selectedIds, false, subjectId);
        p.matrix = matrix;
        p.templateId = templateId;
        p.selectedIds = selectedIds;
        p.title = text(body.title || p.title);
        return p;
      });
    }
    if (req.method === "DELETE") {
      const questionDelete = path.match(/^\/api\/questions\/([^/]+)$/);
      if (questionDelete)
        return jsonRoute(res, () => {
          const q = find(data.questions, questionDelete[1], "Câu hỏi");
          if (questionIsReferenced(q.id))
            fail("Câu hỏi đang được sử dụng trong đề");
          data.questions = data.questions.filter((x) => x.id !== q.id);
          return { deleted: true };
        });
    }
    if (req.method === "GET") {
      const roster = path.match(/^\/api\/campaigns\/([^/]+)\/roster$/);
      if (roster) {
        const c = getCampaign(roster[1]);
        const rows = c.rooms.flatMap((room) =>
          room.students.map((code) => {
            const student = c.students.find((s) => s.code === code);
            if (!student) fail("Danh sách phòng có mã sinh viên không tồn tại");
            return {
              campaignCode: c.code,
              roomCode: room.code,
              physicalCode: room.physicalCode,
              studentCode: student.code,
              studentName: student.name,
              className: student.className,
              proctors: room.proctorCodes.join(" / "),
            };
          }),
        );
        return respond(res, 200, {
          columns: [
            "Mã kỳ thi",
            "Phòng logic",
            "Phòng máy",
            "Mã sinh viên",
            "Họ tên",
            "Lớp",
            "Giám thị",
          ],
          rows,
        });
      }
      const publicRosterWord = path.match(
        /^\/api\/campaigns\/([^/]+)\/public-roster\.docx$/,
      );
      if (publicRosterWord) {
        const c = getCampaign(publicRosterWord[1]);
        const groups = c.rooms.map((r) => {
          const paper =
              data.papers.find((p) => p.id === r.paperId) ||
              (data.papers.filter((p) => p.campaignId === c.id).length === 1
                ? data.papers.find((p) => p.campaignId === c.id)
                : null),
            sub = data.subjects.find((x) => x.id === paper?.subjectId),
            session = paper ? sessionFor(c, paper.subjectId) : null;
          return {
            roomCode: r.code,
            physicalCode: r.physicalCode,
            subjectName: sub?.name || "Chưa gán môn",
            plannedStart: session?.plannedStart || c.plannedStart,
            durationMinutes: session?.durationMinutes ?? c.durationMinutes,
            rows: r.students
              .map((code) => c.students.find((s) => s.code === code))
              .filter(Boolean),
          };
        });
        return sendWord(
          res,
          `danh-sach-du-thi-${c.code}.docx`,
          writePublicRosterWord(c, groups),
        );
      }
      const publicResultsWord = path.match(
        /^\/api\/reports\/([^/]+)\/public\.docx$/,
      );
      if (publicResultsWord) {
        const c = getCampaign(publicResultsWord[1]),
          records = data.imports.filter((i) => i.campaignId === c.id);
        const groups = records.map((item) => {
          const sub = data.subjects.find(
              (x) => x.id === item.paperSnapshot?.subjectId,
            ),
            session = sub ? sessionFor(c, sub.id) : null;
          return {
            roomCode: item.roomSnapshot?.code || "",
            physicalCode: item.roomSnapshot?.physicalCode || "",
            subjectName: sub?.name || "Chưa xác định",
            plannedStart: session?.plannedStart || c.plannedStart,
            durationMinutes: session?.durationMinutes ?? c.durationMinutes,
            rows: item.results.map((r) => ({
              ...c.students.find((s) => s.code === r.studentCode),
              code: r.studentCode,
              status: r.status,
              correct: r.status === "DISQUALIFIED" ? "" : r.correct,
              total: r.total,
            })),
          };
        });
        return sendWord(
          res,
          `ket-qua-cong-khai-${c.code}.docx`,
          writePublicResultsWord(c, groups),
        );
      }
      const publicRoster = path.match(
        /^\/api\/campaigns\/([^/]+)\/public-roster\.xlsx$/,
      );
      if (publicRoster) {
        const c = getCampaign(publicRoster[1]);
        let stt = 0;
        const rows = c.rooms.flatMap((r) =>
          r.students.map((code) => {
            const student = c.students.find((x) => x.code === code),
              paper = data.papers.find((p) => p.id === r.paperId),
              subject = data.subjects.find((x) => x.id === paper?.subjectId);
            return [
              ++stt,
              c.code,
              subject?.name || "",
              r.code,
              r.physicalCode,
              code,
              student?.name || "",
              student?.className || "",
            ];
          }),
        );
        return sendExcel(
          res,
          `danh-sach-cong-khai-${c.code}.xlsx`,
          sheet(
            [
              "STT",
              "Kỳ thi",
              "Môn thi",
              "Phòng",
              "Phòng máy",
              "MSSV",
              "Họ tên",
              "Lớp",
            ],
            rows,
            "Danh sach thi cong khai",
          ),
        );
      }
      const publicReport = path.match(
        /^\/api\/reports\/([^/]+)\/public\.xlsx$/,
      );
      if (publicReport) {
        const c = getCampaign(publicReport[1]),
          imported = data.imports.filter((x) => x.campaignId === c.id);
        let stt = 0;
        const rows = imported.flatMap((i) =>
          i.results.map((r) => {
            const s = c.students.find((x) => x.code === r.studentCode),
              sub = data.subjects.find(
                (x) => x.id === i.paperSnapshot?.subjectId,
              );
            return [
              ++stt,
              c.code,
              sub?.name || "",
              i.roomSnapshot?.code || "",
              r.studentCode,
              s?.name || "",
              r.status,
              r.status === "DISQUALIFIED" ? "" : r.correct,
              r.total,
            ];
          }),
        );
        return sendExcel(
          res,
          `ket-qua-cong-khai-${c.code}.xlsx`,
          sheet(
            [
              "STT",
              "Kỳ thi",
              "Môn thi",
              "Phòng",
              "MSSV",
              "Họ tên",
              "Trạng thái",
              "Số câu đúng",
              "Tổng câu",
            ],
            rows,
            "Ket qua cong khai",
          ),
        );
      }
      const rosterExcel = path.match(
        /^\/api\/campaigns\/([^/]+)\/roster\.xlsx$/,
      );
      if (rosterExcel) {
        const c = getCampaign(rosterExcel[1]);
        const rows = c.rooms.flatMap((r) =>
          r.students.map((code) => {
            const s = c.students.find((x) => x.code === code);
            const [gt1, gt2] = r.proctorCodes.map((x) =>
              c.proctors.find((p) => p.code === x),
            );
            return [
              c.code,
              r.code,
              r.physicalCode,
              code,
              s?.ho || splitFullName(s?.name).ho,
              s?.ten || splitFullName(s?.name).ten,
              s?.birthDate || "",
              s?.className || "",
              s?.phone || "",
              s?.email || "",
              gt1 ? `${gt1.code} - ${gt1.name}` : "",
              gt1?.phone || "",
              gt1?.email || "",
              gt2 ? `${gt2.code} - ${gt2.name}` : "",
              gt2?.phone || "",
              gt2?.email || "",
              data.subjects.find(
                (x) =>
                  x.id ===
                  data.papers.find((p) => p.id === r.paperId)?.subjectId,
              )?.name || "",
            ];
          }),
        );
        return sendExcel(
          res,
          `danh-sach-${c.code}.xlsx`,
          sheet(
            [
              "Kỳ thi",
              "Phòng",
              "Phòng máy",
              "MSSV",
              "Họ",
              "Tên",
              "Ngày sinh",
              "Lớp",
              "SĐT",
              "Email",
              "Giám thị 1",
              "SĐT GT1",
              "Email GT1",
              "Giám thị 2",
              "SĐT GT2",
              "Email GT2",
              "Môn thi",
            ],
            rows,
            "Danh sach thi",
          ),
        );
      }
      const reportExcel = path.match(/^\/api\/reports\/([^/]+)\.xlsx$/);
      if (reportExcel) {
        const c = getCampaign(reportExcel[1]);
        const imported = data.imports.filter((i) => i.campaignId === c.id);
        const rows = imported.flatMap((i) =>
          i.results.map((r) => {
            const p = i.paperSnapshot;
            const s = c.students.find((x) => x.code === r.studentCode);
            return [
              c.code,
              i.roomSnapshot.code,
              data.subjects.find((x) => x.id === p.subjectId)?.name || "",
              p.title,
              r.studentCode,
              s?.name || "",
              r.status,
              r.answered,
              r.status === "DISQUALIFIED" ? "" : r.correct,
              r.status === "DISQUALIFIED" ? "" : r.wrong,
              r.total,
              currentScore(data, i, r.studentCode)?.score ?? "",
              currentScore(data, i, r.studentCode)?.maxScore ?? "",
              currentScore(data, i, r.studentCode)?.version ?? "",
            ];
          }),
        );
        return sendExcel(
          res,
          `ket-qua-${c.code}.xlsx`,
          sheet(
            [
              "Kỳ thi",
              "Phòng",
              "Môn thi",
              "Đề thi",
              "MSSV",
              "Họ tên",
              "Trạng thái",
              "Đã làm",
              "Đúng",
              "Sai",
              "Tổng câu",
              "Điểm ghi nhận",
              "Thang điểm",
              "Phiên bản điểm",
            ],
            rows,
            "Ket qua thi",
          ),
        );
      }
      const scoreExport = path.match(
        /^\/api\/reports\/([^/]+)\/score-versions\.xlsx$/,
      );
      if (scoreExport) {
        const cid = decodeURIComponent(scoreExport[1]),
          records = data.imports.filter((i) => i.campaignId === cid);
        if (!records.length) fail("Không tìm thấy kết quả đã nhận", 404);
        const rows = records.flatMap((r) =>
          (r.results || []).flatMap((s) =>
            scoreHistory(data, r, s.studentCode).map((v) => [
              r.campaignSnapshot?.code || cid,
              r.roomSnapshot?.code || r.roomId,
              s.studentCode,
              s.studentName || "",
              v.version,
              v.kind,
              v.scoreHundredths / 100,
              v.maxScoreHundredths / 100,
              v.reason,
              v.actor,
              v.createdAt,
            ]),
          ),
        );
        return sendExcel(
          res,
          "lich-su-diem.xlsx",
          sheet(
            [
              "Kỳ thi",
              "Phòng",
              "MSSV",
              "Họ tên",
              "Phiên bản",
              "Loại",
              "Điểm",
              "Thang điểm",
              "Lý do",
              "Người ghi",
              "Thời điểm",
            ],
            rows,
            "Lich su diem",
          ),
        );
      }
      if (path === "/api/reports/student-search") {
        const normalizeName = value => String(value || "").normalize("NFC").trim().replace(/\s+/gu," ").toLocaleLowerCase("vi");
        const code = String(url.searchParams.get("code") || "").trim().toUpperCase();
        const name = normalizeName(url.searchParams.get("name"));
        if (!code || code.length > 50 || !name || name.length > 200) fail("Nhập đúng MSSV và đầy đủ họ tên");
        const results = [];
        for (const record of data.imports) {
          const campaign = data.campaigns.find(c=>c.id===record.campaignId) || data.archivedCampaigns?.find(c=>c.id===record.campaignId);
          for (const result of record.results || []) {
            if (String(result.studentCode).toUpperCase() !== code) continue;
            const studentName = result.studentName || campaign?.students?.find(s=>s.code===result.studentCode)?.name || "";
            if (normalizeName(studentName) !== name) continue;
            results.push({
              campaignId: record.campaignId, campaignName: record.campaignSnapshot?.name || campaign?.name || record.campaignId,
              roomId: record.roomId, roomCode: record.roomSnapshot?.code || record.roomId,
              subjectName: data.subjects.find(s=>s.id===record.paperSnapshot?.subjectId)?.name || record.paperSnapshot?.questions?.[0]?.subjectName || record.paperSnapshot?.title || "—",
              studentCode: result.studentCode, studentName, status: result.status, correct: result.correct, total: result.total,
              recordedScore: currentScore(data,record,result.studentCode), receivedAt: record.receivedAt
            });
          }
        }
        results.sort((a,b)=>String(b.receivedAt||"").localeCompare(String(a.receivedAt||"")));
        return respond(res,200,{results});
      }
      const studentReport = path.match(
        /^\/api\/reports\/([^/]+)\/rooms\/([^/]+)\/students\/([^/]+)$/,
      );
      if (studentReport) {
        const [cid, rid, code] = studentReport.slice(1).map(decodeURIComponent);
        const record = data.imports.find(
          (i) => i.campaignId === cid && i.roomId === rid,
        );
        const result = record?.results.find((r) => r.studentCode === code);
        if (!result) fail("Không tìm thấy bài làm đã nhận", 404);
        return respond(res, 200, {
          ...studentResultDetail(record, result),
          scoreVersions: scoreHistory(data, record, code).map(scorePublic),
        });
      }
      const report = path.match(/^\/api\/reports\/([^/]+)$/);
      if (report) {
        const c = data.campaigns.find((x) => x.id === report[1]);
        const imported = data.imports.filter((i) => i.campaignId === report[1]);
        if (!c && !imported.length) fail("Không tìm thấy kỳ thi", 404);
        const rooms = c?.rooms || [
          ...new Map(imported.map((i) => [i.roomId, i.roomSnapshot])).values(),
        ];
        return respond(res, 200, {
          campaign: c
            ? { id: c.id, code: c.code, name: c.name }
            : imported[0].campaignSnapshot,
          subjectIds: reportSubjectIds(data, c, rooms, imported),
          rooms: rooms.map((room) => ({
            id: room.id,
            subjectId: reportRoomSubjectId(data, c, room, imported),
            code: room.code,
            physicalCode: room.physicalCode,
            proctors:
              room.proctors ||
              room.proctorCodes?.map((code) => ({
                code,
                name: c?.proctors.find((p) => p.code === code)?.name || "—",
              })) ||
              [],
            expectedStudents:
              room.students?.length ||
              imported.find((i) => i.roomId === room.id)?.results?.length ||
              0,
            imported: imported.some((i) => i.roomId === room.id),
            results: imported
              .filter((i) => i.roomId === room.id)
              .flatMap((i) =>
                i.results.map(({ attemptDetail, ...summary }) => ({
                  ...summary,
                  recordedScore: currentScore(data, i, summary.studentCode),
                })),
              ),
            incidents: imported
              .filter((i) => i.roomId === room.id)
              .flatMap((i) => i.incidents || [])
              .map(
                ({
                  id,
                  at,
                  category,
                  message,
                  studentCode,
                  reportedBy,
                  reporterRole,
                  status,
                  updatedAt,
                  handledBy,
                  resolution,
                  attachment,
                  attachments,
                }) => ({
                  id,
                  at,
                  category,
                  message,
                  studentCode,
                  reportedBy,
                  reporterRole: reporterRole || "PROCTOR",
                  status: status || "NEW",
                  updatedAt: updatedAt || at,
                  handledBy: handledBy || null,
                  resolution: resolution || null,
                  attachment: attachment
                    ? { name: attachment.name, mime: attachment.mime }
                    : null,
                  attachments: (
                    attachments || [attachment].filter(Boolean)
                  ).map(({ name, mime }) => ({ name, mime })),
                }),
              ),
            audit: imported
              .filter((i) => i.roomId === room.id)
              .flatMap((i) => i.audit || [])
              .filter((e) =>
                [
                  "ROOM_STARTED",
                  "TIME_EXTENDED",
                  "ROOM_TIME_EXTENDED",
                  "ROOM_FORCE_STOPPED",
                  "RESULT_EXPORTED",
                  "INCIDENT_REPORTED",
                  "INCIDENT_STATUS_CHANGED",
                  "TEST_SIMULATED_STUDENT_SUBMITTED",
                  "TEST_SIMULATED_CONNECTION_LOST",
                  "TEST_SIMULATED_STUDENT_DISQUALIFIED",
                  "TEST_SIMULATED_STUDENT_ABSENT",
                  "STUDENT_DISQUALIFIED",
                  "STUDENT_SESSION_RELEASED",
                ].includes(e.action),
              )
              .reverse(),
          })),
          note: "Lưu kết quả đúng/sai; chưa tự quy đổi điểm.",
        });
      }
      const evidence = path.match(/^\/api\/incidents\/([^/]+)\/attachment$/);
      if (evidence) {
        const incident = data.imports
          .flatMap((i) => i.incidents || [])
          .find((x) => x.id === evidence[1]);
        const index = Number(
          new URL(req.url, "http://localhost").searchParams.get("index") || "0",
        );
        const attachments =
          incident?.attachments || [incident?.attachment].filter(Boolean);
        if (
          !Number.isInteger(index) ||
          index < 0 ||
          index >= attachments.length
        )
          fail("Không tìm thấy minh chứng", 404);
        return respond(res, 200, attachments[index]);
      }
    }
    fail("API không tồn tại", 404);
  }
  if (serveUiAsset(path, req, res)) return;
  const pageRoute = viewForPath("khao-thi", path);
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
  (await officeSessions.access(token))?.role === "ADMIN";
export const closeStore = () => officeStore.close();
export const checkDatabase = () => officeStore.checkDatabase();
export async function dispatch(req, res) {
  try {
    await handle(req, res);
  } catch (e) {
    const status = Number(e.status) || 500;
    if (!res.headersSent)
      respond(res, status >= 400 && status < 600 ? status : 500, {
        error: status === 500 ? "Lỗi nội bộ" : e.message,
      });
    else res.destroy();
    if (status === 500) console.error(e);
  }
}
