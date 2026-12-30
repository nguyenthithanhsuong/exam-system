import { matrixOutsideQuestions, matrixCellKey } from "../../ui/paper-matrix.js";
import { readResultZip } from "./result-zip.js";
import { questionMediaMarkup, installQuestionMedia } from "../../ui/question-media.js";
// Next client workflow module. Called once by the React portal after commit.
import { syncLocalDates } from "../../ui/local-date.js";
import {
  wordingSignature,
  similarQuestion,
  createQuestionMatcher,
} from "../../ui/question-policy.js";
import { viewForPath, syncPagePath, portalPath } from "../../ui/page-routes.js";
import {
  bar,
  mountSplitter,
  initializeUi,
  mountSearchableSelect,
  allocationStatus,
  mountActionBar,
} from "../../ui/components.js";
import {
  QuestionTree,
  indexQuestionBank,
  mountBankExplorer,
  showQuestionPreview,
} from "../../ui/question-tree.js";
export function initializeOfficeController() {
// Catch a mismatched/obsolete document before binding any auth or workflow callbacks.
for (const id of ["connect", "auth-gate", "app-shell", "sort-export-direction", "handoff-search", "result-progress-table", "result-display"]) {
  if (!document.getElementById(id)) throw Error("Office React document missing #" + id + ". Reload the current Next frontend.");
}
installQuestionMedia({allowNewTab:true});
let questionMediaDraft = [], mediaGeneration = 0;
const el = (id) => document.getElementById(id),
  html = (s) =>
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
let state = {
  subjects: [],
  questions: [],
  matrices: [],
  campaigns: [],
  papers: [],
  imports: [],
  archivedCampaigns: [],
};
let resultReport = null,
  resultCampaignId = "",
  resultRequest = 0;
// Result sections are rendered during the first authenticated refresh.
const resultFolds = new Map();
let suggested = [],
  view = viewForPath("khao-thi", portalPath("khao-thi")) || "dashboard",
  activePaper = null,
  activeCampaign = null,
  editingSubject = null,
  editingMatrix = null,
  editingQuestion = null,
  matrixRows = [],
  activeAttachment = null,
  attachmentUrl = null;
let paperMatrixOverride = false;
let questionPage = 0,
  questionPageSize = 20;
let indexedQuestions = null,
  indexedSubjects = null,
  bankGroups = [];
const activeSubjects = () => state.subjects.filter((s) => !s.archivedAt);
const activeQuestion = (q) =>
  !q.archivedAt &&
  !state.subjects.find((s) => s.id === q.subjectId)?.archivedAt;
const activeQuestions = () => state.questions.filter(activeQuestion);
const bankIndex = () => {
  if (
    indexedQuestions !== state.questions ||
    indexedSubjects !== state.subjects
  ) {
    indexedQuestions = state.questions;
    indexedSubjects = state.subjects;
    bankGroups = indexQuestionBank(activeSubjects(), activeQuestions());
  }
  return bankGroups;
};
const mainBankTree = mountBankExplorer(
  document.querySelector(".question-zone-list"),
  {
    label: "Duyệt ngân hàng câu hỏi",
    onSelect: (filter) => {
      el("qfilter").value = filter.subjectId;
      drawOutcomeFilter();
      el("qoutcome-filter").value = filter.outcomeCode;
      el("qdifficulty-filter").value = filter.difficulty;
      questionPage = 0;
      drawQuestions();
    },
  },
);
const bankPanel = document.querySelector(".question-zone-list"),
  bankHeading = document.createElement("div"),
  bankActions = document.createElement("div");
bankHeading.className = "panel-title-row";
bankActions.className = "actions compact-actions";
for (const [text, action] of [
  [
    "Tạo câu hỏi",
    () => {
      el("cancel-question-edit").click();
      el("question-create-fold").open = true;
      questionEditorPanel.scrollIntoView({
        block: "start",
        behavior: "smooth",
      });
      el("question-subject").focus({ preventScroll: true });
    },
  ],
  [
    "Nhập Excel / Word",
    () => {
      el("question-create-fold").open = true;
      el("question-import-fold").open = true;
      el("question-import-fold").scrollIntoView({ block: "start" });
      el("question-import-file").focus({ preventScroll: true });
    },
  ],
]) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "btn secondary";
  button.textContent = text;
  button.onclick = action;
  bankActions.append(button);
}
bankActions.hidden = true;
bankActions.classList.add("qa-hidden");
bankHeading.append(bankPanel.querySelector("h2"), bankActions);
bankPanel.prepend(bankHeading);
// The existing editor remains above the bank in DOM order, including after page changes.
const questionEditorPanel = el("question-create-fold").closest(
  ".question-zone-create",
);
document.querySelector("[data-page=questions]").prepend(questionEditorPanel);
const manualTreePanel = document.createElement("details");
manualTreePanel.className = "manual-bank-tree";
manualTreePanel.open = false;
manualTreePanel.hidden = true;
manualTreePanel.classList.add("qa-hidden");
const manualTreeSummary = document.createElement("summary");
manualTreeSummary.textContent = "Duyệt cây câu hỏi của môn đang soạn";
const manualTreeHost = document.createElement("div");
manualTreePanel.append(manualTreeSummary, manualTreeHost);
document
  .querySelector(".paper-bank")
  .insertBefore(manualTreePanel, document.querySelector(".paper-filters"));
const manualBankTree = new QuestionTree(manualTreeHost, {
  label: "Chọn nhóm câu hỏi để soạn đề",
  onSelect: (filter) => {
    el("manual-subject").value = filter.subjectId;
    el("manual-outcome").value = "ALL";
    drawManual();
    el("manual-outcome").value = filter.outcomeCode;
    el("manual-difficulty").value = filter.difficulty;
    manualPage = 0;
    drawManual();
  },
});
let manualGroupsCache = [],
  manualGroupSource = null,
  manualGroupKey = "";
mountSplitter(document.querySelector(".paper-workspace"), {
  key: "paper-composer",
  initial: 55,
  label: "Độ rộng vùng ma trận đối chiếu",
});
const token = () => sessionStorage.getItem("office_token") || "";
let officeRefreshPending = null;
async function officeAccess() {
  const refreshToken = sessionStorage.getItem("office_refresh");
  const expires = Number(sessionStorage.getItem("office_expiry") || 0);
  if (!refreshToken || expires > Date.now() + 60000) return token();
  if (!officeRefreshPending)
    officeRefreshPending = (async () => {
      const res = await fetch("/api/auth/refresh", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refreshToken }),
      });
      const data = await res.json();
      if (!res.ok)
        throw Object.assign(Error(data.error || "Phiên đăng nhập hết hạn"), {
          status: res.status,
        });
      if (sessionStorage.getItem("office_refresh") !== refreshToken)
        throw Error("Phiên đã thay đổi");
      sessionStorage.setItem("office_token", data.token);
      sessionStorage.setItem("office_refresh", data.refreshToken);
      sessionStorage.setItem(
        "office_expiry",
        String(Date.parse(data.expiresAt)),
      );
      return data.token;
    })().finally(() => {
      officeRefreshPending = null;
    });
  return officeRefreshPending;
}
function clearOfficeSession() {
  for (const key of ["office_token", "office_refresh", "office_expiry"])
    sessionStorage.removeItem(key);
}

const paperMatrixPicker = mountSearchableSelect(el("paper-template"));
mountSearchableSelect(el("matrix-barem"));
mountActionBar(document.querySelector(".paper-commit-bar"));
// Keep the paper basket outside animated page containers: their transform would trap position:fixed.
const floatingPaperCart = el("paper-review-open");
const randomButton = el("preview"),
  savePaperButton = el("save-paper");
// Make the random action discoverable beside Save draft even if the configuration accordion is closed.
if (randomButton && savePaperButton)
  savePaperButton.parentElement.insertBefore(randomButton, savePaperButton);
document.body.appendChild(floatingPaperCart);
function syncFloatingPaperCart() {
  floatingPaperCart.classList.toggle(
    "hidden",
    view !== "papers" ||
      !token() ||
      !el("auth-gate").classList.contains("hidden"),
  );
}

const notice = (s, error = false) => {
  const x = el("notice");
  x.classList.remove("hidden");
  el("notice-dismiss").classList.remove("hidden");
  x.classList.toggle("error", error);
  el("notice-text").textContent = s;
  requestAnimationFrame(showQaToastIfNeeded);
  const authError = el("auth-error");
  if (error && authError && !el("auth-gate").classList.contains("hidden")) {
    authError.textContent = s;
    authError.classList.remove("hidden");
  }
};
function hideQaToast() {
  document.getElementById("qa-notice-toast")?.remove();
}
function showQaToastIfNeeded() {
  hideQaToast();
  const n = el("notice");
  if (n.classList.contains("hidden") || document.querySelector("dialog[open]"))
    return;
  const r = n.getBoundingClientRect();
  if (
    r.top >= 0 &&
    r.bottom <= innerHeight &&
    r.left >= 0 &&
    r.right <= innerWidth
  )
    return;
  const t = document.createElement("div");
  t.id = "qa-notice-toast";
  t.className =
    "status qa-notice-toast" + (n.classList.contains("error") ? " error" : "");
  t.setAttribute("role", "alert");
  const text = document.createElement("span");
  text.textContent = el("notice-text").textContent;
  const b = document.createElement("button");
  b.type = "button";
  b.className = "qa-toast-dismiss";
  b.textContent = "×";
  b.setAttribute("aria-label", "Đóng thông báo");
  b.onclick = () => el("notice-dismiss").click();
  t.append(text, b);
  document.body.append(t);
}
el("notice-dismiss").onclick = () => {
  hideQaToast();
  el("notice").classList.add("hidden");
  el("notice-dismiss").classList.add("hidden");
};
let pending = 0;
function loading(active) {
  pending = Math.max(0, pending + (active ? 1 : -1));
  el("loading-strip").classList.toggle("hidden", pending === 0);
}
function authenticated(yes) {
  const shell = el("app-shell");
  shell.inert = !yes;
  shell.classList.toggle("is-locked", !yes);
  el("auth-gate").classList.toggle("hidden", yes);
  el("connection-dot").classList.toggle("online", yes);
  el("connection-state").textContent = yes
    ? "Đã kết nối máy chủ"
    : "Chưa kết nối";
  if (yes) {
    el("auth-error").classList.add("hidden");
  }
}
function closeNav() {
  el("app-shell").classList.remove("sidebar-open");
  el("sidebar-toggle").setAttribute("aria-expanded", "false");
}
el("sidebar-toggle").onclick = () => {
  const open = el("app-shell").classList.toggle("sidebar-open");
  el("sidebar-toggle").setAttribute("aria-expanded", String(open));
};
el("sidebar-scrim").onclick = closeNav;
el("office-logout").onclick = async () => {
  try {
    if (sessionStorage.getItem("office_refresh"))
      await fetch("/api/auth/logout", {
        method: "POST",
        headers: { Authorization: `Bearer ${await officeAccess()}` },
      });
  } finally {
    clearOfficeSession();
    location.reload();
  }
};
el("office-login").addEventListener("submit", (e) => {
  e.preventDefault();
  el("connect").click();
});
async function api(path, method = "GET", body) {
  const r = await fetch("/api" + path, {
    method,
    headers: {
      Authorization: `Bearer ${await officeAccess()}`,
      ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  const j = await r.json();
  if (!r.ok)
    throw Object.assign(Error(j.error || `HTTP ${r.status}`), {
      status: r.status,
    });
  return j;
}
async function run(action) {
  document
    .querySelectorAll(".modal-operation-error")
    .forEach((x) => x.remove());
  loading(true);
  try {
    await action();
  } catch (e) {
    notice(e.message, true);
    const open = [...document.querySelectorAll("dialog[open]")].at(-1);
    if (open) {
      let error = open.querySelector(":scope > .modal-operation-error");
      if (!error) {
        error = document.createElement("div");
        error.className = "status error modal-operation-error";
        error.setAttribute("role", "alert");
        open.prepend(error);
      }
      error.textContent = e.message;
      error.scrollIntoView({ block: "nearest" });
    }
  } finally {
    loading(false);
  }
}
const download = (name, object, mime = "application/json") => {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify(object, null, 2)], { type: mime }),
  );
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};
async function excelBase64(file) {
  const bytes = new Uint8Array(await file.arrayBuffer());
  let result = "";
  for (let i = 0; i < bytes.length; i += 8192)
    result += String.fromCharCode(...bytes.subarray(i, i + 8192));
  return btoa(result);
}
async function readResultExchange(file) {
  if (file.name.toLowerCase().endsWith(".exam")) {
    const bytes = new Uint8Array(await file.arrayBuffer());
    let result = "";
    for (let i = 0; i < bytes.length; i += 8192)
      result += String.fromCharCode(...bytes.subarray(i, i + 8192));
    return { examFileBase64: btoa(result) };
  }
  if (file.name.toLowerCase().endsWith(".xlsx")) {
    const decoded = await api("/secure/exchange/decode", "POST", {
      kind: "result",
      base64: await excelBase64(file),
    });
    return decoded.envelope;
  }
  return JSON.parse(await file.text());
}
async function downloadSecureExcel(envelope, name, kind = "package") {
  const r = await fetch("/api/secure/exchange.xlsx", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${await officeAccess()}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ kind, envelope }),
  });
  if (!r.ok)
    throw Error((await r.json()).error || "Không tạo được Excel mã hóa");
  const url = URL.createObjectURL(await r.blob());
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
const val = (id) => el(id).value;
const nameOf = (id) => state.subjects.find((s) => s.id === id)?.name || id;
function options(list, label, selected) {
  return list
    .map(
      (x) =>
        `<option value="${html(x.id)}" ${x.id === selected ? "selected" : ""}>${html(label(x))}</option>`,
    )
    .join("");
}
const table = (headers, rows) =>
  `<div class="tablewrap"><table><thead><tr>${headers.map((x) => `<th>${html(x)}</th>`).join("")}</tr></thead><tbody>${rows.join("") || `<tr><td colspan="${headers.length}">Chưa có dữ liệu</td></tr>`}</tbody></table></div>`;
const row = (items) => `<tr>${items.map((v) => `<td>${v}</td>`).join("")}</tr>`;
const byId = (c, id) => c.find((x) => x.id === id);
const newestFirst = (list) =>
  [...list]
    .map((entry, index) => ({ entry, index }))
    .sort(
      (a, b) =>
        String(
          b.entry.createdAt || b.entry.at || b.entry.lockedAt || "",
        ).localeCompare(
          String(a.entry.createdAt || a.entry.at || a.entry.lockedAt || ""),
        ) || b.index - a.index,
    )
    .map((x) => x.entry);
function sortItems(list, id, label = (x) => x.name || x.code || x.title || "") {
  const mode = el(id)?.value || "new";
  if (mode === "old") return newestFirst(list).reverse();
  if (mode === "name")
    return [...list].sort((a, b) =>
      new Intl.Collator("vi", { numeric: true, sensitivity: "base" }).compare(
        String(label(a)),
        String(label(b)),
      ),
    );
  return newestFirst(list);
}

const subjectPaper = (campaign, subjectId) =>
  state.papers.find(
    (p) => p.campaignId === campaign?.id && p.subjectId === subjectId,
  );
const subjectFrozen = (campaign, id) =>
  campaign.rooms?.some(
    (r) =>
      (r.lockedAt || r.exports?.length) &&
      (!roomSubjectId(campaign, r) || roomSubjectId(campaign, r) === id),
  );
const unfinishedSubjectIds = (campaign) =>
  campaign.subjectIds.filter(
    (id) =>
      activeSubjects().some((s) => s.id === id) &&
      subjectPaper(campaign, id)?.status !== "LOCKED" &&
      !subjectFrozen(campaign, id),
  );
const campaignEnded = (c, now = Date.now()) => {
  const sessions = c.subjectExams?.length
    ? c.subjectExams
    : (c.subjectIds || []).map(() => ({
        plannedStart: c.plannedStart,
        durationMinutes: c.durationMinutes,
      }));
  return (
    sessions.length > 0 &&
    sessions.every((x) => {
      const start = Date.parse(x.plannedStart),
        minutes = Number(x.durationMinutes);
      return (
        Number.isFinite(start) &&
        Number.isFinite(minutes) &&
        minutes > 0 &&
        start + minutes * 60000 <= now
      );
    })
  );
};
const activeCampaigns = () => state.campaigns.filter((c) => !campaignEnded(c));
let renderedActiveCampaignIds = "";
const eligiblePaperCampaigns = () =>
  newestFirst(
    activeCampaigns().filter((c) => unfinishedSubjectIds(c).length > 0),
  );
const statusLabel = (s) =>
  ({
    SUBMITTED: "Đã nộp",
    AUTO_SUBMITTED: "Tự nộp",
    ABSENT: "Vắng thi",
    DISQUALIFIED: "Đình chỉ",
  })[s] || s;
const foldEditor = (page) => {
  const fold = document.querySelector(
    `[data-page="${page}"] details.editor-fold`,
  );
  if (fold) fold.open = false;
};

