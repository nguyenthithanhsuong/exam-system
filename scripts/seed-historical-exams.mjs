#!/usr/bin/env node
// Fictitious historical SCHEDULES only. Never fabricates exam attempt/results or incident records.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import {
  readOfficeWorkbook,
  writeOfficeWorkbook,
} from "../khao-thi/subject-xlsx.mjs";

const here = dirname(fileURLToPath(import.meta.url)),
  examples = resolve(here, "../scripts/legacy-fixtures/historical-exams");
const { scenarios } = JSON.parse(
  readFileSync(join(examples, "manifest.json"), "utf8"),
);
const args = process.argv.slice(2),
  flag = (s) => args.includes(s),
  option = (k) =>
    args
      .find((s) => s.startsWith(`--${k}=`))
      ?.split("=")
      .slice(1)
      .join("=");
const apply = flag("--apply"),
  verify = flag("--verify");
if (apply && verify) throw Error("Chỉ chọn --apply hoặc --verify");
const target = option("campaign");
const selected = target
  ? scenarios.filter((x) => x.code === target)
  : scenarios;
if (!selected.length) throw Error(`Không có mã kỳ thi ${target}`);
const parseCsv = (file) =>
  readOfficeWorkbook(
    readFileSync(join(examples, file)),
    file.includes("-students.")
      ? ["Mã sinh viên", "Họ tên", "Lớp"]
      : ["Mã giám thị", "Họ tên"],
  );
for (const f of selected) {
  const students = parseCsv(f.studentsFile),
    proctors = parseCsv(f.proctorsFile);
  if (
    students.length !== f.studentCount ||
    proctors.length !== f.roomCount * 2 ||
    new Set(students.map((s) => s[0])).size !== students.length ||
    new Set(proctors.map((p) => p[0])).size !== proctors.length
  )
    throw Error("Excel danh sách không hợp lệ: " + f.code);
  if (
    new Date(f.plannedStart).getTime() >=
    Date.parse("2026-11-20T00:00:00+07:00")
  )
    throw Error("Kỳ thi lịch sử phải có ngày trong quá khứ: " + f.code);
}
console.log(
  JSON.stringify(
    {
      mode: apply ? "APPLY" : verify ? "VERIFY" : "PREVIEW",
      scenarios: selected.map(
        ({ code, name, plannedStart, roomCount, studentCount }) => ({
          code,
          name,
          plannedStart,
          rooms: roomCount,
          students: studentCount,
          proctors: roomCount * 2,
        }),
      ),
    },
    null,
    2,
  ),
);
if (!apply && !verify) {
  console.log(
    "Chỉ xem trước, không ghi. Các kỳ thi này là lịch giả lập trong quá khứ, KHÔNG có kết quả thật.",
  );
  process.exit(0);
}
if (apply && option("confirm") !== "SEED_HISTORICAL_UHS")
  throw Error("Thiếu --confirm=SEED_HISTORICAL_UHS");
const token = process.env.OFFICE_ADMIN_TOKEN;
if (!token || token.length < 24) throw Error("Cần OFFICE_ADMIN_TOKEN");
if (
  !["127.0.0.1", "localhost", "::1"].includes(
    process.env.KHAO_THI_HOST || "127.0.0.1",
  )
)
  throw Error("Chỉ cho phép seed vào máy Khảo thí loopback");
const port = Number(process.env.KHAO_THI_PORT || 3000);
if (!Number.isInteger(port) || port < 1 || port > 65535)
  throw Error("Port Khảo thí không hợp lệ");
