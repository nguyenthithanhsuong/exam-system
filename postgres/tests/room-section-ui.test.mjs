import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
const read = (p) =>
  readFileSync(new URL(p === "app.js" ? "../../frontend/runtime/office-controller.js" : p === "index.html" ? "../../tests/fixtures/ui-baseline/khao-thi.html" : "../../khao-thi/public/" + p, import.meta.url), "utf8");
const source = read("app.js");
// Exercise the actual rendering functions with an isolated state and minimal DOM doubles.
function fixture() {
  const room = (id, subjectId, paperId, lockedAt = null, exports = []) => ({
    id,
    subjectId,
    paperId,
    lockedAt,
    exports,
    code: id,
    physicalCode: "LAB1",
    students: ["SV1"],
    proctorCodes: [],
  });
  const c = {
    id: "c1",
    code: "KY1",
    name: "Kỳ 1",
    durationMinutes: 90,
    subjectIds: ["s1", "s2", "s3"],
    subjectExams: ["s1", "s2", "s3"].map((subjectId) => ({ subjectId })),
    rooms: [room("r1", "s1", "p1"), room("r2", null, "p2", "locked", [{}])],
    proctors: [],
  };
  const c2 = { ...c, id: "c2", code: "KY2", rooms: [] };
  const state = {
    campaigns: [c, c2],
    papers: [
      {
        id: "p1",
        campaignId: "c1",
        subjectId: "s1",
        status: "LOCKED",
        title: "Đề 1",
      },
      {
        id: "p2",
        campaignId: "c1",
        subjectId: "s2",
        status: "LOCKED",
        title: "Đề 2",
      },
    ],
  };
  const elements = {
    "room-campaign": { value: "c1" },
    "room-subject": { value: "s1" },
    "auto-rooms": {},
    "list-rooms": {
      innerHTML: "",
      folds: [],
      querySelectorAll() {
        return this.folds;
      },
    },
    "export-rooms": {
      innerHTML: "",
      folds: [],
      querySelectorAll() {
        return this.folds;
      },
    },
    "handoff-search": { value: "" },
    "sort-rooms": { value: "old" },
    "students-file": { type: "file" },
    "proctors-file": { type: "file" },
    "load-csv": {},
    "load-proctors": {},
  };
  const html = (s) =>
    String(s ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  const context = vm.createContext({
    state,
    collator: new Intl.Collator("vi", { numeric: true }),
    el: (id) => elements[id],
    val: (id) => elements[id].value,
    html,
    byId: (xs, id) => xs.find((x) => x.id === id),
    nameOf: (id) => id,
    fmt: String,
    sortItems: (xs) => xs,
    table: (headers, rows) =>
      `<table><thead>${headers.map((x) => `<th>${x}</th>`).join("")}</thead><tbody>${rows.join("")}</tbody></table>`,
    row: (items) => `<tr>${items.map((x) => `<td>${x}</td>`).join("")}</tr>`,
  });
  vm.runInContext(
    source.slice(source.indexOf("const campaignEnded ="), source.indexOf("let renderedActiveCampaignIds")) + "\n" +
    source.slice(
      source.indexOf("function roomSubjectId("),
      source.indexOf(
        'document.addEventListener("click", (e) => {',
        source.indexOf("function drawExport("),
      ),
    ),
    context,
  );
  const call = (fn, ...args) => context[fn](...args);
  return { c, c2, elements, call, context, state };
}
test("assigned subjects are hidden from the allocation picker; reset and switching campaigns restore eligible subjects", () => {
  const { c, elements, call } = fixture(),
    picker = elements["room-subject"];
  call("renderRoomSubjects", "s1");
  assert.match(picker.innerHTML, /value="s3"/);
  assert.doesNotMatch(picker.innerHTML, /value="s[12]"/);
  assert.equal(picker.disabled, false);
  c.rooms.push({ ...c.rooms[0], id: "r3", subjectId: "s3" });
  call("renderRoomSubjects", "s3");
  assert.equal(picker.disabled, true);
  assert.equal(elements["auto-rooms"].disabled, true);
  c.rooms = c.rooms.filter((r) => r.id !== "r1");
  call("renderRoomSubjects");
  assert.match(picker.innerHTML, /value="s1"/);
  assert.equal(elements["auto-rooms"].disabled, false);
  elements["room-campaign"].value = "c2";
  call("renderRoomSubjects");
  for (const id of ["s1", "s2", "s3"])
    assert(picker.innerHTML.includes(`value="${id}"`));
});
test("assigned room sections preserve collapse state and expose reset only for unlocked subject groups", () => {
  const { elements, call } = fixture(),
    list = elements["list-rooms"];
  call("drawRoom");
  assert.equal(
    (
      list.innerHTML.match(/class="room-session-group assigned-room-fold"/g) ||
      []
    ).length,
    2,
  );
  assert.match(list.innerHTML, /data-reset-subject-rooms="c1:s1"\s*>/);
  assert.match(list.innerHTML, /data-reset-subject-rooms="c1:s2" disabled/);
  assert.match(list.innerHTML, /data-lock-subject-rooms="c1:s1"/);
  list.folds = [
    {
      dataset: { roomFold: JSON.stringify(["assigned", "c1", "s1"]) },
      open: false,
    },
  ];
  call("drawRoom");
  assert.match(
    list.innerHTML,
    /data-room-fold="\[&quot;assigned&quot;,&quot;c1&quot;,&quot;s1&quot;\]"\s*>/,
  );
});
test("handoff groups all subjects by campaign in an eight-column table and retains export controls", () => {
  const { elements, call } = fixture();
  call("drawExport");
  const markup = elements["export-rooms"].innerHTML;
  assert.equal((markup.match(/<th>/g) || []).length, 8);
  assert.equal((markup.match(/<tr>/g) || []).length, 2); // two room rows
  assert.equal((markup.match(/data-handoff-fold=/g) || []).length, 1);
  assert.match(markup, /rowspan="2" class="handoff-campaign-cell"/);
  assert.match(markup, /data-handoff-fold="c1"/);
  assert.match(markup, /data-export="c1:r1"/);
  assert.match(markup, /data-export="c1:r2"\s*>Xuất lại gói thi<\/button>/);
  assert.match(markup, /data-export-pins="c1:r2"/);
  assert.doesNotMatch(markup, /export-campaign-fold|export-subject-fold/);
  elements["handoff-search"].value = "r1";
  call("drawExport");
  assert.match(elements["export-rooms"].innerHTML, /data-export="c1:r1"/);
  assert.doesNotMatch(
    elements["export-rooms"].innerHTML,
    /data-export="c1:r2"/,
  );
  const styles = read("styles.css");
  assert.match(
    styles,
    /section\[data-page="handoff"\] \.panel\.package-toolbar\s*\{[^}]*grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/,
  );
  assert.match(
    styles,
    /section\[data-page="handoff"\] #export-campaign-receipts-zip\s*\{?[^}]*grid-column:\s*1\s*\/\s*-1/s,
  );
});
test("package timing is based on planned subject schedule, including exact start and end boundaries", () => {
  const { call } = fixture(),
    session = { plannedStart: "2026-11-27T07:00:00Z", durationMinutes: 45 },
    start = Date.parse(session.plannedStart);
  assert.equal(call("packageTiming", session, start - 1).label, "Chưa diễn ra");
  assert.equal(call("packageTiming", session, start).label, "Đang diễn ra");
  assert.equal(
    call("packageTiming", session, start + 45 * 60000).label,
    "Đã diễn ra",
  );
  assert.equal(call("packageTiming", {}, start).label, "Chưa có lịch");
});

test("published campaign keeps unfinished subject allocation enabled and tells admin to reuse shared roster", () => {
  const { c, elements, call } = fixture();
  c.exportedAt = "2026-12-04T01:00:00Z";
  c.students = [{ code: "SV1" }];
  c.proctors = [{ code: "GT1" }, { code: "GT2" }];
  elements["roster-output"] = { textContent: "", classList: { toggle() {} } };
  call("renderRoomSubjects", "s3");
  assert.equal(elements["auto-rooms"].disabled, false);
  assert.match(elements["room-subject"].innerHTML, /value="s3"/);
  assert.match(elements["roster-output"].textContent, /không nhập lại Excel/);
});

test("sort by subject exam date and retain collapsed campaign package groups", () => {
  const { c, elements, call, context, state } = fixture();
  c.subjectExams[0].plannedStart = "2026-12-09T08:00:00Z";
  c.subjectExams[1].plannedStart = "2026-12-07T08:00:00Z";
  elements["sort-rooms"].value = "date-asc";
  call("drawRoom");
  assert(
    elements["list-rooms"].innerHTML.indexOf("c1:s2") <
      elements["list-rooms"].innerHTML.indexOf("c1:s1"),
  );
  elements["sort-rooms"].value = "date-desc";
  call("drawRoom");
  assert(
    elements["list-rooms"].innerHTML.indexOf("c1:s1") <
      elements["list-rooms"].innerHTML.indexOf("c1:s2"),
  );
  c.subjectExams.forEach((x) => delete x.plannedStart);
  state.imports = [
    { id: "receipt1", campaignId: "c1", roomId: "r1", hasReceipt: true },
  ];
  call("drawExport");
  assert.match(
    elements["export-rooms"].innerHTML,
    /data-result-receipt="receipt1"/,
  );
  vm.runInContext(
    `handoffFolds.set("c1",false)`,
    context,
  );
  call("drawExport");
  assert.doesNotMatch(
    elements["export-rooms"].innerHTML,
    /data-export="c1:r1"/,
  );
  assert.doesNotMatch(elements["export-rooms"].innerHTML, /data-export="c1:r2"/);
  assert.match(elements["export-rooms"].innerHTML, /data-handoff-receipts-zip="c1"/);
  elements["handoff-search"].value = "r2";
  call("drawExport");
  elements["handoff-search"].value = "";
  call("drawExport");
  assert.doesNotMatch(
    elements["export-rooms"].innerHTML,
    /data-export="c1:r1"/,
  );
});

test("seven lifecycle stages follow actual room progress, never the clock or another subject", () => {
  const { c, state, call, elements } = fixture();
  c.rooms = [];
  state.papers = [];
  state.imports = [];
  const rank = () => call("subjectLifecycle", c, "s1").rank;
  assert.equal(rank(), 0);
  state.papers.push({
    id: "p1",
    campaignId: c.id,
    subjectId: "s1",
    status: "DRAFT",
  });
  assert.equal(rank(), 1);
  state.papers[0].status = "LOCKED";
  assert.equal(rank(), 2);
  const r = {
    id: "r1",
    subjectId: "s1",
    paperId: "p1",
    code: "P1",
    physicalCode: "LAB101",
    students: ["SV1"],
    proctorCodes: [],
    exports: [],
  };
  c.rooms = [r, { ...r, id: "r2", code: "P2", exports: [] }];
  assert.equal(rank(), 3);
  r.lockedAt = "locked";
  assert.equal(rank(), 3);
  c.rooms[1].lockedAt = "locked";
  assert.equal(rank(), 4);
  r.exports = [{}];
  assert.equal(rank(), 4);
  c.rooms[1].exports = [{}];
  assert.equal(rank(), 5);
  state.imports.push({
    id: "legacy",
    campaignId: c.id,
    roomId: "r1",
    subjectId: "s1",
  });
  assert.equal(rank(), 5);
  assert.equal(call("roomLifecycle", c, r), 6);
  call("drawExport");
  assert.match(
    elements["export-rooms"].innerHTML,
    /data-result-receipt="legacy" data-recover-receipt="true"/,
  );
  assert.match(elements["export-rooms"].innerHTML, /Đã nhận kết quả/);
  state.imports.push({
    id: "new",
    campaignId: c.id,
    roomId: "r2",
    subjectId: "s1",
    hasReceipt: true,
  });
  assert.equal(rank(), 6);
  assert.equal(call("subjectLifecycle", c, "s2").rank, 0);
  assert.match(call("campaignLifecycleMarkup", c), /Đã nhận kết quả/);
});


test("handoff dropdowns exclude ended and archived campaigns; their grouped receipt downloads remain available", () => {
  const {c, state, elements, call, context} = fixture();
  const now=Date.now();
  const past={...c,id:"past",code:"PAST",name:"Kỳ đã kết thúc",subjectExams:c.subjectIds.map(subjectId=>({subjectId,plannedStart:new Date(now-7200000).toISOString(),durationMinutes:60})),rooms:[{...c.rooms[0],id:"old-room"}]};
  const archive={...past,id:"archive",code:"ARCHIVE",rooms:[{...past.rooms[0],id:"archive-room"}]};
  // A campaign with a past first subject and future final subject is still active.
  c.subjectExams=c.subjectIds.map((subjectId,i)=>({subjectId,plannedStart:new Date(now+(i?7200000:-7200000)).toISOString(),durationMinutes:60}));
  state.campaigns.push(past);
  state.archivedCampaigns=[archive];
  state.imports=[
    {id:"i1",campaignId:c.id,roomId:"r2",hasReceipt:true},
    {id:"i2",campaignId:past.id,roomId:"old-room",hasReceipt:true},
    {id:"i3",campaignId:archive.id,roomId:"archive-room",hasReceipt:true},
  ];
  for(const id of ["handoff-campaign-zip","receipt-campaign","export-campaign-zip","export-campaign-key","export-campaign-receipts-zip"]) elements[id]={value:"past"};
  context.document={querySelector:()=>null};
  call("drawExport");
  for(const id of ["handoff-campaign-zip","receipt-campaign"]) {
    assert.match(elements[id].innerHTML,/value="c1"/);
    assert.doesNotMatch(elements[id].innerHTML,/value="(?:past|archive)"/);
    assert.equal(elements[id].disabled,false);
  }
  let markup=elements["export-rooms"].innerHTML;
  assert.equal((markup.match(/data-handoff-fold=/g)||[]).length,3);
  assert.match(markup,/data-handoff-receipts-zip="past"/);
  assert.match(markup,/data-handoff-receipts-zip="archive"/);
  assert.doesNotMatch(markup,/data-export="(?:past|archive):/);
  vm.runInContext('handoffFolds.set("c1",false)',context);
  call("drawExport");
  markup=elements["export-rooms"].innerHTML;
  assert.match(markup,/data-handoff-fold="c1" aria-expanded="false"/);
  assert.doesNotMatch(markup,/data-export="c1:/);
  assert.match(markup,/data-handoff-receipts-zip="past"/);
  // Once all subjects have ended, the two dropdowns must refuse selection.
  c.subjectExams=past.subjectExams;
  call("drawExport");
  for(const id of ["handoff-campaign-zip","receipt-campaign","export-campaign-zip","export-campaign-receipts-zip"]) assert.equal(elements[id].disabled,true);
});
