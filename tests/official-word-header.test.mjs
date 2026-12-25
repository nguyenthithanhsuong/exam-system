import test from "node:test";
import assert from "node:assert/strict";
import {
  writePublicRosterWord,
  writePublicResultsWord,
} from "../khao-thi/official-word.mjs";
import { unzipOffice } from "../khao-thi/subject-xlsx.mjs";

const campaign = { name: "Kỳ thi học kỳ I" };
const group = {
  physicalCode: "PM101",
  subjectName: "Kỹ thuật lập trình",
  plannedStart: "2026-12-20T08:00:00+07:00",
  durationMinutes: 75,
  rows: [
    {
      code: "SV001",
      name: "Nguyễn Văn An",
      birthDate: "01/01/2005",
      className: "Y2024",
      phone: "0901234567",
      email: "sv001@example.org",
      status: "Đã nộp",
      correct: 40,
      total: 60,
    },
  ],
};
const extract = (buffer) => unzipOffice(buffer).get("word/document.xml");

test("public Word defaults to UHS / VNU-HCM, omits list count, and shows correct subject start/end times", () => {
  const originalOrg = process.env.OFFICE_ORG_NAME;
  const originalParent = process.env.OFFICE_PARENT_ORG;
  try {
    delete process.env.OFFICE_ORG_NAME;
    delete process.env.OFFICE_PARENT_ORG;
    for (const make of [writePublicRosterWord, writePublicResultsWord]) {
      const text = extract(make(campaign, [group]));
      assert(text.includes("TRƯỜNG ĐẠI HỌC KHOA HỌC SỨC KHỎE"));
      assert(text.includes("ĐẠI HỌC QUỐC GIA THÀNH PHỐ HỒ CHÍ MINH"));
      assert(!text.includes("HOA SEN"));
      assert(!text.includes("Danh sách 1 sinh viên"));
      assert(text.includes("Ngày thi: 20/12/2026"));
      assert(text.includes("Giờ bắt đầu: 08:00"));
      assert(text.includes("Giờ kết thúc: 09:15"));
    }
    process.env.OFFICE_ORG_NAME = "TRƯỜNG ĐẠI HỌC HOA SEN";
    assert(
      extract(writePublicRosterWord(campaign, [group])).includes(
        "TRƯỜNG ĐẠI HỌC KHOA HỌC SỨC KHỎE",
      ),
      "migrates obsolete .env sample",
    );
  } finally {
    if (originalOrg === undefined) delete process.env.OFFICE_ORG_NAME;
    else process.env.OFFICE_ORG_NAME = originalOrg;
    if (originalParent === undefined) delete process.env.OFFICE_PARENT_ORG;
    else process.env.OFFICE_PARENT_ORG = originalParent;
  }
});
