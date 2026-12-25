#!/usr/bin/env node
/** Import all 5 lecturer-facing example types from examples/Mock Data via the local Khảo thí API.
 * Safe preview, idempotent for identical bank contents, no silent overwrite.
 * The sample exam and its PIN workbook are created only once.
 */
import {
  readFileSync,
  readdirSync,
  mkdirSync,
  writeFileSync,
  existsSync,
} from "node:fs";
import { resolve, join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import {
  readSubjectsWorkbook,
  readOfficeWorkbook,
  readRoomPinsWorkbook,
  writeOfficeWorkbook,
} from "../khao-thi/subject-xlsx.mjs";
import { readQuestionsWord } from "../khao-thi/office-word.mjs";
const root = resolve(
  fileURLToPath(new URL("../examples/Mock Data/", import.meta.url)),
);
const h = {
  matrix: ["Mã ma trận", "Tên ma trận", "Mã môn", "CĐR", "Độ khó", "Số câu"],
  student: ["STT", "MSSV", "Họ", "Tên", "Ngày sinh", "Lớp", "SĐT", "Email"],
  proctor: ["STT", "Mã GV", "Họ", "Tên", "SĐT", "Email"],
};
const read = (rel, headers) =>
  readOfficeWorkbook(readFileSync(join(root, rel)), headers);
const args = process.argv.slice(2),
  flag = (x) => args.includes(x),
  opt = (k) => args.find((x) => x.startsWith(`--${k}=`))?.slice(k.length + 3);
const mode = flag("--apply")
  ? "apply"
  : flag("--verify")
    ? "verify"
    : "preview";
if (mode === "apply" && opt("confirm") !== "IMPORT_EXAMPLES")
  throw Error("Cần --confirm=IMPORT_EXAMPLES để nhập");
const subjectRows = readSubjectsWorkbook(
  readFileSync(join(root, "MonHoc_CDR.xlsx")),
);
const byCode = new Map();
for (const [code, name, outcomeCode, title] of subjectRows) {
  if (!byCode.has(code)) byCode.set(code, { code, name, outcomes: [] });
  byCode.get(code).outcomes.push({ code: outcomeCode, title });
}
const qs = [];
for (const code of byCode.keys()) {
  const dir = join(root, "CauHoi", code);
  for (const file of readdirSync(dir)
    .filter((x) => x.endsWith(".docx"))
    .sort()) {
    const rows = readQuestionsWord(readFileSync(join(dir, file)));
    for (const row of rows) {
      if (
        row[0] !== code ||
        !byCode.get(code).outcomes.some((x) => x.code === row[1])
      )
        throw Error("Word sai mã môn/CĐR: " + file);
      qs.push({
        subjectCode: row[0],
        outcomeCode: row[1],
        difficulty: Number(row[2]),
        stem: row[3],
        choices: row.slice(4, 8),
        correctIndex: "ABCD".indexOf(row[8]),
        type: "MCQ_SINGLE",
      });
    }
  }
}
const maps = [];
for (const code of byCode.keys()) {
  const group = new Map();
  for (const row of read(`MaTran/MaTran_${code}.xlsx`, h.matrix)) {
    const [id, name, subjectCode, outcomeCode, difficulty, count] = row;
    if (subjectCode !== code) throw Error("Ma trận sai mã môn " + id);
    if (!group.has(id)) group.set(id, { code: id, name, rows: [] });
    group
      .get(id)
      .rows.push({
        subjectCode,
        outcomeCode,
        difficulty: Number(difficulty),
        count: Number(count),
      });
  }
  maps.push(...group.values());
}
const students = read("DanhSach/SinhVien_05Phong.xlsx", h.student).map(
  ([stt, code, ho, ten, birthDate, className, phone, email]) => ({
    code,
    ho,
    ten,
    name: `${ho} ${ten}`,
    birthDate,
    className,
    phone,
    email,
  }),
);
const proctors = read("DanhSach/GiamThi_05Phong.xlsx", h.proctor).map(
  ([stt, code, ho, ten, phone, email]) => ({
    code,
    ho,
    ten,
    name: `${ho} ${ten}`,
    phone,
    email,
  }),
);
const campaignCode = "KT-HK1-2627-KT";
const bucketCounts = new Map();
const normalizedStems = new Set();
for (const q of qs) {
  const key = `${q.subjectCode}/${q.outcomeCode}/D${q.difficulty}`;
  bucketCounts.set(key, (bucketCounts.get(key) || 0) + 1);
  const normalized = q.stem
    .replace(/^\[[^\]]+\]\s*/, "")
    .toLocaleLowerCase("vi")
    .normalize("NFC")
    .replace(/[\p{P}\s]+/gu, " ")
    .trim();
  if (normalizedStems.has(normalized))
    throw Error("Trùng nội dung câu hỏi sau khi bỏ mã: " + q.stem);
  normalizedStems.add(normalized);
  if (new Set(q.choices).size !== 4 || q.correctIndex < 0)
    throw Error("Phương án không hợp lệ: " + q.stem);
}
if (
  byCode.size !== 5 ||
  bucketCounts.size !== 150 ||
  [...bucketCounts.values()].some((n) => n < 50 || n > 70) ||
  maps.length !== 50 ||
  students.length !== 150 ||
  proctors.length !== 10
)
  throw Error(
    "Bộ ví dụ không đúng 5 môn / 150 ô câu hỏi (50-70 mỗi ô) / 50 barem / 150 SV / 10 GT",
  );
