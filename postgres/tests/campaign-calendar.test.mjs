import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import {
  normalizeSessions,
  campaignCalendar,
} from "../../khao-thi/campaign-model.mjs";
import { encodeOffice, decodeOffice } from "../office-codec.mjs";
import { campaignSchedule } from "../archive-policy.mjs";
const ids = ["s1", "s2"];
const sessions = normalizeSessions(ids, [
  {
    subjectId: "s1",
    plannedStart: "2026-12-05T08:00:00+07:00",
    plannedEnd: "2026-12-05T08:45:00+07:00",
    durationMinutes: 45,
  },
  {
    subjectId: "s2",
    plannedStart: "2026-12-08T13:30:00+07:00",
    plannedEnd: "2026-12-08T14:45:00+07:00",
    durationMinutes: 75,
  },
]);
const bounds = { plannedStartDate: "2026-12-04", plannedEndDate: "2026-12-09" };
test("calendar range is date-only, validates every independent subject in school time and leaves legacy API accepted", () => {
  assert.deepEqual(campaignCalendar(bounds, sessions), bounds);
  assert.deepEqual(campaignCalendar({}, sessions), {});
  assert.throws(
    () =>
      campaignCalendar({ ...bounds, plannedEndDate: "2026-12-07" }, sessions),
    /khoảng ngày/,
  );
  assert.throws(
    () =>
      campaignCalendar({ ...bounds, plannedEndDate: "2026-02-30" }, sessions),
    /không hợp lệ/,
  );
  assert.throws(
    () =>
      campaignCalendar(
        { ...bounds, plannedStartDate: "2026-12-04T00:00" },
        sessions,
      ),
    /không hợp lệ/,
  );
  assert.throws(
    () => campaignCalendar({ plannedEndDate: null }, sessions, bounds),
    /không hợp lệ/,
  );
  assert.throws(
    () => campaignCalendar(bounds, [{ ...sessions[0], plannedStart: null }]),
    /lịch và thời lượng/,
  );
  assert.throws(
    () =>
      campaignCalendar(
        { plannedStartDate: "2026-12-05", plannedEndDate: "2026-12-05" },
        [
          {
            subjectId: "s1",
            plannedStart: "2026-12-05T16:45:00Z",
            durationMinutes: 30,
          },
        ],
      ),
    /khoảng ngày/,
  );
  assert.throws(
    () =>
      normalizeSessions(
        ["s1"],
        [{ ...sessions[0], plannedEnd: "2026-12-05T09:00:00+07:00" }],
      ),
    /không khớp/,
  );
});
test("Postgres codec persists the calendar and both subject schedules; archive uses actual subject deadlines", () => {
  const c = {
    id: "c",
    code: "C",
    name: "Exam",
    ...bounds,
    subjectIds: ids,
    subjectExams: sessions,
    plannedStart: null,
    durationMinutes: 45,
    students: [],
    proctors: [],
    rooms: [],
  };
  const state = {
    subjects: [],
    questions: [],
    matrices: [],
    campaigns: [c],
    papers: [],
    imports: [],
    audits: [],
  };
  const decoded = decodeOffice(encodeOffice(state)).campaigns[0];
  assert.equal(decoded.plannedStartDate, bounds.plannedStartDate);
  assert.equal(decoded.plannedEndDate, bounds.plannedEndDate);
  assert.deepEqual(decoded.subjectExams, sessions);
  assert.deepEqual(
    campaignSchedule(decoded).map((w) => w.minutes),
    [45, 75],
  );
  assert.equal(
    campaignSchedule(decoded)[1].end,
    Date.parse("2026-12-08T14:45:00+07:00"),
  );
});
test("campaign editor shows two date-only fields, subject schedule includes end time and legacy range can be inferred", () => {
  const html = readFileSync(
    new URL("../../tests/fixtures/ui-baseline/khao-thi.html", import.meta.url),
    "utf8",
  );
  const form = html.split('id="form-campaign"')[1].split("</form>")[0];
  assert.match(
    form,
    /<input\b(?=[^>]*name="plannedStartDate")(?=[^>]*type="date")[^>]*>/,
  );
  assert.match(
    form,
    /<input\b(?=[^>]*name="plannedEndDate")(?=[^>]*type="date")[^>]*>/,
  );
  assert.doesNotMatch(form, /name="durationMinutes"|type="datetime-local"/);
  const src = readFileSync(
    new URL("../../frontend/runtime/office-controller.js", import.meta.url),
    "utf8",
  );
  const code = src.slice(
    src.indexOf("function campaignSessions("),
    src.indexOf("function readCampaignSessionRows("),
  );
  const ctx = vm.createContext({});
  vm.runInContext(code, ctx);
  assert.equal(
    ctx.campaignDateLabel({ subjectIds: ids, subjectExams: sessions }),
    "05-12-2026 – 08-12-2026",
  );
  assert.equal(
    ctx.campaignDateLabel({
      subjectIds: ids,
      subjectExams: sessions,
      ...bounds,
    }),
    "04-12-2026 – 09-12-2026",
  );
  assert.equal(
    ctx.parseSchoolDatetime("2026-12-05T08:00"),
    Date.parse("2026-12-05T01:00:00Z"),
  );
  assert.equal(
    ctx.localDatetime(Date.parse("2026-12-05T01:00:00.123Z")),
    "2026-12-05T08:00:00.123",
  );
  assert.match(src, /data-session-end type="datetime-local"/);
  assert.match(src, /subjectSessions:\s*readCampaignSessionRows\(\)/);
});

import {
  normalizeOfficeSnapshot,
  campaignSubjectRows,
} from "../campaign-subject-codec.mjs";
test("normalized membership keeps both subject and schedule order, legacy metadata and original timestamp", () => {
  const c = {
    id: "c",
    subjectIds: ids,
    subjectExams: [{ ...sessions[1], legacyNote: "retain" }, sessions[0]],
    students: [],
    proctors: [],
    rooms: [],
  };
  const rows = encodeOffice({
    subjects: [],
    questions: [],
    matrices: [],
    campaigns: [c],
    papers: [],
    imports: [],
    audits: [],
  });
  assert.equal(rows.CampaignSubject.length, 2);
  assert(!Object.hasOwn(JSON.parse(rows.Campaign[0].data), "subjectIds"));
  assert(!Object.hasOwn(JSON.parse(rows.Campaign[0].data), "subjectExams"));
  const restored = decodeOffice(rows).campaigns[0];
  assert.deepEqual(restored.subjectIds, c.subjectIds);
  assert.deepEqual(restored.subjectExams, c.subjectExams);
  const old = {
    ...rows,
    Campaign: [{ ...rows.Campaign[0], data: JSON.stringify(c) }],
  };
  delete old.CampaignSubject;
  assert.deepEqual(
    normalizeOfficeSnapshot(old).CampaignSubject,
    rows.CampaignSubject,
  );
  assert.throws(
    () => campaignSubjectRows({ ...c, subjectExams: [sessions[0]] }),
    /không khớp/,
  );
});
