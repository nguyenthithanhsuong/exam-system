#!/usr/bin/env node
/** Create one five-room offline pilot campaign from existing 7,500-question fixtures.
 * Preview by default. Never edits a pre-existing campaign and never publishes packages.
 * Generated PINs go only to an explicitly reserved private output file.
 */
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { resolve, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  readOfficeWorkbook,
  readRoomPinsWorkbook,
  writeOfficeWorkbook,
} from "../khao-thi/subject-xlsx.mjs";

const args = process.argv.slice(2),
  has = (x) => args.includes(x),
  option = (k) =>
    args.find((x) => x.startsWith(`--${k}=`))?.slice(k.length + 3);
const file = resolve(
  fileURLToPath(
    new URL(
      "../scripts/legacy-fixtures/operations/ky-thi-05phong.json",
      import.meta.url,
    ),
  ),
);
const root = dirname(file);
const fixture = JSON.parse(readFileSync(file, "utf8"));
const excel = (filename, headers) =>
  readOfficeWorkbook(readFileSync(join(root, filename)), headers);
const students = excel(fixture.studentsFile, [
  "Mã sinh viên",
  "Họ tên",
  "Lớp",
]).map(([code, name, className]) => ({ code, name, className }));
const proctors = excel(fixture.proctorsFile, ["Mã giám thị", "Họ tên"]).map(
  ([code, name]) => ({ code, name }),
);
const applying = has("--apply"),
  verifying = has("--verify");
if (has("--help")) {
  console.log(
    "Preview: npm run seed:operations:preview\nApply: npm run seed:operations:apply\nVerify: npm run seed:operations:verify\nYêu cầu Khảo thí chạy local và seed:faculty:apply thành công. PIN sinh mới, chỉ lưu ở exam-platform/outputs/ (không commit).",
  );
  process.exit(0);
}
if (applying && verifying) throw Error("Chọn --apply hoặc --verify");
const rooms = fixture.roomCount;
if (
  students.length !== 150 ||
  proctors.length !== rooms * 2 ||
  new Set(students.map((x) => x.code)).size !== students.length ||
  new Set(proctors.map((x) => x.code)).size !== proctors.length
)
  throw Error("Excel danh sách mẫu không hợp lệ");
console.log(
  JSON.stringify(
    {
      mode: applying ? "APPLY" : verifying ? "VERIFY" : "PREVIEW",
      campaignCode: fixture.code,
      students: students.length,
      proctors: proctors.length,
      rooms,
      proctorsPerRoom: 2,
      matrix: fixture.templateCode,
    },
    null,
    2,
  ),
);
if (!applying && !verifying) {
  console.log(
    "Chưa ghi dữ liệu. Dùng seed:operations:apply sau khi đã nhập 7.500 câu và 50 ma trận.",
  );
  process.exit(0);
}
if (applying && option("confirm") !== "SEED_OPERATIONS_EXAMPLES")
  throw Error("Thiếu --confirm=SEED_OPERATIONS_EXAMPLES");
const token = process.env.OFFICE_ADMIN_TOKEN;
if (!token || token.length < 24)
  throw Error("Cần OFFICE_ADMIN_TOKEN trong khao-thi/.env");
if (
  !["127.0.0.1", "localhost", "::1"].includes(
    process.env.KHAO_THI_HOST || "127.0.0.1",
  )
)
  throw Error("Seed chỉ chạy với Khảo thí loopback");
const port = Number(process.env.KHAO_THI_PORT || 3000);
if (!Number.isInteger(port) || port < 1 || port > 65535)
  throw Error("Port Khảo thí không hợp lệ");
