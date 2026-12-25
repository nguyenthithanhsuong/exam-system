#!/usr/bin/env node
/**
 * Import the 25 independent chapter fixtures and 50 reusable matrix templates.
 * Explicit apply, best-effort resumable / idempotent for this DEMO dataset.
 * Never resets or deletes existing application state.
 */
import { readFileSync } from "node:fs";
import { resolve, join } from "node:path";
import { fileURLToPath } from "node:url";
import { readOfficeWorkbook } from "../khao-thi/subject-xlsx.mjs";

const root = resolve(
  fileURLToPath(
    new URL("../scripts/legacy-fixtures/faculty-7500/", import.meta.url),
  ),
);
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
  "Giảng viên",
];
const MATRIX_HEADERS = [
  "Mã ma trận",
  "Tên ma trận",
  "Mã môn",
  "CĐR",
  "Độ khó",
  "Số câu",
];
const read = (name) => {
  if (name.endsWith(".json"))
    return JSON.parse(readFileSync(join(root, name), "utf8"));
  if (name.startsWith("questions/")) {
    const rows = readOfficeWorkbook(
        readFileSync(join(root, name)),
        QUESTION_HEADERS,
      ),
      code = rows[0]?.[0];
    return {
      kind: "question-import",
      subjectCode: code,
      questions: rows.map((r) => ({
        subjectCode: r[0],
        outcomeCode: r[1],
        difficulty: Number(r[2]),
        stem: r[3],
        choices: r.slice(4, 8),
        correctIndex: "ABCD".indexOf(r[8]),
        type: "MCQ_SINGLE",
      })),
    };
  }
  if (name.startsWith("matrices/")) {
    const rows = readOfficeWorkbook(
        readFileSync(join(root, name)),
        MATRIX_HEADERS,
      ),
      grouped = new Map();
    for (const r of rows) {
      if (!grouped.has(r[0]))
        grouped.set(r[0], { code: r[0], name: r[1], rows: [] });
      grouped
        .get(r[0])
        .rows.push({
          subjectCode: r[2],
          outcomeCode: r[3],
          difficulty: Number(r[4]),
          count: Number(r[5]),
        });
    }
    return { subjectCode: rows[0]?.[2], matrices: [...grouped.values()] };
  }
  throw Error("Không hỗ trợ định dạng mẫu " + name);
};
const manifest = read("manifest.json");
const args = process.argv.slice(2);
const flag = (s) => args.includes(s);
const opt = (s) =>
  args.find((x) => x.startsWith(`--${s}=`))?.slice(s.length + 3);
const applying = flag("--apply");
const verifying = flag("--verify");
const subjectFilter = opt("subject");
const chapterFilter = opt("chapter");
const dryRun = flag("--preview") || (!applying && !verifying);
if (flag("--help")) {
  console.log(`Import 7.500 câu học phần giả lập (25 file Excel) và 50 ma trận. Không xóa dữ liệu cũ.
  node --env-file=khao-thi/.env scripts/seed-faculty-7500.mjs --preview
  node --env-file=khao-thi/.env scripts/seed-faculty-7500.mjs --apply --confirm=SEED_FACULTY_7500
  node --env-file=khao-thi/.env scripts/seed-faculty-7500.mjs --verify
  Thử riêng: --apply --confirm=SEED_FACULTY_7500 --subject=LTP101 --chapter=CH01`);
  process.exit(0);
}
if ((applying ? 1 : 0) + (verifying ? 1 : 0) + (flag("--preview") ? 1 : 0) > 1)
  throw Error("Chỉ chọn một chế độ preview/apply/verify");
if (chapterFilter && !subjectFilter) throw Error("--chapter yêu cầu --subject");
const selected = manifest.subjects.filter(
  (s) => !subjectFilter || s.code === subjectFilter || s.code === subjectFilter,
);
if (!selected.length) throw Error("Mã môn không nằm trong manifest");
let selectedFiles = [];
for (const s of selected)
  for (const file of s.questionFiles)
    if (!chapterFilter || file.endsWith(`-${chapterFilter}.xlsx`))
      selectedFiles.push({ subject: s, file });
