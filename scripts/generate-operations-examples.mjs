#!/usr/bin/env node
/** Vietnamese fictional university-like examples: every teacher-editable file is XLSX. */
import {
  readFileSync,
  mkdirSync,
  writeFileSync,
  readdirSync,
  rmSync,
} from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  writeOfficeWorkbook,
  writeSubjectsWorkbook,
} from "../khao-thi/subject-xlsx.mjs";
const root = resolve(
  fileURLToPath(
    new URL("../scripts/legacy-fixtures/operations/", import.meta.url),
  ),
);
const faculty = resolve(
  fileURLToPath(
    new URL(
      "../scripts/legacy-fixtures/faculty-7500/manifest.json",
      import.meta.url,
    ),
  ),
);
const subjects = JSON.parse(readFileSync(faculty, "utf8")).subjects;
mkdirSync(root, { recursive: true });
for (const filename of readdirSync(root))
  if (
    /^(sinh-vien|giam-thi|phan-phong)-.*\.(csv|json)$/.test(filename) ||
    ["mon-hoc-5-mon-25-cdr.json", "su-co-minh-hoa.json"].includes(filename)
  )
    rmSync(join(root, filename));
const write = (name, heads, rows) =>
  writeFileSync(
    join(root, name),
    writeOfficeWorkbook(heads, rows, "Du lieu mau"),
  );
const family = [
  "Nguyễn",
  "Trần",
  "Lê",
  "Phạm",
  "Hoàng",
  "Phan",
  "Vũ",
  "Võ",
  "Đặng",
  "Bùi",
  "Đỗ",
  "Hồ",
  "Ngô",
  "Dương",
  "Lý",
];
const middle = [
  "Văn",
  "Thị",
  "Minh",
  "Ngọc",
  "Quốc",
  "Thanh",
  "Gia",
  "Đức",
  "Hoài",
  "Anh",
  "Kim",
  "Hữu",
];
const given = [
  "An",
  "Bình",
  "Châu",
  "Dũng",
  "Giang",
  "Hà",
  "Hải",
  "Hân",
  "Hòa",
  "Hùng",
  "Khang",
  "Lâm",
  "Lan",
  "Linh",
  "Long",
  "Mai",
  "Minh",
  "Nam",
  "Ngân",
  "Nhân",
  "Phúc",
  "Phương",
  "Quân",
  "Quỳnh",
  "Sơn",
  "Thảo",
  "Thiện",
  "Trang",
  "Trúc",
  "Tú",
  "Vy",
  "Yến",
];
const fictionalName = (i) =>
  `${family[(i * 7 + 3) % family.length]} ${middle[(i * 5 + 2) % middle.length]} ${given[(i * 11 + 7) % given.length]}`;
const students = (n) =>
  Array.from({ length: n }, (_, i) => ({
    code: `SV26${String(i + 1).padStart(4, "0")}`,
    name: fictionalName(i + 17),
    className: `CNTT${22 + Math.floor(i / 60)}${String.fromCharCode(65 + (Math.floor(i / 30) % 3))}`,
  }));
const proctors = (n) =>
  Array.from({ length: n }, (_, i) => ({
    code: `GT${String(i + 1).padStart(3, "0")}`,
    name: fictionalName(i + 300),
  }));
for (const [slug, n, rooms] of [
  ["01phong", 24, 1],
  ["03phong", 78, 3],
  ["05phong", 150, 5],
]) {
  const st = students(n),
    pr = proctors(rooms * 2);
  write(
    `sinh-vien-${slug}.xlsx`,
    ["Mã sinh viên", "Họ tên", "Lớp"],
    st.map((s) => [s.code, s.name, s.className]),
  );
  write(
    `giam-thi-${slug}.xlsx`,
    ["Mã giám thị", "Họ tên"],
    pr.map((p) => [p.code, p.name]),
  );
  write(
    `phan-phong-${slug}.xlsx`,
    ["Mã phòng", "Phòng máy", "Mã sinh viên", "Mã giám thị 1", "Mã giám thị 2"],
    st.map((s, i) => {
      const k = Math.min(rooms - 1, Math.floor((i * rooms) / n));
      return [
        `P${k + 1}`,
        `PM${101 + k}`,
        s.code,
        pr[k * 2].code,
        pr[k * 2 + 1].code,
      ];
    }),
  );
}
writeFileSync(
  join(root, "mon-hoc-5mon-25cdr.xlsx"),
  writeSubjectsWorkbook(
    subjects.flatMap((s) =>
      s.outcomes.map((o) => [s.code, s.name, o.code, o.title]),
    ),
  ),
);
write(
  "tinh-huong-su-co.xlsx",
  ["Vai trò", "Loại", "Nội dung", "Hướng xử lý"],
  [
    [
      "Sinh viên",
      "CONNECTION",
      "Mất kết nối mạng LAN khi bấm Lưu đáp án",
      "Giám thị kiểm tra máy và xác nhận trạng thái bài làm được lưu",
    ],
    [
      "Sinh viên",
      "DEVICE",
      "Bàn phím không phản hồi khi nhập đáp án",
      "Ghi nhận sự cố và chuyển máy theo quy trình",
    ],
    [
      "Giám thị",
      "OTHER",
      "Sinh viên không nhận được mã PIN đã cấp",
      "Đối chiếu danh sách, đề nghị cán bộ phụ trách hỗ trợ",
    ],
  ],
);
const s = subjects[0];
writeFileSync(
  join(root, "ky-thi-05phong.json"),
  JSON.stringify(
    {
      kind: "internal-seed-config",
      code: "KT-THP-2026-01",
      name: "Thi kết thúc học phần học kỳ I năm học 2026–2027",
      subjectCodes: [s.code],
      durationMinutes: 60,
      plannedStart: "Giờ dự kiến do cán bộ chọn khi seed",
      templateCode: `MT-${s.code}-01`,
      studentsFile: "sinh-vien-05phong.xlsx",
      proctorsFile: "giam-thi-05phong.xlsx",
      operator: { code: "NVKT01", name: "Phan Đức Minh" },
      roomCount: 5,
      proctorsPerRoom: 2,
      physicalCodes: ["PM101", "PM102", "PM103", "PM104", "PM105"],
    },
    null,
    2,
  ) + "\n",
);
console.log(
  "Đã tạo Excel 1 / 3 / 5 phòng, 5 môn; mã học phần và họ tên mang tính giả lập; không chứa mã PIN.",
);