const request = async (path, method = "GET", body) => {
  const response = await fetch(`http://127.0.0.1:${port}/api${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      ...(body === undefined ? {} : { "Content-Type": "application/json" }),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
    signal: AbortSignal.timeout(60000),
  });
  const result = await response.json();
  if (!response.ok)
    throw Error(
      `${method} ${path}: ${response.status} ${result.error || JSON.stringify(result)}`,
    );
  return result;
};
async function main() {
  const health = await request("/health");
  if (health.app !== "khao-thi") throw Error("Server đích không phải Khảo thí");
  const state = await request("/state");
  const existing = state.campaigns.find((c) => c.code === fixture.code);
  if (verifying) {
    if (!existing) throw Error("Chưa có kỳ thi mẫu " + fixture.code);
    const paper = state.papers.find((p) => p.campaignId === existing.id);
    if (
      existing.students.length !== 150 ||
      existing.proctors.length !== 10 ||
      existing.rooms.length !== 5 ||
      existing.rooms.some(
        (r) => r.proctorCodes.length !== 2 || r.students.length !== 30,
      ) ||
      paper?.status !== "LOCKED"
    )
      throw Error(
        "Kỳ thi mẫu chưa đầy đủ/không đúng cấu trúc, cần kiểm tra thủ công; không tự ghi đè",
      );
    console.log(
      "VERIFY PASS: 150 SV, 10 giám thị, 5 phòng × 30 SV × 2 giám thị, 1 đề đã khóa.",
    );
    return;
  }
  if (existing)
    throw Error(
      `Đã có ${fixture.code}. Không tự chạy lại để tránh cấp lại PIN. Dùng seed:operations:verify.`,
    );
  const subject = state.subjects.find(
    (s) => s.code === fixture.subjectCodes[0],
  );
  if (!subject)
    throw Error(
      "Chưa có môn " +
        fixture.subjectCodes[0] +
        ". Chạy seed:faculty:apply trước",
    );
  const matrix = state.matrices.find(
    (m) => m.code === fixture.templateCode && !m.archivedAt,
  );
  if (!matrix) throw Error("Chưa có ma trận " + fixture.templateCode);
  for (const row of matrix.rows) {
    const available = state.questions.filter(
      (q) =>
        q.subjectId === row.subjectId &&
        q.outcomeCode === row.outcomeCode &&
        q.difficulty === row.difficulty,
    ).length;
    if (available < row.count)
      throw Error("Ngân hàng chưa đủ cho ma trận " + fixture.templateCode);
  }
  const output = resolve(
    option("output") || "outputs/operations-05phong-credentials.json",
  );
  // Reserve before any API write so that transient PINs have a dedicated private destination.
  mkdirSync(dirname(output), { recursive: true });
  const data = {
    status: "RESERVED",
    campaign: fixture.code,
    note: "Dữ liệu chứa PIN nhạy cảm: không commit/chia sẻ; nếu gián đoạn phải kiểm tra thủ công trước khi thực hiện lại.",
  };
  writeFileSync(output, JSON.stringify(data, null, 2) + "\n", {
    flag: "wx",
    mode: 0o600,
  });
  const persist = () =>
    writeFileSync(output, JSON.stringify(data, null, 2) + "\n", {
      mode: 0o600,
    });
  const c = await request("/campaigns", "POST", {
    code: fixture.code,
    name: fixture.name,
    plannedStart: new Date(Date.now() + 30 * 60_000).toISOString(),
    durationMinutes: fixture.durationMinutes,
    subjectIds: [subject.id],
  });
  data.campaignId = c.id;
  data.status = "CAMPAIGN_CREATED";
  persist();
  const p = await request("/papers", "POST", {
    campaignId: c.id,
    title: "Đề thi Kỹ thuật lập trình – mã đề 01",
    templateId: matrix.id,
  });
  await request(`/papers/${p.id}/lock`, "POST", {});
  data.paperId = p.id;
  data.status = "PAPER_LOCKED";
  persist();
  const s = await request(`/campaigns/${c.id}/students`, "POST", { students });
  if (s.pinsIssued !== false || s.students?.length)
    throw Error("Nhập SV không được cấp PIN");
  data.students = [];
  data.status = "STUDENTS_CREATED_NO_PIN";
  persist();
  const g = await request(`/campaigns/${c.id}/proctors`, "POST", { proctors });
  data.proctors = proctors.map((p) => ({ code: p.code, name: p.name }));
  data.status = "PROCTORS_IMPORTED";
  persist();
  const r = await request(`/campaigns/${c.id}/rooms/auto`, "POST", {
    count: rooms,
    proctorsPerRoom: 2,
    physicalCodes: fixture.physicalCodes,
  });
  data.rooms = r.rooms.map((x) => ({
    code: x.code,
    physicalCode: x.physicalCode,
    studentCount: x.students.length,
    proctors: x.proctorCodes,
  }));
  data.status = "ROOMS_ASSIGNED";
  persist();
  const headers = [
    "STT",
    "Mã kỳ thi",
    "Môn thi",
    "Phòng thi",
    "MSSV",
    "Họ",
    "Tên",
    "Lớp",
    "PIN đăng nhập",
  ];
  const people = [];
  for (const room of r.rooms) {
    const response = await fetch(
      `http://127.0.0.1:${port}/api/campaigns/${c.id}/rooms/${room.id}/pins.xlsx`,
      {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        signal: AbortSignal.timeout(60000),
      },
    );
    if (!response.ok)
      throw Error(
        "Không xuất PIN phòng: " + (await response.text()).slice(0, 200),
      );
    people.push(
      ...readRoomPinsWorkbook(Buffer.from(await response.arrayBuffer())).map(
        (row) => [
          row[0],
          c.code,
          subject.name,
          room.physicalCode,
          row[1],
          row[2],
          row[3],
          row[4],
          row[5],
        ],
      ),
    );
  }
  data.students = people.map((row) => ({ code: row[4], pin: row[8] }));
  data.status = "CREATED";
  persist();
  const workbook = output.replace(/\.json$/i, ".xlsx");
  writeFileSync(
    workbook,
    writeOfficeWorkbook(headers, people, "PIN theo phong"),
    { flag: "wx", mode: 0o600 },
  );
  console.log(
    `TẠO XONG ${fixture.code}. File cấp tài khoản Excel: ${workbook}. Giữ kín; file trạng thái nội bộ: ${output}.`,
  );
}
main().catch((e) => {
  console.error("SEED ERROR:", e.message);
  process.exitCode = 1;
});
