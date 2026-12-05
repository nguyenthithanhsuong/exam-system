#!/usr/bin/env node
/** Generate fictional university-like OFFICE examples. No real examination validity claimed. */
import { mkdirSync, writeFileSync, readdirSync, rmSync } from "node:fs";
import { resolve, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  demoSubjects,
  difficultyLevels,
  makeChapterQuestions,
  makeSubjectMatrices,
} from "./faculty-7500-fixtures.mjs";
import {
  writeOfficeWorkbook,
  writeSubjectsWorkbook,
} from "../khao-thi/subject-xlsx.mjs";
const root = resolve(
  fileURLToPath(
    new URL("../scripts/legacy-fixtures/faculty-7500/", import.meta.url),
  ),
);
const questionDir = join(root, "questions"),
  matrixDir = join(root, "matrices");
for (const dir of [questionDir, matrixDir]) {
  mkdirSync(dir, { recursive: true });
  for (const name of readdirSync(dir))
    if (/\.(json|xlsx)$/i.test(name)) rmSync(join(dir, name));
}
const QUESTIONS = [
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
const MATRICES = [
  "Mã ma trận",
  "Tên ma trận",
  "Mã môn",
  "CĐR",
  "Độ khó",
  "Số câu",
];
const manifest = {
  kind: "faculty-7500-office",
  version: 2,
  questionType: "MCQ_SINGLE",
  difficultyLevels,
  disclaimer:
    "Dữ liệu hoàn toàn giả lập với tên người hư cấu, dùng kiểm thử; chưa được thẩm định hoặc chuẩn hóa thang khó. KHÔNG dùng làm đề thi thật.",
  subjects: [],
};
let total = 0;
for (const subject of demoSubjects) {
  const item = {
    code: subject.code,
    name: subject.name,
    outcomes: [],
    questionFiles: [],
    matricesFile: `matrices/${subject.code}.xlsx`,
    difficultyCounts: {},
  };
  for (const chapter of subject.chapters) {
    const [code, title] = chapter,
      file = `questions/${subject.code}-${code}.xlsx`,
      questions = makeChapterQuestions(subject, chapter);
    if (questions.length !== 300)
      throw Error("Số câu mỗi file phải 300: " + file);
    item.outcomes.push({ code, title });
    item.questionFiles.push(file);
    item.difficultyCounts[code] = [1, 2, 3, 4, 5, 6].map(
      (level) => questions.filter((q) => q.difficulty === level).length,
    );
    const rows = questions.map((q) => [
      q.subjectCode,
      q.outcomeCode,
      q.difficulty,
      q.stem,
      ...q.choices,
      "ABCD"[q.correctIndex],
      q.author,
    ]);
    writeFileSync(
      join(root, file),
      writeOfficeWorkbook(QUESTIONS, rows, `${subject.code} ${code}`),
    );
    total += questions.length;
  }
  const matrices = makeSubjectMatrices(subject);
  if (matrices.length !== 10) throw Error("Thiếu ma trận " + subject.code);
  writeFileSync(
    join(root, item.matricesFile),
    writeOfficeWorkbook(
      MATRICES,
      matrices.flatMap((m) =>
        m.rows.map((r) => [
          m.code,
          m.name,
          r.subjectCode,
          r.outcomeCode,
          r.difficulty,
          r.count,
        ]),
      ),
      subject.code + " ma tran",
    ),
  );
  manifest.subjects.push(item);
}
writeFileSync(
  join(root, "mon-hoc-va-cdr.xlsx"),
  writeSubjectsWorkbook(
    manifest.subjects.flatMap((s) =>
      s.outcomes.map((o) => [s.code, s.name, o.code, o.title]),
    ),
  ),
);
writeFileSync(
  join(root, "manifest.json"),
  JSON.stringify(manifest, null, 2) + "\n",
);
console.log(
  `Generated ${manifest.subjects.length} subjects, 25 Excel chapter files, ${total} fictional questions, 50 matrices, 1 subject workbook in ${root}`,
);