const fmt = (t) =>
  t
    ? new Date(t)
        .toLocaleString("vi-VN", {
          timeZone: "Asia/Ho_Chi_Minh",
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        })
        .replace(/\//g, "-")
    : "—";
function putSelect(id, arr, label, selected) {
  el(id).innerHTML = options(arr, label, selected);
}
function render() {
  renderedActiveCampaignIds = activeCampaigns()
    .map((c) => c.id)
    .join("|");
  const difficulties = [1, 2, 3, 4, 5, 6].map((level) => ({
    label: `Mức ${level}`,
    count: state.questions.filter((q) => Number(q.difficulty) === level).length,
  }));
  const paperGroups = [
    {
      label: "Đang soạn",
      count: state.papers.filter((p) => p.status === "DRAFT").length,
    },
    {
      label: "Đã khóa",
      count: state.papers.filter((p) => p.status === "LOCKED").length,
    },
  ];
  const bars = (items) => {
    const max = Math.max(1, ...items.map((i) => i.count));
    return items.some((i) => i.count)
      ? items
          .map(
            (i) =>
              `<div class="chart-item"><span>${html(i.label)}</span><div class="bar-track" role="meter" aria-label="${html(i.label)}" aria-valuemin="0" aria-valuemax="${max}" aria-valuenow="${i.count}">${bar(((i.count / max) * 100).toFixed(1), 100, "Tiến độ")}</div><strong>${i.count}</strong></div>`,
          )
          .join("")
      : '<div class="chart-empty">Chưa có dữ liệu để hiển thị.</div>';
  };
  el("difficulty-chart").innerHTML = bars(difficulties);
  el("paper-chart").innerHTML = bars(paperGroups);
  el("stats").innerHTML = [
    ["Môn học", state.subjects.length],
    ["Câu hỏi", state.questions.length],
    ["Ma trận đề", state.matrices.filter((m) => !m.archivedAt).length],
    ["Đề thi", state.papers.length],
    ["Kỳ thi", state.campaigns.length],
    ["Phòng", state.campaigns.reduce((n, c) => n + c.rooms.length, 0)],
    ["Phòng đã nhận kết quả", state.imports.length],
  ]
    .map(
      ([name, n]) =>
        `<div class="stat"><strong>${n}</strong><small>${name}</small></div>`,
    )
    .join("");
  el("dash-campaigns").innerHTML = table(
    ["Kỳ thi", "Đề / môn", "Phòng", "Khoảng ngày dự kiến", "Thao tác"],
    newestFirst(state.campaigns)
      .slice(0, 8)
      .map((c) =>
        row([
          html(c.code + " · " + c.name),
          `${state.papers.filter((p) => p.campaignId === c.id).length} / ${c.subjectIds.length}`,
          c.rooms.length,
          html(campaignDateLabel(c)),
          `<button class="btn secondary" data-quick-campaign="${html(c.id)}">Xem kỳ thi</button>`,
        ]),
      ),
  );
  renderDashboardExtras();
  renderResultProgress();
  el("list-subjects").innerHTML = table(
    ["Mã", "Tên môn", "CĐR / Chương", "Số câu", "Ma trận", "Thao tác"],
    sortItems(
      state.subjects.filter(
        (s) =>
          Boolean(s.archivedAt) ===
            (val("subject-archive-filter") === "ARCHIVED") &&
          `${s.code} ${s.name}`
            .toLocaleLowerCase("vi")
            .includes(val("subject-search").trim().toLocaleLowerCase("vi")),
      ),
      "sort-subjects",
      (s) => s.name,
    ).map((s) =>
      row([
        `<strong>${html(s.code)}</strong>`,
        html(s.name),
        `<span class="tag">${s.outcomes.length} CĐR</span>`,
        formattedNumber(
          state.questions.filter((q) => q.subjectId === s.id).length,
        ),
        state.matrices.filter((m) => m.rows.some((r) => r.subjectId === s.id))
          .length,
        `<span class="subject-row-actions"><button class="btn secondary" data-subject-detail="${html(s.id)}">Chi tiết</button>${s.archivedAt ? "" : `<button class="btn secondary" data-subject-edit="${html(s.id)}">Sửa</button><button class="btn secondary" data-subject-archive="${html(s.id)}">Lưu trữ</button>`}</span>`,
      ]),
    ),
  );
  putSelect(
    "question-subject",
    activeSubjects(),
    (s) => `${s.code} · ${s.name}`,
    val("question-subject"),
  );
  const selectedImportSubject = val("question-import-subject");
  el("question-import-subject").innerHTML =
    '<option value="">Tự nhận từ Word / tên file</option>' +
    activeSubjects()
      .map(
        (s) =>
          `<option value="${html(s.code)}" ${s.code === selectedImportSubject ? "selected" : ""}>${html(s.code)} · ${html(s.name)}</option>`,
      )
      .join("");
  renderOutcomes();
  putSelect(
    "qfilter",
    [{ id: "ALL", name: "Tất cả" }, ...activeSubjects()],
    (s) => s.name,
    el("qfilter").value || "ALL",
  );
  drawOutcomeFilter();
  renderMatrixLibrary();
  drawQuestions();
  if (!activeCampaign) {
    const selected = new Set(
      [...el("campaign-subjects").selectedOptions].map((o) => o.value),
    );
    el("campaign-subjects").innerHTML = options(
      activeSubjects(),
      (s) => `${s.code} · ${s.name}`,
    );
    for (const o of el("campaign-subjects").options)
      o.selected = selected.has(o.value);
  }
  const campaignHeaders = [
    "Mã kỳ thi",
    "Tên",
    "Ngày dự kiến",
    "Môn",
    "Đề",
    "Phòng",
    "Trạng thái",
    "Thao tác",
  ];
  const campaignRow = (c, past = false) =>
    row([
      html(c.code),
      html(c.name),
      html(campaignDateLabel(c)),
      (c.subjectIds || [])
        .map(nameOf)
        .map((n) => `<span class="campaign-subject-line">${html(n)}</span>`)
        .join(""),
      `${state.papers.filter((p) => p.campaignId === c.id).length} / ${(c.subjectIds || []).length} đề`,
      c.rooms?.length || 0,
      campaignLifecycleMarkup(c),
      past
        ? `<button class="btn secondary" data-campaign-history="${html(c.id)}">Xem kết quả</button>${state.campaigns.some((x) => x.id === c.id) ? ` <button class="btn secondary" data-campaign-view="${html(c.id)}">Xem lịch thi</button>` : ""}`
        : `<button class="btn secondary" data-campaign-view="${html(c.id)}">Xem lịch thi</button> <button class="btn secondary" data-campaign-edit="${html(c.id)}">Sửa lịch thi</button> ${unfinishedSubjectIds(c).length ? `<button class="btn secondary" data-campaign-compose="${html(c.id)}">Soạn đề thi</button>` : ""}`,
    ]);
  const past = [
    ...state.campaigns.filter((c) => campaignEnded(c)),
    ...(state.archivedCampaigns || []).filter(
      (c) => !state.campaigns.some((x) => x.id === c.id),
    ),
  ];
  el("list-campaigns").innerHTML = table(
    campaignHeaders,
    sortItems(activeCampaigns(), "sort-campaigns", (c) => c.code).map((c) =>
      campaignRow(c),
    ),
  );
  el("past-campaign-count").textContent = `(${past.length})`;
  el("past-campaigns").innerHTML = table(
    campaignHeaders,
    sortItems(past, "sort-campaigns", (c) => c.code).map((c) =>
      campaignRow(c, true),
    ),
  );
  const candidates = eligiblePaperCampaigns();
  // Only unfinished subjects may appear in the composer; the list of saved papers remains visible separately.
  if (
    activePaper &&
    byId(state.papers, activePaper)?.status === "DRAFT" &&
    !activeCampaigns().some(
      (c) => c.id === byId(state.papers, activePaper)?.campaignId,
    )
  ) {
    activePaper = null;
    paperMatrixOverride = false;
    paperChosen.clear();
    suggested = [];
  }
  if (
    val("paper-campaign") &&
    state.campaigns.some(
      (c) => c.id === val("paper-campaign") && campaignEnded(c),
    ) &&
    byId(state.papers, activePaper)?.status !== "LOCKED"
  ) {
    paperChosen.clear();
    suggested = [];
    paperTitleTouched = false;
    el("form-paper").elements.title.value = "";
    el("paper-template").value = "";
  }
  const selectedPaperCampaign =
    activePaper && byId(state.papers, activePaper)
      ? byId(state.papers, activePaper)?.campaignId
      : val("paper-campaign");
  putSelect(
    "paper-campaign",
    candidates,
    (c) => `${c.code} · ${c.name}`,
    candidates.some((c) => c.id === selectedPaperCampaign)
      ? selectedPaperCampaign
      : candidates[0]?.id,
  );
  const locked = byId(state.papers, activePaper);
  if (locked?.status === "LOCKED") {
    if (candidates.some((c) => c.id === locked.campaignId))
      el("paper-campaign").value = locked.campaignId;
    else {
      const c = byId(state.campaigns, locked.campaignId);
      if (c) {
        el("paper-campaign").insertAdjacentHTML(
          "beforeend",
          `<option value="${html(c.id)}">${html(c.code)} · ${html(c.name)} (chỉ xem đề đã khóa)</option>`,
        );
        el("paper-campaign").value = c.id;
      }
    }
  } else if (!candidates.length)
    el("paper-campaign").innerHTML =
      '<option value="">Các môn đã có đề khóa — tạo kỳ thi mới để soạn tiếp</option>';
  renderPaperSubjectChoices(locked?.subjectId || null);
  const defaultPaper = subjectPaper(
    byId(state.campaigns, val("paper-campaign")),
    val("paper-subject"),
  );
  if (!activePaper && defaultPaper?.status === "DRAFT") {
    activePaper = defaultPaper.id;
    paperMatrixOverride = false;
    paperChosen = new Set(defaultPaper.selectedIds);
    suggested = [...defaultPaper.selectedIds];
    el("form-paper").elements.title.value = defaultPaper.title;
  }
  const canCompose =
    Boolean(val("paper-campaign") && val("paper-subject")) &&
    locked?.status !== "LOCKED";
  for (const id of ["save-paper", "preview"]) el(id).disabled = !canCompose;
  el("finalize-paper").disabled = !canCompose;
  putSelect(
    "room-campaign",
    newestFirst(activeCampaigns()),
    (c) => `${c.code} · ${c.name}`,
    val("room-campaign"),
  );
  renderPinStudentOptions();
  renderRoomSubjects();
  putSelect(
    "result-campaign",
    newestFirst([
      ...state.campaigns,
      ...(state.archivedCampaigns || []).filter(
        (c) => !state.campaigns.some((x) => x.id === c.id),
      ),
    ]),
    (c) => `${c.code} · ${c.name}`,
    val("result-campaign"),
  );
  syncResultSubjects();
  renderCampaignSubjectChoices();
  renderMatrixSelect();
  drawPapers();
  drawRoom();
  drawExport();
  drawManual();
  const composer = document.querySelector(
    "[data-page=papers] details.editor-fold",
  );
  if (!val("paper-campaign") || !val("paper-subject")) composer.open = false;
  const rooms = document.querySelector("[data-page=rooms] details.editor-fold");
  if (!activeCampaigns().length) rooms.open = false;
  const c = byId(state.campaigns, val("room-campaign"));
  for (const fold of document.querySelectorAll(
    "[data-page=rooms] details.editor-fold > details",
  )) {
    const heading = fold.querySelector("summary")?.textContent || "";
    if (heading.includes("Danh sách sinh viên"))
      fold.open = !c?.students?.length;
    if (heading.includes("Phân giám thị")) fold.open = !c?.proctors?.length;
  }
}
document.querySelectorAll("[data-sort-control]").forEach((control) =>
  control.addEventListener("change", () => {
    if (control.id === "sort-questions") {
      questionPage = 0;
      drawQuestions();
    } else if (control.id === "sort-papers") drawPapers();
    else if (control.id === "sort-matrices") renderMatrixLibrary();
    else if (control.id === "sort-rooms") drawRoom();
    else if (control.id === "sort-export") drawExport();
    else render();
  }),
);
function renderOutcomes() {
  const subject = byId(state.subjects, val("question-subject"));
  el("question-outcome").innerHTML = (subject?.outcomes || [])
    .map(
      (o) =>
        `<option value="${html(o.code)}">${html(o.code)} · ${html(o.title)}</option>`,
    )
    .join("");
}
const collator = new Intl.Collator("vi", {
  numeric: true,
  sensitivity: "base",
});
function drawQuestions() {
  const q = val("qsearch").toLocaleLowerCase("vi"),
    filter = val("qfilter"),
    outcome = val("qoutcome-filter"),
    difficulty = val("qdifficulty-filter");
  const items = sortItems(
    state.questions.filter(
      (x) =>
        activeQuestion(x) === (val("question-archive-filter") !== "ARCHIVED") &&
        (filter === "ALL" || x.subjectId === filter) &&
        (outcome === "ALL" || x.outcomeCode === outcome) &&
        (difficulty === "ALL" || String(x.difficulty) === difficulty) &&
        `${x.stem} ${x.outcomeCode}`.toLocaleLowerCase("vi").includes(q),
    ),
    "sort-questions",
    (x) => x.stem,
  );
  const pageCount = Math.max(1, Math.ceil(items.length / questionPageSize));
  questionPage = Math.max(0, Math.min(questionPage, pageCount - 1));
  const start = questionPage * questionPageSize,
    end = Math.min(start + questionPageSize, items.length);
  el("list-questions").innerHTML = table(
    ["Câu hỏi", "Thao tác"],
    items
      .slice(start, end)
      .map((x) =>
        row([
          `<span class="question-stem-preview">${html(x.stem)}</span>${questionMediaMarkup(x.attachments)}<div class="question-row-meta">${html(nameOf(x.subjectId))} · ${html(x.outcomeCode)} · Mức ${x.difficulty}</div>`,
          `<div class="question-row-actions"><button class="btn secondary" data-question-view="${html(x.id)}">Xem</button>${activeQuestion(x) ? `<button class="btn secondary" data-question-edit="${html(x.id)}">Sửa</button><button class="btn secondary" data-question-archive="${html(x.id)}">Lưu trữ</button><button class="btn secondary danger" data-question-delete="${html(x.id)}">Xóa</button>` : ""}</div>`,
        ]),
      ),
  );
  el("question-page-info").textContent = items.length
    ? `${start + 1}–${end} / ${items.length} câu · Trang ${questionPage + 1}/${pageCount}`
    : "0 câu";
  el("question-prev").disabled = questionPage === 0;
  el("question-next").disabled = questionPage >= pageCount - 1;
  mainBankTree.update(bankIndex(), {
    subjectId: filter,
    outcomeCode: outcome,
    difficulty,
  });
}
const matrixFormat = (rows) =>
  rows
    .map((r) =>
      [
        state.subjects.find((s) => s.id === r.subjectId)?.code || r.subjectId,
        r.outcomeCode,
        r.difficulty,
        r.count,
      ].join(","),
    )
    .join("\n");
function renderMatrixOutcome() {
  const subject = byId(state.subjects, val("matrix-subject"));
  el("matrix-outcome").innerHTML = (subject?.outcomes || [])
    .map(
      (o) =>
        `<option value="${html(o.code)}">${html(o.code)} · ${html(o.title)}</option>`,
    )
    .join("");
  const selected = val("matrix-barem");
  const applicable = state.matrices.filter(
    (m) =>
      !m.archivedAt &&
      m.rows.length &&
      m.rows.every((r) => r.subjectId === subject?.id),
  );
  el("matrix-barem").innerHTML =
    '<option value="">Chọn barem / mẫu ma trận của môn</option>' +
    options(
      applicable,
      (m) =>
        `${m.code} · ${m.name} (${m.rows.reduce((n, r) => n + r.count, 0)} câu)`,
    );
  el("matrix-barem").value = applicable.some((m) => m.id === selected)
    ? selected
    : "";
}
function matrixAvailability(row) {
  return activeQuestions().filter(
    (q) =>
      q.subjectId === row.subjectId &&
      q.outcomeCode === row.outcomeCode &&
      Number(q.difficulty) === Number(row.difficulty),
  ).length;
}
function renderMatrixLibrary() {
  putSelect(
    "matrix-subject",
    activeSubjects(),
    (s) => `${s.code} · ${s.name}`,
    val("matrix-subject"),
  );
  renderMatrixOutcome();
  const keyword = val("matrix-search").toLocaleLowerCase("vi"),
    filter = val("matrix-filter"),
    subjectFilter = val("matrix-subject-filter");
  putSelect(
    "matrix-subject-filter",
    [{ id: "ALL", name: "Tất cả môn" }, ...activeSubjects()],
    (x) => (x.id === "ALL" ? x.name : `${x.code} · ${x.name}`),
    subjectFilter || "ALL",
  );
  const items = state.matrices
    .filter(
      (m) =>
        `${m.code} ${m.name}`.toLocaleLowerCase("vi").includes(keyword) &&
        (filter === "ALL" ||
          (filter === "ARCHIVED" ? !!m.archivedAt : !m.archivedAt)) &&
        (subjectFilter === "ALL" ||
          m.rows.some((r) => r.subjectId === subjectFilter)),
    )
    .sort((a, b) => collator.compare(a.code, b.code));
  el("matrix-library-count").textContent = `${items.length} ma trận`;
  el("list-matrices").innerHTML =
    sortItems(items, "sort-matrices", (m) => m.code)
      .map(
        (m) =>
          `<div class="matrix-card"><div class="matrix-card-header"><div><strong>${html(m.code)} · ${html(m.name)}</strong><div class="matrix-card-meta">${m.rows.reduce((n, r) => n + r.count, 0)} câu · ${m.rows.length} ô · ${m.archivedAt ? "Đã lưu trữ" : "Đang sử dụng"}</div></div><div class="actions"><button class="btn secondary" data-matrix-view="${html(m.id)}">Xem</button>${m.archivedAt ? "" : `<button class="btn secondary" data-matrix-edit="${html(m.id)}">Sửa</button><button class="btn secondary" data-matrix-apply="${html(m.id)}">Áp dụng</button><button class="btn secondary" data-matrix-archive="${html(m.id)}">Lưu trữ</button>`}</div></div><div class="matrix-card-body" id="matrix-detail-${html(m.id)}" hidden>${matrixRowsDisplay(m.rows)}</div></div>`,
      )
      .join("") || '<div class="chart-empty">Chưa có ma trận đề.</div>';
  renderMatrixEditor();
}
function drawPapers() {
  const q = val("paper-search").trim().toLocaleLowerCase("vi"),
    status = val("paper-status");
  const activeIds = new Set(activeCampaigns().map((c) => c.id));
  const campaigns = new Map(
    [...(state.archivedCampaigns || []), ...state.campaigns].map((c) => [
      c.id,
      c,
    ]),
  );
  const available = [
    ...state.papers.filter(
      (p) => p.status === "LOCKED" || activeIds.has(p.campaignId),
    ),
    ...(state.archivedPapers || []).filter(
      (p) => !state.papers.some((x) => x.id === p.id),
    ),
  ];
  const campaignLabel = (id) => {
    const c = campaigns.get(id);
    return c
      ? [c.code, c.name].filter(Boolean).join(" · ")
      : id || "Không rõ kỳ thi";
  };
  const collator = new Intl.Collator("vi", {
    numeric: true,
    sensitivity: "base",
  });
  const campaignOptions = [
    ...new Set(available.map((p) => p.campaignId).filter(Boolean)),
  ]
    .sort(
      (a, b) =>
        collator.compare(campaignLabel(a), campaignLabel(b)) ||
        String(a).localeCompare(String(b)),
    )
    .map((id) => ({ id }));
  const picker = el("paper-list-campaign"),
    previous = picker.value;
  picker.innerHTML =
    '<option value="">Tất cả kỳ thi</option>' +
    options(campaignOptions, (c) => campaignLabel(c.id), previous);
  picker.value = campaignOptions.some((c) => c.id === previous) ? previous : "";
  const campaignId = picker.value;
  const filtered = available.filter(
    (p) =>
      (!campaignId || p.campaignId === campaignId) &&
      (status === "ALL" ||
        p.status === status ||
        (status === "PAST" &&
          !activeIds.has(p.campaignId) &&
          state.campaigns.some((c) => c.id === p.campaignId)) ||
        (status === "ARCHIVED" &&
          !state.campaigns.some((c) => c.id === p.campaignId))) &&
      `${p.title} ${campaignLabel(p.campaignId)}`
        .toLocaleLowerCase("vi")
        .includes(q),
  );
  const papers =
    val("sort-papers") === "campaign"
      ? [...filtered].sort(
          (a, b) =>
            collator.compare(
              campaignLabel(a.campaignId),
              campaignLabel(b.campaignId),
            ) ||
            String(a.campaignId || "").localeCompare(
              String(b.campaignId || ""),
            ) ||
            collator.compare(a.title || "", b.title || "") ||
            String(a.id).localeCompare(String(b.id)),
        )
      : sortItems(filtered, "sort-papers", (p) => p.title);
  el("list-papers").innerHTML = table(
    ["Đề thi", "Kỳ thi", "Môn", "Trạng thái", "Số câu", "Thao tác"],
    papers.map((p) =>
      row([
        html(p.title),
        html(campaignLabel(p.campaignId)),
        html(p.subjectId ? nameOf(p.subjectId) : "Đề tổng hợp cũ"),
        `<span class="tag">${!activeIds.has(p.campaignId) ? (state.campaigns.some((c) => c.id === p.campaignId) ? "Đã qua lịch thi" : "Đã lưu trữ") : p.status}</span>`,
        p.questionCount ?? p.selectedIds.length,
        p.archivedSnapshot
          ? `<button class="btn secondary" data-progress-campaign="${html(p.campaignId)}" data-progress-subject="${html(p.subjectId)}">Xem kết quả</button>`
          : `<button class="btn secondary" data-paper="${p.id}">Xem / chỉnh</button> <button class="btn secondary" data-paper-word="${p.id}">Tải đề Word</button> ${p.status === "DRAFT" ? `<button class="btn" data-lock="${p.id}">Khóa đề</button>` : ""}`,
      ]),
    ),
  );
}
function roomSubjectId(c, r) {
  return (
    r.subjectId ||
    state.papers.find((p) => p.id === r.paperId && p.campaignId === c.id)
      ?.subjectId ||
    state.papers.find(
      (p) => p.id === r.exports?.[0]?.paperId && p.campaignId === c.id,
    )?.subjectId ||
    (c.subjectIds.length === 1 ? c.subjectIds[0] : null)
  );
}
function sittingLabel(c, id) {
  const session = c.subjectExams?.find((x) => x.subjectId === id);
  return `${nameOf(id)} · ${session?.plannedStart ? fmt(session.plannedStart) : "Chưa có ngày/giờ"} · ${session?.durationMinutes || c.durationMinutes} phút`;
}
function renderRoomSubjects(preferred = val("room-subject")) {
  const c = byId(state.campaigns, val("room-campaign")),
    picker = el("room-subject");
  const assigned = new Set((c?.rooms || []).map((r) => roomSubjectId(c, r)));
  const available = (c?.subjectExams || []).filter(
    (session) =>
      !assigned.has(session.subjectId) &&
      (!state.subjects ||
        activeSubjects().some((s) => s.id === session.subjectId)),
  );
  picker.innerHTML =
    available
      .map(
        (session) =>
          `<option value="${html(session.subjectId)}">${html(sittingLabel(c, session.subjectId))}</option>`,
      )
      .join("") ||
    `<option value="">${c ? "Tất cả môn đã được phân phòng hoặc chưa có lịch môn" : "Chưa có kỳ thi"}</option>`;
  if (available.some((session) => session.subjectId === preferred))
    picker.value = preferred;
  picker.disabled = !available.length;
  el("auto-rooms").disabled = !available.length;
  const frozen = Boolean(
    c && (c.exportedAt || c.rooms.some((r) => r.lockedAt || r.exports?.length)),
  );
  for (const id of [
    "students-file",
    "proctors-file",
    "load-csv",
    "load-proctors",
  ]) {
    const control = el(id);
    control.disabled = !c || frozen;
    if (frozen && control.type === "file") control.value = "";
  }
  const rosterNote = el("roster-output");
  if (rosterNote) {
    rosterNote.textContent = c
      ? `Danh sách chung: ${c.students?.length || 0} sinh viên · ${c.proctors?.length || 0} giám thị.${frozen ? " Đang dùng danh sách đã lưu (chỉ đọc). Có thể phân phòng các môn tiếp theo mà không nhập lại Excel." : ""}`
      : "";
    rosterNote.classList.toggle("status", Boolean(c));
  }
}
// Keep section state through refresh, sorting and changing the selected campaign.
const roomFoldState = new Map();
function rememberRoomFolds(container) {
  for (const fold of container.querySelectorAll("details[data-room-fold]"))
    roomFoldState.set(fold.dataset.roomFold, fold.open);
}
function roomFoldAttributes(...parts) {
  const key = JSON.stringify(parts);
  return `data-room-fold="${html(key)}" ${roomFoldState.get(key) === false ? "" : "open"}`;
}
function papersForRoom(c, r = null) {
  const subject = r && roomSubjectId(c, r);
  return state.papers.filter(
    (p) => p.campaignId === c.id && (!subject || p.subjectId === subject),
  );
}
function canExportCampaignRoom(c, r) {
  if (r.exports?.length) return true;
  if (!r.students?.length || r.proctorCodes?.length !== 2) return false;
  const candidates = papersForRoom(c, r);
  const p = r.paperId
    ? candidates.find((paper) => paper.id === r.paperId)
    : candidates.filter((paper) => !paper.legacyMultiSubject).length === 1
      ? candidates.find((paper) => !paper.legacyMultiSubject)
      : null;
  return Boolean(
    p &&
    p.status === "LOCKED" &&
    !p.legacyMultiSubject &&
    roomSubjectId(c, r) &&
    new Set(p.matrix.map((row) => row.subjectId)).size === 1 &&
    c.subjectExams?.some(
      (session) =>
        session.subjectId === p.subjectId &&
        (c.subjectIds.length === 1 || session.plannedStart),
    ),
  );
}
function paperPicker(c, r, place) {
  const papers = papersForRoom(c, r),
    assigned = r.paperId || (papers.length === 1 ? papers[0].id : "");
  if (r.exports?.length)
    return `<p class="room-paper-caption">Đã xuất gói · ${html(papers.find((p) => p.id === assigned)?.title || "Đề đã xuất")}</p>`;
  if ((r.lockedAt || r.paperId) && assigned)
    return `<p class="room-paper-caption">Đề đã gán: <strong>${html(papers.find((p) => p.id === assigned)?.title || "Không tìm thấy đề")}</strong></p>`;
  const id = `paper-${place}-${r.id}`,
    empty = !assigned;
  return `<div class="room-paper-picker" data-paper-editor><button type="button" class="btn secondary" data-room-paper-save="${html(c.id)}:${html(r.id)}" ${!papers.length ? "disabled" : ""}>Lưu đề cho phòng</button><select id="${html(id)}" data-paper-choice><option value="">${papers.length ? "-- Chọn đề của môn --" : "Chưa có đề riêng cho môn này"}</option>${papers.map((p) => `<option value="${html(p.id)}" ${assigned === p.id ? "selected" : ""}>${html(p.title + " (" + (p.status === "LOCKED" ? "Đã khóa" : "Nháp") + ")")}</option>`).join("")}</select>${empty ? '<small class="room-warning">Môn này chưa có đề được gán.</small>' : ""}</div>`;
}
function drawRoom() {
  const c = byId(state.campaigns, val("room-campaign")),
    container = el("list-rooms");
  rememberRoomFolds(container);
  if (!c) {
    container.innerHTML = "Chưa có kỳ thi";
    return;
  }
  const subjects = c.subjectIds.filter((sid) =>
    c.rooms.some((r) => roomSubjectId(c, r) === sid),
  );
  const mode = val("sort-rooms"),
    first = (sid) => c.rooms.findIndex((r) => roomSubjectId(c, r) === sid),
    start = (sid) =>
      Date.parse(
        c.subjectExams?.find((x) => x.subjectId === sid)?.plannedStart || "",
      );
  subjects.sort((a, b) => {
    if (mode === "date-asc" || mode === "date-desc") {
      const x = start(a),
        y = start(b);
      if (!Number.isFinite(x) || !Number.isFinite(y))
        return (
          Number(!Number.isFinite(x)) - Number(!Number.isFinite(y)) ||
          collator.compare(nameOf(a), nameOf(b))
        );
      return (
        (mode === "date-desc" ? -1 : 1) * (x - y) ||
        collator.compare(nameOf(a), nameOf(b))
      );
    }
    return mode === "name"
      ? collator.compare(nameOf(a), nameOf(b))
      : mode === "old"
        ? first(a) - first(b)
        : first(b) - first(a);
  });
  container.innerHTML =
    subjects
      .map((subjectId) => {
        const rooms = c.rooms
            .filter((r) => roomSubjectId(c, r) === subjectId)
            .sort((a, b) => collator.compare(a.code, b.code)),
          total = rooms.length;
        const unlocked = rooms.filter(
          (r) => !r.lockedAt && !r.exports?.length,
        ).length;
        if (!total) return "";
        return `<details class="room-session-group assigned-room-fold" ${roomFoldAttributes("assigned", c.id, subjectId)}><summary><span class="room-fold-title">${html(sittingLabel(c, subjectId))}</span><span class="tag">${total} phòng</span><span class="tag">${total - unlocked}/${total} đã khóa</span></summary><div class="room-session-header"><button type="button" class="btn secondary" data-reset-subject-rooms="${html(c.id)}:${html(subjectId)}" ${unlocked === total ? "" : "disabled"}>Hủy phân phòng</button><button type="button" class="btn" data-lock-subject-rooms="${html(c.id)}:${html(subjectId)}" ${unlocked ? "" : "disabled"}>${unlocked ? `Khóa phân công nhanh (${unlocked})` : "Đã khóa phân công"}</button></div><div class="room-card-grid">${rooms.map((r) => `<article class="room-card"><div class="room-card-head"><span class="tag">${html(r.code)}</span><span class="tag">${r.exports?.length ? "Đã xuất gói" : r.lockedAt ? "Đã khóa phân công" : "Đang phân phòng"}</span></div><h3>${html(r.physicalCode)}</h3>${paperPicker(c, r, "room")}<div class="room-card-stats"><span><strong>${r.students.length}</strong> sinh viên</span><span><strong>${r.proctorCodes.length}</strong> giám thị</span></div><div class="room-card-proctors">${r.proctorCodes.map((code) => `<span class="proctor-chip" draggable="${!r.lockedAt && !r.exports?.length}" data-proctor-code="${html(code)}" data-proctor-room="${html(r.id)}" data-proctor-campaign="${html(c.id)}" data-proctor-subject="${html(subjectId)}">${html(code)} · ${html(c.proctors.find((p) => p.code === code)?.name || code)}</span>`).join("")}</div><button type="button" class="btn secondary" data-room-detail="${html(c.id)}:${html(r.id)}">${r.lockedAt || r.exports?.length ? "Xem" : "Xem / hiệu chỉnh"}</button></article>`).join("") || '<p class="field-note">Chưa phân phòng cho môn này.</p>'}</div></details>`;
      })
      .join("") +
      (c.rooms.some((r) => !roomSubjectId(c, r))
        ? '<p class="room-warning">Có phòng cũ chưa xác định môn. Hãy mở phòng và gán đề để xác định môn trước khi xuất.</p>'
        : "") ||
    '<p class="field-note">Chưa có phòng đã phân trong kỳ thi này.</p>';
}
function packageTiming(session, now = Date.now()) {
  const start = Date.parse(session?.plannedStart || ""),
    end =
      Date.parse(session?.plannedEnd || "") ||
      start + Number(session?.durationMinutes) * 60000;
  if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start)
    return { label: "Chưa có lịch", rank: -1, start: null, end: null };
  return {
    label:
      now < start ? "Chưa diễn ra" : now < end ? "Đang diễn ra" : "Đã diễn ra",
    rank: now < start ? 0 : now < end ? 1 : 2,
    start,
    end,
  };
}
const lifecycleLabels = [
  "Chưa có đề",
  "Đang soạn đề",
  "Đề đã khóa",
  "Đang Phân Phòng",
  "Đã phân phòng",
  "Đã xuất gói thi",
  "Đã nhận kết quả",
];
function roomReceived(c, r) {
  return (
    (r.exports || []).some((e) => e.importedAt) ||
    (state.imports || []).some(
      (i) => i.campaignId === c.id && i.roomId === r.id,
    )
  );
}
function roomLifecycle(c, r) {
  return roomReceived(c, r) ? 6 : r.exports?.length ? 5 : r.lockedAt ? 4 : 3;
}
function subjectLifecycle(c, sid) {
  const imports = (state.imports || []).filter(
      (i) => i.campaignId === c.id && i.subjectId === sid,
    ),
    rooms = (c.rooms || []).filter((r) => roomSubjectId(c, r) === sid);
  if (
    !rooms.length &&
    imports.length &&
    !state.campaigns.some((x) => x.id === c.id)
  )
    return {
      rank: 6,
      total: new Set(imports.map((i) => i.roomId)).size,
      received: new Set(imports.map((i) => i.roomId)).size,
      exported: new Set(imports.map((i) => i.roomId)).size,
    };
  const paper = state.papers.find(
      (p) => p.campaignId === c.id && p.subjectId === sid,
    ),
    received = rooms.filter((r) => roomReceived(c, r)).length,
    exported = rooms.filter(
      (r) => r.exports?.length || roomReceived(c, r),
    ).length;
  const rank = rooms.length
    ? Math.min(...rooms.map((r) => roomLifecycle(c, r)))
    : paper?.status === "LOCKED"
      ? 2
      : paper
        ? 1
        : 0;
  return { rank, total: rooms.length, received, exported };
}
function lifecycleMarkup(c, sid) {
  const p = subjectLifecycle(c, sid);
  return `<span class="tag">${html(lifecycleLabels[p.rank])}</span>${p.total ? `<small>${p.exported}/${p.total} xuất · ${p.received}/${p.total} nhận</small>` : ""}`;
}
function campaignLifecycleMarkup(c) {
  const subjects = c.subjectIds || [];
  if (!subjects.length) return html(lifecycleLabels[0]);
  return subjects
    .map(
      (sid) =>
        `<div class="campaign-subject-line">${html(nameOf(sid))}: ${lifecycleMarkup(c, sid)}</div>`,
    )
    .join("");
}
const handoffFolds = new Map();
let renderedHandoffActiveIds = "";
let campaignZipBusy = false;
let campaignPinsZipBusy = false;
let campaignReceiptsZipBusy = false;
const campaignPinsZipBtn = () =>
  document.querySelector("[data-export-campaign-pins]");
function drawExport() {
  const keyword = (el("handoff-search")?.value || "")
      .trim()
      .toLocaleLowerCase("vi"),
    container = el("export-rooms"),
    sort = el("sort-export")?.value || "campaign";
  const currentCampaigns = activeCampaigns();
  renderedHandoffActiveIds = currentCampaigns.map(c => c.id).join("|");
  const activeIds = new Set(currentCampaigns.map(c => c.id));
  const zipCampaign = el("handoff-campaign-zip"),
    previousCampaign = zipCampaign?.value,
    zipCampaigns = currentCampaigns.filter((c) => c.rooms.length > 0);
  if (zipCampaign) {
    zipCampaign.innerHTML =
      zipCampaigns
        .map(
          (c) =>
            `<option value="${html(c.id)}">${html(c.code)} · ${html(c.name)}</option>`,
        )
        .join("") || '<option value="">Không có kỳ thi hiện tại có gói thi</option>';
    if (zipCampaigns.some((c) => c.id === previousCampaign))
      zipCampaign.value = previousCampaign;
    zipCampaign.disabled = !zipCampaigns.length;
    el("export-campaign-zip").disabled =
      campaignZipBusy || !zipCampaigns.length;
    const pinsBtn = campaignPinsZipBtn();
    if (pinsBtn)
      pinsBtn.disabled = campaignPinsZipBusy || !zipCampaigns.length;
    el("export-campaign-key").disabled = !zipCampaigns.length;
  }
  const receiptSelect = el("receipt-campaign");
  if (receiptSelect) {
    const previousReceiptCampaign = receiptSelect.value;
    const receiptCampaigns = currentCampaigns.map((campaign) => ({
      campaign,
      count: (state.imports || []).filter((item) => item.campaignId === campaign.id && item.hasReceipt).length,
    })).filter((item) => item.count > 0).sort((a, b) => String(a.campaign.code || "").localeCompare(String(b.campaign.code || ""), "vi", { numeric: true }));
    receiptSelect.innerHTML = receiptCampaigns.map(({ campaign, count }) => `<option value="${html(campaign.id)}">${html(campaign.code)} · ${html(campaign.name)} (${count} biên nhận)</option>`).join("") || '<option value="">Chưa có biên nhận kỳ thi hiện tại</option>';
    if (receiptCampaigns.some(({ campaign }) => campaign.id === previousReceiptCampaign)) receiptSelect.value = previousReceiptCampaign;
    receiptSelect.disabled = !receiptCampaigns.length;
    const receiptButton = el("export-campaign-receipts-zip");
    if (receiptButton) receiptButton.disabled = campaignReceiptsZipBusy || !receiptCampaigns.length;
  }
  // Keep historical handoff records and receipt recovery available outside the dropdowns.
  const listedCampaigns = [
    ...state.campaigns,
    ...(state.archivedCampaigns || []).filter(c => !state.campaigns.some(x => x.id === c.id)),
  ];
  const items = listedCampaigns
    .flatMap((c) =>
      (c.rooms || []).map((r) => {
        const sid = roomSubjectId(c, r) || c.papers?.find(p => p.id === r.paperId || p.id === r.exports?.[0]?.paperId)?.subjectId,
          session =
            c.subjectExams?.find((x) => x.subjectId === sid) ||
            (c.subjectIds.length === 1 ? c : null),
          timing = packageTiming(session);
        return {
          c,
          r,
          sid,
          session,
          timing,
          received:
            (r.exports || []).some((e) => e.importedAt) ||
            state.imports?.some(
              (i) => i.campaignId === c.id && i.roomId === r.id,
            ),
        };
      }),
    )
    .filter(({ c, r, sid }) =>
      [c.code, c.name, nameOf(sid), r.code, r.physicalCode]
        .join(" ")
        .toLocaleLowerCase("vi")
        .includes(keyword),
    );
  const cmp = (x, y) =>
      String(x ?? "").localeCompare(String(y ?? ""), "vi", {
        numeric: true,
        sensitivity: "base",
      }),
    stable = (a, b) =>
      cmp(a.c.code, b.c.code) ||
      cmp(nameOf(a.sid), nameOf(b.sid)) ||
      cmp(a.r.code, b.r.code) ||
      cmp(a.r.id, b.r.id);
  const keys = {
    campaign: stable,
    subject: (a, b) => cmp(nameOf(a.sid), nameOf(b.sid)),
    room: (a, b) =>
      cmp(a.r.code, b.r.code) || cmp(a.r.physicalCode, b.r.physicalCode),
    time: (a, b) => (a.timing.start ?? Infinity) - (b.timing.start ?? Infinity),
    status: (a, b) => roomLifecycle(a.c, a.r) - roomLifecycle(b.c, b.r),
    export: (a, b) =>
      Number(!!a.r.exports?.length) - Number(!!b.r.exports?.length),
    result: (a, b) => Number(!!a.received) - Number(!!b.received),
  };
  const descending = el("sort-export-direction")?.value === "desc";
  items.sort(
    (a, b) =>
      (descending ? -1 : 1) * (keys[sort] || stable)(a, b) || stable(a, b),
  );
  const headers = [
    "Kỳ thi",
    "Môn thi",
    "Phòng thi",
    "Thời gian thi",
    "Tình trạng thi",
    "Xuất gói thi",
    "Xuất PIN thi",
    "Nhập kết quả",
  ];
  const grouped = new Map();
  for (const item of items) {
    const key = item.c.id;
    if (!grouped.has(key)) grouped.set(key, []);
    grouped.get(key).push(item);
  }
  const sortedGroups = [...grouped.entries()];
  container.innerHTML = table(
    headers,
    sortedGroups.flatMap(([key, group]) => {
      const campaign = group[0].c;
      const past = !activeIds.has(key);
      const open = handoffFolds.get(key) !== false;
      const receiptCount = (state.imports || []).filter(i => i.campaignId === key && i.hasReceipt).length;
      const subjectCount = new Set(group.map(item => item.sid).filter(Boolean)).size;
      const receivedCount = group.filter(item => item.received).length;
      const head = `<button type="button" class="group-toggle" data-handoff-fold="${html(key)}" aria-expanded="${open}">${open ? "▾" : "▸"} ${html(campaign.code)}<small>${html(campaign.name)} · ${subjectCount} môn · ${group.length} phòng</small></button><small>${receivedCount}/${group.length} phòng đã nhận</small>${past ? '<span class="tag">Trong quá khứ</span>' : ""}${receiptCount ? `<button type="button" class="btn secondary" data-handoff-receipts-zip="${html(key)}" ${campaignReceiptsZipBusy ? "disabled" : ""}>Tải ZIP biên nhận (${receiptCount})</button>` : ""}`;
      if (!open) return [`<tr class="handoff-group-row"><td colspan="8">${head}</td></tr>`];
      return group.map(({ c, r, sid, session, timing, received }, index) => {
        const cells = [
            html(nameOf(sid) || "Chưa gán môn"),
            `<strong>${html(r.code)} · ${html(r.physicalCode)}</strong><small>${(r.students || []).length} sinh viên</small>`,
            timing.start == null
              ? "Chưa có lịch"
              : `${html(fmt(new Date(timing.start).toISOString()))}<small>→ ${html(fmt(new Date(timing.end).toISOString()))} · ${html(session.durationMinutes)} phút</small>`,
            `<span class="tag package-time-status" data-planned-start="${timing.start ?? ""}" data-planned-end="${timing.end ?? ""}">${html(lifecycleLabels[roomLifecycle(c, r)])}</span>`,
            !activeIds.has(c.id) || timing.rank === 2
              ? "—"
              : `${paperPicker(c, r, "export")}<button class="btn" data-export="${html(c.id)}:${html(r.id)}" ${!r.exports?.length && !papersForRoom(c, r).length ? "disabled" : ""}>${r.exports?.length ? "Xuất lại gói thi" : "Xuất gói thi"}</button>`,
            !activeIds.has(c.id) || timing.rank === 2
              ? "—"
              : `<button class="btn secondary" data-export-pins="${html(c.id)}:${html(r.id)}" ${!(r.students || []).length ? "disabled" : ""}>Xuất PIN (Excel)</button>`,
            `<span class="tag ${received ? "result-received" : ""}">${received ? "Đã nhận" : "Chưa nhận"}</span>${(
              state.imports || []
            )
              .filter((i) => i.campaignId === c.id && i.roomId === r.id)
              .map(
                (i) =>
                  `<button type="button" class="btn secondary" data-result-receipt="${html(i.id)}" ${i.hasReceipt ? "" : 'data-recover-receipt="true"'}>Xuất lại biên nhận</button>`,
              )
              .join(
                "",
              )}${received && !(state.imports || []).some((i) => i.campaignId === c.id && i.roomId === r.id) ? "<small>Không tìm thấy hồ sơ kết quả để xuất biên nhận</small>" : ""}`,

        ];
        return `<tr>${index === 0 ? `<td rowspan="${group.length}" class="handoff-campaign-cell">${head}</td>` : ""}${cells.map(cell => `<td>${cell}</td>`).join("")}</tr>`;
      });
    }),
  );
}
document.addEventListener("click", (e) => {
  const button = e.target.closest("[data-lock-subject-rooms]");
  if (!button || button.disabled) return;
  button.disabled = true;
  void run(async () => {
    try {
      const [cid, sid] = button.dataset.lockSubjectRooms.split(":");
      const c = byId(state.campaigns, cid);
      if (!c) return;
      const rooms = c.rooms.filter(
        (r) => roomSubjectId(c, r) === sid && !r.lockedAt && !r.exports?.length,
      );
      if (!rooms.length) return;
      const content =
        detailLine("Kỳ thi", c.code + " · " + c.name) +
        detailLine("Môn thi", nameOf(sid)) +
        detailLine("Số phòng sẽ khóa", rooms.length) +
        table(
          ["Phòng thi", "Phòng máy", "Sinh viên", "Giám thị"],
          rooms.map((r) =>
            row([
              html(r.code),
              html(r.physicalCode),
              r.students.length,
              r.proctorCodes.length,
            ]),
          ),
        ) +
        '<p class="confirm-warning">Chỉ khóa các phân công đã lưu. Sau khi khóa không thể sửa phòng, sinh viên hoặc giám thị. Nếu một phòng chưa đủ điều kiện, không khóa bất kỳ phòng nào.</p>';
      if (
        !(await confirmHandoff(
          "Xác nhận khóa nhanh phân công",
          content,
          "Khóa phân công",
        ))
      )
        return;
      const result = await api(
        `/campaigns/${encodeURIComponent(cid)}/subjects/${encodeURIComponent(sid)}/rooms/lock`,
        "POST",
        { roomIds: rooms.map((r) => r.id) },
      );
      notice(`Đã khóa phân công ${result.count} phòng của ${nameOf(sid)}`);
      await refresh();
    } finally {
      if (button.isConnected) button.disabled = false;
    }
  });
});
document.addEventListener("click", (e) => {
  const button = e.target.closest("[data-room-paper-save]");
  if (!button) return;
  void run(async () => {
    const [cid, rid] = button.dataset.roomPaperSave.split(":");
    const paperId = button
      .closest("[data-paper-editor]")
      ?.querySelector("[data-paper-choice]")?.value;
    if (!paperId) throw Error("Hãy chọn đề thi cho phòng trước khi lưu");
    if (!(await confirmUi("Xác nhận gán đề đã chọn cho phòng thi?"))) return;
    await api(`/campaigns/${cid}/rooms/${rid}`, "PATCH", { paperId });
    notice("Đã gán đề cho phòng. Có thể khóa phòng và xuất gói.");
    await refresh();
  });
});
async function refresh() {
  state = await api("/state");
  render();
  authenticated(true);
  if (!draftLoaded) {
    await restoreDrafts();
    await loadQuestionImportStage();
    draftLoaded = true;
  }
}
function matrixFromInput(forPreview = false) {
  const c = byId(state.campaigns, val("paper-campaign"));
  if (!c) throw Error("Chưa chọn kỳ thi");
  const subjectId = val("paper-subject");
  if (!subjectId) throw Error("Chưa chọn môn thi");
  const selection = {
    campaignId: c.id,
    ...(subjectId !== "LEGACY" ? { subjectId } : {}),
  };
  const saved = byId(state.papers, activePaper);
  if (
    activePaper &&
    (!saved ||
      saved.campaignId !== c.id ||
      (saved.subjectId || "LEGACY") !== subjectId)
  )
    throw Error("Đề đang mở không khớp kỳ thi và môn thi");
  if (saved?.status === "LOCKED" || subjectFrozen(c, subjectId))
    throw Error("Môn hoặc đề đã khóa, không thể soạn lại");
  if (saved && !paperMatrixOverride)
    return forPreview ? { ...selection, paperId: saved.id } : selection;
  const templateId = val("paper-template");
  if (templateId) return { ...selection, templateId };
  throw Error("Chọn một ma trận đề thi đã lưu");
}
async function onForm(id, fn) {
  let busy = false;
  el(id).addEventListener("submit", (e) => {
    e.preventDefault();
    if (busy) return;
    const data = new FormData(e.currentTarget);
    busy = true;
    void run(() => fn(data)).finally(() => {
      busy = false;
    });
  });
}
onForm("form-subject", async (f) => {
  const outcomes = readSubjectRows();
  if (
    !(await confirmHandoff(
      editingSubject ? "Xác nhận sửa môn học" : "Xác nhận tạo môn học",
      detailLine("Mã môn", f.get("code")) +
        detailLine("Tên môn", f.get("name")) +
        table(
          ["Mã CĐR", "Tên CĐR"],
          outcomes.map((o) => row([html(o.code), html(o.title)])),
        ),
      "Lưu môn học",
    ))
  )
    return;
  await api(
    editingSubject ? `/subjects/${editingSubject}` : "/subjects",
    editingSubject ? "PATCH" : "POST",
    { code: f.get("code"), name: f.get("name"), outcomes },
  );
  notice(editingSubject ? "Đã cập nhật môn/CĐR" : "Đã tạo môn học");
  await clearDraft("subjects");
  editingSubject = null;
  el("form-subject").reset();
  renderSubjectRows([{ code: "", title: "" }]);
  el("subject-form-title").textContent = "Tạo môn học";
  await refresh();
  foldEditor("subjects");
});
el("subject-new").onclick = () => {
  editingSubject = null;
  el("form-subject").reset();
  renderSubjectRows([{ code: "", title: "" }]);
  el("subject-form-title").textContent = "Tạo môn học";
  document.querySelector("[data-page=subjects] .editor-fold").open = true;
};
onForm("form-matrix", async (f) => {
  if (!matrixRows.length) throw Error("Cần ít nhất một ô ma trận");
  if (!editingMatrix && new Set(matrixRows.map((r) => r.subjectId)).size !== 1)
    throw Error(
      "Mỗi ma trận mới chỉ dành cho một môn. Chọn một môn và nhập chỉ tiêu của môn đó.",
    );
  if (
    [...document.querySelectorAll("#matrix-edit-rows .matrix-cell")].some(
      (input) => {
        const n = Number(input.value);
        return !Number.isInteger(n) || n < 0 || n > 200 || (n > 0 && n < 5);
      },
    )
  )
    throw Error("Ô phân bổ phải bằng 0 hoặc ít nhất 5 câu, tối đa 200 câu.");
  if (matrixRows.some((r) => r.count < 5))
    throw Error(
      "Mỗi ô tiêu chí có câu hỏi phải có ít nhất 5 câu. Ô không dùng để 0.",
    );
  const body = {
    code: f.get("code"),
    name: f.get("name"),
    rows: matrixRows,
    minCriterion: 5,
  };
  if (
    !(await confirmHandoff(
      editingMatrix ? "Xác nhận sửa ma trận" : "Xác nhận tạo ma trận",
      detailLine("Mã", body.code) +
        detailLine("Tên", body.name) +
        detailLine(
          "Tổng số câu",
          matrixRows.reduce((n, r) => n + r.count, 0),
        ) +
        matrixRowsDisplay(matrixRows),
      "Lưu ma trận",
    ))
  )
    return;
  await api(
    editingMatrix ? `/matrices/${editingMatrix}` : "/matrices",
    editingMatrix ? "PATCH" : "POST",
    body,
  );
  notice(editingMatrix ? "Đã cập nhật ma trận đề" : "Đã lưu ma trận đề");
  await clearDraft("matrices");
  editingMatrix = null;
  matrixRows = [];
  el("form-matrix").reset();
  el("matrix-form-title").textContent = "Tạo ma trận đề";
  el("matrix-new").textContent = "Hủy tạo ma trận";
  await refresh();
  foldEditor("matrices");
});
el("matrix-new").onclick = () => {
  editingMatrix = null;
  matrixRows = [];
  el("form-matrix").reset();
  el("matrix-form-title").textContent = "Tạo ma trận đề";
  el("matrix-new").textContent = "Hủy tạo ma trận";
  renderMatrixEditor();
  foldEditor("matrices");
  void clearDraft("matrices");
};
el("matrix-subject").onchange = renderMatrixOutcome;
el("matrix-add-row").onclick = () => {
  const subjectId = val("matrix-subject"),
    outcomeCode = val("matrix-outcome"),
    difficulty = Number(val("matrix-difficulty")),
    count = Number(val("matrix-count"));
  if (
    !subjectId ||
    !outcomeCode ||
    !Number.isInteger(count) ||
    count < 5 ||
    count > 200
  ) {
    notice("Chọn môn, CĐR và số câu hợp lệ", true);
    return;
  }
  if (
    matrixRows.some(
      (r) =>
        r.subjectId === subjectId &&
        r.outcomeCode === outcomeCode &&
        r.difficulty === difficulty,
    )
  ) {
    notice("Ô ma trận đã tồn tại. Xóa dòng cũ để thay số câu.", true);
    return;
  }
  matrixRows.push({ subjectId, outcomeCode, difficulty, count });
  renderMatrixEditor();
};

