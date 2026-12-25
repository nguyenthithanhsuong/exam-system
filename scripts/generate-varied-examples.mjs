#!/usr/bin/env node
/**
 * Rebuild ONLY question/matrix example data.
 * Fictional, deterministic multi-concept practice questions: not a validated exam bank.
 * Each of 150 subject x outcome x difficulty buckets has 50..70 questions;
 * each of 50 matrix profiles selects 50..70 questions in total and >=5 per used cell.
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { demoSubjects, matrixProfiles } from "./faculty-7500-fixtures.mjs";
import { writeQuestionsWord } from "../khao-thi/office-word.mjs";
import { writeOfficeWorkbook } from "../khao-thi/subject-xlsx.mjs";
const root = resolve(
  fileURLToPath(new URL("../examples/Mock Data/", import.meta.url)),
);
const conceptRows = (raw) =>
  raw
    .split("\n")
    .map((x) => x.split("|"))
    .filter((x) => x.length === 2);
const contexts = [
  "quản lý đào tạo",
  "ứng dụng thư viện",
  "hệ thống đăng ký học phần",
  "phòng thực hành",
  "báo cáo vận hành",
  "đợt bảo trì",
  "hệ thống khảo thí",
  "đợt triển khai",
  "xử lý yêu cầu nghiệp vụ",
  "kiểm tra chất lượng",
];
const hash = (s) => {
  let h = 2166136261;
  for (const c of String(s)) {
    h ^= c.charCodeAt(0);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};
const random = (seed) => () => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 0x100000000;
};
const shuffle = (arr, rng) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const normalize = (s) =>
  s
    .toLocaleLowerCase("vi")
    .normalize("NFC")
    .replace(/^\[[^\]]+\]\s*/, "")
    .replace(/[\p{P}\s]+/gu, " ")
    .trim();
let total = 0,
  allStems = new Set(),
  normalizedStems = new Set();
const quantities = [],
  matrixTotals = [];