if (!selectedFiles.length) throw Error("Không tìm thấy chương cần nhập");
// Validate the entire source data before making even one write.
const wantedCodes = new Set();
for (const { subject, file } of selectedFiles) {
  const payload = read(file);
  if (
    payload.kind !== "question-import" ||
    payload.subjectCode !== subject.code ||
    !Array.isArray(payload.questions) ||
    payload.questions.length !== 300
  )
    throw Error(`File không đúng mẫu 300 câu: ${file}`);
  const chapter = file.match(/-(CH\d\d)\.xlsx$/)?.[1];
  if (!chapter || !subject.outcomes.some((x) => x.code === chapter))
    throw Error(`Sai mã chương: ${file}`);
  const levels = new Map();
  for (const q of payload.questions) {
    if (
      q.subjectCode !== subject.code ||
      q.outcomeCode !== chapter ||
      q.type !== "MCQ_SINGLE" ||
      !Number.isInteger(q.difficulty) ||
      q.difficulty < 1 ||
      q.difficulty > 6 ||
      !Array.isArray(q.choices) ||
      q.choices.length !== 4 ||
      !Number.isInteger(q.correctIndex) ||
      q.correctIndex < 0 ||
      q.correctIndex > 3 ||
      new Set(q.choices).size !== 4
    )
      throw Error(`Câu sai format trong ${file}`);
    if (!q.stem?.startsWith(`[${subject.code}-${chapter}-D${q.difficulty}-Q`))
      throw Error(`Mã câu không hợp lệ trong ${file}`);
    if (wantedCodes.has(q.stem))
      throw Error(`Trùng câu trong bộ fixtures: ${q.stem}`);
    wantedCodes.add(q.stem);
    levels.set(q.difficulty, (levels.get(q.difficulty) || 0) + 1);
  }
  if (
    [...levels.values()].length !== 6 ||
    [1, 2, 3, 4, 5, 6].some((level) => (levels.get(level) || 0) < 5) ||
    [...levels.values()].reduce((a, b) => a + b, 0) !== 300
  )
    throw Error(`Phân bố độ khó không hợp lệ trong ${file}`);
}
for (const s of selected) {
  const file = read(s.matricesFile);
  if (
    file.subjectCode !== s.code ||
    !Array.isArray(file.matrices) ||
    file.matrices.length !== 10
  )
    throw Error("Sai file ma trận: " + s.matricesFile);
  for (const m of file.matrices) {
    if (!m.code || !m.name || !m.rows?.length || m.rows.length > 100)
      throw Error("Ma trận không hợp lệ: " + m.code);
    const keys = new Set();
    for (const r of m.rows) {
      if (
        r.subjectCode !== s.code ||
        !s.outcomes.some((o) => o.code === r.outcomeCode) ||
        !Number.isInteger(r.difficulty) ||
        r.difficulty < 1 ||
        r.difficulty > 6 ||
        !Number.isInteger(r.count) ||
        r.count < 5 ||
        r.count > 50
      )
        throw Error("Ô ma trận không hợp lệ: " + m.code);
      const key = `${r.subjectCode}:${r.outcomeCode}:${r.difficulty}`;
      if (keys.has(key)) throw Error("Trùng ô ma trận: " + key);
      keys.add(key);
    }
  }
}
console.log(
  `DATASET ${manifest.kind}: ${selected.length} môn, ${selectedFiles.length} file × 300 = ${selectedFiles.length * 300} câu; 10 ma trận/môn.`,
);
console.log(
  "Chú ý: CÂU HỎI GIẢ LẬP (tên/mã hư cấu) để kiểm thử, không phải đề thi thật được thẩm định.",
);
if (dryRun) {
  console.log(
    "PREVIEW ONLY — không ghi dữ liệu. Dùng --apply --confirm=SEED_FACULTY_7500 để nhập.",
  );
  process.exit(0);
}
if (applying && opt("confirm") !== "SEED_FACULTY_7500")
  throw Error("Thiếu --confirm=SEED_FACULTY_7500");
const token = process.env.OFFICE_ADMIN_TOKEN;
if (!token || token.length < 24)
  throw Error(
    "Chưa cấu hình OFFICE_ADMIN_TOKEN (chạy node --env-file=khao-thi/.env).",
  );
const host = process.env.KHAO_THI_HOST || "127.0.0.1";
if (!["127.0.0.1", "localhost", "::1"].includes(host))
  throw Error("Seed chỉ chấp nhận API Khảo thí trên máy local");
const port = Number(process.env.KHAO_THI_PORT || 3000);
if (!Number.isInteger(port) || port < 1 || port > 65535)
  throw Error("KHAO_THI_PORT không hợp lệ");