onForm("form-question", async (f) => {
  const body = {
    subjectId: f.get("subjectId"),
    outcomeCode: f.get("outcomeCode"),
    difficulty: Number(f.get("difficulty")),
    stem: f.get("stem"),
    choices: ["a", "b", "c", "d"].map((x) => f.get(x)),
    correctIndex: Number(f.get("correctIndex")),
  };
  const original =
    editingQuestion && state.questions.find((q) => q.id === editingQuestion);
  body.attachments = [...questionMediaDraft];
  const similar =
    original && wordingSignature(original) === wordingSignature(body)
      ? null
      : similarQuestion(body, state.questions, editingQuestion);
  if (similar?.score === 100)
    throw Error("Câu hỏi trùng 100% với ngân hàng: " + similar.stem);
  if (
    similar &&
    !(await confirmUi(
      `Cảnh báo: câu hỏi tương tự ${similar.score}%: ${similar.stem}. Vẫn lưu?`,
    ))
  )
    return;
  if (
    editingQuestion &&
    !(await confirmUi("Xác nhận lưu thay đổi câu hỏi này?"))
  )
    return;
  await api(
    editingQuestion ? `/questions/${editingQuestion}` : "/questions",
    editingQuestion ? "PATCH" : "POST",
    body,
  );
  notice(editingQuestion ? "Đã sửa câu hỏi" : "Đã thêm câu hỏi");
  await clearDraft("questions");
  editingQuestion = null;
  resetQuestionMedia();
  el("form-question").reset();
  syncQuestionEditor();
  await refresh();
  foldEditor("questions");
});
onForm("form-campaign", async (f) => {
  const subjectIds = [...el("campaign-subjects").selectedOptions].map(
    (x) => x.value,
  );
  const current = byId(state.campaigns, activeCampaign);
  const subjectExams = readCampaignSessionRows().map((x) => {
    if (current && subjectFrozen(current, x.subjectId)) {
      const saved = campaignSessions(current).find(
        (s) => s.subjectId === x.subjectId,
      );
      if (saved)
        return {
          ...saved,
          plannedEnd: saved.plannedStart
            ? new Date(
                Date.parse(saved.plannedStart) + saved.durationMinutes * 60000,
              ).toISOString()
            : null,
        };
    }
    const start = parseSchoolDatetime(x.plannedStart),
      durationMinutes = Number(x.durationMinutes),
      end = parseSchoolDatetime(x.plannedEnd);
    if (
      !Number.isFinite(start) ||
      !Number.isInteger(durationMinutes) ||
      durationMinutes < 1 ||
      durationMinutes > 240 ||
      end !== start + durationMinutes * 60000
    )
      throw Error("Lịch và thời lượng môn thi không hợp lệ");
    if (
      x.plannedStart.slice(0, 10) < f.get("plannedStartDate") ||
      x.plannedEnd.slice(0, 10) > f.get("plannedEndDate")
    )
      throw Error("Lịch môn thi phải nằm trong khoảng ngày dự kiến của kỳ thi");
    return {
      subjectId: x.subjectId,
      plannedStart: new Date(start).toISOString(),
      plannedEnd: new Date(end).toISOString(),
      durationMinutes,
    };
  });
  if (!subjectIds.length || f.get("plannedStartDate") > f.get("plannedEndDate"))
    throw Error("Chọn môn và khoảng ngày kỳ thi hợp lệ");
  const body = {
    code: activeCampaign
      ? byId(state.campaigns, activeCampaign)?.code
      : f.get("code"),
    name: f.get("name"),
    plannedStartDate: f.get("plannedStartDate"),
    plannedEndDate: f.get("plannedEndDate"),
    subjectIds,
    subjectExams,
  };
  if (
    !(await confirmHandoff(
      activeCampaign ? "Xác nhận sửa kỳ thi" : "Xác nhận tạo kỳ thi",
      detailLine("Mã", body.code) +
        detailLine("Tên", body.name) +
        detailLine("Khoảng ngày", campaignDateLabel(body)) +
        table(
          ["Môn", "Bắt đầu", "Kết thúc", "Thời lượng (phút)"],
          subjectExams.map((x) =>
            row([
              html(nameOf(x.subjectId)),
              fmt(x.plannedStart),
              fmt(x.plannedEnd),
              x.durationMinutes,
            ]),
          ),
        ),
      "Lưu kỳ thi",
    ))
  )
    return;
  await api(
    activeCampaign ? `/campaigns/${activeCampaign}` : "/campaigns",
    activeCampaign ? "PATCH" : "POST",
    body,
  );
  notice(activeCampaign ? "Đã cập nhật kỳ thi" : "Đã tạo kỳ thi");
  await clearDraft("campaigns");
  activeCampaign = null;
  el("form-campaign").reset();
  el("campaign-session-rows").innerHTML = "";
  el("campaign-form-heading").textContent = "Tạo kỳ thi";
  el("form-campaign").elements.code.disabled = false;
  el("form-campaign").elements.name.readOnly = false;
  el("campaign-subjects").disabled = false;
  for (const o of el("campaign-subjects").options) o.selected = false;
  syncCampaignDates();
  await refresh();
  foldEditor("campaigns");
});
async function persistPaper(lock = false) {
  const input = matrixFromInput(),
    ids = [...paperChosen];
  const rows = matrixForPaper(),
    actual = rows.map((r) => ({
      ...r,
      countActual: ids.filter((id) => {
        const q = byId(state.questions, id);
        return (
          q?.subjectId === r.subjectId &&
          q?.outcomeCode === r.outcomeCode &&
          Number(q?.difficulty) === Number(r.difficulty)
        );
      }).length,
    }));
  const target = rows.reduce((n, r) => n + r.count, 0);
  if (
    lock &&
    (!rows.length ||
      ids.length !== target ||
      actual.some((r) => r.countActual !== r.count))
  ) {
    if (!el("paper-review-dialog").open) el("paper-review-open").click();
    throw Error(
      "Chưa khớp ma trận. Các ô sai số đã được tô đỏ, chưa thể khóa đề.",
    );
  }
  if (lock) {
    if (!el("paper-review-dialog").open)
      throw Error("Cần xác nhận tại Giỏ câu hỏi trước khi khóa đề.");
    if (
      !(await confirmHandoff(
        "Xác nhận lưu chính thức và khóa đề",
        detailLine(
          "Kỳ thi",
          byId(state.campaigns, input.campaignId)?.name || "",
        ) +
          detailLine("Môn thi", nameOf(input.subjectId)) +
          detailLine("Tên đề", el("form-paper").elements.title.value) +
          detailLine("Số câu", ids.length) +
          '<p class="confirm-warning">Sau khi khóa, không thể sửa đề. Hãy kiểm tra nội dung và đáp án trước khi xác nhận.</p>',
        "Lưu chính thức & khóa đề",
      ))
    )
      return;
  }
  let p;
  if (activePaper) {
    p = await api(`/papers/${activePaper}`, "PATCH", {
      ...input,
      title: el("form-paper").elements.title.value,
      selectedIds: ids,
    });
  } else {
    p = await api("/papers", "POST", {
      ...input,
      title: el("form-paper").elements.title.value,
      selectedIds: ids,
    });
    activePaper = p.id;
  }
  state.papers = [...state.papers.filter((x) => x.id !== p.id), p];
  paperMatrixOverride = false;
  renderMatrixSelect();
  el("paper-template").value = "";
  paperMatrixPicker.refresh();
  if (lock) {
    // The dedicated confirmation has completed; the basket remains open until successful save.
    if (!el("paper-review-dialog").open)
      throw Error("Cần xác nhận tại Giỏ câu hỏi trước khi khóa đề.");
    await api(`/papers/${p.id}/lock`, "POST", {});
    activePaper = null;
    paperMatrixOverride = false;
    paperChosen.clear();
    suggested = [];
    el("form-paper").elements.title.value = "";
    for (const id of ["save-paper", "finalize-paper", "preview"])
      el(id).disabled = false;
  }
  await clearDraft("papers");
  if (el("paper-review-dialog").open) el("paper-review-dialog").close();
  notice(lock ? "Đã lưu chính thức và khóa đề" : "Đã lưu đề nháp");
  await refresh();
}
el("form-paper").addEventListener("submit", (e) => {
  e.preventDefault();
  run(() => persistPaper(false));
});
el("finalize-paper").onclick = () => el("paper-review-open").click();
el("paper-review-save").onclick = () => run(() => persistPaper(false));
let paperCommitBusy = false;
const commitPaper = (lock) => {
  if (paperCommitBusy) return;
  paperCommitBusy = true;
  void run(() => persistPaper(lock)).finally(() => {
    paperCommitBusy = false;
  });
};
el("paper-review-finalize").onclick = () => commitPaper(true);
el("paper-review-save").onclick = () => commitPaper(false);
let paperPreviewBusy = false;
el("preview").onclick = () => {
  if (paperPreviewBusy) return;
  paperPreviewBusy = true;
  void run(async () => {
    const input = matrixFromInput(true),
      context = JSON.stringify(input),
      p = await api("/papers/preview", "POST", input);
    if (JSON.stringify(matrixFromInput(true)) !== context)
      throw Error("Đã đổi kỳ thi, môn hoặc ma trận. Hãy chọn ngẫu nhiên lại.");
    if (
      paperChosen.size &&
      !(await confirmUi(
        "Thay giỏ câu hiện tại bằng danh sách gợi ý từ ma trận?",
      ))
    )
      return;
    if (JSON.stringify(matrixFromInput(true)) !== context)
      throw Error("Ma trận đã thay đổi. Hãy chọn ngẫu nhiên lại.");
    paperChosen = new Set(p.selectedIds);
    suggested = p.selectedIds;
    el("matrix-preview").textContent =
      `Gợi ý ${p.selectedIds.length} câu · Thiếu ${p.shortages.length} ô ma trận`;
    markDraft("papers");
    drawManual();
    el("paper-review-open").click();
  }).finally(() => {
    paperPreviewBusy = false;
  });
};
function showView(historyMode = "push") {
  syncPagePath("khao-thi", view, historyMode);
  if (
    ["campaigns", "papers", "rooms", "handoff"].includes(view) &&
    renderedActiveCampaignIds !==
      activeCampaigns()
        .map((c) => c.id)
        .join("|")
  )
    render();
  document
    .querySelectorAll("[data-page]")
    .forEach((s) => s.classList.toggle("hidden", s.dataset.page !== view));
  document.querySelectorAll("[data-view]").forEach((b) => {
    b.classList.toggle("active", b.dataset.view === view);
    if (b.dataset.view === view) b.setAttribute("aria-current", "page");
    else b.removeAttribute("aria-current");
  });
  el("headline").textContent = {
    dashboard: "Tổng quan",
    subjects: "Môn học & CĐR",
    matrices: "Ma trận đề thi",
    questions: "Ngân hàng câu hỏi",
    campaigns: "Kỳ thi",
    papers: "Soạn đề thi",
    rooms: "Phân phòng",
    handoff: "Gói thi",
    results: "Kết quả thi",
    incidents: "Sự cố thi",
    help: "Trợ giúp",
  }[view];
  hideQaToast();
  el("notice").classList.add("hidden");
  el("notice-dismiss").classList.add("hidden");
  closeNav();
  syncFloatingPaperCart();
  if (view === "incidents" && !el("auth-gate").classList.contains("hidden"))
    return;
  if (view === "incidents") void run(renderOfficeIncidents);
}
document.querySelectorAll("[data-view]").forEach(
  (x) =>
    (x.onclick = () => {
      view = x.dataset.view;
      showView();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }),
);
const loginOffice = () =>
  run(async () => {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: val("office-user"),
        password: val("office-password"),
      }),
    });
    const result = await res.json();
    el("office-password").value = "";
    if (!res.ok) throw Error(result.error || `HTTP ${res.status}`);
    clearOfficeSession();
    sessionStorage.setItem("office_token", result.token);
    if (result.refreshToken) {
      sessionStorage.setItem("office_refresh", result.refreshToken);
      sessionStorage.setItem(
        "office_expiry",
        String(Date.parse(result.expiresAt)),
      );
    }
    try {
      await refresh();
      showView("replace");
      notice("Đăng nhập Khảo thí thành công");
    } catch (e) {
      clearOfficeSession();
      authenticated(false);
      throw e;
    }
  });
el("refresh").onclick = () =>
  run(async () => {
    await refresh();
    notice("Dữ liệu đã được làm mới");
  });
// Server-persisted question import draft; incoming rows are never published until commit.
let importRows = [],
  importUpdatedAt = null,
  importDirty = false,
  importPage = 0,
  activeImportSource = "";
const importPageSize = 25;
const importDialog = el("question-import-dialog");
function importSelectOptions(items, selected) {
  return items
    .map(
      (o) =>
        `<option value="${html(o.value)}" ${o.value === selected ? "selected" : ""}>${html(o.label)}</option>`,
    )
    .join("");
}
function importFileGroups() {
  const groups = new Map();
  for (const item of importRows) {
    const id = item.sourceId || "legacy",
      name = item.sourceFile || "Bản nháp trước đây";
    if (!groups.has(id)) groups.set(id, { id, name, count: 0, selected: 0 });
    const group = groups.get(id);
    group.count++;
    if (item.selected) group.selected++;
  }
  return [...groups.values()];
}
function currentImportRows() {
  return importRows.filter(
    (x) => (x.sourceId || "legacy") === activeImportSource,
  );
}
const importQuestionSignature = wordingSignature;
let matchBank = null,
  matchBankSource = null;
function matchBankQuestion(q) {
  if (matchBankSource !== state.questions) {
    matchBankSource = state.questions;
    matchBank = createQuestionMatcher(state.questions);
  }
  return matchBank(q);
}

function importDuplicates() {
  const seen = new Set(state.questions.map(importQuestionSignature)),
    duplicates = new Set();
  for (const item of [
    ...importRows.filter((x) => x.selected),
    ...importRows.filter((x) => !x.selected),
  ]) {
    const signature = importQuestionSignature(item.question);
    if (seen.has(signature)) duplicates.add(item.rowId);
    else if (item.selected) seen.add(signature);
  }
  return duplicates;
}
function renderQuestionImport() {
  const groups = importFileGroups(),
    duplicates = importDuplicates(),
    duplicateSelected = importRows.filter(
      (x) => x.selected && duplicates.has(x.rowId),
    ).length;
  if (!groups.some((x) => x.id === activeImportSource))
    activeImportSource = groups[0]?.id || "";
  const current = groups.find((x) => x.id === activeImportSource),
    count = importRows.filter((x) => x.selected).length;
  el("question-import-status").textContent =
    `${groups.length} file · ${importRows.length} câu · ${count} đã chọn · ${duplicateSelected} trùng (sẽ bỏ qua)`;
  const tabs = el("question-import-tabs");
  tabs.innerHTML = groups
    .map(
      (g, i) =>
        `<button type="button" class="import-file-tab ${g.id === activeImportSource ? "active" : ""}" role="tab" aria-selected="${g.id === activeImportSource}" id="import-tab-${i}" aria-controls="question-import-list" data-import-file-tab="${html(g.id)}" title="${html(g.name)}"><span class="import-file-name">${html(g.name)}</span><span class="import-file-count">${g.selected}/${g.count}</span></button>`,
    )
    .join("");
  el("question-import-file-summary").textContent = current
    ? `Đang xem ${current.name} · ${current.selected}/${current.count} câu được chọn. Có ${currentImportRows().filter((x) => duplicates.has(x.rowId)).length} câu trùng ngân hàng hoặc trùng trong lượt nhập (đánh dấu bên dưới).`
    : "Chưa có file để xem trước";
  const visible = currentImportRows(),
    pages = Math.max(1, Math.ceil(visible.length / importPageSize));
  importPage = Math.max(0, Math.min(importPage, pages - 1));
  const slice = visible.slice(
    importPage * importPageSize,
    (importPage + 1) * importPageSize,
  );
  el("question-import-list").innerHTML =
    slice
      .map((item, i) => {
        const index = i + importPage * importPageSize,
          q = item.question,
          near = duplicates.has(item.rowId) ? null : matchBankQuestion(q);
        const subject =
          state.subjects.find((s) => s.id === q.subjectId) ||
          state.subjects.find((s) => s.code === q.subjectCode);
        const subjects = activeSubjects().map((s) => ({
          value: s.id,
          label: `${s.code} · ${s.name}`,
        }));
        const outcomes = (subject?.outcomes || []).map((o) => ({
          value: o.code,
          label: `${o.code} · ${o.title}`,
        }));
        return `<article class="import-question-card" data-import-row="${html(item.rowId)}"><div class="section-inline"><label class="import-question-head"><input type="checkbox" data-import-select="${html(item.rowId)}" ${item.selected ? "checked" : ""}/><strong>${index + 1}. ${html(q.stem)}</strong>${duplicates.has(item.rowId) ? '<span class="tag import-duplicate-label">Trùng · sẽ bỏ qua</span>' : near ? `<span class="tag" title="${html(near.stem)}">Tương tự ${near.score}%</span>` : ""}</label><button type="button" class="btn secondary" data-import-remove="${html(item.rowId)}">Xóa</button></div><div class="field-help">${html(subject?.name || q.subjectCode || q.subjectId)} · ${html(q.outcomeCode)} · Độ khó ${q.difficulty}</div>${questionMediaMarkup(q.attachments)}<details><summary>Sửa câu hỏi và đáp án</summary><div class="fields import-edit-fields"><div class="field"><label>Môn học</label><select data-import-field="subjectId">${importSelectOptions(subjects, subject?.id || q.subjectId)}</select></div><div class="field"><label>CĐR / Chương</label><select data-import-field="outcomeCode">${importSelectOptions(outcomes, q.outcomeCode)}</select></div><div class="field"><label>Độ khó</label><select data-import-field="difficulty">${importSelectOptions(
          [1, 2, 3, 4, 5, 6].map((n) => ({
            value: String(n),
            label: `Mức ${n}`,
          })),
          String(q.difficulty),
        )}</select></div></div><div class="field"><label>Nội dung</label><textarea data-import-field="stem">${html(q.stem)}</textarea></div><div class="fields import-edit-fields">${q.choices.map((x, n) => `<div class="field"><label>Đáp án ${"ABCD"[n]}</label><input data-import-field="choice-${n}" value="${html(x)}"/></div>`).join("")}<div class="field"><label>Đáp án đúng</label><select data-import-field="correctIndex">${importSelectOptions(
          [0, 1, 2, 3].map((n) => ({ value: String(n), label: "ABCD"[n] })),
          String(q.correctIndex),
        )}</select></div></div></details></article>`;
      })
      .join("") ||
    '<div class="chart-empty">Chưa có câu hỏi. Hãy chọn file Word/Excel để xem trước.</div>';
  el("question-import-pagination").textContent =
    `Trang ${importPage + 1}/${pages}`;
  el("question-import-prev").disabled = importPage === 0;
  el("question-import-next").disabled = importPage === pages - 1;
  el("question-import-commit").disabled = !count;
  el("question-import-commit").textContent =
    `Nhập ${Math.max(0, count - duplicateSelected)} câu hợp lệ`;
  el("question-import-all").disabled = !current;
  el("question-import-none").disabled = !current;
  el("question-import-remove-file").disabled = !current;
}
function markImportDirty() {
  importDirty = true;
  renderImportStatus();
}
function renderImportStatus() {
  const duplicate = importDuplicates();
  el("question-import-status").textContent =
    `${importFileGroups().length} file · ${importRows.length} câu · ${importRows.filter((x) => x.selected).length} đã chọn · ${importRows.filter((x) => x.selected && duplicate.has(x.rowId)).length} trùng`;
}
async function saveImportDraft() {
  if (!importDirty) return;
  const result = await api("/questions/import/draft", "PUT", {
    items: importRows,
    updatedAt: importUpdatedAt,
  });
  importRows = result.items;
  importUpdatedAt = result.updatedAt;
  importDirty = false;
  renderQuestionImport();
}
function loadQuestionImportStage() {
  // Do not restore or delete a shared import stage on login/reload.
  // A new upload reads the latest server revision before replacing the stage.
  importRows = [];
  importUpdatedAt = null;
  importDirty = false;
  importPage = 0;
  activeImportSource = "";
  renderQuestionImport();
}
function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(Error(`Không đọc được ${file.name}`));
    reader.onload = () => resolve(String(reader.result).split(",")[1] || "");
    reader.readAsDataURL(file);
  });
}
el("question-import").onclick = () =>
  run(async () => {
    const files = [...el("question-import-file").files];
    if (!files.length) throw Error("Chọn một hoặc nhiều file .xlsx/.docx");
    if (files.length > 200) throw Error("Tối đa 200 file mỗi lượt");
    const total = files.reduce((n, f) => n + f.size, 0);
    if (total > 24_000_000)
      throw Error("Tổng dung lượng mỗi lượt không quá 24 MB");
    for (const file of files)
      if (
        !/\.(docx|xlsx)$/i.test(file.name) ||
        !file.size ||
        file.size > 8_000_000
      )
        throw Error(`${file.name}: chỉ nhận .docx/.xlsx tối đa 8 MB/file`);
    const latestStage = await api("/questions/import/draft");
    importUpdatedAt = latestStage.updatedAt;
    const payload = [];
    for (const file of files)
      payload.push({ name: file.name, data: await readFileAsBase64(file) });
    const result = await api("/questions/import/batch", "POST", {
      files: payload,
      subjectCode: val("question-import-subject"),
      mode: "replace",
      updatedAt: importUpdatedAt,
    });
    importRows = result.items;
    importUpdatedAt = result.updatedAt;
    importDirty = false;
    importPage = 0;
    activeImportSource = result.files[0]?.sourceId || "";
    renderQuestionImport();
    importDialog.showModal();
    el("question-import-file").value = "";
    notice(
      `Đã phân tích ${result.files.length} file, xem trước ${result.added} câu; chưa nhập vào ngân hàng.`,
    );
  });

el("question-import-close").onclick = () => {
  importDialog.close();
};
el("question-import-all").onclick = () => {
  currentImportRows().forEach((x) => (x.selected = true));
  markImportDirty();
  renderQuestionImport();
};
el("question-import-none").onclick = () => {
  currentImportRows().forEach((x) => (x.selected = false));
  markImportDirty();
  renderQuestionImport();
};
el("question-import-remove-file").onclick = async () => {
  const current = importFileGroups().find((x) => x.id === activeImportSource);
  if (
    !current ||
    !(await confirmUi(
      `Bỏ file ${current.name} (${current.count} câu) khỏi bản nháp?`,
    ))
  )
    return;
  importRows = importRows.filter(
    (x) => (x.sourceId || "legacy") !== activeImportSource,
  );
  importPage = 0;
  activeImportSource = "";
  markImportDirty();
  renderQuestionImport();
};
el("question-import-tabs").addEventListener("click", (e) => {
  const b = e.target.closest("[data-import-file-tab]");
  if (!b) return;
  activeImportSource = b.dataset.importFileTab;
  importPage = 0;
  renderQuestionImport();
});
el("question-import-clear").onclick = () =>
  run(async () => {
    if (
      !(await confirmUi(
        "Xóa toàn bộ bản nháp nhập? Ngân hàng đã nhập sẽ không bị xóa.",
      ))
    )
      return;
    const stage = await api("/questions/import/draft", "DELETE");
    importRows = [];
    importUpdatedAt = stage.updatedAt;
    importDirty = false;
    activeImportSource = "";
    importPage = 0;
    renderQuestionImport();
  });
el("question-import-commit").onclick = () =>
  run(async () => {
    await saveImportDraft();
    if (!importRows.some((x) => x.selected))
      throw Error("Chưa chọn câu để nhập");
    const selected = importRows.filter((x) => x.selected),
      duplicates = importDuplicates(),
      unique = selected.filter((x) => !duplicates.has(x.rowId));
    const candidates = createQuestionMatcher([
      ...state.questions,
      ...unique.map((x) => ({ ...x.question, id: "import:" + x.rowId })),
    ]);
    let near = null;
    for (let i = 0; i < unique.length; i++) {
      const item = unique[i],
        found = candidates(item.question, "import:" + item.rowId);
      if (found && found.score < 100) {
        near = found;
        break;
      }
      if (i % 100 === 99)
        await new Promise((resolve) => setTimeout(resolve, 0));
    }
    const warning = near
  ? `Cảnh báo: phát hiện câu tương tự ${near.score}%: ${near.stem}. `
  : "";

if (
  !(await confirmUi(
    `${warning}Tiếp tục nhập ${selected.length} câu đang chọn vào ngân hàng? Câu trùng sẽ được bỏ qua.`,
  ))
)
  return;
    const result = await api("/questions/import/draft/commit", "POST", {
      updatedAt: importUpdatedAt,
    });
    importRows = [];
    importUpdatedAt = result.updatedAt;
    importDirty = false;
    activeImportSource = "";
    renderQuestionImport();
    importDialog.close();
    notice(
      `Đã nhập ${result.imported} câu · Bỏ qua ${result.duplicates} câu trùng`,
    );
    await refresh();
  });
el("question-import-list").addEventListener("change", (e) => {
  const card = e.target.closest("[data-import-row]");
  if (!card) return;
  const item = importRows.find((x) => x.rowId === card.dataset.importRow);
  if (!item) return;
  if (e.target.matches("[data-import-select]"))
    item.selected = e.target.checked;
  else if (e.target.matches("[data-import-field]")) {
    const field = e.target.dataset.importField,
      value = e.target.value;
    if (field === "subjectId") {
      item.question.subjectId = value;
      item.question.outcomeCode =
        state.subjects.find((s) => s.id === value)?.outcomes[0]?.code || "";
      markImportDirty();
      renderQuestionImport();
      return;
    }
    if (field.startsWith("choice-"))
      item.question.choices[Number(field.slice(7))] = value;
    else
      item.question[field] = ["difficulty", "correctIndex"].includes(field)
        ? Number(value)
        : value;
  }
  markImportDirty();
});
el("question-import-list").addEventListener("input", (e) => {
  if (!e.target.matches("[data-import-field]")) return;
  const card = e.target.closest("[data-import-row]");
  const item = importRows.find((x) => x.rowId === card?.dataset.importRow);
  if (!item) return;
  const field = e.target.dataset.importField;
  if (field.startsWith("choice-"))
    item.question.choices[Number(field.slice(7))] = e.target.value;
  else if (field === "stem") item.question.stem = e.target.value;
  markImportDirty();
});
el("question-import-list").addEventListener("click", (e) => {
  const b = e.target.closest("[data-import-remove]");
  if (!b) return;
  importRows = importRows.filter((x) => x.rowId !== b.dataset.importRemove);
  markImportDirty();
  renderQuestionImport();
});
el("question-import-prev").onclick = () => {
  importPage = Math.max(0, importPage - 1);
  renderQuestionImport();
};
el("question-import-next").onclick = () => {
  importPage++;
  renderQuestionImport();
};
importDialog.addEventListener("close", () => {
  void api("/questions/import/draft", "DELETE")
    .then((stage) => {
      importRows = [];
      importDirty = false;
      importUpdatedAt = stage.updatedAt;
      renderQuestionImport();
    })
    .catch(() => {});
});
function syncCorrectRadio() {
  const f = el("form-question");
  for (const x of f.querySelectorAll("[name=uiCorrectIndex]"))
    x.checked = x.value === f.elements.correctIndex.value;
}
el("form-question").addEventListener("change", (e) => {
  if (e.target.name === "uiCorrectIndex")
    el("form-question").elements.correctIndex.value = e.target.value;
});
function renderQuestionMediaDraft() {
  const box = document.querySelector("[data-question-media-editor]");
  if (box) box.innerHTML = questionMediaMarkup(questionMediaDraft, { editor:true });
}
function resetQuestionMedia(items = []) {
  mediaGeneration++;
  questionMediaDraft = [...items];
  el("question-attachments").value = "";
  renderQuestionMediaDraft();
}
el("question-attachments").addEventListener("change", () => {
  const input = el("question-attachments"), files = [...input.files], generation = mediaGeneration;
  input.value = "";
  if (!files.length) return;
  run(async () => {
    if (questionMediaDraft.length + files.length > 5 ||
        files.some(f => f.size > 3 * 1024 * 1024 || !["image/png","image/jpeg","image/gif","image/webp","application/pdf"].includes(f.type)) ||
        questionMediaDraft.reduce((n,a) => n + Math.ceil(a.data.length * 3 / 4),0) + files.reduce((n,f)=>n+f.size,0) > 5 * 1024 * 1024)
      throw Error("Tối đa 5 ảnh/tệp, 3 MiB mỗi tệp và 5 MiB tổng; chỉ PNG, JPEG, GIF, WebP, PDF.");
    const save = el("question-save");
    save.disabled = true; input.disabled = true;
    try {
      const added = await Promise.all(files.map(async f => ({name:f.name,mime:f.type,data:await excelBase64(f)})));
      if (generation === mediaGeneration) { questionMediaDraft.push(...added); renderQuestionMediaDraft(); }
    } finally { save.disabled = false; input.disabled = false; }
  });
});
document.querySelector("[data-question-media-editor]").addEventListener("click", e => {
  const button = e.target.closest("[data-question-media-remove]");
  if (!button) return;
  questionMediaDraft.splice(Number(button.dataset.questionMediaRemove),1);
  renderQuestionMediaDraft();
});
function syncQuestionEditor() {
  syncCorrectRadio();
  el("cancel-question-edit").textContent = editingQuestion
    ? "Hủy sửa câu hỏi"
    : "Hủy tạo câu hỏi";
  el("question-form-title").textContent = editingQuestion
    ? "Chỉnh sửa câu hỏi"
    : "Tạo câu hỏi trắc nghiệm";
  el("question-save").textContent = editingQuestion
    ? "Lưu thay đổi câu hỏi"
    : "Thêm câu hỏi";
}
el("cancel-question-edit").onclick = () => {
  editingQuestion = null;
  resetQuestionMedia();
  syncQuestionEditor();
  el("form-question").reset();
  renderOutcomes();
  syncCorrectRadio();
  foldEditor("questions");
  void clearDraft("questions");
};
el("campaign-detail-close").onclick = () =>
  el("campaign-detail-dialog").close();
