import test from "node:test";
import assert from "node:assert/strict";
import {
  wordingSignature,
  createQuestionMatcher,
  similarQuestion,
} from "../../ui/question-policy.js";
import { displaySchoolDate, parseSchoolDate } from "../../ui/local-date.js";
import { officePublicState } from "../../khao-thi/store.mjs";
const q = {
  id: "q1",
  subjectId: "s1",
  outcomeCode: "C1",
  difficulty: 1,
  stem: "Hàm này có mục đích gì trong chương trình?",
  choices: ["Thực hiện phép cộng", "Đọc tập tin", "Kết thúc", "Mở cửa"],
  correctIndex: 0,
};
test("exact wording ignores placement, reordered choices, Unicode composition, case and whitespace", () => {
  const other = {
    ...q,
    id: "q2",
    subjectId: "s2",
    outcomeCode: "C2",
    difficulty: 6,
    stem: q.stem.toUpperCase().normalize("NFD") + "  ",
    choices: [...q.choices].reverse(),
    correctIndex: 3,
  };
  assert.equal(wordingSignature(q), wordingSignature(other));
  assert.equal(similarQuestion(other, [q]).score, 100);
  assert.equal(similarQuestion(q, [q], "q1"), null);
});
test("near wording is not exact and unrelated wording produces no warning", () => {
  const match = createQuestionMatcher([q]);
  const near = { ...q, stem: "Hàm này có mục đích gì trong chương trình C?" };
  const score = match(near)?.score;
  assert(score >= 85 && score < 100);
  assert.equal(
    match({ ...q, stem: "Trái đất quay quanh mặt trời như thế nào?" }),
    null,
  );
});
test("school date display keeps canonical ISO date and time including leap-day and rejects invalid calendar", () => {
  assert.equal(displaySchoolDate("2026-12-05"), "05-12-2026");
  assert.equal(displaySchoolDate("2026-12-05T08:15"), "05-12-2026 08:15");
  assert.equal(parseSchoolDate("29-02-2028"), "2028-02-29");
  assert.equal(parseSchoolDate("29-02-2026"), null);
  assert.equal(parseSchoolDate("05-12-2026 08:15", true), "2026-12-05T08:15");
  assert.equal(parseSchoolDate("05-12-2026 25:15", true), null);
  assert.equal(parseSchoolDate("12-31-2026"), null);
});
test("archived result progress exposes subject ID only, not paper snapshot or answers", () => {
  const publicState = officePublicState({
    subjects: [],
    questions: [],
    papers: [],
    matrices: [],
    campaigns: [],
    imports: [
      {
        id: "r",
        campaignId: "c",
        roomId: "p",
        paperSnapshot: { subjectId: "s", answers: ["secret"] },
      },
    ],
  });
  assert.equal(publicState.imports[0].subjectId, "s");
  assert(!Object.hasOwn(publicState.imports[0], "paperSnapshot"));
});

test("receipt availability is exposed without returning the checksum or result payload", () => {
  const result = officePublicState({
    subjects: [],
    questions: [],
    papers: [],
    matrices: [],
    campaigns: [],
    imports: [
      { id: "new", resultChecksum: "private-checksum" },
      { id: "legacy" },
    ],
  });
  assert.equal(result.imports[0].hasReceipt, true);
  assert(!Object.hasOwn(result.imports[0], "resultChecksum"));
  assert(!result.imports[1].hasReceipt);
});
