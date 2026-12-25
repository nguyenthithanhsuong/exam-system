import test from "node:test";
import assert from "node:assert/strict";
import {
  writeQuestionsWord,
  readQuestionsWord,
} from "../khao-thi/office-word.mjs";
import { zipOffice, unzipOffice } from "../khao-thi/subject-xlsx.mjs";

const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
function customWord(paragraphs) {
  const entries = unzipOffice(writeQuestionsWord([]));
  const content = entries.get("word/document.xml");
  const body = paragraphs
    .map((p) => {
      const segments = typeof p === "string" ? [{ text: p }] : p;
      return (
        "<w:p>" +
        segments
          .map(
            ({ text, underline = false, color }) =>
              `<w:r>${underline || color ? `<w:rPr>${underline ? '<w:u w:val="single"/>' : ""}${color ? `<w:color w:val="${color}"/>` : ""}</w:rPr>` : ""}<w:t xml:space="preserve">${esc(text)}</w:t></w:r>`,
          )
          .join("") +
        "</w:p>"
      );
    })
    .join("");
  entries.set(
    "word/document.xml",
    content.replace(/<w:body>[\s\S]*?<w:sectPr>/, `<w:body>${body}<w:sectPr>`),
  );
  return zipOffice(Object.fromEntries(entries));
}

test("McMIX-Pro imports per-question C/D, inline A option and <br> separator without technical question IDs", () => {
  const word = customWord([
    "Mã môn: CSDL201",
    "Giảng viên: Trần Thị Bình",
    "Chọn chỉ mục nào tăng tốc truy vấn khóa?",
    "A. Khóa ngoài",
    "B. Chỉ mục B-tree",
    "C. Bộ đệm",
    "D. View",
    "[<O C=`2` D=`3` A=`B`>]",
    "[<br>]",
    "Câu 2. Chọn phát biểu đúng.",
    "A. Đúng",
    "B. Sai thứ nhất",
    "C. Sai thứ hai",
    "D. Sai thứ ba",
    "[<O C=`CH03` D=`6`>]",
    "[<br>]",
  ]);
  const rows = readQuestionsWord(word);
  assert.deepEqual(
    rows.map((q) => [q[0], q[1], q[2], q[8]]),
    [
      ["CSDL201", "CH02", "3", "B"],
      ["CSDL201", "CH03", "6", "A"],
    ],
  );
  assert(rows.every((r) => !r[3].includes("[<O")));
});

test("McMIX-Pro correct answer preference: underline before A tag, colors then default A", () => {
  const word = customWord([
    "Mã môn: LTP101",
    "Câu 1. Kiểm tra gạch chân ưu tiên.",
    "A. Đúng sai",
    "B. Sai",
    [
      { text: "C. ", underline: false },
      { text: "Đúng", underline: true },
    ],
    "D. Sai",
    "[<O A=`A` C=`1` D=`1`>]",
    "[<br>]",
    "Câu 2. Kiểm tra màu đáp án.",
    "A. Sai",
    [{ text: "B. Sai", color: "0000FF" }],
    "C. Sai",
    "D. Sai",
    "[<O C=`2` D=`2`>]",
    "[<br>]",
    "Câu 3. Không có ghi chú đáp án nên lấy A.",
    "A. Đúng",
    "B. Sai",
    "C. Sai",
    "D. Sai",
    "[<O C=`1` D=`4`>]",
    "[<br>]",
  ]);
  assert.deepEqual(
    readQuestionsWord(word).map((row) => row[8]),
    ["C", "B", "A"],
  );
});

test("McMIX-Pro can read A/B/C/D on one paragraph, and validates missing C/D", () => {
  const ok = customWord([
    "Mã môn: LTP101",
    "Chọn nhận định đúng.",
    "A. một B. hai C. ba D. bốn",
    "[<O A=`D` C=`5` D=`6`>] [<br>]",
  ]);
  assert.equal(readQuestionsWord(ok)[0][8], "D");
  const invalid = customWord([
    "Mã môn: LTP101",
    "Câu 1. Thiếu đơn vị kiến thức.",
    "A. một",
    "B. hai",
    "C. ba",
    "D. bốn",
    "[<O D=`2`>]",
    "[<br>]",
  ]);
  assert.throws(() => readQuestionsWord(invalid), /thiếu C, D/i);
});

test("generated Word uses McMIX-Pro C and D for every question and roundtrips mixed levels", () => {
  const records = [
    [
      "LTP101",
      "CH01",
      1,
      "Vì sao cần kiểm tra dữ liệu nhập?",
      "Để tránh lỗi",
      "Để có nhiều tệp",
      "Để tăng độ trễ",
      "Để ẩn câu hỏi",
      "A",
      "GV A",
    ],
    [
      "LTP101",
      "CH04",
      6,
      "Khi thiết kế mô-đun cần lưu ý gì?",
      "Đáp án 1",
      "Đáp án 2",
      "Đáp án 3",
      "Đáp án 4",
      "C",
      "GV A",
    ],
  ];
  const document = writeQuestionsWord(records),
    docXml = unzipOffice(document).get("word/document.xml");
  assert.match(docXml, /C=`1` D=`1`/);
  assert.match(docXml, /C=`4` D=`6`/);
  assert((docXml.match(/&lt;br&gt;/g) || []).length >= 2);
  assert.deepEqual(
    readQuestionsWord(document),
    records.map((r) => r.slice(0, 9).map(String)),
  );
});

test("McMIX-Pro without file subject can use subject selected in the import UI", () => {
  const word = customWord([
    "Câu 1. Giao thức nào phân giải địa chỉ IP?",
    "A. ARP",
    "B. HTTP",
    "C. SMTP",
    "D. FTP",
    "[<O C=`1` D=`2`>]",
    "[<br>]",
  ]);
  assert.throws(() => readQuestionsWord(word), /chọn môn/i);
  const row = readQuestionsWord(word, { subjectCode: "MMT301" })[0];
  assert.deepEqual(
    [row[0], row[1], row[2], row[8]],
    ["MMT301", "CH01", "2", "A"],
  );
  assert.throws(
    () =>
      readQuestionsWord(
        writeQuestionsWord([
          [
            "LTP101",
            "CH01",
            1,
            "Câu nào hợp lệ?",
            "A đúng",
            "B sai",
            "C sai",
            "D sai",
            "A",
            "GV",
          ],
        ]),
        { subjectCode: "MMT301" },
      ),
    /không khớp/i,
  );
});

test("legacy labeled Word remains readable with or without the former lecturer line", () => {
  const fields = [
    "CÂU 1",
    "Mã môn: LTP101",
    "CĐR: CH01",
    "Độ khó: 2",
    "Nội dung: Kiểm tra định dạng Word cũ?",
    "A: Đúng",
    "B: Sai 1",
    "C: Sai 2",
    "D: Sai 3",
    "Đáp án: A",
  ];
  const withoutAuthor = readQuestionsWord(customWord(fields));
  const withAuthor = readQuestionsWord(
    customWord([...fields, "Giảng viên: Bản cũ"]),
  );
  assert.equal(withoutAuthor[0].length, 9);
  assert.deepEqual(withoutAuthor, withAuthor);
});