function showCampaignDetail(c) {
  el("campaign-detail-heading").textContent = `${c.code} · ${c.name}`;
  const sessions =
    c.subjectExams ||
    c.subjectIds.map((subjectId) => ({
      subjectId,
      plannedStart: c.plannedStart,
      durationMinutes: c.durationMinutes,
    }));
  el("campaign-detail-body").innerHTML =
    `<p class="field-note">Mỗi môn có một đề riêng, thời gian riêng. Mỗi phòng được gán đúng một môn/đề trước khi xuất LAN.</p>` +
    detailLine("Khoảng ngày", campaignDateLabel(c)) +
    table(
      [
        "Môn thi",
        "Bắt đầu",
        "Kết thúc",
        "Phút",
        "Đề thi",
        "Trạng thái",
        "Thao tác",
      ],
      sessions.map((x) => {
        const paper = state.papers.find(
          (p) => p.campaignId === c.id && p.subjectId === x.subjectId,
        );
        return row([
          html(nameOf(x.subjectId)),
          fmt(x.plannedStart),
          x.plannedStart
            ? fmt(
                new Date(
                  Date.parse(x.plannedStart) +
                    Number(x.durationMinutes) * 60000,
                ).toISOString(),
              )
            : "—",
          `${x.durationMinutes}`,
          html(paper?.title || "Chưa có đề"),
          lifecycleMarkup(c, x.subjectId),
          paper
            ? `<button type="button" class="btn secondary" data-campaign-paper="${html(paper.id)}">${paper.status === "LOCKED" ? "Xem đề đã khóa" : "Xem đề đã soạn"}</button>`
            : "—",
        ]);
      }),
    );
  el("campaign-detail-dialog").showModal();
}
el("campaign-new").onclick = () => {
  activeCampaign = null;
  el("form-campaign").reset();
  el("campaign-form-heading").textContent = "Tạo kỳ thi";
  el("form-campaign").elements.code.disabled = false;
  el("form-campaign").elements.name.readOnly = false;
  el("campaign-subjects").disabled = false;
  refresh().catch((e) => notice(e.message, true));
};
el("download-roster").onclick = () =>
  run(async () => {
    const c = byId(state.campaigns, val("room-campaign"));
    if (!c) throw Error("Chưa chọn kỳ thi");
    await downloadOfficeWorkbook(
      `/campaigns/${c.id}/roster.xlsx`,
      `danh-sach-thi-${c.code}.xlsx`,
    );
    notice("Đã tải danh sách thi Excel.");
  });
el("download-public-roster").onclick = () =>
  run(async () => {
    const c = byId(state.campaigns, val("room-campaign"));
    if (!c) throw Error("Chưa chọn kỳ thi");
    await downloadOfficeWorkbook(
      `/campaigns/${c.id}/public-roster.docx`,
      `danh-sach-du-thi-${c.code}.docx`,
    );
    notice(
      "Đã tải bản Word danh sách dự thi theo từng môn/phòng. Kiểm tra thông tin cá nhân trước khi niêm yết.",
    );
  });