const base = `http://127.0.0.1:${port}/api`;
const request = async (path, method = "GET", payload) => {
  const response = await fetch(base + path, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      ...(payload === undefined ? {} : { "Content-Type": "application/json" }),
    },
    body: payload === undefined ? undefined : JSON.stringify(payload),
    signal: AbortSignal.timeout(30_000),
  });
  const result = await response.json();
  if (!response.ok)
    throw Error(
      `${method} ${path}: HTTP ${response.status} ${result.error || JSON.stringify(result)}`,
    );
  return result;
};
async function main() {
  const health = await request("/health");
  if (health.app !== "khao-thi") throw Error("Không kết nối đúng app Khảo thí");
  const state = await request("/state");
  const subjects = new Map(state.subjects.map((s) => [s.code, s]));
  const existingQuestions = new Map();
  for (const q of state.questions) {
    if (!wantedCodes.has(q.stem)) continue;
    if (existingQuestions.has(q.stem))
      throw Error(
        `Database đã có câu trùng: ${q.stem}. Không tự sửa dữ liệu này.`,
      );
    existingQuestions.set(q.stem, q);
  }
  const matrices = new Map(state.matrices.map((m) => [m.code, m]));
  let createdSubjects = 0,
    imported = 0,
    skipped = 0,
    createdMatrices = 0,
    skippedMatrices = 0;
  for (const subject of selected) {
    let current = subjects.get(subject.code);
    if (!current) {
      if (verifying) throw Error(`Chưa có môn ${subject.code}`);
      current = await request("/subjects", "POST", {
        code: subject.code,
        name: subject.name,
        outcomes: subject.outcomes,
      });
      createdSubjects++;
      subjects.set(subject.code, current);
    }
    // Never silently change existing subject metadata or outcome IDs.
    for (const outcome of subject.outcomes) {
      const found = current.outcomes.find((o) => o.code === outcome.code);
      if (!found || found.title !== outcome.title)
        throw Error(
          `${subject.code}/${outcome.code}: môn đã tồn tại nhưng thông tin chương khác dữ liệu mẫu; dừng an toàn.`,
        );
    }
  }
  for (const { subject, file } of selectedFiles) {
    const current = subjects.get(subject.code),
      payload = read(file);
    const missing = [];
    for (const q of payload.questions) {
      const found = existingQuestions.get(q.stem);
      if (found) {
        if (
          found.subjectId !== current.id ||
          found.outcomeCode !== q.outcomeCode ||
          found.difficulty !== q.difficulty ||
          JSON.stringify(found.choices) !== JSON.stringify(q.choices) ||
          found.correctIndex !== q.correctIndex
        )
          throw Error(`Câu thử nghiệm đã có nội dung khác: ${q.stem}`);
        skipped++;
      } else missing.push(q);
    }
    if (verifying && missing.length)
      throw Error(`Chưa nhập đủ ${file}: thiếu ${missing.length}`);
    if (!verifying && missing.length) {
      // A file has 300 questions maximum, matching the bulk import API contract.
      const result = await request("/questions/import", "POST", {
        questions: missing,
      });
      if (result.imported !== missing.length)
        throw Error(`Số lượng import không khớp ở ${file}`);
      imported += result.imported;
      for (const q of missing)
        existingQuestions.set(q.stem, { ...q, subjectId: current.id });
    }
    console.log(
      `${verifying ? "CHECK" : missing.length ? "IMPORTED" : "SKIP"} ${file}: ${missing.length} mới / ${payload.questions.length} câu`,
    );
  }
  for (const subject of selected) {
    // Only publish templates when all 5 chapters have been fully seeded.
    const current = subjects.get(subject.code);
    const hasFullBank = subject.questionFiles.every((file) =>
      read(file).questions.every((q) => existingQuestions.has(q.stem)),
    );
    if (!hasFullBank) {
      console.log(`SKIP MATRICES ${subject.code}: chưa nhập đủ năm chương`);
      continue;
    }
    const templates = read(subject.matricesFile).matrices;
    for (const template of templates) {
      const rows = template.rows.map((r) => ({
        subjectId: current.id,
        outcomeCode: r.outcomeCode,
        difficulty: r.difficulty,
        count: r.count,
      }));
      const old = matrices.get(template.code);
      if (old) {
        if (
          old.name !== template.name ||
          JSON.stringify(old.rows) !== JSON.stringify(rows)
        )
          throw Error(
            `Ma trận ${template.code} đã tồn tại nhưng khác nội dung. Không ghi đè.`,
          );
        skippedMatrices++;
      } else {
        if (verifying) throw Error(`Chưa có ma trận ${template.code}`);
        const created = await request("/matrices", "POST", {
          code: template.code,
          name: template.name,
          rows,
        });
        if (created.code !== template.code)
          throw Error("Lưu ma trận không khớp");
        matrices.set(created.code, created);
        createdMatrices++;
      }
    }
  }
  console.log(
    JSON.stringify(
      {
        subjectsCreated: createdSubjects,
        questionsImported: imported,
        questionsSkipped: skipped,
        matricesCreated: createdMatrices,
        matricesSkipped: skippedMatrices,
        mode: verifying ? "VERIFY" : "APPLY",
      },
      null,
      2,
    ),
  );
}
await main().catch((err) => {
  console.error("SEED ERROR:", err.message);
  process.exitCode = 1;
});