for (const subject of demoSubjects) {
  for (const [chapterCode, title, raw] of subject.chapters) {
    const concepts = conceptRows(raw);
    if (
      concepts.length !== 10 ||
      concepts.some(([term, desc]) => !term || !desc)
    )
      throw Error(`Thiếu 10 khái niệm gốc: ${subject.code}/${chapterCode}`);
    const directory = join(root, "CauHoi", subject.code);
    mkdirSync(directory, { recursive: true });
    const levelTargets = shuffle(
      Array.from({ length: 21 }, (_, i) => 50 + i),
      random(hash(`${subject.code}/${chapterCode}/levels-v5`)),
    ).slice(0, 6);
    for (const difficulty of [1, 2, 3, 4, 5, 6]) {
      const bucket = `${subject.code}-${chapterCode}-D${difficulty}`;
      const amount = levelTargets[difficulty - 1];
      const rng = random(hash(bucket));
      const group = [];
      for (let n = 0; n < amount; n++) {
        const a = n % 10,
          rotation = Math.floor(n / 10),
          b = (a + 1 + rotation) % 10;
        // Unique first 2 conceptual anchors for every question within a bucket.
        const ids = [a, b];
        let k = 0;
        while (ids.length < 5) {
          const candidate = (b + 2 + k + rotation) % 10;
          k++;
          if (!ids.includes(candidate)) ids.push(candidate);
        }
        const names = ids.map((i) => concepts[i][0]),
          defs = ids.map((i) => concepts[i][1]);
        const context =
          contexts[
            (n + difficulty * 3 + hash(subject.code + chapterCode)) %
              contexts.length
          ];
        let stem, correct, distractors;
        if (difficulty === 1) {
          stem = `Trong hồ sơ ${context}, cần phân biệt “${names[0]}” với “${names[1]}”. Phát biểu nào diễn giải chính xác “${names[0]}” theo học phần ${subject.name}?`;
          correct = defs[0];
          distractors = [defs[1], defs[2], defs[3]];
        } else {
          const size =
            difficulty === 2
              ? 2
              : difficulty === 3
                ? 3
                : difficulty === 4
                  ? 3
                  : difficulty === 5
                    ? 4
                    : 5;
          const labels = ["(1)", "(2)", "(3)", "(4)", "(5)"].slice(0, size);
          const requirements = defs
            .slice(0, size)
            .map((x, i) => `${labels[i]} ${x}`)
            .join(" ; ");
          const task = {
            2: "Ghép đúng hai thuật ngữ vào hai mô tả theo thứ tự",
            3: "Một nhóm đang chuẩn hóa ba chú giải. Chọn thứ tự thuật ngữ đúng cho cả ba mô tả",
            4: "Biên bản rà soát có ba yêu cầu khác nhau. Chọn cách phân loại đúng cả ba yêu cầu, không hoán đổi nhãn",
            5: "Hồ sơ thẩm định có bốn tiêu chí kỹ thuật. Chọn phương án đối chiếu chính xác đồng thời cả bốn tiêu chí",
            6: "Bài thực hành tổng hợp có năm yêu cầu độc lập. Để tránh phân loại sai khi triển khai, hãy đối chiếu chính xác cả năm thuật ngữ tương ứng",
          }[difficulty];
          stem = `${task} trong tình huống ${context} (${title}): ${requirements}.`;
          const right = names.slice(0, size);
          correct = right.join(" → ");
          const wrong = [];
          const variants = [
            right.map((v, i) => right[(i + 1) % size]),
            right.map((v, i) => right[(i + size - 1) % size]),
            [...right].reverse(),
            [...right],
          ];
          if (size >= 3) {
            const sw = [...right];
            [sw[0], sw[1]] = [sw[1], sw[0]];
            variants.push(sw);
            const sw2 = [...right];
            [sw2[1], sw2[2]] = [sw2[2], sw2[1]];
            variants.push(sw2);
          }
          if (size === 2) {
            variants.push([names[0], names[2]], [names[1], names[2]]);
          }
          for (const v of variants) {
            const opt = v.join(" → ");
            if (opt !== correct && !wrong.includes(opt)) wrong.push(opt);
          }
          if (wrong.length < 3) throw Error("Không đủ đáp án nhiễu: " + bucket);
          distractors = wrong.slice(0, 3);
        }
        const answers = shuffle([correct, ...distractors], rng),
          correctIndex = answers.indexOf(correct);
        const questionCode = `${bucket}-Q${String(n + 1).padStart(3, "0")}`;
        const fullStem = stem;
        const normalized = normalize(fullStem);
        if (allStems.has(fullStem) || normalizedStems.has(normalized))
          throw Error("Trùng câu hỏi: " + fullStem);
        allStems.add(fullStem);
        normalizedStems.add(normalized);
        if (new Set(answers).size !== 4 || correctIndex < 0)
          throw Error("Đáp án trùng nhau: " + questionCode);
        group.push([
          subject.code,
          chapterCode,
          difficulty,
          fullStem,
          ...answers,
          "ABCD"[correctIndex],
        ]);
      }
      const path = join(
        directory,
        `${subject.code}_${chapterCode}_Muc${difficulty}.docx`,
      );
      writeFileSync(path, writeQuestionsWord(group));
      quantities.push([subject.code, chapterCode, difficulty, amount]);
      total += amount;
    }
  }
  // Retain ten reusable barèmes per subject. A matrix TOTAL (not each row) is 50..70.
  const rows = [];
  const matrixTargets = shuffle(
    Array.from({ length: 21 }, (_, i) => 50 + i),
    random(hash(`${subject.code}/matrix-totals-v5`)),
  ).slice(0, 10);
  for (const [i, profile] of matrixProfiles.entries()) {
    const seed = hash(`${subject.code}-matrix-${i}-v4`),
      rng = random(seed);
    const desired = matrixTargets[i];
    const positions = [];
    // Five distinct chapters first; remaining cells cover every requested difficulty.
    for (let c = 0; c < 5; c++)
      positions.push([c, profile.levels[(c + i) % profile.levels.length]]);
    for (const lev of profile.levels)
      if (!positions.some(([, d]) => d === lev)) {
        const c = lev % 5;
        if (!positions.some(([ch, d]) => ch === c && d === lev))
          positions.push([c, lev]);
      }
    // Add a few more cells, but never exceed 10 so min of 5 per cell remains possible.
    const targetCells = Math.min(10, Math.max(7, positions.length));
    let tries = 0;
    while (positions.length < targetCells && tries++ < 200) {
      const c = Math.floor(rng() * 5),
        d = profile.levels[Math.floor(rng() * profile.levels.length)];
      if (!positions.some(([ch, x]) => ch === c && x === d))
        positions.push([c, d]);
    }
    if (positions.length > 10)
      throw Error("Quá nhiều tiêu chí cho một ma trận " + profile.code);
    const counts = Array(positions.length).fill(5);
    let left = desired - 5 * counts.length;
    if (left < 0) throw Error("Không thể giữ tối thiểu 5 câu/tiêu chí");
    while (left-- > 0) counts[Math.floor(rng() * counts.length)]++;
    const matrixCode = `MT-${subject.code}-${profile.code}`;
    positions.forEach(([c, d], j) =>
      rows.push([
        matrixCode,
        `${subject.name} – ${profile.name}`,
        subject.code,
        subject.chapters[c][0],
        d,
        counts[j],
      ]),
    );
    matrixTotals.push([subject.code, matrixCode, desired, positions.length]);
  }
  writeFileSync(
    join(root, "MaTran", `MaTran_${subject.code}.xlsx`),
    writeOfficeWorkbook(
      ["Mã ma trận", "Tên ma trận", "Mã môn", "CĐR", "Độ khó", "Số câu"],
      rows,
      subject.code + " ma tran",
    ),
  );
}
writeFileSync(
  join(root, "PhanBoCauHoi.xlsx"),
  writeOfficeWorkbook(
    ["Mã môn", "CĐR", "Độ khó", "Số câu"],
    quantities,
    "Số lượng theo mức",
  ),
);
writeFileSync(
  join(root, "PhanBoMaTran.xlsx"),
  writeOfficeWorkbook(
    ["Mã môn", "Mã ma trận", "Tổng số câu", "Số tiêu chí"],
    matrixTotals,
    "Tổng theo barem",
  ),
);
if (allStems.size !== total || new Set(quantities.map((x) => x[3])).size < 15)
  throw Error("Phân bố quá đều hoặc trùng dữ liệu");
console.log(
  `Generated ${total} non-identical prompts across ${quantities.length} buckets (50..70 each), ${matrixTotals.length} matrices (50..70 questions/matrix).`,
);
console.log(
  "Chú ý: bài tập do quy tắc sinh, không phải đề thi thật; chưa được giảng viên thẩm định mức khó.",
);