document.addEventListener("click", (e) => {
  const button = e.target.closest("[data-reset-subject-rooms]");
  if (!button || button.disabled) return;
  button.disabled = true;
  void run(async () => {
    try {
      const [c, subjectId] = button.dataset.resetSubjectRooms.split(":");
      if (
        !c ||
        !subjectId ||
        !(await confirmUi(
          `Hủy phân phòng chưa khóa của ${nameOf(subjectId)}? Các môn khác được giữ nguyên.`,
        ))
      )
        return;
      await api(`/campaigns/${encodeURIComponent(c)}/rooms/reset`, "POST", {
        subjectId,
      });
      notice(`Đã hủy phân phòng ${nameOf(subjectId)}; các môn khác không đổi.`);
      await refresh();
    } finally {
      if (button.isConnected) button.disabled = false;
    }
  });
});
el("archive-campaign").onclick = () =>
  run(async () => {
    const c = byId(state.campaigns, val("result-campaign"));
    if (!c) throw Error("Kỳ thi đã lưu trữ hoặc chưa chọn");
    if (
      !(await confirmUi(
        `Lưu trữ kỳ thi ${c.code}? Hồ sơ sinh viên, giám thị và phân phòng sẽ được giữ trong kho lưu trữ; thao tác này không xóa dữ liệu.`,
      ))
    )
      return;
    await api(`/campaigns/${c.id}/archive`, "POST", {
      confirm: `ARCHIVE_${c.code}`,
    });
    notice("Đã lưu trữ kỳ thi; hồ sơ sinh viên, giám thị và phân phòng vẫn được giữ.");
    await refresh();
  });
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.questionView) {
    const q = byId(state.questions, b.dataset.questionView);
    if (q) showQuestionPreview(q, nameOf(q.subjectId));
  }
  if (b.dataset.questionEdit) {
    const q = byId(state.questions, b.dataset.questionEdit);
    if (!q) return;
    editingQuestion = q.id;
    resetQuestionMedia(q.attachments);
    view = "questions";
    showView();
    el("question-create-fold").open = true;
    const f = el("form-question").elements;
    el("question-subject").value = q.subjectId;
    renderOutcomes();
    el("question-outcome").value = q.outcomeCode;
    f.difficulty.value = q.difficulty;
    f.stem.value = q.stem;
    ["a", "b", "c", "d"].forEach((x, i) => (f[x].value = q.choices[i]));
    f.correctIndex.value = q.correctIndex;
    syncCorrectRadio();
    syncQuestionEditor();
    questionEditorPanel.scrollIntoView({ block: "start", behavior: "smooth" });
  }
  if (b.dataset.questionDelete)
    run(async () => {
      if (!(await confirmUi("Xóa câu hỏi chưa được dùng trong đề?"))) return;
      await api(`/questions/${b.dataset.questionDelete}`, "DELETE");
      notice("Đã xóa câu hỏi");
      await refresh();
    });
  if (b.dataset.campaignHistory) {
    view = "results";
    showView();
    el("result-campaign").value = b.dataset.campaignHistory;
    el("show-results").click();
  }
  if (b.dataset.campaignView) {
    showCampaignDetail(byId(state.campaigns, b.dataset.campaignView));
  }
  if (b.dataset.campaignEdit) {
    const c = byId(state.campaigns, b.dataset.campaignEdit);
    el("campaign-session-rows").innerHTML = "";
    activeCampaign = c.id;
    view = "campaigns";
    showView();
    el("campaign-session-rows").innerHTML = "";
    const f = el("form-campaign").elements;
    f.code.value = c.code;
    f.code.disabled = true;
    f.name.value = c.name;
    f.name.readOnly = Boolean(c.exportedAt);
    const dates = campaignCalendarDates(c);
    f.plannedStartDate.value = dates.start;
    f.plannedEndDate.value = dates.end;
    Array.from(el("campaign-subjects").options).forEach(
      (o) => (o.selected = c.subjectIds.includes(o.value)),
    );
    el("campaign-subjects").disabled = true;
    el("campaign-form-heading").textContent = `Chỉnh kỳ thi ${c.code}`;
    renderCampaignSubjectChoices();
    document.querySelector("[data-page=campaigns] details.editor-fold").open =
      true;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
});
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.subjectEdit) {
    const subject = byId(state.subjects, b.dataset.subjectEdit);
    if (!subject) return;
    editingSubject = subject.id;
    view = "subjects";
    showView();
    const f = el("form-subject").elements;
    f.code.value = subject.code;
    f.name.value = subject.name;
    renderSubjectRows(subject.outcomes);
    document.querySelector("[data-page=subjects] .editor-fold").open = true;
    el("subject-form-title").textContent = `Sửa môn ${subject.code}`;
    window.scrollTo(0, 0);
  }
  if (b.dataset.matrixRowRemove !== undefined) {
    matrixRows.splice(Number(b.dataset.matrixRowRemove), 1);
    renderMatrixEditor();
  }
  if (b.dataset.matrixView) {
    const detail = el("matrix-detail-" + b.dataset.matrixView);
    detail.hidden = !detail.hidden;
  }
  if (b.dataset.matrixEdit) {
    const m = byId(state.matrices, b.dataset.matrixEdit);
    editingMatrix = m.id;
    matrixRows = m.rows.map((r) => ({ ...r }));
    const f = el("form-matrix").elements;
    f.code.value = m.code;
    f.name.value = m.name;
    el("matrix-form-title").textContent = `Sửa ma trận ${m.code}`;
    el("matrix-new").textContent = "Hủy sửa ma trận";
    document.querySelector("[data-page=matrices] details.editor-fold").open =
      true;
    renderMatrixEditor();
    window.scrollTo(0, 0);
  }
  if (b.dataset.matrixApply) {
    const m = byId(state.matrices, b.dataset.matrixApply);
    const compatible = eligiblePaperCampaigns().filter((c) =>
      m.rows.every((r) => unfinishedSubjectIds(c).includes(r.subjectId)),
    );
    if (!compatible.length) {
      notice(
        `Chưa có kỳ thi chứa tất cả các môn trong ma trận ${m.code}. Tạo kỳ thi trước khi áp dụng.`,
        true,
      );
      return;
    }
    view = "papers";
    showView();
    if (!compatible.some((c) => c.id === val("paper-campaign")))
      el("paper-campaign").value = compatible[0].id;
    const target = byId(state.campaigns, val("paper-campaign")),
      subjectId = m.rows[0].subjectId,
      existing = subjectPaper(target, subjectId);
    activePaper = null;
    paperMatrixOverride = false;
    paperChosen.clear();
    paperTitleTouched = false;
    renderPaperSubjectChoices(subjectId);
    if (existing?.status === "DRAFT") openPaper(existing.id);
    renderMatrixSelect();
    el("paper-template").value = m.id;
    el("paper-template").dispatchEvent(new Event("change", { bubbles: true }));
    el("paper-manual-matrix").open = false;
    document.querySelector("[data-page=papers] details.editor-fold").open =
      true;
    window.scrollTo(0, 0);
    notice(`Đã chọn ${m.code}. Xem gợi ý câu trước khi lưu đề.`);
  }
  if (b.dataset.matrixClone)
    run(async () => {
      const m = byId(state.matrices, b.dataset.matrixClone);
      if (
        !(await confirmHandoff(
          "Nhân bản ma trận",
          `<label for="matrix-clone-code">Mã ma trận mới</label><input id="matrix-clone-code" maxlength="50" value="${html(m.code + "-COPY")}">`,
          "Nhân bản",
        ))
      )
        return;
      const code = val("matrix-clone-code").trim();
      if (!code) throw Error("Mã ma trận không được trống");
      await api(`/matrices/${m.id}/clone`, "POST", {
        code,
        name: m.name + " (bản sao)",
      });
      notice("Đã nhân bản ma trận");
      await refresh();
    });
  if (b.dataset.matrixArchive)
    run(async () => {
      if (
        !(await confirmUi(
          "Lưu trữ ma trận? Đề đã soạn vẫn giữ nguyên bản chụp.",
        ))
      )
        return;
      await api(`/matrices/${b.dataset.matrixArchive}/archive`, "POST", {});
      notice("Đã lưu trữ ma trận");
      await refresh();
    });
});
el("question-subject").onchange = renderOutcomes;
el("qfilter").onchange = () => {
  questionPage = 0;
  drawOutcomeFilter();
  drawQuestions();
};
["qsearch", "qoutcome-filter", "qdifficulty-filter"].forEach((id) =>
  el(id).addEventListener("input", () => {
    questionPage = 0;
    drawQuestions();
  }),
);
el("question-prev").onclick = () => {
  questionPage = Math.max(0, questionPage - 1);
  drawQuestions();
};
el("question-next").onclick = () => {
  questionPage++;
  drawQuestions();
};
["matrix-search", "matrix-filter", "matrix-subject-filter"].forEach((id) =>
  el(id).addEventListener("input", renderMatrixLibrary),
);
el("paper-search").addEventListener("input", drawPapers);
["paper-status", "paper-list-campaign"].forEach((id) =>
  el(id).addEventListener("change", drawPapers),
);
el("room-campaign").onchange = () => {
  renderRoomSubjects();
  renderPinStudentOptions();
  drawRoom();
};
el("room-subject").onchange = () => {
  markDraft("rooms");
  drawRoom();
};
document.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  const p = btn.dataset.paper,
    lock = btn.dataset.lock,
    x = btn.dataset.export;
  if (btn.dataset.paperWord)
    return run(() =>
      downloadOfficeWorkbook(
        `/papers/${btn.dataset.paperWord}.docx`,
        `de-thi-${btn.dataset.paperWord}.docx`,
      ),
    );
  if (btn.dataset.campaignPaper) {
    const paper = byId(state.papers, btn.dataset.campaignPaper),
      campaign = paper && byId(state.campaigns, paper.campaignId);
    if (!paper || !campaign) return;
    if (paper.status === "DRAFT" && campaignEnded(campaign)) {
      el("campaign-detail-heading").textContent = paper.title + " · Chỉ xem";
      el("campaign-detail-body").innerHTML =
        `<div class="actions"><button type="button" class="btn secondary" data-campaign-paper-back="${html(campaign.id)}">Quay lại lịch thi</button></div><div class="status">Đề nháp của kỳ thi đã qua lịch · ${paper.selectedIds.length} câu</div>${paper.selectedIds
          .map((id, i) => {
            const q = byId(state.questions, id);
            return q
              ? `<div class="review-question"><strong>${i + 1}. ${html(q.stem)}</strong>${questionMediaMarkup(q.attachments,{scope:"paper"})}<ol type="A">${q.choices.map((choice, j) => `<li class="${q.correctIndex === j ? "correct" : ""}">${html(choice)}${q.correctIndex === j ? " ✓" : ""}</li>`).join("")}</ol></div>`
              : `<div class="review-question">${i + 1}. Không tìm thấy câu ${html(id)}</div>`;
          })
          .join("")}`;
      return;
    }
    el("campaign-detail-dialog").close();
    openPaper(paper.id);
    if (activePaper === paper.id) el("paper-review-open").click();
    return;
  }
  if (btn.dataset.campaignPaperBack) {
    const campaign = byId(state.campaigns, btn.dataset.campaignPaperBack);
    if (campaign) {
      el("campaign-detail-dialog").close();
      showCampaignDetail(campaign);
    }
    return;
  }
  if (p) return openPaper(p);
  if (lock) {
    openPaper(lock);
    el("paper-review-open").click();
    return;
  }
  if (x) return run(() => prepareExport(x));
});
function csvLines(source) {
  const s = source.replace(/^\uFEFF/, "");
  const delimiter = s.split(/\r?\n/, 1)[0].includes(";") ? ";" : ",";
  const result = [];
  let row = [],
    cell = "",
    quoted = false;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === '"') {
      if (quoted && s[i + 1] === '"') {
        cell += '"';
        i++;
      } else quoted = !quoted;
    } else if (!quoted && c === delimiter) {
      row.push(cell.trim());
      cell = "";
    } else if (!quoted && (c === "\n" || c === "\r")) {
      if (c === "\r" && s[i + 1] === "\n") i++;
      row.push(cell.trim());
      if (row.some(Boolean)) result.push(row);
      row = [];
      cell = "";
    } else cell += c;
  }
  if (quoted) throw Error("CSV có dấu nháy kép chưa đóng");
  row.push(cell.trim());
  if (row.some(Boolean)) result.push(row);
  return result.filter(
    (r, i) => !(i === 0 && /^(mã|ma|code|student)/i.test(r[0])),
  );
}
async function uploadOfficeFile(path, file, kind = "excel") {
  if (!file) throw Error("Chọn file Excel hoặc Word trước khi nhập");
  const lower = file.name.toLowerCase(),
    mime =
      kind === "word"
        ? "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        : "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
  if (
    !lower.endsWith(kind === "word" ? ".docx" : ".xlsx") ||
    file.size > 8_000_000
  )
    throw Error("Chỉ hỗ trợ file .xlsx/.docx tối đa 8 MB");
  const response = await fetch("/api" + path, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${await officeAccess()}`,
      "Content-Type": mime,
    },
    body: await file.arrayBuffer(),
  });
  const result = await response.json();
  if (!response.ok) throw Error(result.error || `HTTP ${response.status}`);
  return result;
}
async function downloadCredentials(role, entries, people) {
  if (!entries?.length) return;
  const rows = entries.map((entry) => ({
    ...entry,
    name: people.find((x) => x.code === entry.code)?.name || "",
  }));
  const res = await fetch("/api/credentials/export.xlsx", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${await officeAccess()}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ role, items: rows }),
  });
  if (!res.ok) {
    const r = await res.json().catch(() => ({}));
    throw Error(r.error || "Không xuất được Excel mã đăng nhập");
  }
  const a = document.createElement("a"),
    url = URL.createObjectURL(await res.blob());
  a.href = url;
  a.download = "tai-khoan-sinh-vien.xlsx";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1200);
}
function renderPinStudentOptions() {
  /* Danh sách PIN được xuất theo phòng; không cấp lại mã. */
}
el("students-template").onclick = () =>
  run(() =>
    downloadOfficeWorkbook("/students/template.xlsx", "mau-sinh-vien.xlsx"),
  );
el("proctors-template").onclick = () =>
  run(() =>
    downloadOfficeWorkbook("/proctors/template.xlsx", "mau-giam-thi.xlsx"),
  );
el("load-csv").onclick = () =>
  run(() => previewExcelFiles("students", el("students-file").files));
el("load-proctors").onclick = () =>
  run(() => previewExcelFiles("proctors", el("proctors-file").files));
el("auto-rooms").onclick = () =>
  run(async () => {
    const c = val("room-campaign"),
      subjectId = val("room-subject"),
      count = Number(val("room-count")),
      proctorsPerRoom = Number(val("proctors-per-room")),
      physicalCodes = [
        ...el("physical-room-inputs").querySelectorAll("input"),
      ].map((x) => x.value.trim());
    if (
      !Number.isInteger(count) ||
      count < 1 ||
      count > 50 ||
      physicalCodes.length !== count ||
      physicalCodes.some((x) => !x || x.length > 250) ||
      new Set(physicalCodes.map((x) => x.toUpperCase())).size !== count
    )
      throw Error("Cần đủ mã phòng máy, không để trống hoặc trùng mã.");
    if (!c || !subjectId)
      throw Error("Chọn kỳ thi và môn thi trước khi phân phòng");
    if (
      !(await confirmHandoff(
        "Xác nhận phân phòng",
        detailLine("Kỳ thi", byId(state.campaigns, c)?.name || "") +
          detailLine("Môn", nameOf(subjectId)) +
          detailLine("Số phòng", count) +
          detailLine("Phòng máy", physicalCodes.join(", ") || "Tự động") +
          '<p class="confirm-warning">Kiểm tra lại danh sách sinh viên và giám thị trước khi phân phòng.</p>',
        "Phân phòng",
      ))
    )
      return;
    const r = await api(`/campaigns/${c}/rooms/auto`, "POST", {
      subjectId,
      count,
      proctorsPerRoom,
      physicalCodes,
    });
    notice(`Đã phân ${r.rooms.length} phòng cho ${nameOf(subjectId)}`);
    await clearDraft("rooms");
    await refresh();
  });
el("import-results").onclick = () => run(prepareResultImport);
function syncResultSubjects() {
  const id = val("result-campaign"),
    picker = el("result-subject");
  if (id !== resultCampaignId) {
    resultCampaignId = id;
    resultReport = null;
    resultRequest++;
    picker.value = "";
    el("result-display").replaceChildren();
  }
  const c =
    byId(state.campaigns, id) || byId(state.archivedCampaigns || [], id);
  const selected = picker.value;
  const ids = [
    ...new Set(
      [
        ...(c?.subjectIds || []),
        ...(resultReport?.subjectIds || []),
        ...(resultReport?.rooms || []).map((r) => r.subjectId),
      ].filter(Boolean),
    ),
  ];
  picker.innerHTML =
    '<option value="">Tất cả môn thi</option>' +
    options(
      ids.map((id) => ({ id })),
      (s) => {
        const sub = byId(state.subjects, s.id);
        return sub ? `${sub.code} · ${sub.name}` : s.id;
      },
      selected,
    );
  picker.value = ids.includes(selected) ? selected : "";
  picker.disabled = !id || !ids.length;
  el("show-results").disabled = !id;
}
el("result-campaign").onchange = () => {
  syncResultSubjects();
  if (val("result-campaign")) el("show-results").click();
};
el("result-subject").onchange = () => {
  if (resultReport) drawResultReport();
  else if (val("result-campaign")) el("show-results").click();
};
el("show-results").onclick = () =>
  run(async () => {
    syncResultSubjects();
    const id = val("result-campaign");
    if (!id) return;
    const request = ++resultRequest,
      result = await api(`/reports/${encodeURIComponent(id)}`);
    if (request !== resultRequest || id !== val("result-campaign")) return;
    resultReport = result;
    syncResultSubjects();
    drawResultReport();
  });
function drawResultReport() {
  if (!resultReport || resultCampaignId !== val("result-campaign")) return;
  const selected = val("result-subject"),
    rooms = (resultReport.rooms || []).filter(
      (r) => !selected || r.subjectId === selected,
    );
  const total = rooms.reduce((n, r) => n + r.results.length, 0),
    completed = rooms.reduce(
      (n, r) => n + r.results.filter((s) => s.status !== "ABSENT").length,
      0,
    ),
    incidents = rooms.reduce((n, r) => n + r.incidents.length, 0);
  const graded = rooms
    .flatMap((r) => r.results)
    .filter((s) => ["SUBMITTED", "AUTO_SUBMITTED"].includes(s.status));
  const avg = graded.length
    ? (graded.reduce((n, s) => n + (s.total ? s.correct / s.total : 0), 0) /
        graded.length) *
      100
    : 0;
  const statusCounts = {
    SUBMITTED: 0,
    AUTO_SUBMITTED: 0,
    ABSENT: 0,
    DISQUALIFIED: 0,
  };
  for (const r of rooms)
    for (const s of r.results)
      statusCounts[s.status] = (statusCounts[s.status] || 0) + 1;
  const bars = Object.entries(statusCounts)
    .map(
      ([k, n]) =>
        `<div class="result-dist-row"><span>${html(statusLabel(k))}</span><div class="bar-track">${bar(total ? (n / total) * 100 : 0, 100, "Tiến độ")}</div><strong>${n}</strong></div>`,
    )
    .join("");
  const roomRows = rooms.map((r) => {
    const n = r.results.length,
      students = r.results.filter((s) => s.status !== "ABSENT").length,
      gradedRoom = r.results.filter((s) =>
        ["SUBMITTED", "AUTO_SUBMITTED"].includes(s.status),
      ),
      correct = gradedRoom.length
        ? (gradedRoom.reduce(
            (a, s) => a + (s.total ? s.correct / s.total : 0),
            0,
          ) /
            gradedRoom.length) *
          100
        : 0;
    return row([
      html(r.subjectId ? nameOf(r.subjectId) : "Chưa xác định môn thi"),
      `<strong>${html(r.code)} · ${html(r.physicalCode)}</strong>`,
      r.imported ? "Đã nhận" : "Chưa nhận",
      `${n}/${r.expectedStudents || n}`,
      students,
      `${correct.toFixed(1)}%`,
      r.incidents.length,
      `<button class="btn secondary" data-view-result-room="${html(r.id)}" data-result-subject="${html(r.subjectId || "")}">Xem</button> <button class="btn secondary" data-incident-campaign="${html(resultReport.campaign.id)}" data-incident-subject="${html(r.subjectId || "")}" data-incident-room="${html(r.code)}">Xem sự cố</button>`,
    ]);
  });
  el("result-display").innerHTML =
    `<div class="result-stats"><article><span>Bài đã nhận</span><strong>${total}</strong></article><article><span>Đã dự thi</span><strong>${completed}</strong></article><article><span>Tỷ lệ đúng TB (bài được chấm)</span><strong>${avg.toFixed(1)}%</strong></article><article><span>Sự cố</span><strong>${incidents}</strong></article></div><div class="panel result-overview"><h3>Phân phối trạng thái dự thi</h3>${bars}</div><div class="result-room-table">${table(["Môn thi", "Phòng thi", "Nhập kết quả", "Bài nhận", "Dự thi", "Tỷ lệ đúng TB", "Sự cố", "Chi tiết"], roomRows)}</div>`;
}
const studentSearchForm = document.querySelector("[data-result-student-form]");
let studentSearchRequest = 0;
studentSearchForm.addEventListener("submit", e => {
  e.preventDefault();
  const form = new FormData(studentSearchForm), request = ++studentSearchRequest;
  const host = document.querySelector("[data-result-student-matches]");
  run(async () => {
    const params = new URLSearchParams({code:String(form.get("studentCode")).trim(),name:String(form.get("studentName")).trim()});
    const found = await api("/reports/student-search?"+params);
    if (request !== studentSearchRequest) return;
    host.innerHTML = found.results.length ? table(["Kỳ thi","Môn thi","Phòng","MSSV","Họ tên","Trạng thái","Đúng/Tổng","Điểm","Chi tiết"],found.results.map(r=>row([
      html(r.campaignName),html(r.subjectName),html(r.roomCode),html(r.studentCode),html(r.studentName),html(statusLabel(r.status)),
      r.status==="DISQUALIFIED" ? "—" : `${r.correct}/${r.total}`,
      r.recordedScore ? html(`${r.recordedScore.score}/${r.recordedScore.maxScore}`) : "—",
      `<button type="button" class="btn secondary" data-result-search-campaign="${html(r.campaignId)}" data-result-search-room="${html(r.roomId)}" data-result-search-code="${html(r.studentCode)}">Chi tiết</button>`
    ]))) : '<p>Không tìm thấy bài thi đã nhận khớp MSSV và họ tên.</p>';
  });
});
document.querySelector("[data-result-student-matches]").addEventListener("click",e=>{
  const button=e.target.closest("[data-result-search-campaign]");
  if(!button) return;
  run(async()=>{
    const id=button.dataset.resultSearchCampaign;
    el("result-campaign").value=id;
    syncResultSubjects();
    const request=++resultRequest;
    const report=await api("/reports/"+encodeURIComponent(id));
    if(request!==resultRequest) return;
    if (!Array.from(el("result-campaign").options).some(option=>option.value===id)) {
      el("result-campaign").add(new Option(report.campaign?.name || id,id));
      el("result-campaign").value=id;
    }
    resultCampaignId=id; resultReport=report;
    syncResultSubjects(); drawResultReport();
    openRoomResult(button.dataset.resultSearchRoom);
    await openStudentResult(button.dataset.resultSearchCode);
  });
});
let viewedResultRoom = null;
function openRoomResult(id) {
  const r = resultReport?.rooms.find((x) => x.id === id);
  if (!r) return;
  viewedResultRoom = { id, campaignId: resultReport.campaign.id };
  el("result-room-title").textContent =
    `${r.code} · ${r.physicalCode} — ${nameOf(r.subjectId) || "Môn thi"}`;
  const counts = [...new Set(r.results.map((x) => x.total))];
  el("result-room-body").innerHTML =
    `<p><strong>Giám thị:</strong> ${r.proctors.map((p) => html(p.code + " · " + p.name)).join(" / ") || "—"}</p><p><strong>Tổng số câu:</strong> ${counts.length ? html(counts.join(" / ")) : "Chưa có dữ liệu"}</p>${table(
      [
        "MSSV",
        "Họ tên",
        "Trạng thái",
        "Đã trả lời",
        "Đúng",
        "Sai",
        "Điểm ghi nhận",
        "Chi tiết",
      ],
      r.results.map((s) =>
        row([
          html(s.studentCode),
          html(s.studentName || "—"),
          html(statusLabel(s.status)),
          s.answered,
          s.status === "DISQUALIFIED" ? "—" : s.correct,
          s.status === "DISQUALIFIED" ? "—" : s.wrong,
          s.recordedScore
            ? html(
                `${s.recordedScore.score}/${s.recordedScore.maxScore} (v${s.recordedScore.version})`,
              )
            : "—",
          `<button class="btn secondary" data-view-student-result="${html(s.studentCode)}">Chi tiết</button>`,
        ]),
      ),
    )}<h3>Sự cố phòng (${r.incidents.length})</h3>${table(
      [
        "Thời gian",
        "Sinh viên",
        "Loại",
        "Nội dung",
        "Trạng thái",
        "Kết quả xử lý",
        "Minh chứng",
      ],
      r.incidents.map((i) =>
        row([
          fmt(i.at),
          html(i.studentCode || "Toàn phòng"),
          html(i.category),
          html(i.message),
          html(
            {
              NEW: "Chưa tiếp nhận",
              ACKNOWLEDGED: "Đang xử lý",
              RESOLVED: "Đã xử lý",
            }[i.status] || "Chưa tiếp nhận",
          ),
          html(i.resolution || "—"),
          (i.attachments?.length
            ? i.attachments
            : i.attachment
              ? [i.attachment]
              : []
          )
            .map(
              (file, j) =>
                `<button class="btn secondary" data-evidence="${html(i.id)}" data-evidence-index="${j}">${html(file.name)}</button>`,
            )
            .join(" ") || "—",
        ]),
      ),
    )}<h3>Nhật ký quyết định (${(r.audit || []).length})</h3>${table(
      ["Thời gian", "Quyết định", "Đối tượng", "Số phút", "Lý do"],
      (r.audit || []).map((a) =>
        row([
          fmt(a.at),
          html(
            {
              ROOM_STARTED: "Mở ca",
              TIME_EXTENDED: "Cộng giờ sinh viên",
              ROOM_TIME_EXTENDED: "Cộng giờ phòng",
              ROOM_FORCE_STOPPED: "Ngừng thi",
              RESULT_EXPORTED: "Xuất kết quả",
              INCIDENT_REPORTED: "Báo sự cố",
              INCIDENT_STATUS_CHANGED: "Xử lý sự cố",
              STUDENT_SESSION_RELEASED: "Thu hồi phiên",
            }[a.action] || a.action,
          ),
          html(a.studentCode || a.studentCodes?.join(", ") || "Toàn phòng"),
          html(a.minutes || "—"),
          html(a.reason || "—"),
        ]),
      ),
    )}`;
  if (!el("result-room-dialog").open) el("result-room-dialog").showModal();
}
function attemptEventDescription(e) {
  const details = [];
  if (e.displayNumber) details.push(`Câu ${e.displayNumber}`);
  else if (e.questionId) details.push(`Mã câu ${e.questionId}`);
  if (Number.isInteger(e.displayChoice))
    details.push(`Chọn ${"ABCD"[e.displayChoice]}`);
  if (Number.isInteger(e.previousDisplayChoice))
    details.push(`Đổi từ ${"ABCD"[e.previousDisplayChoice]}`);
  else if (Number.isInteger(e.previousChoice))
    details.push(`Đổi từ phương án gốc ${"ABCD"[e.previousChoice]}`);
  if (typeof e.marked === "boolean")
    details.push(e.marked ? "Đánh dấu" : "Bỏ đánh dấu");
  if (e.visibility) details.push(`${e.previous || "—"} → ${e.visibility}`);
  if (e.minutes) details.push(`${e.minutes} phút`);
  if (e.reason) details.push(e.reason);
  if (e.status) details.push(statusLabel(e.status));
  return details.join(" · ") || "—";
}
const attemptEventLabel = (action) =>
  ({
    ATTEMPT_STARTED: "Vào bài thi",
    ANSWER_SAVED: "Lưu đáp án",
    QUESTION_MARKED: "Đánh dấu câu",
    QUESTION_VIEWED: "Chuyển câu",
    STUDENT_VISIBILITY_CHANGED: "Thay đổi hiển thị",
    STUDENT_RECONNECTED: "Kết nối lại",
    STUDENT_LOGGED_IN: "Đăng nhập",
    STUDENT_LOGGED_OUT: "Đăng xuất",
    STUDENT_SUBMITTED: "Nộp bài",
    ATTEMPT_AUTO_SUBMITTED: "Tự nộp",
    STUDENT_DISQUALIFIED: "Đình chỉ",
    TIME_EXTENDED: "Cộng giờ",
    ROOM_TIME_EXTENDED: "Cộng giờ phòng",
    ROOM_STARTED: "Mở ca",
    ROOM_FORCE_STOPPED: "Buộc kết thúc",
    INCIDENT_REPORTED: "Ghi nhận sự cố",
    STUDENT_SESSION_RELEASED: "Thu hồi phiên",
  })[action] || action;
async function openStudentResult(code) {
  const room = viewedResultRoom;
  if (!room) return;
  const d = await api(
    `/reports/${encodeURIComponent(room.campaignId)}/rooms/${encodeURIComponent(room.id)}/students/${encodeURIComponent(code)}`,
  );
  if (viewedResultRoom !== room || !el("result-room-dialog").open) return;
  el("result-student-title").textContent =
    `${d.studentCode} · ${d.studentName || "Chi tiết bài làm"}`;
  const timing = [
    ["Vào bài", d.enteredAt],
    ["Hạn nộp", d.deadlineAt],
    ["Kết thúc", d.submittedAt],
    ["Bắt đầu ghi chi tiết", d.recordedFrom],
  ]
    .map(
      ([label, value]) =>
        `<p><strong>${label}:</strong> ${value ? html(fmt(value)) : "Chưa có dữ liệu"}</p>`,
    )
    .join("");
  el("result-student-body").innerHTML =
    `<div class="result-attempt-meta"><p><strong>Trạng thái:</strong> ${html(statusLabel(d.status))}</p><p><strong>Tổng số câu:</strong> ${d.total}</p><p><strong>Đã làm / đúng / sai:</strong> ${d.status === "DISQUALIFIED" ? "Không chấm bài đình chỉ" : `${d.answered} / ${d.correct} / ${d.wrong}`}</p>${timing}<p><strong>Chuyển hiển thị:</strong> ${d.presence ? d.presence.visibilityChanges : "Chưa có dữ liệu"}</p></div>${!d.displayedOrderRecorded ? '<p class="field-note">Gói cũ không có thứ tự hiển thị cá nhân. Danh sách dưới đây theo đề gốc; không suy diễn lịch sử chưa được ghi.</p>' : ""}${d.status === "DISQUALIFIED" ? '<p class="status error">Bài đình chỉ không tính điểm. Các lựa chọn dưới đây chỉ là minh chứng đã ghi trước khi đình chỉ.</p>' : ""}<h3>Chi tiết câu trả lời</h3><div class="attempt-question-list">${d.questions.map((q) => `<article class="attempt-question"><h4>Câu ${q.number}. ${html(q.stem)}</h4>${questionMediaMarkup(q.attachments)}${q.options.map((o) => `<div class="attempt-option ${o.selected ? "selected" : ""} ${o.correct ? "correct" : ""}"><span>${html(o.letter)}. ${html(o.text)}</span><small>${o.selected ? "Đã chọn " : ""}${o.correct ? "· Đáp án đúng" : ""}</small></div>`).join("")}<p class="field-note">${q.options.some((o) => o.selected) ? "Đã trả lời" : "Chưa trả lời / không có dữ liệu"} · ${q.marked === true ? "Đã đánh dấu" : q.marked === false ? "Không đánh dấu" : "Không có thông tin đánh dấu"} · Lưu cuối: ${q.lastSavedAt ? html(fmt(q.lastSavedAt)) : "—"}</p></article>`).join("") || "Chưa có bản chụp câu hỏi"}</div><h3>Nhật ký bài làm</h3>${table(
      ["Thời điểm", "Thao tác", "Chi tiết"],
      (d.events || []).map((e) =>
        row([
          html(fmt(e.at)),
          html(attemptEventLabel(e.action)),
          html(attemptEventDescription(e)),
        ]),
      ),
    )}`;
  const history = d.scoreVersions || [],
    last = history.at(-1);
  const section = document.createElement("section");
  section.className = "panel";
  section.innerHTML = `<h3>Lịch sử điểm / Phúc khảo</h3><p class="field-note">Điểm nhập theo thang do Khảo thí xác nhận. Không tự quy đổi số câu đúng và không sửa bài làm gốc. ${last ? "Mọi thay đổi tạo phiên bản mới." : "Chưa có điểm gốc được xác nhận."}</p>${table(
    ["Phiên bản", "Loại", "Điểm", "Lý do", "Người ghi", "Thời điểm"],
    history.map((v) =>
      row([
        v.version,
        v.kind === "INITIAL" ? "Điểm gốc" : "Phúc khảo",
        `${v.score}/${v.maxScore}`,
        html(v.reason),
        html(v.actor),
        html(fmt(v.createdAt)),
      ]),
    ),
  )}<button type="button" class="btn secondary" data-score-export>Xuất lịch sử điểm Excel</button>${["SUBMITTED", "AUTO_SUBMITTED"].includes(d.status) ? `<form data-score-form><label>${last ? "Điểm phúc khảo" : "Điểm gốc"}<input name="score" type="number" min="0" max="${last?.maxScore ?? 1000}" step="0.01" required></label><label>Thang điểm<input name="maxScore" type="number" min="0.01" max="1000" step="0.01" value="${last?.maxScore ?? ""}" ${last ? "readonly" : ""} required></label><label>Lý do<textarea name="reason" minlength="8" maxlength="1000" required></textarea></label><button type="submit" class="btn">${last ? "Lưu phiên bản phúc khảo" : "Xác nhận điểm gốc"}</button></form>` : ""}`;
  el("result-student-body").prepend(section);
  section.querySelector("[data-score-export]").onclick = () =>
    run(() =>
      downloadOfficeWorkbook(
        `/reports/${encodeURIComponent(room.campaignId)}/score-versions.xlsx`,
        "lich-su-diem.xlsx",
      ),
    );
  const form = section.querySelector("[data-score-form]");
  if (form)
    form.onsubmit = (e) => {
      e.preventDefault();
      void run(async () => {
        const f = new FormData(form);
        const path = `/reports/${encodeURIComponent(room.campaignId)}/rooms/${encodeURIComponent(room.id)}/students/${encodeURIComponent(code)}/score-versions`;
        await api(path, "POST", {
          expectedVersion: last?.version || 0,
          score: Number(f.get("score")),
          maxScore: Number(f.get("maxScore")),
          reason: String(f.get("reason")),
        });
        el("result-student-dialog").close();
        const fresh = await api(
          `/reports/${encodeURIComponent(room.campaignId)}`,
        );
        if (viewedResultRoom !== room) return;
        resultReport = fresh;
        openRoomResult(room.id);
        await openStudentResult(code);
      });
    };
  el("result-student-dialog").showModal();
}
el("result-room-close").onclick = () => el("result-room-dialog").close();
el("result-student-close").onclick = () => el("result-student-dialog").close();
el("result-room-dialog").addEventListener("close", () => {
  viewedResultRoom = null;
});
document.addEventListener("click", (e) => {
  const room = e.target.closest("[data-view-result-room]"),
    student = e.target.closest("[data-view-student-result]");
  if (room) openRoomResult(room.dataset.viewResultRoom);
  if (student)
    void run(() => openStudentResult(student.dataset.viewStudentResult));
});
// Faculty workspace controls. These helpers extend the existing API workflow;
// editing drafts are not published until an operator explicitly saves them.
let paperChosen = new Set();
let manualPage = 0;
const manualPageSize = 40;
let draftLoaded = false;
const dirtySections = new Set();
const draftRevisions = new Map(),
  clearingDrafts = new Set();
let draftSaveTask = null;
const sectionForForm = {
  "form-subject": "subjects",
  "form-matrix": "matrices",
  "form-question": "questions",
  "form-campaign": "campaigns",
  "form-paper": "papers",
};
const formattedNumber = (value) => Number(value || 0).toLocaleString("vi-VN");
function markDraft(section) {
  if (!token()) return;
  draftRevisions.set(section, (draftRevisions.get(section) || 0) + 1);
  dirtySections.add(section);
  el("draft-indicator").textContent = "Có thay đổi chưa lưu";
  el("draft-indicator").classList.add("unsaved");
}
async function clearDraft(section) {
  const revision = (draftRevisions.get(section) || 0) + 1;
  draftRevisions.set(section, revision);
  dirtySections.delete(section);
  clearingDrafts.add(section);
  try {
    if (draftSaveTask) await draftSaveTask;
    await api(`/ui-drafts?section=${encodeURIComponent(section)}`, "DELETE");
  } catch {
  } finally {
    clearingDrafts.delete(section);
  }
  if (draftRevisions.get(section) === revision) {
    el("draft-indicator").textContent = "Đã lưu bản chính";
    el("draft-indicator").classList.remove("unsaved");
  }
}
function renderSubjectRows(rows) {
  const wrap = el("subject-outcome-rows");
  wrap.replaceChildren();
  for (const entry of rows.length ? rows : [{ code: "", title: "" }]) {
    const r = document.createElement("div");
    r.className = "outcome-row";
    r.innerHTML = `<input class="outcome-code" aria-label="Mã CĐR" placeholder="CĐR / Chương" value="${html(entry.code)}"/><input class="outcome-title" aria-label="Tên CĐR" placeholder="Tên chuẩn đầu ra" value="${html(entry.title)}"/><button type="button" class="btn secondary outcome-remove" aria-label="Xóa dòng">×</button>`;
    wrap.append(r);
  }
}
function readSubjectRows() {
  const rows = [
    ...document.querySelectorAll("#subject-outcome-rows .outcome-row"),
  ].map((r) => ({
    code: r.querySelector(".outcome-code").value.trim(),
    title: r.querySelector(".outcome-title").value.trim(),
  }));
  if (!rows.length || rows.some((r) => !r.code || !r.title))
    throw Error("Nhập đầy đủ mã và tên cho từng dòng CĐR");
  if (new Set(rows.map((r) => r.code.toUpperCase())).size !== rows.length)
    throw Error("Mã CĐR không được trùng");
  return rows;
}
renderSubjectRows([{ code: "", title: "" }]);
el("subject-add-outcome").onclick = () => {
  if (
    document.querySelectorAll("#subject-outcome-rows .outcome-row").length >=
    100
  ) {
    notice("Tối đa 100 CĐR", true);
    return;
  }
  const rows = readSubjectRowsLoose();
  rows.push({ code: "", title: "" });
  renderSubjectRows(rows);
  document
    .querySelector(
      "#subject-outcome-rows .outcome-row:last-child .outcome-code",
    )
    .focus();
  markDraft("subjects");
};
function readSubjectRowsLoose() {
  return [
    ...document.querySelectorAll("#subject-outcome-rows .outcome-row"),
  ].map((r) => ({
    code: r.querySelector(".outcome-code").value,
    title: r.querySelector(".outcome-title").value,
  }));
}
el("subject-outcome-rows").addEventListener("click", (e) => {
  if (!e.target.closest(".outcome-remove")) return;
  const row = e.target.closest(".outcome-row");
  if (
    document.querySelectorAll("#subject-outcome-rows .outcome-row").length <= 1
  ) {
    row.querySelectorAll("input").forEach((i) => (i.value = ""));
  } else row.remove();
  markDraft("subjects");
});
function renderDashboardExtras() {
  const now = Date.now();
  const underway = [],
    upcoming = [];
  const nextTimes = new Map();
  for (const c of state.campaigns) {
    const sessions = campaignSessions(c)
      .map((s) => ({
        start: Date.parse(s.plannedStart || ""),
        end:
          Date.parse(s.plannedStart || "") + Number(s.durationMinutes) * 60000,
      }))
      .filter(
        (s) =>
          Number.isFinite(s.start) && Number.isFinite(s.end) && s.end > s.start,
      );
    if (sessions.some((s) => now >= s.start && now < s.end)) underway.push(c);
    else if (sessions.some((s) => s.start > now)) {
      upcoming.push(c);
      nextTimes.set(
        c.id,
        Math.min(...sessions.filter((s) => s.start > now).map((s) => s.start)),
      );
    }
  }
  upcoming.sort((a, b) => nextTimes.get(a.id) - nextTimes.get(b.id));
  const card = (c) => {
    const papers = state.papers.filter((p) => p.campaignId === c.id);
    const exported = c.rooms.filter((r) => r.exports?.length).length;
    const imported = c.rooms.filter(
      (r) => r.exports?.length && r.exports.every((e) => e.importedAt),
    ).length;
    return `<article class="live-campaign"><div><strong>${html(c.name)}</strong><div class="field-help">${html(c.code)} · ${html(campaignDateLabel(c))}</div><div class="live-meta"><span class="tag">${papers.length}/${c.subjectIds.length} đề · ${papers.filter((p) => p.status === "LOCKED").length} đã khóa</span><span class="tag">${exported}/${c.rooms.length} phòng đã xuất</span><span class="tag">${imported}/${c.rooms.length} phòng trả kết quả</span></div></div><button type="button" class="btn secondary" data-dashboard-campaign="${html(c.id)}">Xem kỳ thi</button></article>`;
  };
  el("live-campaigns").innerHTML = underway.length
    ? `<div class="live-caption">Đang trong khung giờ dự kiến · ${underway.length} kỳ thi</div>${underway.map(card).join("")}`
    : '<div class="chart-empty">Không có kỳ thi trong khung giờ dự kiến.</div>';
  if (upcoming.length)
    el("live-campaigns").innerHTML +=
      `<div class="live-caption">Sắp diễn ra</div>${upcoming.slice(0, 3).map(card).join("")}`;
  el("dashboard-updated").textContent =
    "Theo lịch dự kiến · không phải tín hiệu trực tiếp từ LAN";
  const max = Math.max(
    1,
    ...state.subjects.map(
      (s) => state.questions.filter((q) => q.subjectId === s.id).length,
    ),
  );
  el("subject-chart").innerHTML = state.subjects.length
    ? state.subjects
        .slice(0, 8)
        .map((s) => {
          const n = state.questions.filter((q) => q.subjectId === s.id).length;
          return `<div class="chart-item"><span title="${html(s.name)}">${html(s.code)}</span><div class="bar-track">${bar(((n / max) * 100).toFixed(2), 100, "Tiến độ")}</div><strong>${formattedNumber(n)}</strong></div>`;
        })
        .join("")
    : '<div class="chart-empty">Chưa có môn.</div>';
  const count = state.campaigns.reduce(
      (a, c) => a + c.rooms.filter((r) => r.exports?.length).length,
      0,
    ),
    got = state.campaigns.reduce(
      (a, c) =>
        a +
        c.rooms.filter(
          (r) => r.exports?.length && r.exports.every((e) => e.importedAt),
        ).length,
      0,
    );
  el("result-progress").innerHTML =
    `<div class="progress-summary"><strong>${got}/${count}</strong><span>phòng đã gửi kết quả trong số phòng đã xuất gói</span></div><div class="bar-track">${bar(count ? (got / count) * 100 : 0, 100, "Tiến độ")}</div>`;
}
// One subject per new matrix, fixed 6 difficulty columns; historic multi-subject matrices remain readable.
function matrixRowsDisplay(rows) {
  const subjects = [...new Set(rows.map((r) => r.subjectId))];
  return subjects
    .map((sid) => {
      const sub = byId(state.subjects, sid),
        codes = [
          ...new Set(
            rows.filter((r) => r.subjectId === sid).map((r) => r.outcomeCode),
          ),
        ];
      return `<div class="matrix-read-group"><h4>${html(sub?.code || "")} · ${html(sub?.name || "")}</h4><div class="tablewrap"><table class="matrix-grid-table"><thead><tr><th scope="col">CĐR / Chương</th>${[1, 2, 3, 4, 5, 6].map((d) => `<th scope="col">M${d}</th>`).join("")}<th>Tổng</th></tr></thead><tbody>${codes
        .map((code) => {
          const cells = [1, 2, 3, 4, 5, 6].map(
            (d) =>
              rows.find(
                (r) =>
                  r.subjectId === sid &&
                  r.outcomeCode === code &&
                  r.difficulty === d,
              )?.count || 0,
          );
          return `<tr><th scope="row">${html(code)}</th>${cells.map((n) => `<td class="${n ? "" : "matrix-zero"}">${n}</td>`).join("")}<td><strong>${cells.reduce((a, b) => a + b, 0)}</strong></td></tr>`;
        })
        .join("")}</tbody></table></div></div>`;
    })
    .join("");
}
function matrixAllocationHint(available, count) {
  const { total, remaining, shortage } = allocationStatus(available, count);
  const minimum = count > 0 && count < 5;
  return `<small class="matrix-availability${shortage ? " is-short" : minimum ? " is-invalid" : !total ? " is-empty" : ""}" title="Số chưa phân bổ / số có trong cùng môn, CĐR và mức độ; không trừ câu khỏi ngân hàng">${total ? `Còn <strong>${formattedNumber(remaining)}/${formattedNumber(total)}</strong> câu` : "Kho trống"}${shortage ? `<span>Thiếu ${formattedNumber(shortage)} câu</span>` : minimum ? "<span>Ít nhất 5 câu/ô</span>" : ""}</small>`;
}
function renderMatrixEditor() {
  const sid = val("matrix-subject"),
    subject = byId(state.subjects, sid),
    outcomes = subject?.outcomes || [];
  const output = el("matrix-edit-rows");
  if (!outcomes.length) {
    output.innerHTML =
      '<div class="chart-empty">Chọn môn đã khai báo CĐR để tạo ma trận.</div>';
    el("matrix-grid-count").textContent = "0 câu";
    return;
  }
  const heading =
    '<thead><tr><th scope="col">Chuẩn đầu ra / Chương</th>' +
    [1, 2, 3, 4, 5, 6].map((d) => `<th scope="col">Mức ${d}</th>`).join("") +
    "<th>Tổng</th></tr></thead>";
  const tbody = outcomes
    .map((o) => {
      const cells = [1, 2, 3, 4, 5, 6].map((d) => {
        const old = matrixRows.find(
          (r) =>
            r.subjectId === sid &&
            r.outcomeCode === o.code &&
            r.difficulty === d,
        );
        const available = matrixAvailability({
          subjectId: sid,
          outcomeCode: o.code,
          difficulty: d,
          count: 0,
        });
        return `<td class="${old?.count ? "" : "matrix-zero"}"><input class="matrix-cell" type="number" min="0" max="200" step="1" value="${old?.count || 0}" data-outcome="${html(o.code)}" data-difficulty="${d}" aria-label="${html(o.code)} mức ${d}"/>${matrixAllocationHint(available, old?.count || 0)}</td>`;
      });
      const total = matrixRows
        .filter((r) => r.subjectId === sid && r.outcomeCode === o.code)
        .reduce((n, r) => n + r.count, 0);
      return `<tr><th scope="row"><strong>${html(o.code)}</strong><small>${html(o.title)}</small></th>${cells.join("")}<td class="matrix-row-sum" data-row="${html(o.code)}">${total}</td></tr>`;
    })
    .join("");
  output.innerHTML = `<div class="tablewrap"><table class="matrix-grid-table">${heading}<tbody>${tbody}</tbody></table></div>`;
  updateMatrixTotals();
}
function updateMatrixTotals() {
  const sid = val("matrix-subject");
  for (const elrow of document.querySelectorAll(".matrix-row-sum"))
    elrow.textContent = matrixRows
      .filter((r) => r.subjectId === sid && r.outcomeCode === elrow.dataset.row)
      .reduce((n, r) => n + r.count, 0);
  const all = matrixRows.reduce((n, r) => n + r.count, 0);
  el("matrix-grid-count").textContent = `${all} câu · ${matrixRows.length} ô`;
  el("matrix-edit-total").textContent = `Tổng ${all} câu hỏi`;
}
el("matrix-edit-rows").addEventListener("input", (e) => {
  const input = e.target.closest(".matrix-cell");
  if (!input) return;
  const count = Number(input.value);
  input.closest("td")?.classList.toggle("matrix-zero", count === 0);
  const sid = val("matrix-subject"),
    code = input.dataset.outcome,
    difficulty = Number(input.dataset.difficulty);
  const available = matrixAvailability({
    subjectId: sid,
    outcomeCode: code,
    difficulty,
    count,
  });
  input.nextElementSibling.outerHTML = matrixAllocationHint(available, count);
  const invalid =
    !Number.isInteger(count) ||
    count < 0 ||
    count > 200 ||
    (count > 0 && count < 5);
  input.setAttribute("aria-invalid", String(invalid));
  if (!Number.isInteger(count) || count < 0 || count > 200) {
    input.setCustomValidity("Nhập từ 0 đến 200");
    return;
  }
  if (count > 0 && count < 5) {
    input.setCustomValidity("Mỗi ô có câu phải có ít nhất 5 câu");
    return;
  }
  input.setCustomValidity("");
  matrixRows = matrixRows.filter(
    (r) =>
      !(
        r.subjectId === sid &&
        r.outcomeCode === code &&
        r.difficulty === difficulty
      ),
  );
  if (count > 0)
    matrixRows.push({ subjectId: sid, outcomeCode: code, difficulty, count });
  updateMatrixTotals();
  markDraft("matrices");
});
el("matrix-subject").onchange = async () => {
  if (
    !editingMatrix &&
    matrixRows.length &&
    matrixRows.some((r) => r.subjectId !== val("matrix-subject"))
  ) {
    if (
      !(await confirmUi(
        "Đổi môn sẽ bỏ phân bổ của môn trước đang nhập. Tiếp tục?",
      ))
    ) {
      el("matrix-subject").value = matrixRows[0].subjectId;
      return;
    }
    matrixRows = [];
  }
  if (
    editingMatrix &&
    matrixRows.some((r) => r.subjectId !== val("matrix-subject"))
  )
    notice(
      "Ma trận lịch sử có nhiều môn; các ô khác vẫn được giữ lại để bảo toàn dữ liệu cũ.",
    );
  renderMatrixOutcome();
  renderMatrixEditor();
  markDraft("matrices");
};
// Apply only the chosen subject allocation. Other subjects remain unchanged for historic combined matrices.
el("matrix-barem").onchange = async () => {
  const template = byId(state.matrices, val("matrix-barem"));
  if (!template) return;
  const sid = val("matrix-subject");
  if (template.rows.some((r) => r.subjectId !== sid)) {
    notice("Barem không thuộc môn đã chọn", true);
    return;
  }
  if (
    matrixRows.some((r) => r.subjectId === sid) &&
    !(await confirmUi("Thay phân bổ hiện tại của môn này bằng barem đã lưu?"))
  )
    return;
  matrixRows = matrixRows
    .filter((r) => r.subjectId !== sid)
    .concat(template.rows.map((r) => ({ ...r })));
  if (!editingMatrix) {
    el("form-matrix").elements.name.value ||= template.name + " (bản mới)";
  }
  renderMatrixEditor();
  markDraft("matrices");
  notice("Đã đưa các chỉ tiêu từ barem vào bảng. Hãy kiểm tra và lưu ma trận.");
};
function drawOutcomeFilter() {
  const subject = byId(state.subjects, val("qfilter")),
    input = el("qoutcome-filter"),
    previous = input.value;
  el("qoutcome-field").classList.toggle("hidden", !subject);
  input.disabled = !subject;
  const codes = subject ? subject.outcomes || [] : [];
  input.innerHTML =
    '<option value="ALL">Tất cả CĐR</option>' +
    codes
      .map(
        (o) =>
          `<option value="${html(o.code)}">${html(o.code)} · ${html(o.title)}</option>`,
      )
      .join("");
  input.value = codes.some((o) => o.code === previous) ? previous : "ALL";
}
function renderCampaignSubjectChoices() {
  const select = el("campaign-subjects"),
    wrap = el("campaign-subject-checkboxes");
  const choices = [...select.options];
  wrap.innerHTML = choices
    .map(
      (o) =>
        `<label class="subject-option"><input type="checkbox" value="${html(o.value)}" ${o.selected ? "checked" : ""} ${select.disabled ? "disabled" : ""}/><span>${html(o.textContent)}</span></label>`,
    )
    .join("");
  const count = choices.filter((x) => x.selected).length;
  el("campaign-subject-summary").textContent = count
    ? `${count} môn đã chọn`
    : "Chọn môn trong kỳ thi";
  renderCampaignSessionRows();
}
// Date-only campaign range; exact start/end is exclusively a subject schedule.
function campaignSessions(c) {
  return c.subjectExams?.length
    ? c.subjectExams
    : (c.subjectIds || []).map((subjectId) => ({
        subjectId,
        plannedStart: c.plannedStart,
        durationMinutes: c.durationMinutes,
      }));
}
function localDatetime(ms) {
  if (!Number.isFinite(ms)) return "";
  const iso = new Date(ms + 7 * 3600000).toISOString();
  return iso.slice(0, iso.endsWith(":00.000Z") ? 16 : 23).replace(/\.000$/, "");
}
function parseSchoolDatetime(value) {
  return value ? Date.parse(value + "+07:00") : NaN;
}
function campaignCalendarDates(c) {
  const windows = campaignSessions(c)
    .filter(
      (s) =>
        s.plannedStart &&
        Number.isFinite(Date.parse(s.plannedStart)) &&
        Number(s.durationMinutes) > 0,
    )
    .map((s) => [
      Date.parse(s.plannedStart),
      Date.parse(s.plannedStart) + Number(s.durationMinutes) * 60000,
    ]);
  return {
    start:
      c.plannedStartDate ||
      (windows.length
        ? localDatetime(Math.min(...windows.map((w) => w[0]))).slice(0, 10)
        : ""),
    end:
      c.plannedEndDate ||
      (windows.length
        ? localDatetime(Math.max(...windows.map((w) => w[1]))).slice(0, 10)
        : ""),
  };
}
function campaignDateLabel(c) {
  const { start, end } = campaignCalendarDates(c),
    label = (d) => (d ? d.split("-").reverse().join("-") : "—");
  return `${label(start)} – ${label(end)}`;
}
function readCampaignSessionRows() {
  return [
    ...el("campaign-session-rows").querySelectorAll("[data-session-subject]"),
  ].map((r) => ({
    subjectId: r.dataset.sessionSubject,
    plannedStart: r.querySelector("[data-session-start]").value,
    plannedEnd: r.querySelector("[data-session-end]").value,
    durationMinutes: r.querySelector("[data-session-duration]").value,
  }));
}
function renderCampaignSessionRows(saved) {
  const root = el("campaign-session-rows");
  if (!root) return;
  const old = new Map(
    (saved || readCampaignSessionRows()).map((s) => [s.subjectId, s]),
  );
  const campaign = byId(state.campaigns, activeCampaign);
  const ids = [...el("campaign-subjects").selectedOptions].map((o) => o.value);
  root.innerHTML = ids.length
    ? `<table class="campaign-subject-time-table"><thead><tr><th>Môn thi</th><th>Thời lượng (phút)</th><th>Dự kiến bắt đầu</th><th>Dự kiến kết thúc</th></tr></thead><tbody>${ids
        .map((id) => {
          const session =
            old.get(id) ||
            (campaign
              ? campaignSessions(campaign).find((s) => s.subjectId === id)
              : null);
          const locked = campaign && subjectFrozen(campaign, id);
          const start = session?.plannedStart || "";
          const startLocal = start
            ? start.endsWith("Z") || /[+-]\d\d:\d\d$/.test(start)
              ? localDatetime(Date.parse(start))
              : start
            : "";
          const duration = session?.durationMinutes ?? 45;
          const endLocal = localDatetime(
            parseSchoolDatetime(startLocal) + Number(duration) * 60000,
          );
          return `<tr data-session-subject="${html(id)}"><th>${html(nameOf(id))}${locked ? '<small class="field-help">Lịch đã khóa</small>' : ""}</th><td><input aria-label="Thời lượng ${html(nameOf(id))}" data-session-duration type="number" min="1" max="240" value="${html(duration)}" ${locked ? "readonly" : ""} required/></td><td><input aria-label="Bắt đầu ${html(nameOf(id))}" data-session-start type="datetime-local" step="any" value="${html(startLocal)}" ${locked ? "readonly" : ""} required/></td><td><input aria-label="Kết thúc ${html(nameOf(id))}" data-session-end type="datetime-local" step="any" value="${html(endLocal)}" ${locked ? "readonly" : ""} required/></td></tr>`;
        })
        .join("")}</tbody></table>`
    : '<p class="field-note">Chọn ít nhất một môn để lập lịch riêng.</p>';
  syncLocalDates(root);
}
el("campaign-subject-checkboxes").addEventListener("change", (e) => {
  if (!e.target.matches('input[type="checkbox"]')) return;
  const opt = [...el("campaign-subjects").options].find(
    (o) => o.value === e.target.value,
  );
  if (opt) opt.selected = e.target.checked;
  el("campaign-subject-summary").textContent =
    `${[...el("campaign-subjects").selectedOptions].length} môn đã chọn`;
  markDraft("campaigns");
  renderCampaignSessionRows();
});
function syncSubjectSchedule(e) {
  const r = e.target.closest("[data-session-subject]");
  if (!r || e.target.classList.contains("local-date-text")) return;
  const start = r.querySelector("[data-session-start]"),
    end = r.querySelector("[data-session-end]"),
    duration = r.querySelector("[data-session-duration]");
  end.setCustomValidity("");
  if (e.target === end) {
    const mins =
      (parseSchoolDatetime(end.value) - parseSchoolDatetime(start.value)) /
      60000;
    if (!Number.isInteger(mins) || mins < 1 || mins > 240)
      end.setCustomValidity("Thời lượng môn thi phải từ 1–240 phút");
    else duration.value = mins;
  } else if (e.target === start || e.target === duration)
    end.value = localDatetime(
      parseSchoolDatetime(start.value) + Number(duration.value) * 60000,
    );
  syncLocalDates(r);
  markDraft("campaigns");
}
el("campaign-session-rows").addEventListener("input", syncSubjectSchedule);
el("campaign-session-rows").addEventListener("change", syncSubjectSchedule);
const dateForm = el("form-campaign").elements,
  plannedEnd = el("campaign-planned-end");
function syncCampaignDates() {
  plannedEnd.min = dateForm.plannedStartDate.value;
  plannedEnd.setCustomValidity(
    plannedEnd.value && plannedEnd.value < dateForm.plannedStartDate.value
      ? "Ngày kết thúc phải từ ngày bắt đầu trở đi"
      : "",
  );
  syncLocalDates(el("form-campaign"));
}
dateForm.plannedStartDate.addEventListener("change", syncCampaignDates);
plannedEnd.addEventListener("change", syncCampaignDates);
syncCampaignDates();
const originalCampaignNew = el("campaign-new").onclick;
el("campaign-new").onclick = () => {
  originalCampaignNew();
  el("campaign-session-rows").innerHTML = "";
  for (const o of el("campaign-subjects").options) o.selected = false;
  syncCampaignDates();
  renderCampaignSubjectChoices();
  document.querySelector("[data-page=campaigns] .editor-fold").open = true;
};
// A campaign may contain several subjects; each new paper is tied to exactly one subject.
let paperTitleTouched = false;
function recommendPaperTitle() {
  if (paperTitleTouched || activePaper) return;
  const c = byId(state.campaigns, val("paper-campaign")),
    subject = byId(state.subjects, val("paper-subject"));
  if (c && subject)
    el("form-paper").elements.title.value = `${c.name} - ${subject.name}`;
}
el("form-paper").elements.title.addEventListener("input", () => {
  paperTitleTouched = true;
});
function renderPaperSubjectChoices(selected = null) {
  const c = byId(state.campaigns, val("paper-campaign")),
    selector = el("paper-subject"),
    old = selected ?? selector.value;
  const active = byId(state.papers, activePaper);
  const allowed = c ? unfinishedSubjectIds(c) : [];
  const subjects = allowed
    .map((id) => byId(state.subjects, id))
    .filter((s) => s && !s.archivedAt);
  selector.innerHTML = options(subjects, (x) => `${x.code} · ${x.name}`);
  if (active?.status === "LOCKED" && active.campaignId === c?.id) {
    selector.insertAdjacentHTML(
      "beforeend",
      `<option value="${html(active.subjectId)}">${html(nameOf(active.subjectId))} · Đã khóa (chỉ xem)</option>`,
    );
  }
  selector.value =
    subjects.some((x) => x.id === old) ||
    (active?.status === "LOCKED" && active.subjectId === old)
      ? old
      : subjects[0]?.id || "";
  selector.disabled = active?.status === "LOCKED";
  el("form-paper").elements.title.readOnly = selector.disabled;
  recommendPaperTitle();
  el("paper-next-unfinished").classList.toggle("hidden", !subjects.length);
  if (!subjects.length && !active) {
    el("matrix-preview").textContent =
      "Chưa còn môn thi cần soạn trong kỳ thi đang chọn.";
  }
}
// Search the stored matrices, restricted to the selected subject.
function renderMatrixSelect() {
  const selected = val("paper-template"),
    campaign = byId(state.campaigns, val("paper-campaign")),
    subjectId = val("paper-subject");
  const allowed = state.matrices.filter(
    (m) =>
      !m.archivedAt &&
      m.rows.every((r) => activeSubjects().some((s) => s.id === r.subjectId)) &&
      (!campaign ||
        m.rows.every((r) => campaign.subjectIds.includes(r.subjectId))) &&
      (subjectId === "LEGACY" ||
        !subjectId ||
        m.rows.every((r) => r.subjectId === subjectId)),
  );
  const saved = byId(state.papers, activePaper);
  el("paper-template").innerHTML =
    `<option value="">${saved ? "Ma trận đã lưu cùng đề (" + saved.matrix.reduce((n, r) => n + r.count, 0) + " câu)" : "Chọn ma trận đã lưu"}</option>` +
    options(
      allowed,
      (m) =>
        `${m.code} · ${m.name} (${m.rows.reduce((n, r) => n + r.count, 0)} câu)`,
    );
  el("paper-template").value = allowed.some((x) => x.id === selected)
    ? selected
    : "";
  if (saved && !paperMatrixOverride) el("paper-template").value = "";
  if (saved && paperMatrixOverride && !el("paper-template").value) {
    paperMatrixOverride = false;
    paperChosen = new Set(saved.selectedIds);
  }
  el("paper-template").disabled = saved?.status === "LOCKED";
  paperMatrixPicker.refresh();
}
function matrixForPaper() {
  const saved = byId(state.papers, activePaper);
  if (saved && !paperMatrixOverride) return saved.matrix;
  const m = byId(state.matrices, val("paper-template"));
  return m?.rows || [];
}
function renderPaperComparison() {
  const rows = matrixForPaper(),
    sel = [...paperChosen]
      .map((id) => byId(state.questions, id))
      .filter(Boolean);
  el("paper-basket-count").textContent = `${formattedNumber(sel.length)} câu`;
  el("floating-basket-count").textContent = formattedNumber(sel.length);
  const sum = rows.reduce((n, r) => n + r.count, 0);
  el("paper-commit-count").textContent = rows.length
    ? `${formattedNumber(sel.length)} / ${formattedNumber(sum)} câu`
    : `${formattedNumber(sel.length)} câu trong giỏ`;
  const outside = matrixOutsideQuestions(rows,sel);
  const outsideIds = new Set(outside.map(q=>q.id));
  let matches = 0;
  if (!rows.length) {
    el("paper-matrix-comparison").innerHTML =
      '<div class="chart-empty">Chọn ma trận đề thi để xem chỉ tiêu.</div>';
  } else {
    const subjects = [...new Set([...rows,...sel].map((r) => r.subjectId))];
    let matrixTables = "";
    for (const sid of subjects) {
      const outcomeCodes = [
        ...new Set(
          [...rows,...sel].filter((r) => r.subjectId === sid).map((r) => r.outcomeCode),
        ),
      ];
      matrixTables += `<h4>${html(nameOf(sid))}</h4><div class="tablewrap"><table class="matrix-grid-table paper-compare-grid"><thead><tr><th>CĐR / Chương</th>${[1, 2, 3, 4, 5, 6].map((n) => `<th>M${n}</th>`).join("")}<th>Tổng</th></tr></thead><tbody>${outcomeCodes
        .map((code) => {
          let rowTotal = 0;
          const cells = [1, 2, 3, 4, 5, 6].map((d) => {
            const r = rows.find(
              (x) =>
                x.subjectId === sid &&
                x.outcomeCode === code &&
                x.difficulty === d,
            );
            if (!r) {
              const extra = sel.filter(q=>q.subjectId===sid && q.outcomeCode===code && q.difficulty===d).length;
              rowTotal += extra;
              return extra ? `<td class="matrix-shortage"><button type="button" class="matrix-filter-button" data-cell-subject="${html(sid)}" data-cell-outcome="${html(code)}" data-cell-level="${d}"><strong>${extra} / 0</strong><small>Ngoài ma trận</small></button></td>` : '<td class="matrix-unused">—</td>';
            }
            const actual = sel.filter(
              (q) =>
                q.subjectId === sid &&
                q.outcomeCode === code &&
                q.difficulty === d,
            ).length;
            rowTotal += actual;
            if (actual === r.count) matches++;
            const available =
              bankIndex()
                .find((g) => g.subject.id === sid)
                ?.outcomes.get(code)
                ?.levels.get(d) || 0;
            return `<td class="${actual === r.count ? "matrix-ok" : "matrix-shortage"}"><button type="button" class="matrix-filter-button" data-cell-subject="${html(sid)}" data-cell-outcome="${html(code)}" data-cell-level="${d}"><strong>${actual} / ${r.count}</strong><small class="matrix-stock">Kho: ${available}</small></button></td>`;
          });
          return `<tr><th scope="row">${html(code)}</th>${cells.join("")}<td><strong>${rowTotal}</strong></td></tr>`;
        })
        .join("")}</tbody></table></div>`;
    }
    el("paper-matrix-comparison").innerHTML =
      `<div class="paper-progress"><strong>${sel.length}/${sum} câu</strong><span>${matches}/${rows.length} ô khớp</span></div><div class="bar-track">${bar(sum ? Math.min(100, (sel.length / sum) * 100) : 0, 100, "Tiến độ")}</div>${matrixTables}`;
  }
  if (rows.length && outside.length) {
    el("paper-matrix-comparison").insertAdjacentHTML("beforeend", `<div class="matrix-warning" role="alert"><strong>${outside.length} câu ngoài ma trận (chỉ tiêu 0)</strong><ul>${outside.map(q=>`<li>${html(nameOf(q.subjectId))} · ${html(q.outcomeCode)} · M${q.difficulty}: ${html(q.stem)}</li>`).join("")}</ul>Loại khỏi giỏ hoặc cập nhật ma trận trước khi khóa đề.</div>`);
  }
  const locked = byId(state.papers, activePaper)?.status === "LOCKED";
  const matched =
    rows.length > 0 && !outside.length && matches === rows.length && sel.length === sum;
  for (const id of ["save-paper", "paper-review-save"])
    el(id).disabled = locked || !rows.length;
  el("finalize-paper").disabled = false;
  el("paper-review-finalize").disabled = locked || !matched;
  el("preview").disabled = locked || !rows.length;
  el("paper-commit-help").textContent = locked
    ? "Đề đã khóa · Chỉ xem"
    : !rows.length
      ? "Chọn ma trận trước"
      : matched
        ? "Đã khớp ma trận"
        : outside.length ? `${outside.length} câu ngoài ma trận` : "Chưa khớp ma trận";
  el("matrix-preview").textContent = locked
    ? "Đề đã khóa · Chỉ xem, không chỉnh sửa"
    : !rows.length
      ? "Bước tiếp theo: chọn ma trận đề thi đã lưu."
      : matches === rows.length && sel.length === sum
        ? "Đã khớp ma trận · Rà soát câu đã chọn trước khi khóa đề."
        : `Đang soạn · ${sel.length}/${sum} câu · ${matches}/${rows.length} ô khớp ma trận`;
  const basket = sel.slice(0, 80);
  el("paper-basket").innerHTML = basket.length
    ? basket
        .map(
          (q, i) =>
            `<div class="basket-entry ${outsideIds.has(q.id) && rows.length ? "matrix-outside" : ""}"><div><span>${i + 1}. ${html(q.stem)}</span>${outsideIds.has(q.id) && rows.length ? '<small class="matrix-warning">Ngoài ma trận</small>' : ""}${questionMediaMarkup(q.attachments,{scope:"paper"})}</div><button class="basket-remove" type="button" data-basket-remove="${html(q.id)}" aria-label="Bỏ câu khỏi giỏ">×</button></div>`,
        )
        .join("") +
      (sel.length > 80
        ? `<small>+ ${sel.length - 80} câu khác · Mở Rà soát để xem toàn bộ</small>`
        : "")
    : '<div class="chart-empty">Chưa chọn câu nào.</div>';
}
function drawManual() {
  const c = byId(state.campaigns, val("paper-campaign"));
  const currentSubject = val("paper-subject");
  const available = c
    ? activeQuestions().filter(
        (q) =>
          c.subjectIds.includes(q.subjectId) &&
          (currentSubject === "LEGACY" ||
            !currentSubject ||
            q.subjectId === currentSubject),
      )
    : [];
  const subjectSel = el("manual-subject"),
    old = subjectSel.value;
  subjectSel.innerHTML =
    '<option value="ALL">Tất cả môn</option>' +
    (c
      ? options(
          activeSubjects().filter(
            (s) =>
              c.subjectIds.includes(s.id) &&
              (currentSubject === "LEGACY" ||
                !currentSubject ||
                s.id === currentSubject),
          ),
          (s) => `${s.code} · ${s.name}`,
        )
      : "");
  subjectSel.value = [...subjectSel.options].some((x) => x.value === old)
    ? old
    : "ALL";
  const outcomeSelect = el("manual-outcome"),
    prior = outcomeSelect.value,
    selectedSub = subjectSel.value;
  const out = [
    ...new Set(
      available
        .filter((q) => selectedSub === "ALL" || q.subjectId === selectedSub)
        .map((q) => q.outcomeCode),
    ),
  ].sort(collator.compare);
  outcomeSelect.innerHTML =
    '<option value="ALL">Tất cả CĐR</option>' +
    out
      .map((code) => `<option value="${html(code)}">${html(code)}</option>`)
      .join("");
  outcomeSelect.value = out.includes(prior) ? prior : "ALL";
  const keyword = val("manual-search").toLocaleLowerCase("vi").trim(),
    level = val("manual-difficulty"),
    outcome = outcomeSelect.value;
  const filtered = available.filter(
    (q) =>
      (selectedSub === "ALL" || q.subjectId === selectedSub) &&
      (outcome === "ALL" || q.outcomeCode === outcome) &&
      (level === "ALL" || String(q.difficulty) === level) &&
      `${q.stem} ${q.outcomeCode}`.toLocaleLowerCase("vi").includes(keyword),
  );
  const newer = new Map(state.questions.map((x, i) => [x.id, i]));
  filtered.sort(
    (a, b) =>
      String(b.createdAt || "").localeCompare(String(a.createdAt || "")) ||
      newer.get(b.id) - newer.get(a.id) ||
      collator.compare(a.stem, b.stem),
  );
  const pageCount = Math.max(1, Math.ceil(filtered.length / manualPageSize));
  manualPage = Math.min(Math.max(0, manualPage), pageCount - 1);
  const subset = filtered.slice(
    manualPage * manualPageSize,
    (manualPage + 1) * manualPageSize,
  );
  el("paper-bank-count").textContent =
    `${formattedNumber(filtered.length)} câu`;
  const isLocked = byId(state.papers, activePaper)?.status === "LOCKED";
  const matrixKeys = new Set(matrixForPaper().filter(r=>Number(r.count)>0).map(matrixCellKey));
  el("manual-questions").innerHTML =
    subset
      .map(
        (q) =>
          `<label class="paper-question"><input type="checkbox" class="manual-choice" value="${html(q.id)}" ${paperChosen.has(q.id) ? "checked" : ""} ${isLocked ? "disabled" : ""}/><div class="paper-question-body"><div class="paper-question-tags"><span>${html(nameOf(q.subjectId))}</span><span>${html(q.outcomeCode)}</span><span>Mức ${q.difficulty}</span>${matrixKeys.size && !matrixKeys.has(matrixCellKey(q)) ? '<span class="matrix-warning">Ngoài ma trận</span>' : ""}</div><p>${html(q.stem)}</p></div></label>${questionMediaMarkup(q.attachments,{scope:"paper"})}`,
      )
      .join("") ||
    '<div class="chart-empty">Không có câu hỏi phù hợp với bộ lọc.</div>';
  el("manual-page-info").textContent =
    `${filtered.length ? formattedNumber(manualPage * manualPageSize + 1) : 0}–${formattedNumber(Math.min((manualPage + 1) * manualPageSize, filtered.length))} / ${formattedNumber(filtered.length)} câu · Trang ${manualPage + 1}/${pageCount}`;
  el("manual-prev").disabled = manualPage === 0;
  el("manual-next").disabled = manualPage === pageCount - 1;
  const groups = bankIndex(),
    groupKey = JSON.stringify([c?.id, currentSubject]);
  if (manualGroupSource !== groups || manualGroupKey !== groupKey) {
    manualGroupsCache = groups.filter(
      (g) =>
        c?.subjectIds.includes(g.subject.id) &&
        (currentSubject === "LEGACY" ||
          !currentSubject ||
          g.subject.id === currentSubject),
    );
    manualGroupSource = groups;
    manualGroupKey = groupKey;
  }
  manualBankTree.update(manualGroupsCache, {
    subjectId: selectedSub,
    outcomeCode: outcome,
    difficulty: level,
  });
  renderPaperComparison();
}
function openPaper(id) {
  const p = byId(state.papers, id);
  if (!p) return;
  if (
    p.status === "DRAFT" &&
    !activeCampaigns().some((c) => c.id === p.campaignId)
  ) {
    notice("Kỳ thi đã qua lịch; đề nháp không còn trong luồng soạn đề.", true);
    return;
  }
  activePaper = id;
  paperMatrixOverride = false;
  view = "papers";
  showView();
  if (
    ![...el("paper-campaign").options].some((o) => o.value === p.campaignId)
  ) {
    const c = byId(state.campaigns, p.campaignId);
    if (c)
      el("paper-campaign").insertAdjacentHTML(
        "beforeend",
        `<option value="${html(c.id)}">${html(c.name)} (chỉ xem)</option>`,
      );
  }
  el("paper-campaign").value = p.campaignId;
  renderPaperSubjectChoices(p.subjectId || "LEGACY");
  el("form-paper").elements.title.value = p.title;
  renderMatrixSelect();
  el("paper-template").value = "";
  paperMatrixPicker.refresh(); // Empty choice means saved snapshot, not the mutable library template.
  document.querySelector("[data-page=papers] details.editor-fold").open = true;
  el("matrix").value = matrixFormat(p.matrix);
  paperChosen = new Set(p.selectedIds);
  suggested = [...p.selectedIds];
  manualPage = 0;
  drawManual();
  el("matrix-preview").textContent =
    p.status === "LOCKED"
      ? "Đề đã khóa · Chỉ xem, không chỉnh sửa"
      : `Đang soạn · ${p.selectedIds.length} câu`;
  window.scrollTo({ top: 0, behavior: "instant" });
}
for (const id of [
  "manual-search",
  "manual-subject",
  "manual-outcome",
  "manual-difficulty",
])
  el(id).addEventListener(id === "manual-search" ? "input" : "change", () => {
    manualPage = 0;
    drawManual();
  });
el("manual-prev").onclick = () => {
  manualPage = Math.max(0, manualPage - 1);
  drawManual();
};
el("manual-next").onclick = () => {
  manualPage++;
  drawManual();
};
el("manual-questions").addEventListener("change", (e) => {
  if (!e.target.classList.contains("manual-choice")) return;
  if (e.target.checked) {
    if (paperChosen.size >= 500) {
      notice("Giỏ tối đa 500 câu", true);
      e.target.checked = false;
      return;
    }
    paperChosen.add(e.target.value);
  } else paperChosen.delete(e.target.value);
  markDraft("papers");
  renderPaperComparison();
});
el("paper-basket").addEventListener("click", (e) => {
  const b = e.target.closest("[data-basket-remove]");
  if (!b) return;
  if (byId(state.papers, activePaper)?.status === "LOCKED") return;
  paperChosen.delete(b.dataset.basketRemove);
  markDraft("papers");
  drawManual();
});
// The custom searchable combobox already filters matching matrices in a single field.
el("paper-next-unfinished").onclick = () => {
  const c = byId(state.campaigns, val("paper-campaign"));
  const next = c && unfinishedSubjectIds(c)[0];
  if (!next) {
    notice("Kỳ thi này đã khóa đề của tất cả môn.", true);
    return;
  }
  activePaper = null;
  paperMatrixOverride = false;
  paperChosen.clear();
  suggested = [];
  manualPage = 0;
  for (const id of ["save-paper", "finalize-paper", "preview"])
    el(id).disabled = false;
  renderPaperSubjectChoices(next);
  const p = subjectPaper(c, next);
  if (p?.status === "DRAFT") {
    openPaper(p.id);
    return;
  }
  paperTitleTouched = false;
  el("form-paper").elements.title.value = "";
  el("paper-template").value = "";
  recommendPaperTitle();
  renderMatrixSelect();
  drawManual();
  markDraft("papers");
  notice(`Đang soạn môn: ${nameOf(next)}`);
};
el("paper-subject").addEventListener("change", () => {
  const subjectId = val("paper-subject"),
    campaign = byId(state.campaigns, val("paper-campaign"));
  const existing = campaign && subjectPaper(campaign, subjectId);
  if (existing?.status === "DRAFT") {
    openPaper(existing.id);
    return;
  }
  activePaper = null;
  paperMatrixOverride = false;
  paperChosen.clear();
  suggested = [];
  paperTitleTouched = false;
  el("form-paper").elements.title.value = "";
  for (const id of ["save-paper", "finalize-paper", "preview"])
    el(id).disabled = false;
  el("paper-template").value = "";
  renderPaperSubjectChoices(subjectId);
  renderMatrixSelect();
  drawManual();
  markDraft("papers");
});
el("paper-template").onchange = () => {
  const selected = byId(state.matrices, val("paper-template")),
    saved = byId(state.papers, activePaper);
  paperMatrixOverride = Boolean(saved && selected);
  suggested = [];
  paperChosen = new Set(saved && !selected ? saved.selectedIds : []);
  el("matrix").value = matrixFormat(matrixForPaper());
  paperMatrixPicker.refresh();
  drawManual();
  markDraft("papers");
};
el("paper-campaign").onchange = () => {
  activePaper = null;
  paperMatrixOverride = false;
  suggested = [];
  paperChosen.clear();
  manualPage = 0;
  for (const id of ["save-paper", "finalize-paper", "preview"])
    el(id).disabled = false;
  renderPaperSubjectChoices();
  const c = byId(state.campaigns, val("paper-campaign"));
  const p = c && subjectPaper(c, val("paper-subject"));
  if (p?.status === "DRAFT") {
    openPaper(p.id);
    return;
  }
  paperTitleTouched = false;
  el("form-paper").elements.title.value = "";
  el("paper-template").value = "";
  recommendPaperTitle();
  renderMatrixSelect();
  drawManual();
  markDraft("papers");
};
el("paper-review-open").onclick = () => {
  const rows = matrixForPaper(),
    chosen = [...paperChosen]
      .map((id) => byId(state.questions, id))
      .filter(Boolean),
    stats = rows.map((r) => ({
      ...r,
      actual: chosen.filter(
        (q) =>
          q.subjectId === r.subjectId &&
          q.outcomeCode === r.outcomeCode &&
          q.difficulty === r.difficulty,
      ).length,
    }));
  const total = rows.reduce((n, r) => n + r.count, 0),
    matched =
      total > 0 &&
      stats.every((r) => r.count === r.actual) &&
      chosen.length === total;
  renderPaperComparison();
  const diff = el("paper-matrix-comparison").innerHTML;
  const details = chosen
    .map(
      (q, i) =>
        `<div class="review-question" data-review-subject="${html(q.subjectId)}" data-review-outcome="${html(q.outcomeCode)}" data-review-level="${q.difficulty}"><strong>${i + 1}. ${html(q.stem)}</strong><small>${html(nameOf(q.subjectId))} · ${html(q.outcomeCode)} · Mức ${q.difficulty}</small>${questionMediaMarkup(q.attachments,{scope:"paper"})}<ol type="A">${q.choices.map((x, j) => `<li class="${q.correctIndex === j ? "correct" : ""}">${html(x)} ${q.correctIndex === j ? "✓" : ""}</li>`).join("")}</ol></div>`,
    )
    .join("");
  const warnings = [];
  const outside = matrixOutsideQuestions(rows, chosen);
  if (rows.length && outside.length) warnings.push(`${outside.length} câu ngoài ma trận: cần bỏ khỏi giỏ hoặc sửa ma trận`);
  if (!val("paper-campaign")) warnings.push("Chưa chọn kỳ thi");
  if (!val("paper-subject")) warnings.push("Chưa chọn môn thi");
  if (!el("form-paper").elements.title.value.trim())
    warnings.push(
      "Thiếu tên đề thi — bổ sung tên trong vùng Soạn đề trước khi lưu",
    );
  if (!matched) warnings.push("Số câu hiện tại chưa khớp ma trận");
  const reviewingLocked = byId(state.papers, activePaper)?.status === "LOCKED";
  el("paper-review-clear").disabled = reviewingLocked || !chosen.length;
  el("paper-review-save").disabled =
    reviewingLocked || warnings.some((w) => w.includes("tên đề"));
  el("paper-review-finalize").disabled = reviewingLocked || warnings.length > 0;
  el("paper-review-body").innerHTML =
    `${warnings.length ? `<div class="status error" role="alert"><strong>Cần xử lý trước khi lưu:</strong><ul>${warnings.map((w) => `<li>${html(w)}</li>`).join("")}</ul></div>` : ""}<div class="status ${matched ? "" : "error"}">${chosen.length}/${total} câu · ${matched ? "Khớp ma trận" : "Chưa khớp ma trận"}. ${reviewingLocked ? "Đề đã khóa · Chỉ xem." : matched ? "Có thể lưu và khóa sau khi kiểm tra." : "Tiếp tục điều chỉnh giỏ trước khi khóa đề."}</div>${diff}<div class="section-inline basket-review-toolbar"><h3>Danh sách câu đã chọn</h3><button type="button" class="btn secondary" id="basket-show-all">Xem tất cả câu hỏi</button></div><div class="review-list">${details || "Chưa chọn câu nào"}</div>`;
  if (!el("paper-review-dialog").open) el("paper-review-dialog").showModal();
};
el("paper-review-clear").onclick = () =>
  run(async () => {
    if (
      byId(state.papers, activePaper)?.status === "LOCKED" ||
      !paperChosen.size
    )
      return;
    if (
      !(await confirmUi(`Bỏ chọn toàn bộ ${paperChosen.size} câu trong giỏ?`))
    )
      return;
    paperChosen.clear();
    suggested = [];
    markDraft("papers");
    drawManual();
    el("paper-review-open").click();
  });
el("paper-review-close").onclick = () => el("paper-review-dialog").close();
el("qfilter").addEventListener("change", drawOutcomeFilter);
el("campaign-planned-end").addEventListener("input", () =>
  markDraft("campaigns"),
);
// Restore the selected matrix when opening an existing template from the library.
document.addEventListener("click", (e) => {
  const edit = e.target.closest("[data-matrix-edit]");
  if (edit) {
    const m = byId(state.matrices, edit.dataset.matrixEdit);
    if (m) {
      el("matrix-subject").value = m.rows[0]?.subjectId || "";
      renderMatrixEditor();
      document.querySelector("[data-page=matrices] .editor-fold").open = true;
    }
  }
  const apply = e.target.closest("[data-matrix-apply]");
  if (apply) {
    paperChosen.clear();
    renderPaperComparison();
  }
  const c = e.target.closest("[data-campaign-edit]");
  if (c) {
    const campaign = byId(state.campaigns, c.dataset.campaignEdit);
    if (campaign) {
      renderCampaignSubjectChoices();
      syncCampaignDates();
      document.querySelector("[data-page=campaigns] .editor-fold").open = true;
    }
  }
  const visit = e.target.closest("[data-help-view]");
  if (visit) {
    view = visit.dataset.helpView;
    showView();
    window.scrollTo(0, 0);
  }
  const active = e.target.closest("[data-dashboard-campaign]");
  if (active) {
    view = "campaigns";
    showView();
    const c = byId(state.campaigns, active.dataset.dashboardCampaign);
    if (c) showCampaignDetail(c);
  }
});
// 20-second server draft saves. Saved drafts are editing progress, not final records.
function snapshotForm(id) {
  const form = el(id);
  return Object.fromEntries(
    [...new FormData(form)].filter(
      ([k]) =>
        k !== "uiCorrectIndex" &&
        k !== "pin" &&
        k !== "password" &&
        k !== "email",
    ),
  );
}
function captureDraft(section) {
  if (section === "subjects")
    return {
      form: snapshotForm("form-subject"),
      outcomes: readSubjectRowsLoose(),
      editingSubject,
    };
  if (section === "matrices")
    return {
      form: snapshotForm("form-matrix"),
      matrixRows,
      editingMatrix,
      subjectId: val("matrix-subject"),
    };
  if (section === "questions")
    return { form: snapshotForm("form-question"), editingQuestion };
  if (section === "campaigns")
    return {
      form: snapshotForm("form-campaign"),
      subjectIds: [...el("campaign-subjects").selectedOptions].map(
        (o) => o.value,
      ),
      subjectSessions: readCampaignSessionRows(),
      activeCampaign,
    };
  if (section === "papers")
    return {
      form: snapshotForm("form-paper"),
      templateId: val("paper-template"),
      paperCampaign: val("paper-campaign"),
      selectedIds: [...paperChosen],
      activePaper,
      paperMatrixOverride,
    };
  if (section === "rooms")
    return {
      roomCampaign: val("room-campaign"),
      roomSubject: val("room-subject"),
      roomCount: val("room-count"),
      physicalCodes: val("physical-codes"),
      proctorsPerRoom: val("proctors-per-room"),
    };
  return {};
}
function saveDrafts() {
  if (draftSaveTask) return draftSaveTask;
  if (!token() || !dirtySections.size) return Promise.resolve();
  draftSaveTask = (async () => {
    for (const section of [...dirtySections]) {
      if (clearingDrafts.has(section)) continue;
      const revision = draftRevisions.get(section);
      try {
        const result = await api("/ui-drafts", "PUT", {
          section,
          payload: captureDraft(section),
        });
        if (draftRevisions.get(section) === revision)
          dirtySections.delete(section);
        el("draft-indicator").textContent = dirtySections.size
          ? "Có thay đổi chưa lưu"
          : `Đã lưu nháp ${new Date(result.savedAt).toLocaleTimeString("vi-VN")}`;
        el("draft-indicator").classList.toggle(
          "unsaved",
          dirtySections.size > 0,
        );
      } catch (e) {
        el("draft-indicator").textContent = `Lỗi lưu nháp: ${e.message}`;
        el("draft-indicator").classList.add("unsaved");
        break;
      }
    }
  })().finally(() => {
    draftSaveTask = null;
  });
  return draftSaveTask;
}
function applyDraftForm(id, values) {
  for (const [k, v] of Object.entries(values || {})) {
    const item = el(id).elements.namedItem(k);
    if (item && "value" in item) item.value = v;
  }
  if (id === "form-question") syncCorrectRadio();
}
async function restoreDrafts() {
  try {
    const sections = await api("/ui-drafts");
    const active = Object.keys(sections);
    if (!active.length) return;
    const s = sections.subjects?.payload;
    if (s) {
      applyDraftForm("form-subject", s.form);
      renderSubjectRows(s.outcomes || [{ code: "", title: "" }]);
      editingSubject = s.editingSubject || null;
    }
    const m = sections.matrices?.payload;
    if (m) {
      applyDraftForm("form-matrix", m.form);
      matrixRows = m.matrixRows || [];
      editingMatrix = m.editingMatrix || null;
      el("matrix-subject").value = m.subjectId || "";
      renderMatrixEditor();
    }
    const q = sections.questions?.payload;
    if (q) {
      applyDraftForm("form-question", q.form);
      renderOutcomes();
      if (q.form?.outcomeCode)
        el("question-outcome").value = q.form.outcomeCode;
      editingQuestion = q.editingQuestion || null;
      resetQuestionMedia(byId(state.questions, editingQuestion)?.attachments);
      syncQuestionEditor();
    }
    const c = sections.campaigns?.payload;
    if (c) {
      applyDraftForm("form-campaign", c.form);
      activeCampaign = c.activeCampaign || null;
      for (const o of el("campaign-subjects").options)
        o.selected = (c.subjectIds || []).includes(o.value);
      if (!c.form?.plannedStartDate && c.form?.plannedStart)
        dateForm.plannedStartDate.value = c.form.plannedStart.slice(0, 10);
      if (!c.form?.plannedEndDate && c.plannedEnd)
        plannedEnd.value = c.plannedEnd.slice(0, 10);
      el("campaign-session-rows").innerHTML = "";
      renderCampaignSubjectChoices();
      if (c.subjectSessions) renderCampaignSessionRows(c.subjectSessions);
      else if (!activeCampaign && c.form?.plannedStart)
        renderCampaignSessionRows(
          (c.subjectIds || []).map((subjectId) => ({
            subjectId,
            plannedStart: c.form.plannedStart,
            durationMinutes: c.form.durationMinutes || 45,
          })),
        );
      if (activeCampaign) {
        const current = byId(state.campaigns, activeCampaign);
        if (current) {
          el("form-campaign").elements.code.value = current.code;
          el("form-campaign").elements.code.disabled = true;
          el("form-campaign").elements.name.value = current.exportedAt
            ? current.name
            : el("form-campaign").elements.name.value;
          el("form-campaign").elements.name.readOnly = Boolean(
            current.exportedAt,
          );
          el("campaign-subjects").disabled = true;
          el("campaign-form-heading").textContent =
            `Chỉnh kỳ thi ${current.code}`;
          renderCampaignSubjectChoices();
        }
      }
      syncCampaignDates();
    }
    const paper = sections.papers?.payload;
    if (paper && activeCampaigns().some((c) => c.id === paper.paperCampaign)) {
      applyDraftForm("form-paper", paper.form);
      activePaper =
        byId(state.papers, paper.activePaper)?.campaignId ===
        paper.paperCampaign
          ? paper.activePaper
          : null;
      const restoreOverride = Boolean(activePaper && paper.paperMatrixOverride);
      paperMatrixOverride = false;
      el("paper-campaign").value = paper.paperCampaign || "";
      renderPaperSubjectChoices(paper.form?.subjectId);
      renderMatrixSelect();
      el("paper-template").value =
        activePaper && !restoreOverride ? "" : paper.templateId || "";
      paperMatrixOverride = Boolean(
        restoreOverride && el("paper-template").value,
      );
      paperMatrixPicker.refresh();
      paperChosen = new Set(
        restoreOverride && !paperMatrixOverride
          ? byId(state.papers, activePaper)?.selectedIds || []
          : paper.selectedIds || [],
      );
      drawManual();
    }
    const r = sections.rooms?.payload;
    if (r && activeCampaigns().some((c) => c.id === r.roomCampaign)) {
      for (const [id, key] of [
        ["room-campaign", "roomCampaign"],
        ["room-count", "roomCount"],
        ["physical-codes", "physicalCodes"],
        ["proctors-per-room", "proctorsPerRoom"],
      ])
        if (r[key] !== undefined) el(id).value = r[key];
      renderRoomSubjects(r.roomSubject);
      drawRoom();
      syncPhysicalInputs();
    }
    el("draft-indicator").textContent =
      `Đã khôi phục ${active.length} bản nháp`;
  } catch (e) {
    el("draft-indicator").textContent = "Không tải được bản nháp";
  }
}
document.querySelectorAll("form").forEach((form) => {
  const section = sectionForForm[form.id];
  if (!section) return;
  form.addEventListener("input", () => markDraft(section));
  form.addEventListener("change", () => markDraft(section));
});
for (const id of [
  "room-count",
  "physical-codes",
  "proctors-per-room",
  "room-campaign",
  "room-subject",
])
  el(id).addEventListener("change", () => markDraft("rooms"));
setInterval(() => {
  if (!document.hidden) void saveDrafts();
}, 20_000);
setInterval(() => {
  if (token() && view === "dashboard") renderDashboardExtras();
}, 30_000);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) void saveDrafts();
});

window.addEventListener("popstate", () => {
  view = viewForPath("khao-thi", portalPath("khao-thi")) || "dashboard";
  showView("replace");
  window.scrollTo(0, 0);
});

function closeEvidence() {
  el("incident-dialog").close();
  if (attachmentUrl) {
    URL.revokeObjectURL(attachmentUrl);
    attachmentUrl = null;
  }
  activeAttachment = null;
}
el("incident-close").onclick = closeEvidence;
el("incident-dialog").addEventListener("close", () => {
  if (attachmentUrl) {
    URL.revokeObjectURL(attachmentUrl);
    attachmentUrl = null;
  }
});
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-evidence]");
  if (!b) return;
  run(async () => {
    const x = await api(
        `/incidents/${encodeURIComponent(b.dataset.evidence)}/attachment?index=${Number(b.dataset.evidenceIndex || 0)}`,
      ),
      binary = atob(x.data),
      bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    const blob = new Blob([bytes], { type: x.mime }),
      url = URL.createObjectURL(blob);
    attachmentUrl = url;
    activeAttachment = { name: x.name, url };
    el("incident-heading").textContent = x.name;
    const container = el("incident-preview");
    container.replaceChildren();
    if (x.mime.startsWith("image/")) {
      const img = document.createElement("img");
      img.src = url;
      img.alt = x.name;
      container.append(img);
    } else if (x.mime === "text/plain") {
      const pre = document.createElement("pre");
      pre.textContent = new TextDecoder().decode(bytes);
      container.append(pre);
    } else {
      const frame = document.createElement("iframe");
      frame.src = url;
      frame.title = x.name;
      frame.setAttribute("sandbox", "");
      container.append(frame);
    }
    el("incident-dialog").showModal();
  });
});
el("incident-download").onclick = () => {
  if (!activeAttachment) return;
  const a = document.createElement("a");
  a.href = activeAttachment.url;
  a.download = activeAttachment.name;
  a.click();
};

// Faculty workflow: Excel interchange, subject inspection, room cards and
// explicit confirmations for irreversible exam-package transitions.
async function downloadOfficeWorkbook(path, filename) {
  const response = await fetch("/api" + path, {
    headers: { Authorization: `Bearer ${await officeAccess()}` },
  });
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw Error(error.error || "Không tải được Excel");
  }
  const link = URL.createObjectURL(await response.blob()),
    a = document.createElement("a");
  a.href = link;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(link), 1500);
}
el("question-template-word").onclick = () =>
  run(() =>
    downloadOfficeWorkbook(
      "/questions/template.docx",
      "02_NapCauHoi_McMIX.docx",
    ),
  );
el("question-template-excel").onclick = () =>
  run(() =>
    downloadOfficeWorkbook("/questions/template.xlsx", "mau-cau-hoi.xlsx"),
  );
async function exportQuestionScope(format) {
  if (format === "xlsx" && !(await confirmUi("Excel chỉ chứa nội dung chữ/đáp án, không giữ ảnh. Chọn Word nếu cần giữ ảnh. Tiếp tục xuất Excel?"))) return;
  const groups = bankIndex();
  if (!groups.length) throw Error("Không có câu hỏi đang sử dụng");
  const dialog = document.createElement("dialog");
  dialog.className = "confirm-dialog";
  dialog.innerHTML = `<h2>Phạm vi xuất ${format === "docx" ? "Word" : "Excel"}</h2><div class="export-tree"><label><input type="checkbox" data-export-parent> Chọn tất cả</label><div class="export-children">${groups
    .map(
      (g) =>
        `<details open><summary><label><input type="checkbox" data-export-parent> ${html(g.subject.code + " · " + g.subject.name)}</label></summary><div class="export-children">${[
          ...g.outcomes,
        ]
          .map(
            ([code, o]) =>
              `<details><summary><label><input type="checkbox" data-export-parent> ${html(code + " · " + (o.title || ""))}</label></summary><div class="export-children">${[
                ...o.levels,
              ]
                .filter(([, count]) => count > 0)
                .map(
                  ([level, count]) =>
                    `<label><input type="checkbox" data-export-leaf value="${html(JSON.stringify([g.subject.id, code, level]))}"> Mức ${level} (${count} câu)</label>`,
                )
                .join("")}</div></details>`,
          )
          .join("")}</div></details>`,
    )
    .join(
      "",
    )}</div></div><div class="actions align-end"><button class="btn secondary" data-export-cancel>Hủy</button><button class="btn" data-export-ok>Xuất file</button></div>`;
  document.body.append(dialog);
  const result = await new Promise((resolve) => {
    dialog.onclose = () => resolve(null);
    dialog.querySelector("[data-export-cancel]").onclick = () => dialog.close();
    dialog.querySelector("[data-export-ok]").onclick = () => {
      const selected = [
        ...dialog.querySelectorAll("[data-export-leaf]:checked"),
      ].map((x) => JSON.parse(x.value));
      if (!selected.length) {
        dialog.querySelector("h2").textContent =
          "Hãy chọn ít nhất một phạm vi xuất";
        return;
      }
      resolve(selected);
      dialog.close();
    };
    dialog.onchange = (e) => {
      if (e.target.matches("[data-export-parent]")) {
        const host = e.target.closest("details") || dialog;
        for (const x of host.querySelectorAll("input[type=checkbox]"))
          x.checked = e.target.checked;
      }
      for (const x of [
        ...dialog.querySelectorAll("[data-export-parent]"),
      ].reverse()) {
        const leaves = [
          ...(x.closest("details") || dialog).querySelectorAll(
            "[data-export-leaf]",
          ),
        ];
        x.checked = leaves.length > 0 && leaves.every((l) => l.checked);
        x.indeterminate = leaves.some((l) => l.checked) && !x.checked;
      }
    };
    dialog.showModal();
  });
  dialog.remove();
  if (!result) return;
  const scope = result.map(([subjectId, outcomeCode, difficulty]) => ({
    subjectId,
    outcomeCode,
    difficulty: Number(difficulty),
  }));
  const response = await fetch(`/api/questions/export.${format}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${await officeAccess()}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ scope }),
  });
  if (!response.ok)
    throw Error((await response.json()).error || "Xuất file thất bại");
  const url = URL.createObjectURL(await response.blob()),
    a = document.createElement("a");
  a.href = url;
  a.download = `ngan-hang-cau-hoi.${response.headers.get("Content-Type")?.includes("application/zip") ? "zip" : format}`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  notice("Đã xuất câu hỏi theo phạm vi đã chọn");
}
el("question-export-excel").onclick = () =>
  run(() => exportQuestionScope("xlsx"));