for (const m of maps) {
  const count = m.rows.reduce((sum, r) => {
    if (
      r.count < 5 ||
      r.count >
        bucketCounts.get(`${r.subjectCode}/${r.outcomeCode}/D${r.difficulty}`)
    )
      throw Error("Chỉ tiêu ma trận vượt quá ngân hàng hoặc dưới 5: " + m.code);
    return sum + r.count;
  }, 0);
  if (count < 50 || count > 70)
    throw Error("Tổng barem phải từ 50 đến 70 câu: " + m.code);
}
console.log(
  `EXAMPLES ${mode.toUpperCase()}: 5 môn / 25 CĐR / ${qs.length.toLocaleString("vi-VN")} câu Word / 50 barem (50-70 câu/ma trận) / 150 SV / 10 GT / 5 phòng máy tái sử dụng qua 5 môn`,
);
console.log(
  "Các tên, MSSV và câu hỏi đều do chương trình tạo để kiểm thử; không phải hồ sơ thi của người thật.",
);
if (mode === "preview") {
  console.log(
    "Không ghi dữ liệu. Dùng npm run seed:examples:apply sau khi mở Khảo thí.",
  );
  process.exit(0);
}
const token = process.env.OFFICE_ADMIN_TOKEN;
if (!token || token.length < 24)
  throw Error("Thiếu OFFICE_ADMIN_TOKEN trong khao-thi/.env");
if (
  !["127.0.0.1", "localhost", "::1"].includes(
    process.env.KHAO_THI_HOST || "127.0.0.1",
  )
)
  throw Error("Chỉ seed trên server local");
