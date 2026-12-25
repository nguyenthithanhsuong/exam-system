import test from "node:test";
import assert from "node:assert/strict";
import {
  upgradeCampaignModel,
  sessionFor,
} from "../khao-thi/campaign-model.mjs";
import {
  readOfficeWorkbook,
  writeOfficeWorkbook,
} from "../khao-thi/subject-xlsx.mjs";
import {
  readQuestionsWord,
  writeQuestionsWord,
} from "../khao-thi/office-word.mjs";
test("legacy DRAFT composite paper migrates to subject-owned drafts; preserved published paper stays immutable", () => {
  const data = {
    subjects: [
      { id: "a", name: "Lập trình" },
      { id: "b", name: "CSDL" },
    ],
    questions: [
      { id: "q1", subjectId: "a" },
      { id: "q2", subjectId: "b" },
    ],
    papers: [
      {
        id: "paper",
        campaignId: "campaign",
        title: "Đề hỗn hợp cũ",
        status: "DRAFT",
        matrix: [
          { subjectId: "a", count: 5 },
          { subjectId: "b", count: 5 },
        ],
        selectedIds: ["q1", "q2"],
      },
    ],
    campaigns: [
      {
        id: "campaign",
        code: "K1",
        subjectIds: ["a", "b"],
        durationMinutes: 45,
        plannedStart: "2026-12-01T08:00:00+07:00",
        rooms: [],
      },
    ],
  };
  let counter = 0;
  const r = upgradeCampaignModel(data, () => `new${++counter}`);
  assert.equal(r.changed, true);
  assert.equal(data.papers.length, 2);
  assert.deepEqual(
    data.papers.map((x) => x.subjectId),
    ["a", "b"],
  );
  assert(
    data.papers.every(
      (p) => new Set(p.matrix.map((x) => x.subjectId)).size === 1,
    ),
  );
  assert.equal(sessionFor(data.campaigns[0], "b").durationMinutes, 45);
  assert.equal(
    upgradeCampaignModel(data, () => `z${++counter}`).changed,
    false,
  );
  data.papers = [
    {
      id: "old",
      campaignId: "campaign",
      title: "Đề đã cấp",
      status: "LOCKED",
      matrix: [{ subjectId: "a" }, { subjectId: "b" }],
      selectedIds: ["q1", "q2"],
    },
  ];
  const preserved = upgradeCampaignModel(data, () => `t${++counter}`);
  assert.equal(preserved.changed, true);
  assert.equal(data.papers.length, 1);
  assert.equal(data.papers[0].legacyMultiSubject, true);
});
test("offline Excel and Word question files round-trip full Vietnamese labels and answers", () => {
  const heads = [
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
  const row = [
    "LTP101",
    "CH03",
    4,
    "Câu hỏi về cấu trúc lặp nào đúng?",
    "For",
    "Switch",
    "If",
    "Return",
    "A",
    "Nguyễn Thị Thu Hà",
  ];
  const file = writeOfficeWorkbook(heads, [row], "Cau hoi");
  assert.deepEqual(readOfficeWorkbook(file, heads), [row.map(String)]);
  const word = writeQuestionsWord([row]);
  assert.deepEqual(readQuestionsWord(word), [row.slice(0, 9).map(String)]);
});