el("question-export-word").onclick = () =>
  run(() => exportQuestionScope("docx"));
el("matrix-template-excel").onclick = () =>
  run(() =>
    downloadOfficeWorkbook("/matrices/template.xlsx", "03_NapMaTran.xlsx"),
  );
el("matrix-export-excel").onclick = () =>
  run(() => downloadOfficeWorkbook("/matrices/export.xlsx", "ma-tran-de.xlsx"));
el("matrix-import-excel").onchange = () =>
  run(async () => {
    if (el("matrix-import-excel").files.length)
      await previewExcelFiles("matrices", el("matrix-import-excel").files);
  });
el("download-results-excel").onclick = () =>
  run(async () => {
    const id = val("result-campaign");
    if (!id) throw Error("Chọn kỳ thi");
    await downloadOfficeWorkbook(`/reports/${id}.xlsx`, "ket-qua-noi-bo.xlsx");
  });
el("download-public-results").onclick = () =>
  run(async () => {
    const id = val("result-campaign");
    if (!id) throw Error("Chọn kỳ thi");
    await downloadOfficeWorkbook(
      `/reports/${id}/public.docx`,
      "ket-qua-cong-khai.docx",
    );
  });
el("subject-template").onclick = () =>
  run(() =>
    downloadOfficeWorkbook(
      "/subjects/template.xlsx",
      "uhs-mau-mon-hoc-cdr.xlsx",
    ),
  );