const host = `http://127.0.0.1:${Number(process.env.KHAO_THI_PORT || 3000)}/api`;
async function request(path, method = "GET", body) {
  const r = await fetch(host + path, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      ...(body === undefined ? {} : { "Content-Type": "application/json" }),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
    signal: AbortSignal.timeout(60_000),
  });
  const j = await r.json();
  if (!r.ok) throw Error(`${method} ${path}: ${j.error || r.status}`);
  return j;
}
async function main() {
  const health = await request("/health");
  if (health.app !== "khao-thi") throw Error("Sai server Khảo thí");
  const initial = await request("/state"),
    subMap = new Map(initial.subjects.map((s) => [s.code, s]));
  for (const spec of byCode.values()) {
    let sub = subMap.get(spec.code);
    if (!sub) {
      if (mode === "verify") throw Error("Thiếu môn " + spec.code);
      sub = await request("/subjects", "POST", spec);
      subMap.set(spec.code, sub);
    }
    if (
      sub.name !== spec.name ||
      JSON.stringify(
        sub.outcomes.map((o) => ({ code: o.code, title: o.title })),
      ) !== JSON.stringify(spec.outcomes)
    )
      throw Error("Môn đã có nhưng nội dung CĐR khác: " + spec.code);
  }
  const existing = new Map(initial.questions.map((q) => [q.stem, q]));
  let imported = 0;
  for (let i = 0; i < qs.length; i += 100) {
    const list = qs.slice(i, i + 100),
      missing = [];
    for (const q of list) {
      const old = existing.get(q.stem);
      if (old) {
        const sub = subMap.get(q.subjectCode);
        if (
          old.subjectId !== sub.id ||
          old.outcomeCode !== q.outcomeCode ||
          old.difficulty !== q.difficulty ||
          old.correctIndex !== q.correctIndex ||
          JSON.stringify(old.choices) !== JSON.stringify(q.choices)
        )
          throw Error("Câu trùng nội dung khác: " + q.stem);
      } else missing.push(q);
    }
    if (missing.length) {
      if (mode === "verify") throw Error(`Thiếu ${missing.length} câu`);
      const r = await request("/questions/import", "POST", {
        questions: missing,
      });
      imported += r.imported;
      for (const q of missing)
        existing.set(q.stem, { ...q, subjectId: subMap.get(q.subjectCode).id });
    }
  }
  const oldMaps = new Map(initial.matrices.map((m) => [m.code, m]));
  let added = 0;
  for (const m of maps) {
    const rows = m.rows.map((r) => ({
      subjectId: subMap.get(r.subjectCode).id,
      outcomeCode: r.outcomeCode,
      difficulty: r.difficulty,
      count: r.count,
    }));
    const old = oldMaps.get(m.code);
    if (old) {
      if (
        old.name !== m.name ||
        JSON.stringify(old.rows) !== JSON.stringify(rows)
      )
        throw Error("Ma trận đã tồn tại khác nội dung: " + m.code);
    } else {
      if (mode === "verify") throw Error("Thiếu ma trận " + m.code);
      const made = await request("/matrices", "POST", {
        code: m.code,
        name: m.name,
        rows,
      });
      oldMaps.set(m.code, made);
      added++;
    }
  }
  console.log(`Ngân hàng: ${imported} câu mới, ${added} ma trận mới`);
  let camp = initial.campaigns.find((x) => x.code === campaignCode);
  if (camp) {
    if (
      camp.rooms.length !== 25 ||
      camp.students.length !== 150 ||
      camp.proctors.length !== 10 ||
      camp.subjectIds.length !== 5
    )
      throw Error("Kỳ thi ví dụ trùng mã nhưng thiếu dữ liệu; không tự ghi đè");
    console.log(
      "Kỳ thi 5 môn / 5 phòng vật lý / 25 phân công ca đã có, không cấp lại PIN",
    );
    return;
  }
  if (mode === "verify") throw Error("Chưa có kỳ thi ví dụ " + campaignCode);
  // Reserve output before mutating any user accounts, so PINs can be securely stored.
  const output = resolve(opt("output") || "outputs/tai-khoan-thi-vi-du.xlsx");
  mkdirSync(dirname(output), { recursive: true });
  if (existsSync(output))
    throw Error(
      `File PIN ${output} đã tồn tại. Chọn đường dẫn khác bằng --output=...; không ghi đè.`,
    );
  const names = [...byCode.values()];
  const sessions = names.map((s, i) => ({
    subjectId: subMap.get(s.code).id,
    plannedStart: new Date(Date.now() + (i + 1) * 24 * 3600_000).toISOString(),
    durationMinutes: [45, 60, 75, 60, 90][i],
  }));
  camp = await request("/campaigns", "POST", {
    code: campaignCode,
    name: "Kỳ thi kết thúc học phần học kỳ I, năm học 2026–2027",
    plannedStart: sessions[0].plannedStart,
    durationMinutes: 45,
    subjectIds: sessions.map((x) => x.subjectId),
    subjectExams: sessions,
  });
  const papers = [];
  for (const [i, s] of names.entries()) {
    const template = oldMaps.get(`MT-${s.code}-01`);
    if (!template) throw Error("Thiếu ma trận môn " + s.code);
    let paper = await request("/papers", "POST", {
      campaignId: camp.id,
      title: `Đề thi học phần ${s.name} — Đề 01`,
      subjectId: subMap.get(s.code).id,
      templateId: template.id,
    });
    paper = await request(`/papers/${paper.id}/lock`, "POST", {});
    papers.push(paper);
  }
  const st = await request(`/campaigns/${camp.id}/students`, "POST", {
    students,
  });
  if (st.pinsIssued !== false || st.students?.length)
    throw Error("Nhập hồ sơ không được cấp PIN");
  const pr = await request(`/campaigns/${camp.id}/proctors`, "POST", {
    proctors,
  });
  // Five subject sittings on five separate days; each reuses the five physical rooms.
  const firstSessionRooms = [];
  for (const session of sessions) {
    const room = await request(`/campaigns/${camp.id}/rooms/auto`, "POST", {
      subjectId: session.subjectId,
      count: 5,
      proctorsPerRoom: 2,
      physicalCodes: ["PM101", "PM102", "PM103", "PM104", "PM105"],
    });
    if (room.rooms.some((r) => r.subjectId !== session.subjectId))
      throw Error("Sai môn của lượt phân phòng");
    if (session === sessions[0]) firstSessionRooms.push(...room.rooms);
  }
  // Mẫu seed: xuất từng phòng sau phân phòng, tổng hợp vào Excel riêng để test.
  const pinHeaders = [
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
  const rows = [];
  for (const room of firstSessionRooms) {
    const resp = await fetch(
      `${host}/campaigns/${camp.id}/rooms/${room.id}/pins.xlsx`,
      {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        signal: AbortSignal.timeout(60_000),
      },
    );
    if (!resp.ok)
      throw Error(
        "Xuất PIN phòng thất bại: " + (await resp.text()).slice(0, 200),
      );
    rows.push(
      ...readRoomPinsWorkbook(Buffer.from(await resp.arrayBuffer())).map(
        (row) => [
          row[0],
          camp.code,
          subMap.get(byCode.keys().next().value)?.name || "Môn thi",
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
  if (rows.length !== students.length)
    throw Error("PIN sau phân phòng không đủ sinh viên");
  writeFileSync(
    output,
    writeOfficeWorkbook(pinHeaders, rows, "PIN theo phong"),
    { mode: 0o600, flag: "wx" },
  );
  console.log(
    "Đã tạo 5 môn/5 ngày, 5 đề, 5 phòng máy tái sử dụng (25 lượt phân công). Đã xuất PIN sau phân phòng: " +
      output +
      " — không gửi nguyên file cho sinh viên.",
  );
}
await main().catch((e) => {
  console.error("SEED FAILED:", e.message);
  process.exitCode = 1;
});