const api = async (path, method = "GET", body) => {
  const r = await fetch(`http://127.0.0.1:${port}/api${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      ...(body === undefined ? {} : { "Content-Type": "application/json" }),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
    signal: AbortSignal.timeout(60000),
  });
  const data = await r.json();
  if (!r.ok)
    throw Error(
      `${method} ${path}: ${r.status} ${data.error || JSON.stringify(data)}`,
    );
  return data;
};
const output = resolve(
  option("output") || "outputs/uhs-historical-credentials.json",
);
async function main() {
  const health = await api("/health");
  if (health.app !== "khao-thi") throw Error("Đích không phải Khảo thí");
  const state = await api("/state");
  for (const f of selected) {
    const existing = state.campaigns.find((c) => c.code === f.code);
    if (verify) {
      if (!existing) throw Error("Chưa thấy " + f.code);
      const p = state.papers.find((p) => p.campaignId === existing.id);
      const n = existing.rooms.reduce((sum, r) => sum + r.students.length, 0);
      if (
        existing.students.length !== f.studentCount ||
        existing.proctors.length !== f.roomCount * 2 ||
        existing.rooms.length !== f.roomCount ||
        n !== f.studentCount ||
        existing.rooms.some((r) => r.proctorCodes.length !== 2) ||
        p?.status !== "LOCKED"
      )
        throw Error("Dữ liệu chưa khớp " + f.code);
      console.log(
        `VERIFY PASS ${f.code}: ${f.studentCount} SV, ${f.roomCount} phòng, ${2 * f.roomCount} giám thị, đề khóa`,
      );
      continue;
    }
    if (existing)
      throw Error(
        `Đã có ${f.code}. Không chạy lại để tránh cấp lại PIN. Dùng verify.`,
      );
    const subject = state.subjects.find((s) => s.code === f.subjectCode),
      template = state.matrices.find(
        (x) => x.code === f.templateCode && !x.archivedAt,
      );
    if (!subject || !template)
      throw Error(
        `Chưa có môn/ma trận ${f.subjectCode}, ${f.templateCode}. Cần chạy seed:faculty trước.`,
      );
    if (template.rows.some((row) => row.subjectId !== subject.id))
      throw Error("Ma trận chứa môn khác: " + f.templateCode);
    for (const row of template.rows) {
      const available = state.questions.filter(
        (q) =>
          q.subjectId === row.subjectId &&
          q.outcomeCode === row.outcomeCode &&
          Number(q.difficulty) === row.difficulty,
      ).length;
      if (available < row.count)
        throw Error("Ngân hàng thiếu câu " + f.templateCode);
    }
  }
  if (verify) return;
  // Reserve file before first write; operation always stops on existing output and existing campaigns.
  mkdirSync(dirname(output), { recursive: true });
  const record = {
    status: "RESERVED",
    notice:
      "PIN thật của bộ thử nghiệm; không chia sẻ/commit. Nếu gián đoạn cần kiểm tra thủ công trước khi chạy lại.",
    entries: [],
  };
  writeFileSync(output, JSON.stringify(record, null, 2) + "\n", {
    flag: "wx",
    mode: 0o600,
  });
  const persist = () =>
    writeFileSync(output, JSON.stringify(record, null, 2) + "\n", {
      mode: 0o600,
    });
  for (const f of selected) {
    const item = { code: f.code, status: "CREATING" };
    record.entries.push(item);
    persist();
    const s = state.subjects.find((s) => s.code === f.subjectCode),
      template = state.matrices.find(
        (x) => x.code === f.templateCode && !x.archivedAt,
      );
    const c = await api("/campaigns", "POST", {
      code: f.code,
      name: f.name,
      plannedStart: f.plannedStart,
      durationMinutes: f.durationMinutes,
      subjectIds: [s.id],
    });
    item.campaignId = c.id;
    item.status = "CAMPAIGN_CREATED";
    persist();
    const paper = await api("/papers", "POST", {
      campaignId: c.id,
      title: `Đề thi ${s.name}`,
      templateId: template.id,
    });
    await api(`/papers/${paper.id}/lock`, "POST", {});
    item.paperId = paper.id;
    item.status = "PAPER_LOCKED";
    persist();
    const students = parseCsv(f.studentsFile).map(
      ([code, name, className]) => ({ code, name, className }),
    );
    const proctors = parseCsv(f.proctorsFile).map(([code, name]) => ({
      code,
      name,
    }));
    const studs = await api(`/campaigns/${c.id}/students`, "POST", {
      students,
    });
    item.students = studs.students;
    item.status = "STUDENTS_ISSUED";
    persist();
    const proc = await api(`/campaigns/${c.id}/proctors`, "POST", { proctors });
    item.proctors = proctors.map((p) => ({ code: p.code, name: p.name }));
    item.status = "PROCTORS_IMPORTED";
    persist();
    const rooms = await api(`/campaigns/${c.id}/rooms/auto`, "POST", {
      count: f.roomCount,
      proctorsPerRoom: 2,
      physicalCodes: f.physicalCodes,
    });
    item.rooms = rooms.rooms.map(
      ({ code, physicalCode, students, proctorCodes }) => ({
        code,
        physicalCode,
        studentCount: students.length,
        proctorCodes,
      }),
    );
    item.status = "CREATED";
    persist();
    console.log(
      `CREATED ${f.code}: ${students.length} sinh viên, ${rooms.rooms.length} phòng`,
    );
  }
  const rows = record.entries.flatMap((entry) => [
    ...(entry.students || []).map((s) => [
      "Sinh viên",
      entry.code,
      s.code,
      s.pin,
    ]),
    ...[],
  ]);
  const workbook = output.replace(/\.json$/i, ".xlsx");
  writeFileSync(
    workbook,
    writeOfficeWorkbook(
      ["Vai trò", "Kỳ thi", "Mã đăng nhập", "Mã PIN mới cấp"],
      rows,
      "Tai khoan thi",
    ),
    { flag: "wx", mode: 0o600 },
  );
  console.log(
    "HOÀN TẤT. File Excel tài khoản: " +
      workbook +
      "; không có kết quả thi giả.",
  );
}
main().catch((error) => {
  console.error("SEED HISTORICAL ERROR:", error.message);
  process.exitCode = 1;
});