el("subject-export").onclick = () =>
  run(() =>
    downloadOfficeWorkbook(
      "/subjects/export.xlsx",
      "uhs-danh-sach-mon-hoc-cdr.xlsx",
    ),
  );
// Shared review-by-file for every Excel import. The source file list is retained until confirmation.
let excelBatch = null,
  excelActiveTab = 0,
  excelBatchPage = 0;
const EXCEL_HEADINGS = {
  subjects: "Môn học và CĐR",
  matrices: "Ma trận đề",
  students: "Danh sách sinh viên",
  proctors: "Danh sách giám thị",
};
async function previewExcelFiles(kind, fileList) {
  const files = [...fileList];
  if (!files.length) throw Error("Chọn một hoặc nhiều file Excel");
  if (
    files.length > 200 ||
    files.some(
      (f) =>
        !f.name.toLowerCase().endsWith(".xlsx") ||
        !f.size ||
        f.size > 8_000_000,
    ) ||
    files.reduce((n, f) => n + f.size, 0) > 24_000_000
  )
    throw Error("Chỉ chọn file .xlsx; tối đa 200 file, 8 MB/file, 24 MB/lượt");
  const encoded = [];
  for (const file of files)
    encoded.push({ name: file.name, data: await readFileAsBase64(file) });
  const preview = await api("/excel/import/batch", "POST", {
    kind,
    files: encoded,
  });
  excelBatch = {
    kind,
    files: encoded,
    preview,
    campaignId:
      kind === "students" || kind === "proctors" ? val("room-campaign") : null,
  };
  excelActiveTab = 0;
  excelBatchPage = 0;
  renderExcelBatchPreview();
  el("excel-batch-dialog").showModal();
}
function renderExcelBatchPreview() {
  const { kind, preview } = excelBatch,
    files = preview.files || [];
  excelActiveTab = Math.max(0, Math.min(excelActiveTab, files.length - 1));
  el("excel-batch-heading").textContent =
    `Xem trước ${files.length} file · ${EXCEL_HEADINGS[kind]}`;
  el("excel-batch-tabs").innerHTML = files
    .map(
      (f, i) =>
        `<button type="button" role="tab" aria-selected="${i === excelActiveTab}" class="import-file-tab ${i === excelActiveTab ? "active" : ""}" data-excel-batch-tab="${i}"><span class="import-file-name">${html(f.name)}</span><span class="import-file-count">${f.count}</span></button>`,
    )
    .join("");
  const file = files[excelActiveTab];
  let labels = {
    subjects: ["Mã môn", "Tên môn", "CĐR", "Tên CĐR"],
    matrices: [
      "Mã ma trận",
      "Tên ma trận",
      "Mã môn",
      "CĐR",
      "Độ khó",
      "Số câu",
    ],
    students: ["Mã", "Họ tên", "Lớp", "Ngày sinh", "SĐT", "Email"],
    proctors: ["Mã", "Họ tên", "SĐT", "Email"],
  }[kind];
  const all = file?.preview || [],
    maxPage = Math.max(1, Math.ceil(all.length / 50));
  excelBatchPage = Math.max(0, Math.min(excelBatchPage, maxPage - 1));
  const rows = all
    .slice(excelBatchPage * 50, (excelBatchPage + 1) * 50)
    .map((entry) => {
      if (Array.isArray(entry)) return entry;
      return kind === "students"
        ? [
            entry.code,
            entry.name,
            entry.className,
            entry.birthDate,
            entry.phone,
            entry.email,
          ]
        : [entry.code, entry.name, entry.phone, entry.email];
    });
  el("excel-batch-page").textContent =
    `Trang ${excelBatchPage + 1}/${maxPage} · ${all.length} dòng`;
  el("excel-batch-prev").disabled = excelBatchPage === 0;
  el("excel-batch-next").disabled = excelBatchPage === maxPage - 1;
  const status = preview.canApply
    ? `<p class="field-note">Có thể nhập. ${preview.summary?.rows ?? 0} dòng trên ${files.length} file.</p>`
    : `<div class="status error">${(preview.errors || []).map(html).join("<br>")}</div>`;
  el("excel-batch-preview").innerHTML =
    `<p class="field-note">${html(file?.name || "")} · ${file?.count || 0} dòng</p>${
      kind === "subjects"
        ? mergedSubjectPreview(labels, rows)
        : table(
            labels,
            rows.map((x) => row(x.map(html))),
          )
    }${status}`;
  el("excel-batch-apply").disabled = !preview.canApply;
}
el("excel-batch-tabs").addEventListener("click", (e) => {
  const b = e.target.closest("[data-excel-batch-tab]");
  if (!b) return;
  excelActiveTab = Number(b.dataset.excelBatchTab);
  excelBatchPage = 0;
  renderExcelBatchPreview();
});
el("excel-batch-prev").onclick = () => {
  excelBatchPage = Math.max(0, excelBatchPage - 1);
  renderExcelBatchPreview();
};
el("excel-batch-next").onclick = () => {
  excelBatchPage++;
  renderExcelBatchPreview();
};
el("excel-batch-cancel").onclick = () => {
  excelBatch = null;
  el("excel-batch-dialog").close();
};
el("excel-batch-apply").onclick = () =>
  run(async () => {
    if (!excelBatch || !excelBatch.preview.canApply)
      throw Error("Chưa có dữ liệu hợp lệ để nhập");
    const { kind, files, preview, campaignId } = excelBatch;
    if (
      !(await confirmUi(
        `Xác nhận nhập ${files.length} file ${EXCEL_HEADINGS[kind]}?`,
      ))
    )
      return;
    if (kind === "subjects" || kind === "matrices") {
      const result = await api("/excel/import/batch", "POST", {
        kind,
        files,
        apply: true,
        checksum: preview.checksum,
      });
      notice(
        kind === "subjects"
          ? `Đã thêm ${result.newSubjects} môn, ${result.newOutcomes} CĐR.`
          : `Đã thêm ${result.imported} ma trận; ${result.unchanged} ma trận không thay đổi.`,
      );
    } else {
      if (!campaignId) throw Error("Chọn kỳ thi trước khi nhập danh sách");
      const people = preview.items || [];
      const r = await api(`/campaigns/${campaignId}/${kind}`, "POST", {
        [kind]: people,
      });
      notice(
        r.reused
          ? `Danh sách ${kind === "students" ? "sinh viên" : "giám thị"} đã có (${r.count}). Giữ nguyên danh sách và PIN; tiếp tục phân phòng môn đã chọn.`
          : kind === "students"
            ? `Đã nhập ${r.count} sinh viên. Mỗi sinh viên dùng chung 01 mã PIN cho cả kỳ thi; phân phòng xong vào Gói thi → Tải ZIP PIN sinh viên.`
            : `Đã cập nhật danh sách ${r.count} giám thị (chỉ để phân công, không tạo tài khoản).`,
      );
    }
    excelBatch = null;
    el("excel-batch-dialog").close();
    await refresh();
    if (kind === "subjects" || kind === "matrices") foldEditor(kind);
  });
el("subject-import-preview").onclick = () =>
  run(() => previewExcelFiles("subjects", el("subject-import-file").files));
function showSubjectDetail(id) {
  const subject = byId(state.subjects, id);
  if (!subject) return;
  const questions = state.questions.filter((q) => q.subjectId === id),
    matrices = state.matrices.filter((m) =>
      m.rows.some((r) => r.subjectId === id),
    );
  const counts = [1, 2, 3, 4, 5, 6].map(
    (level) => questions.filter((q) => q.difficulty === level).length,
  );
  el("subject-detail-heading").textContent =
    `${subject.code} · ${subject.name}`;
  el("subject-detail-body").innerHTML =
    `<div class="detail-intro"><span class="tag">${html(subject.code)}</span><h3>${html(subject.name)}</h3><p>${subject.outcomes.length} chuẩn đầu ra · ${formattedNumber(questions.length)} câu hỏi · ${matrices.length} ma trận đề</p></div><h3>Phân bố độ khó</h3><div class="subject-difficulty-grid">${counts.map((n, i) => `<div><span>Mức ${i + 1}</span><strong>${formattedNumber(n)}</strong></div>`).join("")}</div><h3>Hồ sơ CĐR theo mức độ 1–6</h3><div class="tablewrap"><table class="matrix-grid-table"><thead><tr><th>CĐR / Chương</th>${[1, 2, 3, 4, 5, 6].map((n) => `<th>M${n}</th>`).join("")}<th>Tổng</th></tr></thead><tbody>${subject.outcomes.map((o) => `<tr><th scope="row"><strong>${html(o.code)}</strong><small>${html(o.title)}</small></th>${[1, 2, 3, 4, 5, 6].map((d) => `<td>${questions.filter((q) => q.outcomeCode === o.code && q.difficulty === d).length}</td>`).join("")}<td><strong>${questions.filter((q) => q.outcomeCode === o.code).length}</strong></td></tr>`).join("")}</tbody></table></div><h3>Ma trận đề của môn (${matrices.length})</h3>${matrices.map((m) => `<article class="drawer-matrix"><div class="section-inline"><strong>${html(m.code)}</strong><span class="tag">${m.archivedAt ? "Đã lưu trữ" : "Đang sử dụng"}</span></div><div>${html(m.name)}</div><div class="field-note">${m.rows.filter((r) => r.subjectId === id).reduce((n, r) => n + r.count, 0)} câu của môn · ${m.rows.filter((r) => r.subjectId === id).length} ô phân bổ</div><details><summary>Xem phân bổ ma trận</summary>${matrixRowsDisplay(m.rows.filter((r) => r.subjectId === id))}</details></article>`).join("") || '<div class="chart-empty">Chưa có ma trận đề cho môn này.</div>'}`;
  el("subject-detail-dialog").showModal();
}
el("subject-detail-close").onclick = () => el("subject-detail-dialog").close();
function showRoomDetail(campaignId, roomId) {
  const campaign = byId(state.campaigns, campaignId),
    room = campaign?.rooms.find((r) => r.id === roomId);
  if (!room) return;
  const proctors = room.proctorCodes.map(
    (code) =>
      campaign.proctors.find((p) => p.code === code) || {
        code,
        name: "Chưa có thông tin",
      },
  );
  const students = room.students.map(
    (code) =>
      campaign.students.find((s) => s.code === code) || {
        code,
        name: "Chưa có thông tin",
      },
  );
  const editable = !room.lockedAt && !room.exports?.length;
  const otherAssigned = new Set(
    campaign.rooms
      .filter(
        (r) =>
          r.id !== room.id &&
          roomSubjectId(campaign, r) === roomSubjectId(campaign, room),
      )
      .flatMap((r) => r.students),
  );
  const roster = campaign.students.filter(
    (s) => room.students.includes(s.code) || !otherAssigned.has(s.code),
  );
  const rosterCells = (s) => [
    html(s.code),
    html(s.ho || s.name?.trim().split(/\s+/).slice(0, -1).join(" ")),
    html(s.ten || s.name?.trim().split(/\s+/).at(-1)),
    html(s.birthDate || "—"),
    html(s.className || "—"),
    html(s.phone || "—"),
    html(s.email || "—"),
  ];
  const rosterHeaders = [
    "MSSV",
    "Họ",
    "Tên",
    "Ngày sinh",
    "Lớp",
    "SĐT",
    "Email",
  ];
  const rosterEditor = `<h3>Danh sách sinh viên</h3><input id="room-roster-search" type="search" placeholder="Tìm MSSV hoặc họ tên" aria-label="Tìm sinh viên"><p id="room-roster-count" class="field-note"></p><div class="room-roster-editor">${table(
    ["Chọn", ...rosterHeaders],
    roster.map((s) =>
      row([
        `<input type="checkbox" class="room-student-choice" aria-label="Chọn ${html(s.code)}" value="${html(s.code)}" ${room.students.includes(s.code) ? "checked" : ""}>`,
        ...rosterCells(s),
      ]),
    ),
  )}</div>`;

  const campaignPapers = state.papers.filter(
    (p) =>
      p.campaignId === campaignId &&
      (!roomSubjectId(campaign, room) ||
        p.subjectId === roomSubjectId(campaign, room)),
  );
  const roomPaper =
    campaignPapers.find((p) => p.id === room.paperId) ||
    (campaign.subjectIds.length === 1 && campaignPapers.length === 1
      ? campaignPapers[0]
      : null);
  const warnings = [
    ...(!roomPaper ? ["Chưa gán đề thi cho phòng"] : []),
    ...(!students.length ? ["Chưa có sinh viên"] : []),
    ...(proctors.length !== 2 ? ["Phòng cần đủ 2 giám thị"] : []),
  ];
  const roomPaperSelect = `<div class="field"><label for="room-paper-edit">Đề thi áp dụng cho phòng (mỗi môn một đề)</label><select id="room-paper-edit"><option value="">${campaignPapers.length === 1 && campaign.subjectIds.length === 1 ? "Tự động chọn đề duy nhất" : "Chọn đề của môn thi"}</option>${campaignPapers.map((p) => `<option value="${html(p.id)}" ${room.paperId === p.id ? "selected" : ""}>${html(nameOf(p.subjectId) + " · " + p.title + " · " + p.status)}</option>`).join("")}</select></div>`;
  const proctorSelect = (id, value) =>
    `<div class="field"><label for="${id}">${id === "room-proctor-1" ? "Giám thị 1" : "Giám thị 2"}</label><select id="${id}"><option value="">Chưa phân</option>${campaign.proctors.map((p) => `<option value="${html(p.code)}" ${p.code === value ? "selected" : ""}>${html(p.code + " · " + p.name)}</option>`).join("")}</select></div>`;
  el("room-detail-heading").textContent = `${room.code} · ${room.physicalCode}`;
  el("room-detail-body").innerHTML =
    `<div class="detail-intro"><span class="tag">${html(campaign.code)}</span><h3>${html(campaign.name)}</h3><p>${html(roomSubjectId(campaign, room) ? sittingLabel(campaign, roomSubjectId(campaign, room)) : "Chưa gán môn")} · ${students.length} sinh viên · ${proctors.length}/2 giám thị · ${room.exports?.length ? "Đã xuất gói" : room.lockedAt ? "Đã khóa phân công" : "Đang phân phòng"}</p></div>${warnings.length ? `<div class="status error" role="alert">${warnings.map((w) => `<div>⚠ ${html(w)}</div>`).join("")}</div>` : ""}${editable ? `<form id="room-edit-form"><h3>Hiệu chỉnh phân phòng</h3><div class="field"><label for="room-physical-edit">Mã phòng máy</label><input id="room-physical-edit" value="${html(room.physicalCode)}" required maxlength="80"/></div>${roomPaperSelect}<div class="fields">${proctorSelect("room-proctor-1", room.proctorCodes[0])}${proctorSelect("room-proctor-2", room.proctorCodes[1])}</div>${rosterEditor}<div id="room-edit-error" class="status error hidden" role="alert"></div><div class="actions room-edit-actions"><button type="submit" class="btn secondary">Lưu phân công</button><button id="room-lock" type="button" class="btn">Khóa phân công</button></div></form>` : ""}${
      editable
        ? ""
        : `<p class="room-paper-caption">Đề: <strong>${html(roomPaper?.title || "Chưa gán đề")}</strong></p><h3>Giám thị phòng thi</h3><div class="room-detail-proctors">${proctors.map((p) => `<div class="proctor-item"><strong>${html(p.code)}</strong><span>${html(p.name)}</span><small>${html(p.phone || "")} ${html(p.email || "")}</small></div>`).join("") || "Chưa phân công giám thị"}</div><h3>Danh sách sinh viên (${students.length})</h3>${table(
            rosterHeaders,
            students.map((s) => row(rosterCells(s))),
          )}`
    }`;
  const form = el("room-edit-form");
  if (form) {
    const update = () => {
      el("room-roster-count").textContent =
        `Đã chọn ${form.querySelectorAll(".room-student-choice:checked").length} sinh viên`;
    };
    update();
    form.addEventListener("change", update);
    el("room-roster-search").oninput = () => {
      const keyword = val("room-roster-search").toLocaleLowerCase("vi");
      for (const tr of form.querySelectorAll(".room-roster-editor tbody tr"))
        tr.hidden = !tr.textContent.toLocaleLowerCase("vi").includes(keyword);
    };
  }
  if (form)
    form.onsubmit = (e) => {
      e.preventDefault();
      void run(async () => {
        const codes = [
          ...form.querySelectorAll(".room-student-choice:checked"),
        ].map((x) => x.value);
        const proctorCodes = ["room-proctor-1", "room-proctor-2"]
          .map((id) => val(id))
          .filter(Boolean);
        if (
          !(await confirmHandoff(
            "Xác nhận lưu phân công",
            detailLine("Phòng máy", val("room-physical-edit")) +
              detailLine("Sinh viên", codes.length) +
              detailLine("Giám thị", proctorCodes.length),
            "Lưu phân công",
          ))
        )
          return;
        try {
          await api(`/campaigns/${campaignId}/rooms/${roomId}`, "PATCH", {
            physicalCode: val("room-physical-edit"),
            students: codes,
            proctorCodes,
            paperId: val("room-paper-edit"),
          });
        } catch (e) {
          el("room-edit-error").textContent = e.message;
          el("room-edit-error").classList.remove("hidden");
          el("room-edit-error").classList.add("error");
          return;
        }
        notice("Đã lưu phân công, vẫn có thể sửa trước khi khóa");
        await refresh();
        showRoomDetail(campaignId, roomId);
        const feedback = el("room-edit-error");
        if (feedback) {
          feedback.classList.remove("hidden", "error");
          feedback.textContent = "Đã lưu phân công.";
        }
      });
    };
  const lock = el("room-lock");
  if (lock)
    lock.onclick = () =>
      void run(async () => {
        if (
          !(await confirmUi(
            `Khóa phân công ${room.code}? Sau bước này không thể sửa giám thị, sinh viên hoặc mã phòng máy.`,
          ))
        )
          return;
        if (form) {
          const chosen = [
            ...form.querySelectorAll(".room-student-choice:checked"),
          ]
            .map((x) => x.value)
            .sort();
          const old = [...room.students].sort();
          const pros = ["room-proctor-1", "room-proctor-2"]
            .map((id) => val(id))
            .filter(Boolean);
          if (
            JSON.stringify(chosen) !== JSON.stringify(old) ||
            val("room-physical-edit") !== room.physicalCode ||
            JSON.stringify(pros) !== JSON.stringify(room.proctorCodes) ||
            val("room-paper-edit") !== (room.paperId || "")
          ) {
            el("room-edit-error").textContent =
              "Cần lưu thay đổi phân công trước khi khóa.";
            el("room-edit-error").classList.remove("hidden");
            el("room-edit-error").classList.add("error");
            return;
          }
        }
        try {
          await api(
            `/campaigns/${campaignId}/rooms/${roomId}/lock`,
            "POST",
            {},
          );
        } catch (e) {
          el("room-edit-error").textContent = e.message;
          el("room-edit-error").classList.remove("hidden");
          el("room-edit-error").classList.add("error");
          return;
        }
        notice("Đã khóa phân công phòng");
        await refresh();
        showRoomDetail(campaignId, roomId);
      });
  if (!el("room-detail-dialog").open) el("room-detail-dialog").showModal();
}
el("room-detail-close").onclick = () => el("room-detail-dialog").close();
document.addEventListener("click", (e) => {
  const button = e.target.closest("button");
  if (!button) return;
  if (button.dataset.subjectDetail)
    showSubjectDetail(button.dataset.subjectDetail);
  if (button.dataset.bankSubject) {
    el("subject-detail-dialog").close();
    view = "questions";
    showView();
    el("qfilter").value = button.dataset.bankSubject;
    drawOutcomeFilter();
    el("qoutcome-filter").value = button.dataset.bankOutcome;
    el("qdifficulty-filter").value = button.dataset.bankLevel;
    questionPage = 0;
    drawQuestions();
    window.scrollTo(0, 0);
  }
  if (button.dataset.roomDetail) {
    const [campaignId, roomId] = button.dataset.roomDetail.split(":");
    showRoomDetail(campaignId, roomId);
  }
});
function confirmUi(message) {
  return confirmHandoff(
    "Xác nhận thao tác",
    `<p class="confirm-message">${html(message)}</p>`,
    "Xác nhận",
  );
}
function confirmHandoff(title, content, action) {
  const modal = el("handoff-confirm-dialog");
  if (modal.open) return Promise.resolve(false);

  el("handoff-heading").textContent = title;
  el("handoff-preview").innerHTML = content;
  el("handoff-accept").disabled = false;
  el("handoff-accept").textContent = action || "Xác nhận";

  return new Promise((resolve) => {
    let closing = false,
      completed = false,
      result = false;

    const cleanup = () => {
      modal.removeEventListener("close", onClose);
      modal.removeEventListener("cancel", onCancel);
      el("handoff-cancel").onclick = null;
      el("handoff-accept").onclick = null;
    };

    const complete = () => {
      if (completed) return;
      completed = true;
      cleanup();
      resolve(result);
    };

    const onClose = () => complete();

    const onCancel = () => {
      result = false;
    };

    const finish = (value) => {
      if (closing || completed) return;

      closing = true;
      result = value;

      if (modal.open) modal.close();
      else complete();
    };

    modal.addEventListener("close", onClose, { once: true });
    modal.addEventListener("cancel", onCancel, { once: true });

    el("handoff-cancel").onclick = () => finish(false);
    el("handoff-accept").onclick = () => finish(true);

    modal.showModal();
  });
}
const detailLine = (label, value) =>
  `<div class="confirm-detail-line"><span>${html(label)}</span><strong>${html(value)}</strong></div>`;
async function prepareExport(id) {
  const [campaignId, roomId] = id.split(":"),
    detail = await api(`/export/${campaignId}/${roomId}/preview`),
    c = detail.campaign,
    r = detail.room,
    p = detail.paper;
  const body = `<div class="confirm-preview">${detailLine("Kỳ thi", `${c.code} · ${c.name}`)}${detailLine("Môn thi", c.subjectName || "—")}${detailLine("Thời gian dự kiến", fmt(c.plannedStart))}${detailLine("Thời lượng", `${c.durationMinutes} phút`)}${detailLine("Phòng thi", `${r.code} · ${r.physicalCode}`)}${detailLine("Đề thi", `${p.title} (${p.status})`)}${detailLine("Câu hỏi", `${p.questions} câu · ${p.matrixCells} ô ma trận`)}${detailLine("Ma trận", p.templateCode || "Ma trận bản chụp")}${detailLine("Cán bộ vận hành", "Cấp sẵn tại máy chủ Thi LAN")}<h3>Giám thị (${r.proctors.length})</h3>${table(
    ["Mã", "Tên"],
    r.proctors.map((x) => row([html(x.code), html(x.name)])),
  )}<h3>Thí sinh (${r.students.length})</h3><div class="confirm-roster">${table(
    ["MSSV", "Họ tên", "Lớp"],
    r.students.map((x) =>
      row([
        html(x.code),
        html(x.name),
        html(
          byId(state.campaigns, campaignId)?.students.find(
            (s) => s.code === x.code,
          )?.className || "—",
        ),
      ]),
    ),
  )}</div>${detail.warning ? `<p class="room-warning">${html(detail.warning)}</p>` : ""}<p class="confirm-warning">${detail.reexport ? "Tải lại gói đã phát hành. Giữ nguyên mã gói, PIN, đề và phân công phòng; không tạo ca thi mới." : "Phòng sẽ được khóa khi xuất gói."}</p></div>`;
  const action = detail.reexport ? "Xuất lại gói thi" : "Xuất gói thi";
  if (!(await confirmHandoff("Xác nhận " + action.toLowerCase(), body, action)))
    return;
  const result = await api(`/export/${campaignId}/${roomId}`, "POST", { format:"exam" });
  const prefix = `goi-thi-${result.campaignCode}-${result.roomCode}-${result.bundleId}`;
  if (result.examFileBase64) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([Uint8Array.from(atob(result.examFileBase64), c => c.charCodeAt(0))], {type:"application/octet-stream"}));
    a.download = prefix + ".exam";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  } else download(prefix + ".goithi.json", result.envelope);
  notice(
    `${result.reexport ? "Đã tải lại gói" : "Đã xuất gói"} ${result.roomCode}; vui lòng lưu file an toàn để chuyển sang máy chủ Thi LAN`,
  );
  await refresh();
}
async function exportRoomStudentPins(id) {
  const [campaignId, roomId] = id.split(":");
  if (
    !(await confirmUi(
      "Xuất danh sách PIN Excel của phòng này? Mỗi sinh viên dùng chung 01 mã PIN duy nhất cho toàn bộ các môn trong kỳ thi. File chứa mã bí mật, chỉ phát riêng cho từng sinh viên.",
    ))
  )
    return;
  const res = await fetch(
    `/api/campaigns/${encodeURIComponent(campaignId)}/rooms/${encodeURIComponent(roomId)}/pins.xlsx`,
    {
      method: "POST",
      headers: { Authorization: `Bearer ${await officeAccess()}` },
    },
  );
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw Error(err.error || `Không xuất được PIN (HTTP ${res.status})`);
  }
  const file = byId(state.campaigns, campaignId)?.rooms.find(
    (r) => r.id === roomId,
  );
  const blob = await res.blob(),
    link = document.createElement("a"),
    href = URL.createObjectURL(blob);
  link.href = href;
  link.download = `PIN-${campaignId}-${file?.code || "phong"}.xlsx`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(href), 1200);
  notice(
    `Đã tải Excel PIN cho phòng ${file?.physicalCode || ""} (PIN dùng chung cả kỳ thi; tải lại không tự thay đổi PIN).`,
  );
}
document.addEventListener("click", (e) => {
  const button = e.target.closest("[data-export-pins]");
  if (button) void run(() => exportRoomStudentPins(button.dataset.exportPins));
});
function resultPreviewMarkup(inspection) {
  return `<div class="confirm-preview">${detailLine("Kỳ thi", `${inspection.campaignCode} · ${inspection.campaignName}`)}${detailLine("Môn thi", nameOf(inspection.subjectId) || "—")}${detailLine("Phòng", `${inspection.roomCode} · ${inspection.physicalCode}`)}${detailLine("Mã lượt xuất", inspection.exportId)}${detailLine("Tổng thí sinh", inspection.studentCount)}${detailLine("Kết quả nhận", inspection.received)}${detailLine("Đã thi", inspection.submitted)}${detailLine("Vắng thi", inspection.absent)}${detailLine("Đình chỉ", inspection.disqualified || 0)}${detailLine("Báo cáo sự cố", inspection.incidents)}<h3>Giám thị</h3>${table(
    ["Mã", "Tên"],
    inspection.proctors.map((x) => row([html(x.code), html(x.name)])),
  )}<h3>Bảng kết quả (${inspection.received})</h3><div class="confirm-roster">${table(
    ["Sinh viên", "Trạng thái", "Đã trả lời", "Đúng", "Sai", "Tổng"],
    inspection.results.map((x) =>
      row([
        html(x.studentCode),
        html(statusLabel(x.status)),
        x.answered,
        x.status === "DISQUALIFIED" ? "—" : x.correct,
        x.status === "DISQUALIFIED" ? "—" : x.wrong,
        x.total,
      ]),
    ),
  )}</div><h3>Chi tiết sự cố (${inspection.incidents})</h3><div class="confirm-roster">${table(
    [
      "Thời gian",
      "Sinh viên",
      "Loại",
      "Nội dung",
      "Trạng thái",
      "Người xử lý",
      "Kết quả",
    ],
    inspection.incidentDetails.map((x) =>
      row([
        fmt(x.at),
        html(x.studentCode || "—"),
        html(x.category),
        html(x.message),
        html(x.status),
        html(x.handledBy || "—"),
        html(x.resolution || "—"),
      ]),
    ),
  )}</div><h3>Nhật ký vận hành (${inspection.auditEvents?.length || 0})</h3><div class="confirm-roster">${table(
    ["Thời gian", "Thao tác", "Người thực hiện"],
    (inspection.auditEvents || []).map((x) =>
      row([fmt(x.at), html(x.action), html(x.actor || "—")]),
    ),
  )}</div></div><p class="confirm-warning">File đã được máy chủ kiểm tra chữ ký/mã hóa, thuộc kỳ thi và phòng tương ứng. Xác nhận sẽ ghi kết quả, không thể nhập trùng gói.</p>`;
}
let resultImportBusy = false;
async function prepareResultImport() {
  if (resultImportBusy) return;
  resultImportBusy = true;
  try {
    const selectedFiles = [...el("result-file").files];
    if (selectedFiles.reduce((n,f)=>n+f.size,0)>300_000_000) throw Error("Tổng file kết quả vượt 300 MB");
    const files = [];
    for (const file of selectedFiles) {
      if (/\.zip$/i.test(file.name)) files.push(...await readResultZip(file));
      else files.push(file);
    }
    if (files.length > 500) throw Error("Tối đa 500 file kết quả mỗi lượt");
    if (files.reduce((n,f)=>n+f.size,0)>300_000_000) throw Error("Tổng dữ liệu kết quả giải nén vượt 300 MB");
    if (!files.length)
      throw Error("Hãy chọn ít nhất một gói kết quả .exam/JSON/Excel/ZIP");
    const entries = [],
      seen = new Set(),
      errors = [];
    for (const file of files) {
      try {
        const maxBytes = file.name.toLowerCase().endsWith(".xlsx")
          ? 6_000_000
          : 45_000_000;
        if (file.size > maxBytes)
          throw Error(`File kết quả tối đa ${maxBytes / 1_000_000} MB`);
        const payload = await readResultExchange(file.extract ? await file.extract() : file),
          inspection = await api("/results/import/preview", "POST", payload);
        const key = JSON.stringify([inspection.campaignId, inspection.roomId]);
        if (seen.has(key))
          throw Error("Có nhiều file kết quả của cùng phòng trong lượt nhập");
        seen.add(key);
        entries.push({ file, inspection });
      } catch (e) {
        errors.push(`${file.name}: ${e.message}`);
      }
    }
    if (errors.length)
      throw Error(`Chưa nhập file nào. Kiểm tra lại:\n${errors.join("\n")}`);
    const body =
      entries
        .map(
          ({ file, inspection }, i) =>
            `<details ${i === 0 ? "open" : ""}><summary>${html(file.name)} — ${html(inspection.roomCode)} · ${inspection.received} bài</summary>${resultPreviewMarkup(inspection)}</details>`,
        )
        .join("") +
      '<p class="confirm-warning">Các file được ghi độc lập. Nếu một file lỗi khi ghi, các file đã nhận vẫn được giữ; hệ thống sẽ báo từng file.</p>';
    if (
      !(await confirmHandoff(
        `Xác nhận nhập ${entries.length} file kết quả thi`,
        body,
        "Nhập kết quả",
      ))
    )
      return;
    const messages = [];
    let failures = 0;
    for (const { file } of entries) {
      try {
        const payload = await readResultExchange(file.extract ? await file.extract() : file);
        const result = await api("/results/import", "POST", payload);
        messages.push(`✓ ${file.name}: ${result.summary.received} bài`);
      } catch (e) {
        failures++;
        messages.push(`✗ ${file.name}: ${e.message}`);
      }
    }
    await refresh();
    resultReport = null;
    resultRequest++;
    el("result-display").replaceChildren();
    if (!failures) el("result-file").value = "";
    notice(
      `${entries.length === 1 && !failures ? "Đã nhận " + entries[0].inspection.received + " bài. " : ""}Đã nhận ${entries.length - failures}/${entries.length} file.\n${messages.join("\n")}`,
      failures > 0,
    );
  } finally {
    resultImportBusy = false;
  }
}

