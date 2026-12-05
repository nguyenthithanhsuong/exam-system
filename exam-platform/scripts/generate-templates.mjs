// Restore the seven public templates using the same serializers as the API.
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
import {
  writeSubjectsWorkbook,
  writeOfficeWorkbook,
} from "../khao-thi/subject-xlsx.mjs";
import { writeQuestionsWord } from "../khao-thi/office-word.mjs";
import {
  writePublicRosterWord,
  writePublicResultsWord,
} from "../khao-thi/official-word.mjs";

const destination = fileURLToPath(
  new URL("../examples/Mẫu Tài liệu/", import.meta.url),
);
const sample = { name: "Kỳ thi mẫu", code: "KY-THI-MAU" };
const groups = [
  {
    subjectName: "Tên môn thi",
    roomCode: "P1",
    physicalCode: "PM101",
    plannedStart: null,
    durationMinutes: 45,
    rows: [],
  },
];
const files = {
  "01_NapMonHoc.xlsx": writeSubjectsWorkbook([]),
  "02_NapCauHoi_McMIX.docx": writeQuestionsWord([]),
  "03_NapMaTran.xlsx": writeOfficeWorkbook(
    ["Mã ma trận", "Tên ma trận", "Mã môn", "CĐR", "Độ khó", "Số câu"],
    [],
    "Ma tran",
  ),
  "04_NapDanhSachSinhVien.xlsx": writeOfficeWorkbook(
    ["STT", "MSSV", "Họ", "Tên", "Ngày sinh", "Lớp", "SĐT", "Email"],
    [],
    "Sinh vien",
  ),
  "05_NapDanhSachGiamThi.xlsx": writeOfficeWorkbook(
    ["STT", "Mã GV", "Họ", "Tên", "SĐT", "Email"],
    [],
    "Giam thi",
  ),
  "07_DanhSachDuThiCongKhai.docx": writePublicRosterWord(sample, groups),
  "09_KetQuaCongKhai.docx": writePublicResultsWord(sample, groups),
};
mkdirSync(destination, { recursive: true });
for (const [name, bytes] of Object.entries(files))
  writeFileSync(join(destination, name), bytes);
console.log(
  `Generated ${Object.keys(files).length} public templates in examples/Mẫu Tài liệu.`,
);