initializeUi();

// Page-local pagination; independent of composer browsing.
el("question-page-size").onchange = () => {
  questionPageSize = Number(val("question-page-size"));
  questionPage = 0;
  drawQuestions();
};
el("subject-open-create").onclick = () => {
  el("subject-new").click();
  document
    .querySelector("[data-page=subjects] details.editor-fold")
    .scrollIntoView({ block: "start" });
};
el("handoff-search").oninput = drawExport;
el("sort-export-direction").onchange = drawExport;
el("export-campaign-key").onclick = () =>
  run(async () => {
    const campaign = byId(activeCampaigns(), el("handoff-campaign-zip").value);
    if (!campaign) throw Error("Chọn kỳ thi");
    if (
      !(await confirmUi(
        "Xuất key chứa toàn bộ ca đã phân phòng? Chốt danh sách và lịch trước khi cấp key. Key không chứa đề hoặc PIN.",
      ))
    )
      return;
    const r = await api(
      `/campaigns/${encodeURIComponent(campaign.id)}/handoff-key`,
      "POST",
      {},
    );
    download(
      `key-${campaign.code.replace(/[^A-Za-z0-9_-]/g, "_")}.key`,
      r.envelope,
      "application/octet-stream",
    );
    notice("Đã xuất key kỳ thi để Admin cấp tài khoản Chủ tịch");
  });
el("export-campaign-zip").onclick = () =>
  run(async () => {
    const campaignId = el("handoff-campaign-zip").value,
      campaign = byId(activeCampaigns(), campaignId);
    if (!campaign) throw Error("Chọn kỳ thi cần xuất");
    const eligible = campaign.rooms.filter((room) =>
      canExportCampaignRoom(campaign, room),
    );
    if (!eligible.length)
      throw Error("Kỳ thi chưa có phòng đủ điều kiện xuất gói");
    const skipped = campaign.rooms.length - eligible.length;
    if (
      !(await confirmUi(
        `Xuất ${eligible.length}/${campaign.rooms.length} gói của ${campaign.code} · ${campaign.name} vào một file ZIP? ${skipped ? `${skipped} phòng chưa đủ điều kiện sẽ được bỏ qua. ` : ""}Gói đã phát hành được tải lại.`,
      ))
    )
      return;
    if (campaignZipBusy) return;
    campaignZipBusy = true;
    const zipButton = el("export-campaign-zip");
    zipButton.disabled = true;
    zipButton.setAttribute("aria-busy", "true");
    zipButton.textContent = "Đang tạo ZIP…";
    try {
      const response = await fetch(
        `/api/campaigns/${encodeURIComponent(campaignId)}/export.zip?format=exam`,
        {
          method: "POST",
          headers: { Authorization: `Bearer ${await officeAccess()}` },
        },
      );
      if (!response.ok) {
        const err = await response.json().catch(() => ({}));
        throw Error(
          err.error || `Không xuất được gói ZIP (HTTP ${response.status})`,
        );
      }
      const blob = await response.blob(),
        url = URL.createObjectURL(blob),
        anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `goi-thi-${campaign.code.replace(/[^A-Za-z0-9_-]/g, "_")}.zip`;
      anchor.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      notice(`Đã tải ZIP các gói thi của ${campaign.name}`);
      await refresh();
    } finally {
      campaignZipBusy = false;
      zipButton.removeAttribute("aria-busy");
      zipButton.textContent = "Tải ZIP các gói thi";
      zipButton.disabled = !el("handoff-campaign-zip").value;
    }
  });
async function downloadCampaignReceiptsZip(campaignId, button) {
    const campaign = [...(state.campaigns || []), ...(state.archivedCampaigns || [])].find((item) => item.id === campaignId);
    if (!campaign) throw Error("Chọn kỳ thi cần tải biên nhận");
    const count = (state.imports || []).filter((item) => item.campaignId === campaignId && item.hasReceipt).length;
    if (!count) throw Error("Kỳ thi chưa có biên nhận");
    if (campaignReceiptsZipBusy) return;
    campaignReceiptsZipBusy = true;
    const originalLabel = button.textContent;
    button.disabled = true;
    button.setAttribute("aria-busy", "true");
    button.textContent = "Đang tạo ZIP biên nhận…";
    try {
      const response = await fetch(`/api/campaigns/${encodeURIComponent(campaignId)}/receipts.zip`, {
        method: "POST",
        headers: { Authorization: `Bearer ${await officeAccess()}` },
      });
      if (!response.ok) {
        const err = await response.json().catch(() => ({}));
        throw Error(err.error || `Không tải được ZIP biên nhận (HTTP ${response.status})`);
      }
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `bien-nhan-${String(campaign.code || campaignId).replace(/[^A-Za-z0-9_-]/g, "_")}.zip`;
      anchor.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      notice(`Đã tải ZIP gồm ${response.headers.get("X-Receipt-Count") || count} biên nhận của ${campaign.code}`);
    } finally {
      campaignReceiptsZipBusy = false;
      button.removeAttribute("aria-busy");
      button.textContent = originalLabel;
      drawExport();
    }
}
el("export-campaign-receipts-zip").onclick = () =>
  run(async () => {
    const id = el("receipt-campaign").value;
    if (!byId(activeCampaigns(), id)) throw Error("Chọn kỳ thi hiện tại hoặc tải biên nhận từ nhóm kỳ thi bên dưới");
    await downloadCampaignReceiptsZip(id, el("export-campaign-receipts-zip"));
  });
document.addEventListener("click", e => {
  const button = e.target.closest("[data-handoff-receipts-zip]");
  if (!button || button.disabled) return;
  void run(() => downloadCampaignReceiptsZip(button.dataset.handoffReceiptsZip, button));
});
document.addEventListener("click", (e) => {
  const pinsButton = e.target.closest("[data-export-campaign-pins]");
  if (!pinsButton || pinsButton.disabled) return;
  void run(async () => {
    const campaignId = el("handoff-campaign-zip").value,
      campaign = byId(activeCampaigns(), campaignId);
    if (!campaign) throw Error("Chọn kỳ thi cần xuất PIN");
    const roomsWithStudents = campaign.rooms.filter(
      (r) => r.students?.length > 0,
    );
    if (!roomsWithStudents.length)
      throw Error("Kỳ thi chưa có phòng nào được phân sinh viên để xuất PIN");
    const studentCount = new Set(
      roomsWithStudents.flatMap((r) => r.students),
    ).size;
    if (
      !(await confirmUi(
        `Xuất ZIP danh sách PIN sinh viên của ${campaign.code} · ${campaign.name} (${studentCount} sinh viên / ${roomsWithStudents.length} phòng)? Mỗi sinh viên dùng duy nhất 01 mã PIN chung cho tất cả các môn trong kỳ thi (gồm 1 file tổng hợp toàn kỳ thi và các file theo phòng). Tải lại không làm đổi PIN.`,
      ))
    )
      return;
    if (campaignPinsZipBusy) return;
    campaignPinsZipBusy = true;
    pinsButton.disabled = true;
    pinsButton.setAttribute("aria-busy", "true");
    pinsButton.textContent = "Đang tạo ZIP PIN…";
    try {
      const response = await fetch(
        `/api/campaigns/${encodeURIComponent(campaignId)}/pins.zip`,
        {
          method: "POST",
          headers: { Authorization: `Bearer ${await officeAccess()}` },
        },
      );
      if (!response.ok) {
        const err = await response.json().catch(() => ({}));
        throw Error(
          err.error || `Không xuất được ZIP PIN (HTTP ${response.status})`,
        );
      }
      const blob = await response.blob(),
        url = URL.createObjectURL(blob),
        anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `pin-sinh-vien-${campaign.code.replace(/[^A-Za-z0-9_-]/g, "_")}.zip`;
      anchor.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      notice(
        `Đã tải ZIP PIN sinh viên của ${campaign.name} (01 PIN dùng chung toàn kỳ thi cho mỗi sinh viên)`,
      );
      await refresh();
    } finally {
      campaignPinsZipBusy = false;
      pinsButton.removeAttribute("aria-busy");
      pinsButton.textContent = "Tải ZIP PIN sinh viên";
      pinsButton.disabled = !el("handoff-campaign-zip").value;
    }
  });
});
setInterval(() => {
  if (view !== "handoff") return;
  if (renderedHandoffActiveIds !== activeCampaigns().map(c => c.id).join("|")) drawExport();
  const now = Date.now();
  document.querySelectorAll(".package-time-status").forEach((tag) => {
    if (!tag.dataset.plannedStart || !tag.dataset.plannedEnd) return;
    const end = Number(tag.dataset.plannedEnd);
    if (now >= end) {
      for (const b of tag
        .closest("tr")
        ?.querySelectorAll("[data-export],[data-export-pins]") || [])
        b.hidden = true;
    }
  });
}, 15000);
el("office-incident-search").oninput = () => void run(renderOfficeIncidents);

document.addEventListener("click", (e) => {
  const button = e.target.closest("[data-campaign-compose]");
  if (!button) return;
  view = "papers";
  showView();
  el("paper-campaign").value = button.dataset.campaignCompose;
  el("paper-campaign").dispatchEvent(new Event("change", { bubbles: true }));
  document.querySelector("[data-page=papers] details.editor-fold").open = true;
  window.scrollTo({ top: 0, behavior: "smooth" });
});
let incidentReportSource = null,
  incidentReports = null,
  incidentRequest = 0;
async function renderOfficeIncidents(target = null) {
  const request = ++incidentRequest,
    source = state;
  const campaigns = [
    ...state.campaigns,
    ...(state.archivedCampaigns || []),
  ].filter((c, i, a) => a.findIndex((x) => x.id === c.id) === i);
  if (incidentReportSource !== source) {
    incidentReportSource = source;
    incidentReports = Promise.all(
      campaigns
        .filter((c) => source.imports.some((i) => i.campaignId === c.id))
        .map((c) =>
          api(`/reports/${c.id}`)
            .then((report) => ({ c, report }))
            .catch(() => null),
        ),
    );
  }
  const reports = await incidentReports;
  if (request !== incidentRequest || source !== state) return;
  const incidents = reports.filter(Boolean).flatMap(({ c, report }) =>
    (report.rooms || []).flatMap((r) =>
      (r.incidents || []).map((i) => ({
        ...i,
        campaign: c,
        room: r,
        subjectId:
          r.subjectId || r.paperSnapshot?.subjectId || roomSubjectId(c, r),
      })),
    ),
  );
  const code = (val("office-incident-search") || "").toLocaleLowerCase("vi"),
    oldCampaign = target?.campaignId ?? val("incident-campaign-filter"),
    oldSubject = target?.subjectId ?? val("incident-subject-filter"),
    oldRoom = target?.roomCode ?? val("incident-room-filter");
  putSelect(
    "incident-campaign-filter",
    [{ id: "", code: "Tất cả kỳ thi" }, ...campaigns],
    (c) => c.code,
    oldCampaign,
  );
  const campaignItems = incidents.filter(
    (i) =>
      !val("incident-campaign-filter") ||
      i.campaign.id === val("incident-campaign-filter"),
  );
  const scopedReports = reports
    .filter(Boolean)
    .filter(
      ({ c }) =>
        !val("incident-campaign-filter") ||
        c.id === val("incident-campaign-filter"),
    );
  const scopedCampaigns = campaigns.filter(
    (c) =>
      !val("incident-campaign-filter") ||
      c.id === val("incident-campaign-filter"),
  );
  const subjectChoices = [
    ...new Set(
      [
        ...scopedCampaigns.flatMap((c) => c.subjectIds || []),
        ...scopedReports.flatMap(({ c, report }) =>
          (report.rooms || []).map(
            (r) =>
              r.subjectId || r.paperSnapshot?.subjectId || roomSubjectId(c, r),
          ),
        ),
      ].filter(Boolean),
    ),
  ].map((id) => ({ id, name: nameOf(id) }));
  putSelect(
    "incident-subject-filter",
    [{ id: "", name: "Tất cả môn" }, ...subjectChoices],
    (x) => x.name,
    oldSubject,
  );
  const subjectItems = campaignItems.filter(
    (i) =>
      !val("incident-subject-filter") ||
      i.subjectId === val("incident-subject-filter"),
  );
  const roomSources = [
    ...scopedReports.flatMap(({ c, report }) =>
      (report.rooms || []).map((r) => ({ c, r })),
    ),
    ...scopedCampaigns.flatMap((c) => (c.rooms || []).map((r) => ({ c, r }))),
  ];
  const roomChoices = [
    ...new Map(
      roomSources
        .filter(
          ({ c, r }) =>
            !val("incident-subject-filter") ||
            (r.subjectId ||
              r.paperSnapshot?.subjectId ||
              roomSubjectId(c, r)) === val("incident-subject-filter"),
        )
        .map(({ r }) => [r.code, { id: r.code, name: r.code }]),
    ).values(),
  ].sort((a, b) => collator.compare(a.name, b.name));
  putSelect(
    "incident-room-filter",
    [{ id: "", name: "Tất cả phòng" }, ...roomChoices],
    (x) => x.name,
    oldRoom,
  );
  const matched = subjectItems.filter(
    (i) =>
      (!val("incident-room-filter") ||
        i.room.code === val("incident-room-filter")) &&
      [
        i.campaign.code,
        i.campaign.name,
        nameOf(i.subjectId),
        i.room.code,
        i.studentCode,
        i.category,
        i.message,
        i.status,
      ]
        .join(" ")
        .toLocaleLowerCase("vi")
        .includes(code),
  );
  el("office-incident-list").innerHTML = table(
    [
      "Kỳ thi / Môn / Phòng",
      "Thời gian",
      "Sinh viên",
      "Loại",
      "Nội dung",
      "Trạng thái",
      "Xử lý",
    ],
    [...matched]
      .sort((a, b) => String(b.at || "").localeCompare(String(a.at || "")))
      .map((i) =>
        row([
          html(
            [i.campaign.code, nameOf(i.subjectId), i.room.code]
              .filter(Boolean)
              .join(" · "),
          ),
          fmt(i.at),
          html(i.studentCode || "Toàn phòng"),
          html(i.category),
          html(i.message),
          html(i.status || "NEW"),
          html(i.resolution || "—"),
        ]),
      ),
  );
}

// QA follow-up: preserve original visual components and route contract.
function mergedSubjectPreview(labels, rows) {
  const groups = new Map();
  for (const row of rows) {
    const key = JSON.stringify(row.slice(0, 2));
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(row);
  }
  const body = [...groups.values()].flatMap((group) =>
    group.map(
      (x, i) =>
        `<tr>${i === 0 ? `<td rowspan="${group.length}">${html(x[0])}</td><td rowspan="${group.length}">${html(x[1])}${state.subjects.some((s) => s.code.toUpperCase() === String(x[0]).trim().toUpperCase()) ? '<small class="tag">Mã môn đã tồn tại</small>' : ""}</td>` : ""}<td>${html(x[2])}</td><td>${html(x[3])}</td></tr>`,
    ),
  );
  return table(labels, body);
}
function renderResultProgress() {
  const keyword = val("result-progress-search").trim().toLocaleLowerCase("vi"),
    sort = val("result-progress-sort"),
    direction = val("result-progress-direction") === "desc" ? -1 : 1,
    filter = val("result-progress-filter");
  const campaigns = [
    ...state.campaigns,
    ...(state.archivedCampaigns || []).filter(
      (c) => !state.campaigns.some((x) => x.id === c.id),
    ),
  ];
  const groups = campaigns
    .map((c) => ({
      c,
      rows: (c.subjectIds || [])
        .map((sid) => {
          const progress = subjectLifecycle(c, sid);
          return {
            sid,
            ...progress,
            status: lifecycleLabels[progress.rank],
            date: Date.parse(
              c.subjectExams?.find((x) => x.subjectId === sid)?.plannedStart ||
                "",
            ),
          };
        })
        .filter(
          (r) =>
            (!filter || r.status === filter) &&
            [c.code, c.name, nameOf(r.sid), r.status]
              .join(" ")
              .toLocaleLowerCase("vi")
              .includes(keyword),
        ),
    }))
    .filter((g) => g.rows.length);
  const cmp = (a, b) => collator.compare(String(a), String(b));
  const compare = (a, b) =>
    sort === "subject"
      ? cmp(nameOf(a.sid), nameOf(b.sid))
      : sort === "status"
        ? a.rank - b.rank
        : sort === "progress"
          ? (a.total ? a.received / a.total : 0) -
            (b.total ? b.received / b.total : 0)
          : sort === "date"
            ? Number.isFinite(a.date) && Number.isFinite(b.date)
              ? a.date - b.date
              : direction *
                (Number(!Number.isFinite(a.date)) -
                  Number(!Number.isFinite(b.date)))
            : 0;
  for (const g of groups)
    g.rows.sort(
      (a, b) => direction * compare(a, b) || cmp(nameOf(a.sid), nameOf(b.sid)),
    );
  groups.sort(
    (a, b) =>
      direction *
        (sort === "campaign"
          ? cmp(a.c.code, b.c.code)
          : compare(a.rows[0], b.rows[0])) || cmp(a.c.code, b.c.code),
  );
  const rows = groups.flatMap(({ c, rows }) => {
    const open = resultFolds.get(c.id) !== false,
      head = `<button type="button" class="group-toggle" data-result-fold="${html(c.id)}" aria-expanded="${open}">${open ? "▾" : "▸"} ${html(c.code)}<small>${html(c.name)} · ${rows.length} môn</small></button>`;
    if (!open) return [`<tr><td colspan="5">${head}</td></tr>`];
    return rows.map(
      (r, i) =>
        `<tr>${i === 0 ? `<td rowspan="${rows.length}">${head}</td>` : ""}<td>${html(nameOf(r.sid))}</td><td>${r.received}/${r.total} phòng</td><td>${html(r.status)}</td><td><button class="btn secondary" data-progress-campaign="${html(c.id)}" data-progress-subject="${html(r.sid)}">Xem kết quả</button> <button class="btn secondary" data-incident-campaign="${html(c.id)}" data-incident-subject="${html(r.sid)}">Xem sự cố</button></td></tr>`,
    );
  });
  el("result-progress-table").innerHTML = table(
    ["Kỳ thi", "Môn", "Đã nhận", "Trạng thái", "Thao tác"],
    rows,
  );
}
for (const id of [
  "result-progress-search",
  "result-progress-sort",
  "result-progress-direction",
  "result-progress-filter",
])
  el(id).addEventListener(
    id === "result-progress-search" ? "input" : "change",
    renderResultProgress,
  );

for (const id of ["subject-search", "subject-archive-filter"])
  el(id).addEventListener("input", render);
el("question-archive-filter").onchange = () => {
  questionPage = 0;
  drawQuestions();
};
for (const id of [
  "incident-campaign-filter",
  "incident-subject-filter",
  "incident-room-filter",
])
  el(id).onchange = () => void run(renderOfficeIncidents);
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.quickCampaign) {
    view = "campaigns";
    showView();
    const c = byId(state.campaigns, b.dataset.quickCampaign);
    if (c) showCampaignDetail(c);
  }
  if (b.dataset.subjectArchive || b.dataset.questionArchive)
    void run(async () => {
      const subject = Boolean(b.dataset.subjectArchive),
        id = b.dataset.subjectArchive || b.dataset.questionArchive;
      if (
        !(await confirmUi(
          "Lưu trữ? Nội dung sẽ không được dùng cho đề mới; lịch sử được giữ nguyên.",
        ))
      )
        return;
      await api(
        `/${subject ? "subjects" : "questions"}/${encodeURIComponent(id)}`,
        "PATCH",
        { archive: true },
      );
      await refresh();
      notice("Đã lưu trữ");
    });
  if (b.dataset.cellOutcome) {
    if (b.closest("#paper-review-dialog")) {
      for (const x of el("paper-review-body").querySelectorAll(
        ".review-question",
      ))
        x.hidden = !(
          x.dataset.reviewSubject === b.dataset.cellSubject &&
          x.dataset.reviewOutcome === b.dataset.cellOutcome &&
          x.dataset.reviewLevel === b.dataset.cellLevel
        );
    } else {
      el("manual-outcome").value = b.dataset.cellOutcome;
      el("manual-difficulty").value = b.dataset.cellLevel;
      manualPage = 0;
      drawManual();
    }
  }
  if (b.id === "basket-show-all")
    for (const x of el("paper-review-body").querySelectorAll(
      ".review-question",
    ))
      x.hidden = false;
  if (b.dataset.handoffFold) {
    handoffFolds.set(
      b.dataset.handoffFold,
      handoffFolds.get(b.dataset.handoffFold) === false,
    );
    drawExport();
    return;
  }
  if (b.dataset.resultFold) {
    resultFolds.set(
      b.dataset.resultFold,
      resultFolds.get(b.dataset.resultFold) === false,
    );
    renderResultProgress();
    return;
  }
  if (b.dataset.resultReceipt) {
    const id = b.dataset.resultReceipt;
    if (b.dataset.recoverReceipt) {
      const input = el("receipt-recovery-file");
      input.value = "";
      input.onchange = () => {
        const file = input.files[0];
        if (!file) return;
        void run(async () => {
          if (
            file.size >
            (file.name.toLowerCase().endsWith(".xlsx") ? 6_000_000 : 45_000_000)
          )
            throw Error("File kết quả quá lớn");
          const envelope = await readResultExchange(file);
          const r = await api("/results/receipt/recover", "POST", {
            id,
            envelope,
          });
          download(`bien-nhan-${r.exportId}.receipt.json`, r.receipt);
          await refresh();
          notice("Đã khôi phục và xuất lại biên nhận từ file kết quả gốc.");
        });
      };
      notice(
        "Chọn đúng file kết quả gốc đã nhập của phòng này để khôi phục biên nhận.",
      );
      input.click();
    } else
      void run(async () => {
        const r = await api("/results/receipt/" + encodeURIComponent(id));
        download(`bien-nhan-${r.exportId}.receipt.json`, r.receipt);
      });
    return;
  }
  if (b.dataset.incidentCampaign) {
    if (el("result-overview-dialog").open) el("result-overview-dialog").close();
    view = "incidents";
    el("office-incident-search").value = "";
    showView();
    void run(() =>
      renderOfficeIncidents({
        campaignId: b.dataset.incidentCampaign,
        subjectId: b.dataset.incidentSubject || "",
        roomCode: b.dataset.incidentRoom || "",
      }),
    );
    return;
  }
  if (b.dataset.progressCampaign) {
    if (view !== "results") {
      view = "results";
      showView();
    }
    openResultModal();
    el("result-campaign").value = b.dataset.progressCampaign;
    syncResultSubjects();
    el("result-subject").value = b.dataset.progressSubject;
    el("show-results").click();
    const d = el("result-overview-dialog");
    if (!d.open) d.showModal();
  }
  if (["review-roster-students", "review-roster-proctors"].includes(b.id))
    void run(async () => {
      const c = byId(state.campaigns, val("room-campaign"));
      if (!c) throw Error("Chưa chọn kỳ thi");
      const kind = b.id.endsWith("students") ? "students" : "proctors";
      await confirmHandoff(
        kind === "students" ? "Danh sách sinh viên" : "Danh sách giám thị",
        table(
          ["Mã", "Họ tên"],
          (c[kind] || []).map((x) => row([html(x.code), html(x.name)])),
        ),
        "Đóng",
      );
    });
});
function syncPhysicalInputs() {
  const host = el("physical-room-inputs"),
    count = Math.max(1, Math.min(50, Number(val("room-count")) || 1)),
    codes = val("physical-codes")
      .split(",")
      .map((x) => x.trim());
  host.innerHTML = Array.from(
    { length: count },
    (_, i) =>
      `<div class="field"><label for="physical-room-${i}">Mã phòng ${i + 1}</label><input id="physical-room-${i}" value="${html(codes[i] || `LAB${101 + i}`)}" placeholder="LAB${101 + i}"></div>`,
  ).join("");
  el("physical-codes").value = Array.from(
    { length: count },
    (_, i) => codes[i] || `LAB${101 + i}`,
  ).join(",");
}
el("room-count").addEventListener("input", syncPhysicalInputs);
el("physical-room-inputs").addEventListener("input", () => {
  el("physical-codes").value = [
    ...el("physical-room-inputs").querySelectorAll("input"),
  ]
    .map((x) => x.value.trim())
    .join(",");
  markDraft("rooms");
});
syncPhysicalInputs();
const templateLinks = [
  ["Môn học & CĐR", "/subjects/template.xlsx", "MonHoc_CDR.xlsx"],
  ["Câu hỏi Excel", "/questions/template.xlsx", "CauHoi.xlsx"],
  ["Câu hỏi Word", "/questions/template.docx", "CauHoi.docx"],
  ["Ma trận", "/matrices/template.xlsx", "MaTran.xlsx"],
  ["Sinh viên", "/students/template.xlsx", "SinhVien.xlsx"],
  ["Giám thị", "/proctors/template.xlsx", "GiamThi.xlsx"],
];
el("all-template-links").innerHTML = templateLinks
  .map(
    ([label], i) =>
      `<button class="btn secondary" data-template-index="${i}">${html(label)}</button>`,
  )
  .join("");
el("all-template-links").onclick = (e) => {
  const b = e.target.closest("[data-template-index]");
  if (b) {
    const [, path, name] = templateLinks[Number(b.dataset.templateIndex)];
    void run(() => downloadOfficeWorkbook(path, name));
  }
};

let proctorDrag = null;
el("list-rooms").addEventListener("dragstart", (e) => {
  const chip = e.target.closest("[data-proctor-code]");
  if (!chip || !chip.draggable) {
    e.preventDefault();
    return;
  }
  proctorDrag = { ...chip.dataset };
  e.dataTransfer.setData("text/plain", chip.dataset.proctorCode);
  e.dataTransfer.effectAllowed = "move";
});
el("list-rooms").addEventListener("dragover", (e) => {
  const chip = e.target.closest("[data-proctor-code]");
  if (
    proctorDrag &&
    chip?.draggable &&
    chip.dataset.proctorSubject === proctorDrag.proctorSubject &&
    chip.dataset.proctorRoom !== proctorDrag.proctorRoom
  )
    e.preventDefault();
});
el("list-rooms").addEventListener("drop", (e) => {
  const chip = e.target.closest("[data-proctor-code]"),
    source = proctorDrag;
  proctorDrag = null;
  if (
    !chip ||
    !source ||
    !chip.draggable ||
    chip.dataset.proctorSubject !== source.proctorSubject ||
    chip.dataset.proctorCampaign !== source.proctorCampaign ||
    chip.dataset.proctorRoom === source.proctorRoom
  )
    return;
  e.preventDefault();
  void run(async () => {
    if (
      !(await confirmUi(
        `Đổi giám thị ${source.proctorCode} và ${chip.dataset.proctorCode}?`,
      ))
    )
      return;
    await api(
      `/campaigns/${source.proctorCampaign}/rooms/${source.proctorRoom}`,
      "PATCH",
      {
        swapProctors: {
          otherRoomId: chip.dataset.proctorRoom,
          fromCode: source.proctorCode,
          toCode: chip.dataset.proctorCode,
        },
      },
    );
    await refresh();
    notice("Đã đổi giám thị giữa hai phòng");
  });
});
el("list-rooms").addEventListener("dragend", () => {
  proctorDrag = null;
});

const resultOverviewDialog = document.createElement("dialog");
resultOverviewDialog.id = "result-overview-dialog";
resultOverviewDialog.className = "paper-review-dialog";
resultOverviewDialog.innerHTML =
  '<div class="section-inline"><h2>Chi tiết kết quả môn thi</h2><button type="button" class="btn secondary">Đóng</button></div><div class="result-modal-content"></div>';
document.body.append(resultOverviewDialog);
resultOverviewDialog.querySelector("button").onclick = () =>
  resultOverviewDialog.close();
const resultDisplay = el("result-display"),
  resultAnchor = document.createComment("result display");
resultDisplay.before(resultAnchor);
const openResultModal = () =>
  resultOverviewDialog
    .querySelector(".result-modal-content")
    .append(resultDisplay);
resultOverviewDialog.addEventListener("close", () =>
  resultAnchor.after(resultDisplay),
);
new MutationObserver(() => {
  if (
    resultOverviewDialog.open &&
    resultDisplay.parentElement !==
      resultOverviewDialog.querySelector(".result-modal-content")
  )
    openResultModal();
}).observe(resultOverviewDialog, {
  attributes: true,
  attributeFilter: ["open"],
});
// Start navigation and auth only after every state binding and UI listener exists.
showView("replace");
el("connect").onclick = loginOffice;
if (token()) {
  run(async () => {
    try {
      await refresh();
      showView("replace");
    } catch (e) {
      if ([401, 403].includes(e.status)) clearOfficeSession();
      authenticated(false);
      throw e;
    } finally {
      el("auth-gate").classList.remove("auth-restoring");
    }
  });
} else el("auth-gate").classList.remove("auth-restoring");
}
