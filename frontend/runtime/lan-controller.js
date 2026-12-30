import { questionMediaMarkup, installQuestionMedia } from "../../ui/question-media.js";
// Next client workflow module. Called once by the React portal after commit.
import {
  viewForPath,
  syncPagePath,
  portalPath,
  writePortalPath,
  lanViewForRole,
  lanRouteForPath,
  pathForLanRole,
  verifiedLanActor,
  lanRoleBadge,
} from "../../ui/page-routes.js";
import { bar, mountSplitter, initializeUi } from "../../ui/components.js";
import { mountLanNavigation, clearLanNavigation, mountLanRoomCards } from "../components/workflow/LanNavigation";
import { sortProctorCredentialEntries } from "./proctor-credential-sort.js";

const viNatural = new Intl.Collator("vi", { numeric: true, sensitivity: "base" });

export function groupLanPackages(packages = [], { sortMode = "schedule" } = {}) {
  const campaigns = new Map();
  for (const item of packages) {
    if (!item) continue;
    const campaignKey = String(item.campaignId || item.campaignCode || item.campaignName || "default");
    const campaignCode = String(item.campaignCode || "").trim();
    const campaignName = String(item.campaignName || "Kỳ thi").trim();
    if (!campaigns.has(campaignKey)) {
      campaigns.set(campaignKey, {
        key: campaignKey,
        campaignCode,
        campaignName,
        earliestStart: Infinity,
        packageCount: 0,
        studentCount: 0,
        subjectMap: new Map(),
      });
    }
    const campaign = campaigns.get(campaignKey);
    if (!campaign.campaignCode && campaignCode) campaign.campaignCode = campaignCode;
    const subjectName = String(item.subjectName || "").trim() || "Chưa gán môn";
    const subjectKey = String(item.subjectId || subjectName);
    if (!campaign.subjectMap.has(subjectKey)) {
      campaign.subjectMap.set(subjectKey, {
        key: JSON.stringify([campaignKey, subjectKey]),
        subjectKey,
        subjectName,
        plannedStart: null,
        plannedStartMs: Infinity,
        studentCount: 0,
        items: [],
      });
    }
    const subject = campaign.subjectMap.get(subjectKey);
    const ms = item.plannedStart ? Date.parse(item.plannedStart) : NaN;
    if (Number.isFinite(ms) && ms < subject.plannedStartMs) {
      subject.plannedStartMs = ms;
      subject.plannedStart = item.plannedStart;
    }
    const students = Number(item.studentCount || 0);
    subject.items.push(item);
    subject.studentCount += students;
    campaign.packageCount += 1;
    campaign.studentCount += students;
  }

  const result = [];
  for (const campaign of campaigns.values()) {
    const subjects = [...campaign.subjectMap.values()].map((subject) => {
      subject.items.sort(
        (a, b) =>
          viNatural.compare(a.physicalCode || a.roomCode || "", b.physicalCode || b.roomCode || "") ||
          viNatural.compare(a.roomCode || "", b.roomCode || "") ||
          viNatural.compare(a.paperTitle || "", b.paperTitle || "") ||
          String(a.bundleId || "").localeCompare(String(b.bundleId || "")),
      );
      if (subject.plannedStartMs < campaign.earliestStart)
        campaign.earliestStart = subject.plannedStartMs;
      return subject;
    });
    subjects.sort((a, b) =>
      sortMode === "subject"
        ? viNatural.compare(a.subjectName, b.subjectName) || a.plannedStartMs - b.plannedStartMs
        : a.plannedStartMs - b.plannedStartMs || viNatural.compare(a.subjectName, b.subjectName),
    );
    result.push({
      key: campaign.key,
      campaignCode: campaign.campaignCode,
      campaignName: campaign.campaignName,
      earliestStart: campaign.earliestStart,
      packageCount: campaign.packageCount,
      studentCount: campaign.studentCount,
      subjects,
    });
  }
  result.sort(
    (a, b) =>
      a.earliestStart - b.earliestStart ||
      viNatural.compare(a.campaignCode || a.campaignName, b.campaignCode || b.campaignName) ||
      viNatural.compare(a.campaignName, b.campaignName),
  );
  return result;
}

export function groupLanResults(results = []) {
  const groups = new Map();
  for (const r of results) {
    if (!r) continue;
    const subjectName = String(r.subjectName || "").trim() || "Chưa gán môn";
    if (!groups.has(subjectName)) {
      groups.set(subjectName, {
        subjectName,
        total: 0,
        readyCount: 0,
        acknowledgedCount: 0,
        items: [],
      });
    }
    const group = groups.get(subjectName);
    group.items.push(r);
    group.total += 1;
    if (r.ready) group.readyCount += 1;
    if (r.acknowledged) group.acknowledgedCount += 1;
  }
  return [...groups.values()]
    .map((group) => {
      group.items.sort(
        (a, b) =>
          viNatural.compare(a.physicalCode || a.roomCode || "", b.physicalCode || b.roomCode || "") ||
          String(a.bundleId || "").localeCompare(String(b.bundleId || "")),
      );
      return group;
    })
    .sort((a, b) => viNatural.compare(a.subjectName, b.subjectName));
}

export function planQuickSubjectAssignment(items = [], rooms = [], selectedByBundle = new Map()) {
  const norm = (value) => String(value || "").trim().toUpperCase();
  const getChoice = (bundleId) => norm(
    (typeof selectedByBundle?.get === "function" ? selectedByBundle.get(bundleId) : selectedByBundle?.[bundleId]) || "",
  );
  const byCode = new Map(rooms.map((room) => [norm(room.code), room]));
  const physicalToRoom = new Map();
  const roomToPhysical = new Map();
  const plannedByRoom = new Map();
  for (const room of rooms) {
    const physicalCode = norm(room.physicalCode);
    const roomCode = norm(room.code);
    if (!roomCode) continue;
    if (physicalCode) {
      physicalToRoom.set(physicalCode, roomCode);
      roomToPhysical.set(roomCode, physicalCode);
    }
    const windows = [];
    const addWindow = (entry) => {
      const start = Date.parse(entry?.plannedStart || "");
      const duration = Number(entry?.durationMinutes);
      if (Number.isFinite(start) && Number.isInteger(duration) && duration > 0)
        windows.push({ start, end: start + duration * 60_000 });
    };
    if (room.active) addWindow(room);
    for (const entry of room.nextSessions || []) addWindow(entry);
    plannedByRoom.set(roomCode, windows);
  }

  const explicit = items.filter((item) => getChoice(item.bundleId));
  const source = explicit.length ? explicit : items;
  const pairs = [];
  const occupiedNewRooms = new Set();
  for (const item of source) {
    const physicalCode = norm(item.physicalCode || item.roomCode);
    if (!physicalCode) continue;
    let roomCode = getChoice(item.bundleId) || physicalToRoom.get(physicalCode) || "";
    if (roomCode) {
      const room = byCode.get(roomCode);
      if (!room) throw Error(`Phòng ${roomCode} không nằm trong cấu hình LAN`);
      const roomPhysical = norm(room.physicalCode);
      if (roomPhysical && roomPhysical !== physicalCode)
        throw Error(`Phòng ${roomCode} đã gắn với phòng thực tế ${roomPhysical}`);
      const mappedRoom = physicalToRoom.get(physicalCode);
      if (mappedRoom && mappedRoom !== roomCode)
        throw Error(`Phòng thực tế ${physicalCode} đã được gắn với ${mappedRoom}`);
      const mappedPhysical = roomToPhysical.get(roomCode);
      if (mappedPhysical && mappedPhysical !== physicalCode)
        throw Error(`Trùng phòng LAN ${roomCode}: đang được dùng cho ${mappedPhysical}`);
      roomToPhysical.set(roomCode, physicalCode);
      physicalToRoom.set(physicalCode, roomCode);
    } else {
      const free = rooms.find((room) => {
        const code = norm(room.code);
        return code && !norm(room.physicalCode) && !room.active && !room.scheduledCount && !occupiedNewRooms.has(code);
      });
      if (!free) break;
      roomCode = norm(free.code);
      occupiedNewRooms.add(roomCode);
      roomToPhysical.set(roomCode, physicalCode);
      physicalToRoom.set(physicalCode, roomCode);
    }

    const start = Date.parse(item.plannedStart || "");
    const duration = Number(item.durationMinutes);
    if (Number.isFinite(start) && Number.isInteger(duration) && duration > 0) {
      const window = { start, end: start + duration * 60_000 };
      const existing = plannedByRoom.get(roomCode) || [];
      if (existing.some((other) => window.start < other.end && other.start < window.end))
        throw Error(`Các phiên tại phòng LAN ${roomCode} (${physicalCode}) bị trùng giờ`);
      existing.push(window);
      plannedByRoom.set(roomCode, existing);
    }
    pairs.push({
      bundleId: item.bundleId,
      physicalCode: item.physicalCode || item.roomCode || "—",
      paperTitle: item.paperTitle || "",
      roomCode,
    });
  }
  if (!pairs.length && items.length && !rooms.length)
    throw Error("Không còn phòng LAN trống để phân phòng");
  return {
    mode: explicit.length ? "selected" : "auto",
    pairs,
    remaining: Math.max(0, items.length - pairs.length),
  };
}

export function initializeLanController() {
installQuestionMedia();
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
const lanSessionKey = "lan_session_v1";
const lanRoute = () => lanRouteForPath(portalPath("thi"));
let apiRoomCode = "";
const roomHeader = () => apiRoomCode || lanRoute()?.roomCode || "";
function saveLanSession(actor) {
  try {
    sessionStorage.setItem(lanSessionKey, JSON.stringify(actor));
  } catch {}
}
function readLanSession() {
  try {
    return JSON.parse(sessionStorage.getItem(lanSessionKey) || "null");
  } catch {
    return null;
  }
}
let selectedView = "student",
  activeRole = null,
  users = { student: null, admin: null },
  roleCredentialCache = { admin: [], chair: [] },
  questionData = null,
  incidentCache = [],
  openedIncident = null;
let studentQuestionIndex = 0,
  incidentEventsInitialized = false,
  seenIncidentIds = new Set(),
  incidentFetchPending = null,
  incidentDetailRequest = 0;
const newestFirst = (list) =>
  [...list].sort((a, b) =>
    String(b.at || b.createdAt || "").localeCompare(
      String(a.at || a.createdAt || ""),
    ),
  );

const roleMeta = {
  chair: { label: "Chủ tịch", icon: "wrench" },
  proctor: { label: "Giám thị", icon: "alert" },
  student: { label: "Sinh viên", icon: "graduate" },
  admin: { label: "Quản trị kỹ thuật", icon: "transfer" },
};
const notice = (s, error = false) => {
  const x = el("notice");
  x.classList.remove("hidden");
  el("notice-dismiss").classList.remove("hidden");
  x.classList.toggle("error", error);
  el("notice-text").textContent = s;
  requestAnimationFrame(showQaToastIfNeeded);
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
function lanConfirm(message) {
  return new Promise((resolve) => {
    const dialog = document.createElement("dialog");
    dialog.className = "lan-preview-dialog app-confirm";
    const heading = document.createElement("h2");
    heading.textContent = "Xác nhận thao tác";
    const msg = document.createElement("p");
    msg.textContent = message;
    const actions = document.createElement("div");
    actions.className = "actions";
    const cancel = document.createElement("button");
    cancel.className = "btn secondary";
    cancel.textContent = "Hủy";
    cancel.type = "button";
    const agree = document.createElement("button");
    agree.className = "btn";
    agree.textContent = "Xác nhận";
    agree.type = "button";
    actions.append(cancel, agree);
    dialog.append(heading, msg, actions);
    document.body.append(dialog);
    let done = false;
    const finish = (v) => {
      if (done) return;
      done = true;
      if (dialog.open) dialog.close();
      dialog.remove();
      resolve(v);
    };
    cancel.onclick = () => finish(false);
    agree.onclick = () => finish(true);
    dialog.oncancel = (e) => {
      e.preventDefault();
      finish(false);
    };
    dialog.onclose = () => finish(false);
    dialog.showModal();
  });
}
let pending = 0;
function loading(active) {
  pending = Math.max(0, pending + (active ? 1 : -1));
  el("loading-strip").classList.toggle("hidden", pending === 0);
  el("room-login").querySelector('[type="submit"]').disabled = pending > 0;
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
const on = async (fn) => {
  loading(true);
  try {
    await fn();
  } catch (e) {
    notice(e.message, true);
    const dialog = [...document.querySelectorAll("dialog[open]")].at(-1);
    if (dialog) {
      let error = dialog.querySelector(":scope > .modal-operation-error");
      if (!error) {
        error = document.createElement("div");
        error.className = "status error modal-operation-error";
        error.setAttribute("role", "alert");
        dialog.prepend(error);
      }
      error.textContent = e.message;
    }
  } finally {
    loading(false);
  }
};
const adminToken = () => users.admin?.token || "";
let lanRefreshPending = null,
  adminSocket = null,
  studentSocket = null,
  socketLoad = null;
async function connectAdminSocket() {
  if (activeRole !== "admin" || !users.admin?.refreshToken) return;
  const actor = users.admin;
  try {
    if (!window.io) {
      socketLoad ||= new Promise((resolve, reject) => {
        const s = document.createElement("script");
        s.src = "/socket.io/socket.io.js";
        s.onload = resolve;
        s.onerror = reject;
        document.head.append(s);
      });
      await socketLoad;
    }
    if (activeRole !== "admin" || users.admin !== actor || !window.io) return;
    adminSocket?.disconnect();
    const socket = window.io({
      auth: { token: await lanAccess(actor.token) },
      transports: ["polling", "websocket"],
    });
    adminSocket = socket;
    let busy = false;
    socket.on("exam:changed", () => {
      if (
        activeRole !== "admin" ||
        users.admin !== actor ||
        busy ||
        pending > 0
      )
        return;
      busy = true;
      void (async () => {
        await fetchIncidents();
        if (selectedView === "monitor") await refreshRoom();
        else if (selectedView === "incidents") renderIncidentBoard();
        else if (selectedView === "timeline") await refreshAuditLog();
        else await refreshAdminStatus();
      })()
        .catch(() => {})
        .finally(() => {
          busy = false;
        });
    });
  } catch {
    /* polling remains active */
  }
}

async function connectStudentSocket() {
  if (
    activeRole !== "student" ||
    !users.student?.refreshToken ||
    !studentRecordingActive
  )
    return;
  const actor = users.student;
  try {
    if (!window.io) {
      socketLoad ||= new Promise((resolve, reject) => {
        const s = document.createElement("script");
        s.src = "/socket.io/socket.io.js";
        s.onload = resolve;
        s.onerror = reject;
        document.head.append(s);
      });
      await socketLoad;
    }
    if (activeRole !== "student" || users.student !== actor || !window.io)
      return;
    const token = await lanAccess(actor.token);
    if (activeRole !== "student" || users.student !== actor) return;
    studentSocket?.disconnect();
    const socket = window.io({
      auth: { token },
      transports: ["polling", "websocket"],
    });
    studentSocket = socket;
    socket.on("exam:changed", () => {
      if (users.student === actor && studentRecordingActive)
        pollStudentHeartbeat();
    });
  } catch {
    /* HTTP heartbeat stays authoritative */
  }
}
async function lanAccess(auth) {
  const current = activeRole && users[activeRole];
  if (!auth || !current || !current.refreshToken) return auth;
  // Callers may have captured a just-rotated access token. Only this logged-in actor may replace it.
  if (auth !== current.token && auth !== current.previousToken) return auth;
  if (Date.parse(current.expiresAt) > Date.now() + 60000) return current.token;
  if (!lanRefreshPending)
    lanRefreshPending = (async () => {
      const r = await fetch("/api/auth/refresh", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refreshToken: current.refreshToken }),
      });
      const data = await r.json();
      if (!r.ok)
        throw Object.assign(Error(data.error || "Phiên đăng nhập hết hạn"), {
          status: r.status,
        });
      if (users[activeRole] !== current) throw Error("Phiên đã thay đổi");
      current.previousToken = current.token;
      Object.assign(current, data);
      saveLanSession(current);
      queueMicrotask(
        () =>
          void (activeRole === "admin"
            ? connectAdminSocket()
            : connectStudentSocket()),
      );
      return current.token;
    })().finally(() => {
      lanRefreshPending = null;
    });
  return lanRefreshPending;
}
async function api(path, method = "GET", body, auth) {
  const actor =
    auth &&
    activeRole === "student" &&
    users.student &&
    (auth === users.student.token || auth === users.student.previousToken)
      ? users.student
      : null;
  try {
    if (path !== "/auth/logout") auth = await lanAccess(auth);
    const response = await fetch("/api" + path, {
      method,
      headers: {
        ...(auth ? { Authorization: `Bearer ${auth}` } : {}),
        ...(roomHeader() ? { "X-Exam-Room": roomHeader() } : {}),
        ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
    const r = await response.json();
    if (!response.ok)
      throw Object.assign(Error(r.error || `HTTP ${response.status}`), {
        status: response.status,
      });
    return r;
  } catch (e) {
    if (
      actor &&
      users.student === actor &&
      [401, 403].includes(e.status) &&
      path !== "/auth/logout"
    ) {
      resetAuthentication();
      el("room-auth-error").textContent =
        "Phiên thi đã bị thu hồi hoặc hết hiệu lực. " + e.message;
      el("room-auth-error").classList.remove("hidden");
    }
    throw e;
  }
}
const download = (name, o) => {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify(o, null, 2)], { type: "application/json" }),
  );
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1500);
};
async function fileToBase64(file) {
  const bytes = new Uint8Array(await file.arrayBuffer());
  let raw = "";
  for (let i = 0; i < bytes.length; i += 8192)
    raw += String.fromCharCode(...bytes.subarray(i, i + 8192));
  return btoa(raw);
}
function downloadBase64Excel(name, base64) {
  const raw = atob(base64),
    bytes = Uint8Array.from(raw, (c) => c.charCodeAt(0)),
    blob = new Blob([bytes], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });
  const url = URL.createObjectURL(blob),
    a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
function downloadExam(name, base64) {
  const raw = atob(base64),
    bytes = Uint8Array.from(raw, (c) => c.charCodeAt(0)),
    url = URL.createObjectURL(
      new Blob([bytes], { type: "application/vnd.uhs.exam" }),
    ),
    a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
const readSelectedFile = async (id) => {
  const f = el(id).files[0];
  if (!f) throw Error("Chưa chọn file JSON");
  if (f.size > 9_000_000) throw Error("File quá lớn");
  try {
    return JSON.parse(await f.text());
  } catch {
    throw Error("File JSON không đọc được");
  }
};
const date = (s) =>
  s
    ? new Date(s)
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
const formatStatus = (s) =>
  ({
    NOT_STARTED: "Chưa mở",
    WAITING: "Chưa vào",
    IN_PROGRESS: "Đang làm",
    SUBMITTED: "Đã nộp",
    AUTO_SUBMITTED: "Hết giờ - tự nộp",
    ABSENT: "Vắng thi",
    DISQUALIFIED: "Đình chỉ",
  })[s] || s;
const integer = (n) => Number(n || 0).toLocaleString("vi-VN");
const countdown = (seconds) =>
  seconds === null || seconds === undefined
    ? "—"
    : `${Math.floor(Math.max(0, seconds) / 60)}:${String(Math.max(0, seconds) % 60).padStart(2, "0")}`;
let examDeadline = null,
  serverClockOffset = 0,
  hasQuestionsRendered = false,
  studentRecordingActive = true,
  roomStartedAt = null,
  navTail = Promise.resolve();
const studentVisibility = () =>
  document.hidden ? "hidden" : document.hasFocus() ? "visible" : "blurred";
function syncStudentTiming(r) {
  if (r.serverTime && Number.isFinite(Date.parse(r.serverTime)))
    serverClockOffset = Date.parse(r.serverTime) - Date.now();
  if (Object.hasOwn(r, "startedAt"))
    roomStartedAt = r.startedAt ? Date.parse(r.startedAt) : null;
  updateExamClock();
}
function updateExamClock() {
  const elapsed = el("student-elapsed");
  elapsed.classList.toggle(
    "hidden",
    activeRole !== "student" ||
      !studentRecordingActive ||
      !Number.isFinite(roomStartedAt),
  );
  if (
    activeRole === "student" &&
    studentRecordingActive &&
    Number.isFinite(roomStartedAt)
  ) {
    const t = Math.max(
      0,
      Math.floor((Date.now() + serverClockOffset - roomStartedAt) / 1000),
    );
    elapsed.textContent = `Ca thi đã trôi qua ${Math.floor(t / 3600)} giờ ${Math.floor((t % 3600) / 60)} phút ${t % 60} giây · tính từ lúc giám thị mở ca`;
  }
  const x = el("exam-countdown");
  if (!x || !examDeadline) return;
  const seconds = Math.max(
    0,
    Math.ceil((examDeadline - Date.now() - serverClockOffset) / 1000),
  );
  x.textContent = countdown(seconds);
  x.classList.toggle("time-critical", seconds <= 300);
  const warning = el("exam-time-warning");
  warning.classList.toggle("hidden", seconds > 900 || seconds === 0);
  const message =
    "CÒN 15 PHÚT HOẶC ÍT HƠN — kiểm tra lại các câu chưa trả lời.";
  if (warning.textContent !== message) warning.textContent = message;
}

function renderNavigation() {
  const meta = roleMeta[activeRole];
  if (!meta) return;
  let nav =
    activeRole === "admin"
      ? [
          ["admin", "Đăng ký key kỳ thi", "transfer"],
          ["admin-devices", "Tổng quan thiết bị", "wrench"],
          ["admin-notices", "Thông báo thiết bị", "alert"],
        ]
      : activeRole === "proctor"
        ? [
            ["monitor", "Giám sát phòng", "wrench"],
            ["incidents", "Sự cố", "alert"],
            ["incident-actions", "Ghi nhận sự cố", "alert"],
          ]
        : activeRole === "chair"
          ? [
              ["monitor", "Điều hành kỳ thi", "wrench"],
              ["incidents", "Danh sách sự cố", "alert"],
              ["incident-actions", "Xử lý sự cố", "alert"],
            ]
          : [
              ["student", "Thông tin ca thi", "graduate"],
              ...(hasQuestionsRendered ? [["exam", "Bài thi", "book"]] : []),
            ];
  mountLanNavigation(el("role-nav"), nav, (view) => {
    selectedView = view;
    showView();
    refreshLanView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
async function refreshRoleCredentials() {
  if (activeRole === "admin") {
    const result = await api("/admin/role-credentials", "GET", undefined, adminToken());
    roleCredentialCache.admin = (result.chairs || []).map((item) => ({
      label: item.campaignName || item.campaignId,
      code: item.code,
      pin: item.pin,
    }));
    renderIssuedCredentials(
      "PIN Chủ tịch · Tất cả kỳ thi đã đăng ký",
      roleCredentialCache.admin,
      el("issued-role-credentials"),
    );
  } else if (activeRole === "chair") {
    // The chair endpoint is protected; always send the authenticated chair token.
    const result = await api("/chair/role-credentials", "GET", undefined, adminToken());
    roleCredentialCache.chair = sortProctorCredentialEntries((result.proctors || []).flatMap((item) => {
      const assignments = item.assignments || [];
      const rooms = [...new Set(assignments.map(a=>a.roomCode))];
      return (rooms.length ? rooms : [item.roomCode || "Phòng"]).map(room=>{
        const inRoom=assignments.filter(a=>a.roomCode===room);
        const primary=inRoom.some(a=>a.role==="PRIMARY"), secondary=inRoom.some(a=>a.role==="SECONDARY");
        return {
          label: `${room} · ${item.name}`,
          detail: inRoom.map(a=>`${room}: ${a.role==="PRIMARY"?"Giám thị chính":"Giám thị phụ"}${a.subjectName?` · ${a.subjectName}`:""}${a.plannedStart?` · ${date(a.plannedStart)}`:""}`).join(" | "),
          role: primary ? "PRIMARY" : secondary ? "SECONDARY" : "",
          mixed: primary && secondary,
          code:item.code,pin:item.pin,
        };
      });
    }));
    renderIssuedCredentials(
      "PIN giám thị · Kỳ thi của Chủ tịch",
      roleCredentialCache.chair,
      el("chair-proctor-credentials"),
    );
  }
}
function downloadRoleCredentials(role) {
  if (activeRole !== role) throw Error("Không có quyền tải danh sách PIN này");
  const entries = roleCredentialCache[role] || [];
  if (!entries.length) throw Error("Chưa có PIN để tải xuống");
  const quote = (value) => `"${String(value ?? "").replace(/"/g, '""')}"`;
  const rows = [
    ["Kỳ thi / Phòng", "Phân công", "Mã đăng nhập", "PIN"],
    ...entries.map((entry) => [entry.label, entry.detail || "", entry.code, entry.pin]),
  ];
  const csv = "\uFEFF" + rows.map((row) => row.map(quote).join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `thi-lan-pin-${role === "admin" ? "chu-tich" : "giam-thi"}-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
el("chair-proctor-pins-toggle")?.addEventListener("click", () => {
  if (activeRole !== "chair") return;
  const toggle = el("chair-proctor-pins-toggle");
  const panel = el("chair-proctor-credentials-panel");
  if (!toggle || !panel) return;
  const willOpen = panel.classList.contains("hidden");
  panel.classList.toggle("hidden", !willOpen);
  toggle.setAttribute("aria-expanded", String(willOpen));
  toggle.textContent = willOpen
    ? "Ẩn danh sách PIN giám thị"
    : "Danh sách PIN giám thị đã cấp cho kỳ thi này";
  if (willOpen) void on(refreshRoleCredentials);
});
el("refresh-chair-pins")?.addEventListener("click", () => void on(refreshRoleCredentials));
el("refresh-proctor-pins")?.addEventListener("click", () => void on(refreshRoleCredentials));
el("download-chair-pins")?.addEventListener("click", () => void on(() => downloadRoleCredentials("admin")));
el("download-proctor-pins")?.addEventListener("click", () => void on(() => downloadRoleCredentials("chair")));
function refreshLanView() {
  if (!activeRole || activeRole === "student") return;
  if (selectedView === "incidents") void on(refreshIncidents);
  if (selectedView === "timeline") void on(refreshAuditLog);
  if (selectedView === "monitor") void on(refreshRoom);
  if (selectedView === "incident-actions")
    void on(async () => {
      await refreshRoom();
      renderIncidentStudentOptions();
    });
  if (activeRole === "admin") void on(refreshAdminStatus);
  if (activeRole === "admin" || activeRole === "chair")
    void on(refreshRoleCredentials);
}
function showView(historyMode = "push") {
  if (!activeRole) return;
  selectedView = lanViewForRole(selectedView, activeRole, hasQuestionsRendered);
  if (!lanRoute()) syncPagePath("thi", selectedView, historyMode);
  document
    .querySelectorAll("[data-page]")
    .forEach((x) =>
      x.classList.toggle("hidden", x.dataset.page !== selectedView),
    );
  el("role-nav")
    .querySelectorAll("[data-view]")
    .forEach((x) => {
      const active = x.dataset.view === selectedView;
      x.classList.toggle("active", active);
      active
        ? x.setAttribute("aria-current", "page")
        : x.removeAttribute("aria-current");
    });
  el("headline").textContent = {
    student: "Thông tin ca thi",
    exam: "Bài thi",
    admin: "Đăng ký key kỳ thi",
    "admin-devices": "Tổng quan thiết bị",
    "admin-notices": "Thông báo thiết bị",
    monitor: "Điều hành ca thi",
    "incident-actions": "Sự cố",
    incidents: "Danh sách sự cố",
    timeline: "Nhật ký quyết định",
    results: "Gói thi",
    help: "Trợ giúp",
  }[selectedView];
  hideQaToast();
  el("notice").classList.add("hidden");
  el("notice-dismiss").classList.add("hidden");
  closeNav();
}
window.addEventListener("popstate", () => {
  if (!activeRole) return;
  selectedView = lanViewForRole(
    viewForPath("thi", portalPath("thi")),
    activeRole,
    hasQuestionsRendered,
  );
  showView("replace");
  refreshLanView();
  window.scrollTo(0, 0);
});
function enterAuthenticatedRole(result) {
  for (const id of ["issued-role-credentials", "chair-proctor-credentials"]) {
    const e = el(id);
    if (e) {
      e.replaceChildren();
      e.classList.add("hidden");
    }
  }
  const role = String(result.role || "").toLowerCase();
  if (!Object.hasOwn(roleMeta, role)) throw Error("Vai trò không được hỗ trợ");
  const chairPinsToggle = el("chair-proctor-pins-toggle");
  const chairPinsPanel = el("chair-proctor-credentials-panel");
  chairPinsToggle?.classList.toggle("hidden", role !== "chair");
  chairPinsToggle?.setAttribute("aria-expanded", "false");
  if (chairPinsToggle) chairPinsToggle.textContent = "Danh sách PIN giám thị đã cấp cho kỳ thi này";
  chairPinsPanel?.classList.add("hidden");
  el("room-start")?.classList.add("hidden");
  users = { student: null, admin: null, chair: null, proctor: null };
  roleCredentialCache = { admin: [], chair: [] };
  users[role] = result;
  if (role !== "student") users.admin = result;
  activeRole = role;
  // A global account must never inherit the last selected room from a stale URL.
  if (role === "admin" || role === "chair") apiRoomCode = "";
  const destination = pathForLanRole(role, result.room?.code || roomHeader());
  if (destination && portalPath("thi") !== destination)
    writePortalPath("thi", destination, "replace");
  el("active-role-badge").textContent = `Vai trò: ${lanRoleBadge(result.role)}`;
  el("active-role-badge").classList.remove("hidden");
  saveLanSession(result);
  selectedView = lanViewForRole(
    viewForPath("thi", portalPath("thi")),
    role,
    false,
  );
  if (role === "chair" || role === "proctor") selectedView = "monitor";
  if (role === "admin") selectedView = "admin";
  studentRecordingActive = true;
  roomStartedAt = null;
  serverClockOffset = 0;
  navTail = Promise.resolve();
  const shell = el("app-shell");
  shell.inert = false;
  shell.classList.remove("is-locked");
  el("role-gate").classList.add("hidden");
  el("notice").classList.add("hidden");
  el("role-brand").textContent =
    role === "admin" ? "Admin" : roleMeta[role].label;
  document.title = `${roleMeta[role].label} | UHS · ĐHQG-HCM`;
  el("room-headline").textContent =
    role === "admin"
      ? "UHS / QUẢN TRỊ KỸ THUẬT"
      : result.room?.code
        ? `${result.exam || "Phòng thi"} · ${result.room.code}`
        : `UHS / ${roleMeta[role].label.toUpperCase()}`;
  el("student-name").textContent =
    role === "student" ? `Sinh viên: ${result.name || result.code}` : "";
  renderNavigation();
  showView("replace");
  if (role === "admin" || role === "chair") void on(refreshRoleCredentials);
}
function resetAuthentication() {
  pendingLanImport = null;
  el("chair-proctor-credentials-panel")?.classList.add("hidden");
  const chairPinsToggle = el("chair-proctor-pins-toggle");
  chairPinsToggle?.classList.add("hidden");
  chairPinsToggle?.setAttribute("aria-expanded", "false");
  if (chairPinsToggle) chairPinsToggle.textContent = "Danh sách PIN giám thị đã cấp cho kỳ thi này";
  el("room-start")?.classList.add("hidden");
  for (const id of ["issued-role-credentials", "chair-proctor-credentials"]) {
    const e = el(id);
    if (e) {
      e.replaceChildren();
      e.classList.add("hidden");
    }
  }
  sessionStorage.removeItem(lanSessionKey);
  el("role-gate").classList.remove("auth-restoring");
  adminSocket?.disconnect();
  adminSocket = null;
  studentSocket?.disconnect();
  studentSocket = null;
  users = { student: null, admin: null };
  roleCredentialCache = { admin: [], chair: [] };
  activeRole = null;
  el("active-role-badge").textContent = "";
  el("active-role-badge").classList.add("hidden");
  selectedView = "student";
  studentRecordingActive = false;
  questionData = null;
  incidentCache = [];
  openedIncident = null;
  incidentEventsInitialized = false;
  seenIncidentIds.clear();
  el("incident-detail-dialog").close();
  el("incident-inline").classList.add("hidden");
  incidentDetailRequest++;
  incidentFetchPending = null;
  el("incident-details").replaceChildren();
  el("incident-actions").replaceChildren();
  document.querySelectorAll("dialog[open]").forEach((d) => d.close());
  el("student-exam").classList.add("hidden");
  el("questions").replaceChildren();
  el("student-question-grid").replaceChildren();
  el("student-incident-list").replaceChildren();
  hasQuestionsRendered = false;
  examDeadline = null;
  roomStartedAt = null;
  el("student-elapsed").classList.add("hidden");
  el("notice").classList.add("hidden");
  el("app-shell").inert = true;
  el("app-shell").classList.add("is-locked");
  clearLanNavigation(el("role-nav"));
  el("role-brand").textContent = "Thi LAN";
  document.title = "Thi LAN | UHS · ĐHQG-HCM";
  el("campaign-key-file").value = "";
  el("admin-devices-summary").replaceChildren();
  el("admin-device-notices").replaceChildren();
  el("urgent-incident-toast").classList.add("hidden");
  el("urgent-incident-toast").textContent = "";
  document.querySelectorAll("[data-page] form").forEach((f) => f.reset());
  el("role-gate").classList.remove("hidden");
  el("student-name").textContent = "";
  el("room-login").reset();
  el("room-login-pin").type = "password";
  el("toggle-pin").textContent = "Hiện";
  el("toggle-pin").setAttribute("aria-pressed", "false");
  el("toggle-pin").setAttribute("aria-label", "Hiện mã truy cập");
  el("room-auth-error").classList.add("hidden");
  el("student-exam-status").textContent = "Đang chờ trạng thái phiên thi.";
  pendingSubjectFolds.clear();
  pendingRoomChoices.clear();
  resultSubjectFolds.clear();
  pendingSubjectFilter = "ALL";
  pendingSortMode = "schedule";
  setMonitorChrome(false);
  closeNav();
  writePortalPath("thi", "/", "replace");
  apiRoomCode = "";
  configureLanEntry();
  el("room-login-code").focus();
}
el("switch-role").onclick = () =>
  on(async () => {
    const current = activeRole && users[activeRole];
    try {
      if (current?.token)
        await api("/auth/logout", "POST", {}, await lanAccess(current.token));
    } finally {
      resetAuthentication();
    }
  });
el("toggle-pin").onclick = () => {
  const input = el("room-login-pin"),
    show = input.type === "password";
  input.type = show ? "text" : "password";
  el("toggle-pin").textContent = show ? "Ẩn" : "Hiện";
  el("toggle-pin").setAttribute("aria-pressed", String(show));
  el("toggle-pin").setAttribute(
    "aria-label",
    show ? "Ẩn mã truy cập" : "Hiện mã truy cập",
  );
};
function chooseLoginSession(choices) {
  return new Promise(resolve => {
    const dialog = document.createElement("dialog");
    dialog.className = "modal";
    dialog.innerHTML = '<form method="dialog" class="card"><h2>Chọn ca thi</h2><p>Có nhiều ca phù hợp với thông tin đăng nhập. Ca đã chốt chỉ được xem lại.</p><div class="field"><label for="retained-session-choice">Ca thi</label><select id="retained-session-choice" required></select></div><div class="actions"><button type="submit" value="cancel" class="btn secondary">Hủy</button><button type="submit" value="select" class="btn">Tiếp tục</button></div></form>';
    const select = dialog.querySelector("select");
    for (const choice of choices) {
      const option = document.createElement("option");
      option.value = choice.bundleId;
      option.textContent = [choice.campaign, choice.subject, choice.plannedStart ? date(choice.plannedStart) : "", choice.finished ? "Đã chốt · chỉ xem" : "Ca hiện tại"].filter(Boolean).join(" · ");
      select.append(option);
    }
    dialog.addEventListener("close", () => {
      const selected = dialog.returnValue === "select" ? select.value : "";
      dialog.remove();
      resolve(selected);
    }, {once:true});
    document.body.append(dialog);
    dialog.showModal();
  });
}
el("room-login").addEventListener("submit", async (e) => {
  e.preventDefault();
  const error = el("room-auth-error");
  error.classList.add("hidden");
  const roleSelect = el("room-login-role"),
    route = lanRoute(),
    fixedRole =
      route?.view === "proctor-login"
        ? "PROCTOR"
        : route?.view === "student-login"
          ? "STUDENT"
          : route?.view === "system-admin"
            ? "ADMIN"
            : route?.view === "chair"
              ? "CHAIR"
              : null;
  if (fixedRole) roleSelect.value = fixedRole;
  loading(true);
  try {
    const f = new FormData(e.currentTarget);
    const credentials = {code:f.get("code"), pin:f.get("pin"), role:fixedRole || f.get("role")};
    let r = await api("/auth", "POST", credentials);
    if (r.sessionChoices?.length) {
      const bundleId = await chooseLoginSession(r.sessionChoices);
      if (!bundleId) return;
      r = await api("/auth", "POST", {...credentials,bundleId});
    }
    const previousRoute = lanRoute();
    if (
      previousRoute?.view === "global-login" ||
      previousRoute?.view === "room-login"
    ) {
      const destination = pathForLanRole(r.role, roomHeader());
      if (destination) writePortalPath("thi", destination, "replace");
    }
    enterAuthenticatedRole(r);
    el("room-login-pin").value = "";
    if (activeRole === "admin") void connectAdminSocket();
    if (activeRole === "student") {
      await loadStudentEntry();
      await refreshStudentIncidents();
      void connectStudentSocket();
    } else if (activeRole === "admin") {
      await refreshAdminStatus();
      await refreshIncidentBadge();
    } else {
      await refreshLanView();
      await refreshIncidentBadge();
    }
  } catch (e) {
    if (!activeRole) {
      error.textContent = e.message;
      error.classList.remove("hidden");
    } else notice(e.message, true);
  } finally {
    loading(false);
  }
});
async function refreshAdminStatus() {
  if (activeRole !== "admin") return;
  const actor = users.admin;
  const [devices, incidentData] = await Promise.all([
    api("/admin/devices", "GET", undefined, adminToken()),
    api("/admin/system-incidents", "GET", undefined, adminToken()),
  ]);
  if (activeRole !== "admin" || users.admin !== actor) return;
  el("admin-devices-summary").innerHTML =
    `<div class="tablewrap"><table><thead><tr><th>Phòng</th><th>Kỳ thi</th><th>Môn</th><th>Lịch</th><th>Kết nối</th><th>Trạng thái</th></tr></thead><tbody>${devices.rooms.map((r) => `<tr><td>${html(r.roomCode)}</td><td>${html(r.campaign || "—")}</td><td>${html(r.subject || "—")}</td><td>${r.plannedStart ? date(r.plannedStart) : "—"}</td><td>${r.connectedDevices}/${r.assignedDevices}</td><td>${r.active ? (r.started ? "Đã mở" : "Chờ thi") : "Trống"}</td></tr>`).join("")}</tbody></table></div>`;
  el("admin-device-notices").innerHTML =
    incidentData.incidents
      .map(
        (i) =>
          `<p>${html(i.roomCode)} · ${html(i.reporterRole === "CHAIR" ? "Chủ tịch" : "Giám thị")} · ${date(i.at)} · ${html(i.message)}</p>`,
      )
      .join("") || "<p>Chưa có thông báo thiết bị.</p>";
}
let latestMonitor = null,
  selectedStudentCode = null;
function renderRoom(r, id) {
  if (id === "monitor-room") {
    latestMonitor = r;
    renderIncidentStudentOptions();
  }
  el("room-headline").textContent =
    `${r.campaign.name} · ${r.room.code} · ${r.room.physicalCode}${r.archived ? " · Đã chốt (chỉ xem)" : ""}`;
  if (activeRole === "proctor" && r.proctorRole) {
    el("active-role-badge").textContent = r.proctorRole === "PRIMARY"
      ? "Vai trò: Giám thị chính · Có quyền mở phòng"
      : "Vai trò: Giám thị phụ · Không có quyền mở phòng";
  }
  const m = r.summary || {},
    cards = [
      ["Tổng thí sinh", m.total],
      ["Đang kết nối", m.online],
      ["Đang làm", m.active],
      ["Chờ bắt đầu", m.waiting],
      ["Đã nộp", m.submitted],
      ["Tự nộp", m.autoSubmitted],
      ["Vắng thi", m.absent],
      ["Đình chỉ", m.disqualified || 0],
      ["Mất / chưa kết nối", m.notConnected],
      ["Sự cố chưa nhận", m.newIncidents],
      ["Câu đã trả lời", `${integer(m.answered)} / ${integer(m.totalAnswers)}`],
    ];
  const total = Math.max(1, m.total || 0),
    done =
      (m.submitted || 0) +
      (m.autoSubmitted || 0) +
      (m.absent || 0) +
      (m.disqualified || 0),
    active = m.active || 0;
  const progress = `<div role="img" aria-label="${done} hoàn thành, ${active} đang làm" class="progress-track">${bar(done, total, "Đã hoàn thành")}${bar(active, total, "Đang làm")}${bar(Math.max(0, total - done - active), total, "Đang chờ")}</div>`;
  const metrics = `<div class="lan-monitor-meta"><strong>${html(r.paper?.title || "Đề thi")}</strong><span>${html((r.paper?.subjects || []).join(", "))} · ${r.paper?.questionCount || 0} câu · ${r.startedAt ? "Bắt đầu " + date(r.startedAt) : "Chưa mở ca thi"}</span><span class="live-label">Tự cập nhật mỗi 10 giây</span></div><div class="lan-metric-grid">${cards.map(([label, value]) => `<article class="lan-metric"><strong>${html(value ?? 0)}</strong><small>${html(label)}</small></article>`).join("")}</div>`;
  const keyword = (el("monitor-search")?.value || "").toLocaleLowerCase("vi"),
    sort = el("monitor-sort")?.value || "code";
  const allStudents = (r.students || []).filter((s) =>
    `${s.code} ${s.name} ${formatStatus(s.status)}`
      .toLocaleLowerCase("vi")
      .includes(keyword),
  );
  const students = allStudents.sort((a, b) => {
    if (sort === "connection")
      return (
        Number(b.online) - Number(a.online) || a.code.localeCompare(b.code)
      );
    if (sort === "answered")
      return b.answered - a.answered || a.code.localeCompare(b.code);
    if (sort === "visibility")
      return (
        b.visibilityChanges - a.visibilityChanges ||
        a.code.localeCompare(b.code)
      );
    return String(
      sort === "name" ? a.name : sort === "status" ? a.status : a.code,
    ).localeCompare(
      String(sort === "name" ? b.name : sort === "status" ? b.status : b.code),
      "vi",
    );
  });
  const rows = students
    .map((s) => {
      const connected = s.online
        ? '<span class="connection-pill connected">Đang kết nối</span>'
        : s.lastSeenAt
          ? '<span class="connection-pill disconnected">Mất tín hiệu</span>'
          : '<span class="connection-pill unknown">Chưa kết nối</span>';
      const attention = s.visibilityChanges
        ? `<span class="monitor-detail">${s.visibilityChanges} lần thay đổi hiển thị*</span>`
        : "—";
      return `<tr><td><button type="button" class="btn secondary" data-monitor-student="${html(s.code)}">${html(s.code)}</button></td><td>${html(s.name)}${(
        r.incidents || []
      )
        .filter(
          (i) =>
            i.studentCode === s.code &&
            ["Nhắc nhở", "Cảnh cáo"].includes(i.category),
        )
        .map((i) => `<small class="tag">${html(i.category)}</small>`)
        .join(
          "",
        )}</td><td><span class="status-pill">${html(formatStatus(s.status))}</span></td><td>${connected}<small class="table-subline">${s.lastSeenAt ? "Lần cuối: " + date(s.lastSeenAt) : "Chưa ghi nhận truy cập"}</small></td><td><strong>${s.answered}/${s.questionCount}</strong></td><td>${html(countdown(s.secondsLeft))}</td><td>${attention}</td><td>${s.loginStatus === "SIGNED_IN" ? "Đang đăng nhập" : "Đã đăng xuất / chưa vào"}${r.archived ? "" : `<button class="btn secondary" data-quick-incident="${html(s.code)}">Sự cố</button>`}</td></tr>`;
    })
    .join("");
  el(id).innerHTML =
    metrics +
    progress +
    `<div class="tablewrap"><table class="lan-monitor-table"><thead><tr><th>Mã SV</th><th>Họ tên</th><th>Bài thi</th><th>Kết nối</th><th>Đã làm</th><th>Còn lại</th><th>Tín hiệu tab</th><th>Phiên đăng nhập</th></tr></thead><tbody>${rows}</tbody></table></div><p class="lan-disclaimer">* Tín hiệu thay đổi hiển thị chỉ để hỗ trợ ADMIN kiểm tra, không phải bằng chứng gian lận. Trạng thái kết nối dựa trên heartbeat trong 35 giây gần nhất.</p>`;
  if (id === "monitor-room") {
    const startButton = el("room-start");
    const canOpenRoom =
      activeRole === "admin" ||
      (activeRole === "proctor" && r.primaryProctorCode === users.proctor?.code);
    startButton.classList.toggle("hidden", !canOpenRoom || r.archived);
    startButton.disabled = Boolean(r.startedAt || r.archived);
    startButton.textContent = r.startedAt ? "Phòng đã mở" : "Mở phòng thi";
  }
}
function setMonitorChrome(isChairOverview) {
  const page = document.querySelector('[data-page="monitor"]');
  if (!page) return;
  const searchFields = el("monitor-search")?.closest(".fields");
  if (searchFields) searchFields.classList.toggle("hidden", isChairOverview);
  const kicker = page.querySelector(".panel-title-row .lan-section-kicker");
  if (kicker) kicker.textContent = isChairOverview ? "ĐIỀU HÀNH KỲ THI" : "GIÁM SÁT PHÒNG THI";
  const heading = page.querySelector(".panel-title-row h2");
  if (heading) heading.textContent = isChairOverview ? "Tổng quan kỳ thi & phân phòng" : "Theo dõi sinh viên";
  if (isChairOverview) el("room-start")?.classList.add("hidden");
}
async function refreshRoom(options = {}) {
  if (activeRole === "chair" && !apiRoomCode) {
    if (
      el("chair-package-file")?.files.length ||
      el("chair-receipt")?.files.length ||
      pendingLanImport ||
      (options.background &&
        el("monitor-room")?.contains(document.activeElement) &&
        document.activeElement?.matches?.("select, input"))
    )
      return;
    const overview = await api(
      "/chair/overview",
      "GET",
      undefined,
      adminToken(),
    );
    const archive = await api("/chair/results", "GET", undefined, adminToken());
    setMonitorChrome(true);
    const configuredRooms = overview.configuredRooms || [];
    const availableRooms = configuredRooms
      .filter((r) => !r.physicalCode && !r.active && !r.scheduledCount)
      .sort((a, b) => viNatural.compare(a.code, b.code));
    const scheduledSessions = overview.scheduledSessions || [];
    const activeRooms = [...(overview.rooms || [])].sort((a, b) =>
      viNatural.compare(a.room?.code || "", b.room?.code || ""),
    );
    const pendingList = overview.pendingPackages || [];
    const resultRecords = archive.results || [];
    const allResultsReady = resultRecords.length > 0 && resultRecords.every((record) => record.ready);
    const campaignCode = overview.campaign?.code || "";
    const canCloseCampaign = allResultsReady && resultRecords.every(r=>r.acknowledged) && !activeRooms.length && !scheduledSessions.length && !pendingList.length;
    const resultGroups = groupLanResults(resultRecords);
    const activeRoomsHtml = activeRooms.length
      ? `<div class="lan-room-overview">${activeRooms
          .map(
            (r) => `<article class="lan-active-room-card">
              <div class="lan-active-room-head">
                <span class="lan-room-badge">${html(r.room.code)}</span>
                <span class="tag">${html(r.summary.total > 0 && (r.summary.submitted + r.summary.autoSubmitted + r.summary.absent + r.summary.disqualified) >= r.summary.total ? "Đã hoàn tất" : r.startedAt ? "Đang thi" : r.lastClosure ? "Phiên trước hoàn tất · chờ mở phiên này" : "Chưa bắt đầu")}</span>
              </div>
              <h3>${html(r.paper?.subjects?.join(", ") || r.campaign?.subjectName || r.campaign?.name || "Kỳ thi")}</h3>
              <p class="lan-active-room-meta"><strong>Phòng gốc:</strong> ${html(r.room.physicalCode || "—")}</p>
              <p class="lan-active-room-meta">${html(r.paper?.title || "—")}</p>
              <p class="lan-active-room-stats">${r.summary.submitted + r.summary.autoSubmitted + r.summary.absent + r.summary.disqualified}/${r.summary.total} sinh viên hoàn tất · ${r.summary.online} đang kết nối</p>
              ${r.lastClosure ? `<p class="lan-active-room-meta">Phiên trước đã chốt: ${html(r.lastClosure.bundleId || "hoàn tất")}</p>` : ""}
              <button class="btn secondary lan-btn-compact" data-chair-room="${html(r.room.code)}" type="button">Mở phòng</button>
            </article>`,
          )
          .join("")}</div>`
      : '<div class="lan-empty-state">Chưa có phòng nào được phân cho kỳ thi.</div>';
    const scheduledSessionsHtml = scheduledSessions.length
      ? `<div class="lan-room-overview">${scheduledSessions.map((session) => `<article class="lan-active-room-card lan-scheduled-room-card">
          <div class="lan-active-room-head"><span class="lan-room-badge">${html(session.roomCode)}</span><span class="tag">Đã xếp · chờ phiên trước</span></div>
          <h3>${html(session.subjectName || session.campaignName || "Phiên thi")}</h3>
          <p class="lan-active-room-meta"><strong>Phòng thực tế:</strong> ${html(session.physicalCode || "—")}</p>
          <p class="lan-active-room-meta"><strong>Lịch dự kiến:</strong> ${session.plannedStart ? date(session.plannedStart) : "—"} · ${html(session.durationMinutes || "—")} phút</p>
          <p class="lan-active-room-stats">${html(session.studentCount)} sinh viên · Mã phiên ${html(session.bundleId)}</p>
        </article>`).join("")}</div>`
      : '<div class="lan-empty-state">Chưa có phiên nào được xếp nối tiếp.</div>';
    const resultsHtml = resultGroups.length
      ? resultGroups
          .map(
            (group) => `<details class="lan-subject-fold" data-result-fold="${html(group.subjectName)}" ${resultSubjectFolds.get(group.subjectName) !== false ? "open" : ""}>
              <summary class="lan-subject-summary">
                <div class="lan-subject-heading">
                  <span class="lan-subject-name">Môn: ${html(group.subjectName)}</span>
                </div>
                <div class="lan-subject-badges">
                  <span class="tag">${group.items.length} phòng</span>
                  <span class="tag">${group.acknowledgedCount}/${group.items.length} đã biên nhận</span>
                </div>
              </summary>
              <div class="lan-result-list">${group.items
                .map(
                  (r) => `<div class="lan-result-row">
                    <div class="lan-result-meta">
                      <strong>${html(r.physicalCode || r.roomCode || "—")}</strong>
                      <span class="tag">${html(r.acknowledged ? "Đã nhận biên nhận" : r.ready ? "Đủ điều kiện bàn giao" : "Chờ các ca còn lại")}</span>
                    </div>
                    <button class="btn secondary lan-btn-compact" data-export-archived="${html(r.bundleId)}" ${r.ready ? "" : "disabled"} type="button">Tải .exam</button>
                  </div>`,
                )
                .join("")}</div>
            </details>`,
          )
          .join("")
      : '<div class="lan-empty-state">Chưa có ca đã chốt</div>';
    el("monitor-room").innerHTML = `<div class="lan-chair-workspace">
      <section class="lan-chair-section">
        <div class="lan-chair-section-head">
          <div>
            <span class="lan-section-kicker">PHÒNG THI LAN</span>
            <h2>Kỳ thi của bạn</h2>
          </div>
          <div class="lan-chair-badges">
            <span class="tag">${activeRooms.length} phòng đang có phiên</span>
            <span class="tag">${scheduledSessions.length} phiên xếp nối tiếp</span>
            <span class="tag">${availableRooms.length}/${configuredRooms.length} phòng LAN chưa gán</span>
          </div>
        </div>
        ${activeRoomsHtml}
      </section>
      <section class="lan-chair-section">
        <div class="lan-chair-section-head"><div><span class="lan-section-kicker">LỊCH PHÒNG</span><h2>Các phiên đã xếp nối tiếp</h2><p class="lan-section-desc">Các phiên cùng phòng được phép xếp trước nếu lịch dự kiến không giao nhau. Phiên sau chỉ được kích hoạt khi phiên trước đã đóng.</p></div><div class="lan-chair-badges"><span class="tag">${scheduledSessions.length} phiên chờ</span></div></div>
        ${scheduledSessionsHtml}
      </section>
      <section class="lan-chair-section lan-pending-chair">
        <div class="lan-chair-section-head">
          <div>
            <span class="lan-section-kicker">TIẾP NHẬN GÓI ĐỀ</span>
            <h2>Nhập gói thi thuộc kỳ thi</h2>
            <p class="lan-section-desc">Hỗ trợ tệp gói đơn (.json, .xlsx) hoặc gói kỳ thi (.zip).</p>
          </div>
        </div>
        <div class="lan-import-bar">
          <input id="chair-package-file" type="file" multiple accept=".exam,.json,.xlsx,.zip">
          <button class="btn" id="chair-import" type="button">Xem trước</button>
        </div>
      </section>
      <section class="lan-chair-section">
        <div class="lan-chair-section-head">
          <div>
            <span class="lan-section-kicker">ĐIỀU PHỐI PHÒNG THI</span>
            <h2>Gói chờ phân phòng</h2>
          </div>
          <div class="lan-chair-badges">
            <span class="tag">${pendingList.length} gói chờ</span>
          </div>
        </div>
        <div id="chair-pending-packages"></div>
      </section>
      <section class="lan-chair-section">
        <div class="lan-chair-section-head">
          <div>
            <span class="lan-section-kicker">BÀN GIAO VỀ KHẢO THÍ</span>
            <h2>Kết quả đã chốt</h2>
          </div>
          <div class="lan-chair-badges">
            <span class="tag">${resultRecords.length} ca đã chốt</span>
            <button class="btn secondary lan-btn-compact" id="chair-download-results-zip" type="button" ${allResultsReady ? "" : "disabled"}>Tải ZIP toàn bộ kết quả</button>
          </div>
        </div>
        ${resultsHtml}
        <div class="lan-receipt-bar">
          <div class="field">
            <label for="chair-receipt">Biên nhận Khảo thí (.json hoặc ZIP của kỳ thi)</label>
            <input id="chair-receipt" type="file" accept=".json,.zip">
          </div>
          <button id="chair-receipt-send" class="btn" type="button">Xác nhận biên nhận</button>
        </div>
      </section>
      ${campaignCode ? `<section class="lan-chair-section">
        <h2>Đóng kỳ thi</h2>
        <p>Ca thi đã chốt vẫn cho phép đăng nhập xem lại. Chỉ đóng kỳ thi sau khi hoàn tất tất cả ca và xác nhận đủ biên nhận Khảo thí. Đóng sẽ xóa dữ liệu kỳ thi này khỏi Thi LAN và thu hồi toàn bộ PIN/phiên đăng nhập.</p>
        <button class="btn danger" id="chair-close-campaign" type="button" ${canCloseCampaign ? "" : "disabled"}>Đóng kỳ thi và xóa dữ liệu</button>
        ${canCloseCampaign ? "" : '<p class="muted">Chưa đủ điều kiện đóng kỳ thi.</p>'}
      </section><section class="lan-chair-section lan-danger-zone"><details>
        <summary><strong>Hủy kỳ thi và xóa dữ liệu Thi LAN</strong></summary>
        <p class="lan-section-desc">Chỉ sử dụng khi kỳ thi bị hủy hoàn toàn. Thao tác này xóa hồ sơ sinh viên, giám thị, PIN, phòng, phiên và kết quả của riêng kỳ thi ${html(campaignCode)} khỏi máy chủ Thi LAN. Không thể hoàn tác.</p>
        <div class="fields">
          <div class="field"><label for="chair-cancel-reason">Lý do hủy</label><textarea id="chair-cancel-reason" rows="2" placeholder="Nhập lý do hủy kỳ thi"></textarea></div>
          <div class="field"><label for="chair-cancel-confirm">Nhập chính xác CANCEL_CAMPAIGN_${html(campaignCode)}</label><input id="chair-cancel-confirm" autocomplete="off" placeholder="CANCEL_CAMPAIGN_${html(campaignCode)}"></div>
        </div>
        <button class="btn danger" id="chair-cancel-campaign" type="button">Xác nhận hủy kỳ thi và xóa dữ liệu</button>
      </details></section>` : ""}
    </div>`;
    el("monitor-room")
      .querySelectorAll("details[data-result-fold]")
      .forEach((details) => {
        details.addEventListener("toggle", () => {
          resultSubjectFolds.set(details.dataset.resultFold, details.open);
        });
      });
    el("chair-import").onclick = () =>
      on(() => previewChairPackages(el("chair-package-file")));
    el("chair-download-results-zip").onclick = () =>
      on(async () => {
        if (!allResultsReady) throw Error("Còn ca chưa đủ điều kiện bàn giao; hãy hoàn tất các ca trước");
        const button = el("chair-download-results-zip");
        button.disabled = true;
        button.setAttribute("aria-busy", "true");
        button.textContent = "Đang tạo ZIP kết quả…";
        try {
          const token = await lanAccess(adminToken());
          const response = await fetch("/api/chair/results.zip", {
            method: "POST",
            headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
            body: "{}",
          });
          if (!response.ok) {
            const err = await response.json().catch(() => ({}));
            throw Error(err.error || `Không tải được ZIP kết quả (HTTP ${response.status})`);
          }
          const blob = await response.blob();
          const url = URL.createObjectURL(blob);
          const anchor = document.createElement("a");
          anchor.href = url;
          anchor.download = `ket-qua-${String(campaignCode || overview.campaignId).replace(/[^A-Za-z0-9_-]/g, "_")}.zip`;
          anchor.click();
          setTimeout(() => URL.revokeObjectURL(url), 1500);
          notice(`Đã tải ZIP gồm ${response.headers.get("X-Result-Count") || resultRecords.length} file kết quả`);
          await refreshRoom();
        } finally {
          if (button.isConnected) {
            button.removeAttribute("aria-busy");
            button.textContent = "Tải ZIP toàn bộ kết quả";
            button.disabled = !allResultsReady;
          }
        }
      });
    el("chair-close-campaign")?.addEventListener("click", () =>
      on(async () => {
        if (!canCloseCampaign) throw Error("Chưa đủ điều kiện đóng kỳ thi");
        const expected = `CLOSE_CAMPAIGN_${campaignCode}`;
        const confirmText = window.prompt(`Đóng kỳ thi ${campaignCode} sẽ xóa dữ liệu Thi LAN và thu hồi PIN. Nhập chính xác ${expected} để xác nhận.`);
        if (confirmText === null) return;
        if (confirmText.trim() !== expected) throw Error("Mã xác nhận không đúng");
        await api("/chair/close-campaign","POST",{confirm:expected},adminToken());
        window.alert("Đã đóng kỳ thi và thu hồi PIN của kỳ thi này.");
        resetAuthentication();
      }),
    );
    el("chair-cancel-campaign")?.addEventListener("click", () =>
      on(async () => {
        const reason = el("chair-cancel-reason").value.trim();
        const confirmText = el("chair-cancel-confirm").value.trim();
        const expected = `CANCEL_CAMPAIGN_${campaignCode}`;
        if (reason.length < 8) throw Error("Lý do hủy cần ít nhất 8 ký tự");
        if (confirmText !== expected) throw Error(`Hãy nhập chính xác ${expected}`);
        if (!window.confirm(`Bạn chắc chắn muốn hủy kỳ thi ${campaignCode} và xóa toàn bộ dữ liệu kỳ thi này khỏi máy chủ Thi LAN?`)) return;
        await api("/chair/cancel-campaign", "POST", { reason, confirm: confirmText }, adminToken());
        window.alert(`Đã hủy kỳ thi ${campaignCode}. Hồ sơ kỳ thi và các PIN thuộc kỳ thi đã được xóa khỏi Thi LAN.`);
        resetAuthentication();
      }),
    );
    el("monitor-room")
      .querySelectorAll("[data-export-archived]")
      .forEach(
        (b) =>
          (b.onclick = () =>
            on(async () => {
              const r = await api(
                "/chair/export-result",
                "POST",
                { bundleId: b.dataset.exportArchived },
                adminToken(),
              );
              downloadExam(`ket-qua-${r.exportId}.exam`, r.examFileBase64);
            })),
      );
    el("chair-receipt-send").onclick = () =>
      on(async () => {
        const f = el("chair-receipt").files[0];
        if (!f) throw Error("Chọn biên nhận .json hoặc ZIP");
        if (f.name.toLowerCase().endsWith(".zip")) {
          if (f.size > 20_000_000) throw Error("ZIP biên nhận vượt 20 MB");
          const result = await api("/chair/receipt-batch", "POST", { base64: await fileToBase64(f) }, adminToken());
          notice(`Đã xác nhận ${result.acknowledged} biên nhận; ${result.alreadyAcknowledged} biên nhận đã xác nhận trước đó.`);
        } else {
          if (f.size > 100_000) throw Error("File biên nhận JSON vượt giới hạn");
          await api("/chair/receipt", "POST", JSON.parse(await f.text()), adminToken());
          notice("Đã xác nhận biên nhận");
        }
        el("chair-receipt").value = "";
        await refreshRoom();
      });
    renderPendingPackages(
      el("chair-pending-packages"),
      pendingList,
      configuredRooms,
      "/chair/assign-package",
    );
    el("monitor-room")
      .querySelectorAll("[data-chair-room]")
      .forEach(
        (button) =>
          (button.onclick = () => {
            apiRoomCode = button.dataset.chairRoom;
            void on(refreshRoom);
          }),
      );
    return {
      hasBundle: activeRooms.length > 0 || pendingList.length > 0,
    };
  }
  setMonitorChrome(false);
  if (!users.admin) throw Error("Hãy đăng nhập ADMIN");
  const s = await api("/admin/status", "GET", undefined, adminToken());
  // Visibility is decided after /room returns the authoritative primary-proctor identity.
  // Keep the last confirmed visibility during background refreshes; hiding the button
  // before every /room request caused a visible blink on each polling tick.
  if (activeRole === "proctor") {
    const decision = el("incident-decision");
    [...decision.options].forEach(
      (option) => (option.disabled = option.value !== "record"),
    );
    decision.value = "record";
  }
  if (!s.hasBundle) {
    latestMonitor = null;
    renderIncidentStudentOptions();
    el("monitor-room").textContent =
      "Chưa có ca thi. Vào Quản trị để nhập gói.";
    el("room-start").classList.add("hidden");
    el("room-start").disabled = true;
    return;
  }
  const r = await api("/room", "GET", undefined, adminToken());
  renderRoom(r, "monitor-room");
  if (activeRole === "chair") {
    const back = document.createElement("button");
    back.type = "button";
    back.className = "btn secondary";
    back.textContent = "← Quay lại tổng quan kỳ thi";
    back.onclick = () => {
      apiRoomCode = "";
      void on(refreshRoom);
    };
    el("monitor-room").prepend(back);
    if (s.finished) {
      const close = document.createElement("button");
      close.className = "btn";
      close.textContent = "Chốt và đóng ca";
      close.onclick = () =>
        on(async () => {
          if (
            !(await lanConfirm(
              "Chốt kết quả nội bộ, đóng ca để mở ca tiếp theo?",
            ))
          )
            return;
          await api(
            "/admin/close",
            "POST",
            { confirm: `CLOSE_${s.room.code}` },
            adminToken(),
          );
          apiRoomCode = "";
          await refreshRoom();
        });
      el("monitor-room").append(close);
    }
  }
}
function recordNavigation() {
  const actor = users.student,
    q = questionData?.questions?.[studentQuestionIndex];
  if (!actor || !q || !studentRecordingActive) return;
  navTail = navTail
    .catch(() => {})
    .then(() => {
      if (users.student === actor && studentRecordingActive)
        return api(
          "/student/navigate",
          "POST",
          { questionId: q.id },
          actor.token,
        );
    })
    .catch(() => {});
}
async function loadStudentEntry() {
  const actor = users.student;
  if (!actor) return;
  const result = await api("/student/entry", "GET", undefined, actor.token);
  if (users.student !== actor) return;
  syncStudentTiming(result);
  if (result.status === "IN_PROGRESS") {
    const attempt = await api(
      "/student/attempt",
      "GET",
      undefined,
      actor.token,
    );
    if (users.student === actor) renderAttempt(attempt);
  } else renderAttempt(result);
}
function showStudentQuestion(index, record = false) {
  const data = questionData;
  if (!data?.questions?.length) return;
  studentQuestionIndex = Math.max(
    0,
    Math.min(index, data.questions.length - 1),
  );
  const q = data.questions[studentQuestionIndex];
  document
    .querySelectorAll("[data-question-card]")
    .forEach((card) =>
      card.classList.toggle(
        "hidden",
        Number(card.dataset.questionCard) !== studentQuestionIndex,
      ),
    );
  el("question-position").textContent =
    `Câu ${studentQuestionIndex + 1}/${data.questions.length}`;
  el("question-prev").disabled = studentQuestionIndex === 0;
  el("question-next").disabled =
    studentQuestionIndex === data.questions.length - 1;
  document
    .querySelectorAll("[data-question-jump]")
    .forEach((btn) =>
      btn.classList.toggle(
        "current",
        Number(btn.dataset.questionJump) === studentQuestionIndex,
      ),
    );
  if (record) recordNavigation();
}
function renderQuestionMap() {
  const data = questionData;
  if (!data?.questions) return;
  const answered = new Set(Object.keys(data.answers || {})),
    marked = new Set(data.marked || []);
  el("student-answer-count").textContent =
    `${answered.size}/${data.questions.length} câu đã trả lời`;
  el("student-question-grid").innerHTML = data.questions
    .map(
      (q, i) =>
        `<button type="button" data-question-jump="${i}" class="lan-question-jump ${marked.has(q.id) ? "marked" : ""} ${answered.has(q.id) ? "answered" : ""} ${i === studentQuestionIndex ? "current" : ""}" aria-label="Đến câu ${i + 1}${marked.has(q.id) ? ", đánh dấu" : ""}${answered.has(q.id) ? ", đã trả lời" : ""}">${i + 1}</button>`,
    )
    .join("");
}
function renderAttempt(result) {
  syncStudentTiming(result);
  const canReport = result.status === "IN_PROGRESS";
  el("student-report-submit").disabled = !canReport;
  el("student-report-availability").textContent = canReport
    ? "Đang tiếp nhận"
    : "Chỉ gửi khi đang làm bài";
  const section = el("student-exam");
  el("student-exam-status").textContent = canReport
    ? "Bài thi đang diễn ra"
    : formatStatus(result.status);
  if (!canReport) {
    if (
      ["SUBMITTED", "AUTO_SUBMITTED", "ABSENT", "DISQUALIFIED"].includes(
        result.status,
      )
    ) {
      studentRecordingActive = false;
      studentSocket?.disconnect();
      studentSocket = null;
    }
    section.classList.add("hidden");
    el("questions").replaceChildren();
    el("student-question-grid").replaceChildren();
    questionData = null;
    hasQuestionsRendered = false;
    examDeadline = null;
    updateExamClock();
    selectedView = "student";
    renderNavigation();
    showView();
    if (["NOT_STARTED", "WAITING"].includes(result.status)) {
      el("load-attempt").disabled = result.status === "NOT_STARTED";
      if (result.status === "WAITING")
        el("student-exam-status").textContent =
          "Phòng thi đã mở — bấm vào bài để bắt đầu";
    } else {
      el("load-attempt").disabled = true;
      const summary = result.result;
      const message = summary
        ? `${formatStatus(result.status)} — Số câu đúng: ${summary.correct}/${summary.total}; đã trả lời: ${summary.answered}/${summary.total}.`
        : `Bài thi: ${formatStatus(result.status)}.`;
      el("student-exam-status").textContent = message;
      notice(`${message} Không được xem lại nội dung.`);
    }
    return;
  }
  questionData = result;
  section.classList.remove("hidden");
  hasQuestionsRendered = true;
  examDeadline = Date.parse(result.deadline);
  el("exam-deadline").textContent = `Kết thúc ${date(result.deadline)}`;
  el("exam-title").textContent = `Bài thi · ${result.questions.length} câu`;
  updateExamClock();
  el("questions").innerHTML = result.questions
    .map(
      (q, i) =>
        `<article class="lan-question-card ${i !== studentQuestionIndex ? "hidden" : ""}" data-question-card="${i}"><div class="lan-question-heading"><h3>Câu ${i + 1}. ${html(q.stem)}</h3><button type="button" class="btn secondary mark-question" data-mark-question="${html(q.id)}" aria-pressed="${(result.marked || []).includes(q.id)}">${(result.marked || []).includes(q.id) ? "★ Bỏ đánh dấu" : "☆ Đánh dấu câu"}</button></div><p class="muted">${html(q.subjectName)} · ${html(q.outcomeCode)}</p>${questionMediaMarkup(q.attachments,{scope:"lan"})}${q.choices.map((choice, j) => `<label class="qchoice"><input type="radio" name="ans_${html(q.id)}" value="${j}" data-question="${html(q.id)}" ${result.answers?.[q.id] === j ? "checked" : ""}>${"ABCD"[j]}. ${html(choice)}</label>`).join("")}<span id="saved_${html(q.id)}" class="lan-save-state" aria-live="polite"></span></article>`,
    )
    .join("");
  renderQuestionMap();
  showStudentQuestion(studentQuestionIndex, true);
  document.querySelectorAll("[data-mark-question]").forEach(
    (button) =>
      (button.onclick = () =>
        on(async () => {
          const questionId = button.dataset.markQuestion,
            marked = !(questionData.marked || []).includes(questionId);
          const actor = users.student,
            r = await api(
              "/student/mark",
              "POST",
              { questionId, marked },
              actor.token,
            );
          if (users.student !== actor || !questionData) return;
          questionData.marked = r.marked;
          button.textContent = marked ? "★ Bỏ đánh dấu" : "☆ Đánh dấu câu";
          button.setAttribute("aria-pressed", String(marked));
          renderQuestionMap();
        })),
  );
  document.querySelectorAll("[data-question]").forEach(
    (input) =>
      (input.onchange = () =>
        on(async () => {
          const actor = users.student,
            id = input.dataset.question,
            choices = [
              ...input
                .closest("[data-question-card]")
                .querySelectorAll("[data-question]"),
            ];
          choices.forEach((x) => (x.disabled = true));
          try {
            const r = await api(
              "/student/answer",
              "POST",
              {
                questionId: id,
                choice: Number(input.value),
                expectedVersion: questionData.answerVersions?.[id] ?? 0,
              },
              actor.token,
            );
            if (users.student !== actor || !questionData) return;
            if (r.saved) {
              questionData.answers ||= {};
              questionData.answers[id] = Number(input.value);
              questionData.answerVersions ||= {};
              questionData.answerVersions[id] = r.version;
              renderQuestionMap();
              showStudentQuestion(studentQuestionIndex);
            }
            el(`saved_${id}`).textContent = r.saved
              ? "Đã lưu câu trả lời"
              : "Chưa lưu";
          } catch (e) {
            if (users.student === actor && questionData) {
              for (const x of choices)
                x.checked = questionData.answers?.[id] === Number(x.value);
              el(`saved_${id}`).textContent =
                "Chưa lưu lựa chọn mới — hãy thử lại";
            }
            throw e;
          } finally {
            choices.forEach((x) => (x.disabled = false));
          }
        })),
  );
  el("load-attempt").disabled = true;
  selectedView = "exam";
  renderNavigation();
  showView();
}
el("exam-report-incident").onclick = () =>
  void submitIncident(el("student-incident-form"), sendQuickIncident);
el("question-prev").onclick = () =>
  showStudentQuestion(studentQuestionIndex - 1, true);
el("question-next").onclick = () =>
  showStudentQuestion(studentQuestionIndex + 1, true);
el("student-question-grid").onclick = (e) => {
  const b = e.target.closest("[data-question-jump]");
  if (b) showStudentQuestion(Number(b.dataset.questionJump), true);
};
el("load-attempt").onclick = () =>
  on(async () => {
    if (!users.student) throw Error("Hãy đăng nhập sinh viên");

    studentQuestionIndex = 0;
    const actor = users.student;
    if (!actor) return;
    const attempt = await api(
      "/student/attempt",
      "GET",
      undefined,
      actor.token,
    );
    if (users.student === actor) renderAttempt(attempt);
  });
el("submit-exam").onclick = () => {
  if (pending > 0) {
    notice("Đang lưu thao tác. Hãy đợi lưu xong rồi nộp bài.", true);
    return;
  }
  void on(async () => {
    const actor = users.student;
    if (!actor || !questionData) throw Error("Chưa vào bài thi");
    const missing = questionData.questions.flatMap((q, i) =>
      Number.isInteger(questionData.answers?.[q.id]) ? [] : [i + 1],
    );
    const warning = missing.length
      ? `CẢNH BÁO: Còn ${missing.length} câu chưa trả lời: ${missing.map((n) => "Câu " + n).join(", ")}.\n\n`
      : "Bạn đã trả lời tất cả câu hỏi.\n\n";
    if (
      !(await lanConfirm(
        warning +
          "Xác nhận nộp bài thi? Sau khi nộp không thể xem hoặc sửa lại bài làm.",
      ))
    )
      return;
    if (users.student !== actor || !questionData) return;
    await navTail;
    if (users.student !== actor || !questionData) return;
    const r = await api("/student/submit", "POST", {}, actor.token);
    if (users.student === actor) renderAttempt(r);
  });
};
el("room-start").onclick = () =>
  on(async () => {
    if (
      activeRole !== "admin" &&
      !(activeRole === "proctor" && latestMonitor?.primaryProctorCode === users.proctor?.code)
    )
      throw Error("Chỉ Admin hoặc giám thị chính được mở phòng");
    if (
      !(await lanConfirm("Xác nhận máy và thí sinh đã ổn định để bắt đầu thi?"))
    )
      return;
    await api("/room/start", "POST", {}, adminToken());
    notice("Đã mở phiên thi");
    await refreshRoom();
  });
el("extend-form").addEventListener("submit", (e) => {
  e.preventDefault();
  on(async () => {
    if (!users.admin) throw Error("Hãy đăng nhập ADMIN");
    const f = new FormData(e.currentTarget);
    if (
      !(await lanConfirm(
        `Cộng ${f.get("minutes")} phút cho ${f.get("studentCode")}?`,
      ))
    )
      return;
    const result = await api(
      "/admin/extend",
      "POST",
      {
        studentCode: f.get("studentCode"),
        minutes: Number(f.get("minutes")),
        reason: f.get("reason"),
      },
      adminToken(),
    );
    notice(
      `Đã cộng giờ cho ${result.studentCode}; hạn mới: ${date(result.deadline)}`,
    );
    await refreshRoom();
  });
});
el("incident-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const form = e.currentTarget;
  void submitIncident(form, async () => {
    if (!users.admin) throw Error("Hãy đăng nhập ADMIN");
    const f = new FormData(form),
      files = [...el("incident-file").files];
    if (files.length > 5) throw Error("Tối đa 5 tệp minh chứng mỗi sự cố");
    if (files.reduce((n, f) => n + f.size, 0) > 2_000_000)
      throw Error("Tổng dung lượng minh chứng không vượt 2 MB");
    const attachments = [];
    for (const file of files) {
      if (file.size > 1_000_000 || !file.size)
        throw Error("Mỗi tệp minh chứng phải trong khoảng 1 byte–1 MB");
      attachments.push({
        name: file.name,
        mime:
          file.type ||
          (file.name.toLowerCase().endsWith(".docx")
            ? "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            : "application/octet-stream"),
        data: await fileToBase64(file),
      });
    }
    const decision = el("incident-decision").value,
      category = f.get("category"),
      studentCode = String(f.get("studentCode") || "")
        .trim()
        .toUpperCase(),
      message = f.get("message");
    let confirm;
    if (decision === "disqualify" || category === "Đình chỉ") {
      if (!studentCode || String(message).trim().length < 8)
        throw Error("Đình chỉ cần MSSV và lý do ít nhất 8 ký tự");
      if (
        !(await lanConfirm(
          `ĐÌNH CHỈ THI ${studentCode}? Sinh viên sẽ bị thu hồi phiên, không được đăng nhập lại, bài không được chấm. Không thể hoàn tác.`,
        ))
      )
        return;
      confirm = `DISQUALIFY_${studentCode}`;
    }
    if (decision === "release") {
      if (!studentCode || String(message).trim().length < 8)
        throw Error("Thu hồi phiên cần MSSV và lý do ít nhất 8 ký tự");
      if (
        !(await lanConfirm(
          `Thu hồi phiên của ${studentCode}? Sinh viên có thể đăng nhập lại bằng PIN cũ; bài thi đã lưu và thời gian còn lại không thay đổi.`,
        ))
      )
        return;
      confirm = `RELEASE_${studentCode}`;
    }
    const minutes =
      decision === "extend"
        ? Number(el("incident-extra-minutes").value)
        : undefined;
    if (
      decision === "extend" &&
      !(await lanConfirm(`Cộng ${minutes} phút cho ${studentCode}?`))
    )
      return;
    const result = await api(
      "/admin/incident",
      "POST",
      {
        category,
        studentCode,
        message,
        attachments,
        confirm,
        decision,
        minutes,
      },
      adminToken(),
    );
    notice(
      result.released
        ? `Đã thu hồi phiên ${studentCode}; sinh viên có thể đăng nhập lại`
        : result.disqualified
          ? `Đã đình chỉ ${studentCode} và thu hồi phiên thi`
          : `Đã ghi nhận sự cố ${result.id}`,
    );
    form.reset();
    el("incident-extra-time").classList.add("hidden");
    await refreshRoom();
    await refreshIncidentBadge();
  });
});
async function sendQuickIncident() {
  const actor = users.student;
  if (!actor || !studentRecordingActive || !hasQuestionsRendered)
    throw Error("Chỉ báo sự cố khi đang làm bài");
  if (!(await lanConfirm("Báo sự cố đến quản trị phòng thi?"))) return;
  await api(
    "/student/incidents",
    "POST",
    {
      category: "Yêu cầu hỗ trợ",
      message: "Sinh viên yêu cầu hỗ trợ tại máy thi.",
    },
    actor.token,
  );
  notice("Đã báo sự cố đến quản trị phòng");
  await refreshStudentIncidents();
}
el("student-incident-form").addEventListener("submit", (e) => {
  e.preventDefault();
  void submitIncident(e.currentTarget, sendQuickIncident);
});
async function submitIncident(form, action) {
  if (form.dataset.submitting) return;
  form.dataset.submitting = "true";
  const button = form.querySelector("button[type=submit],button:not([type])");
  if (button) button.disabled = true;
  try {
    await on(action);
  } finally {
    delete form.dataset.submitting;
    if (button) button.disabled = false;
  }
}
const incidentLabel = (status) =>
  ({ NEW: "Chưa tiếp nhận", ACKNOWLEDGED: "Đang xử lý", RESOLVED: "Đã xử lý" })[
    status
  ] || "Chưa tiếp nhận";
const incidentBadge = (status) =>
  `<span class="incident-status status-${html(status)}">${html(incidentLabel(status))}</span>`;
async function refreshStudentIncidents() {
  const actor = users.student;
  if (!actor) return;
  const r = await api("/student/incidents", "GET", undefined, actor.token);
  if (users.student !== actor) return;
  el("student-incident-list").innerHTML =
    (r.incidents || [])
      .map(
        (i) =>
          `<button type="button" class="incident-mini" data-incident-detail="${html(i.id)}"><span><strong>${html(i.category)}</strong><small>${date(i.at)}</small></span>${incidentBadge(i.status)}</button>`,
      )
      .join("") || '<div class="incident-empty">Chưa có sự cố.</div>';
}
async function fetchIncidents() {
  if (incidentFetchPending) return incidentFetchPending;
  const pendingFetch = fetchIncidentData();
  incidentFetchPending = pendingFetch;
  try {
    return await pendingFetch;
  } finally {
    if (incidentFetchPending === pendingFetch) incidentFetchPending = null;
  }
}
async function fetchIncidentData() {
  const role = activeRole,
    actor = users.admin;
  if (!["admin", "chair", "proctor"].includes(role)) return [];
  const r =
    role === "admin"
      ? await api("/admin/system-incidents", "GET", undefined, adminToken())
      : role === "chair"
        ? {
            incidents: (
              await api("/chair/overview", "GET", undefined, adminToken())
            ).rooms.flatMap((room) =>
              room.incidents.map((item) => ({
                ...item,
                roomCode: room.room.code,
              })),
            ),
          }
        : await api("/admin/incidents", "GET", undefined, adminToken());
  if (activeRole !== role || users.admin !== actor) return [];
  incidentCache = newestFirst(r.incidents || []);
  const incoming = incidentCache.filter((i) => i.status === "NEW");
  const newCount = incoming.length;
  const fresh = incidentEventsInitialized
    ? incoming.filter((i) => !seenIncidentIds.has(i.id))
    : [];
  incidentEventsInitialized = true;
  seenIncidentIds = new Set(incoming.map((i) => i.id));
  if (fresh.length) {
    const incident = fresh[0],
      toast = el("urgent-incident-toast");
    if (role === "admin") {
      toast.textContent = `THÔNG BÁO THIẾT BỊ — ${incident.roomCode}: ${incident.message}`;
      toast.classList.remove("hidden");
      toast.onclick = () => {
        selectedView = "admin-notices";
        showView();
        void on(refreshAdminStatus);
        toast.classList.add("hidden");
      };
      return incidentCache;
    }
    toast.textContent = `SỰ CỐ MỚI — ${incident.studentCode || "Toàn phòng"}: ${incident.category} · ${incident.message}`;
    toast.classList.remove("hidden");
    const focus = () => {
      selectedView = "incidents";
      showView();
      el("incident-filter").value = "ALL";
      renderIncidentBoard();
      void on(() => openIncidentDetail(incident.id));
      toast.classList.add("hidden");
    };
    toast.onclick = focus;
    // Do not interrupt a confirmation or overwrite an ongoing incident resolution.
    if (
      !document.querySelector("dialog[open]") &&
      !(
        selectedView === "incidents" &&
        openedIncident &&
        openedIncident.status !== "RESOLVED"
      )
    )
      focus();
  }
  if (selectedView === "incidents") renderIncidentBoard();
  const badge = el("incident-nav-badge");
  if (badge) {
    badge.classList.toggle("hidden", newCount === 0);
    badge.textContent = String(newCount);
  }
  return incidentCache;
}
async function refreshIncidentBadge() {
  await fetchIncidents();
  if (selectedView === "incidents") renderIncidentBoard();
}
function renderIncidentBoard() {
  const all = incidentCache,
    filter = el("incident-filter").value,
    rows = filter === "ALL" ? all : all.filter((i) => i.status === filter);
  const count = (status) => all.filter((i) => i.status === status).length;
  el("incident-summary").innerHTML =
    `<span><strong>${all.length}</strong> Tổng sự cố</span><span><strong>${count("NEW")}</strong> Chưa tiếp nhận</span><span><strong>${count("ACKNOWLEDGED")}</strong> Đang xử lý</span><span><strong>${count("RESOLVED")}</strong> Đã xử lý</span>`;
  el("incident-list").innerHTML =
    rows
      .map(
        (i) =>
          `<button type="button" class="incident-row${openedIncident?.id === i.id ? " selected" : ""}" aria-pressed="${openedIncident?.id === i.id}" data-incident-detail="${html(i.id)}"><span class="incident-row-main"><strong>${html(i.category)} · ${html(i.studentCode || "Toàn phòng")}</strong><small>${html(i.message)}</small><small>${date(i.at)} · ${html(i.reporterRole === "STUDENT" ? "Sinh viên" : "ADMIN")}</small></span>${incidentBadge(i.status)}<svg class="icon" aria-hidden="true"><use href="/icons.svg#chevron"></use></svg></button>`,
      )
      .join("") || '<div class="incident-empty">Không có sự cố phù hợp.</div>';
}
async function refreshIncidents() {
  await fetchIncidents();
  renderIncidentBoard();
}
el("incident-filter").onchange = renderIncidentBoard;
el("incidents-refresh").onclick = () => on(refreshIncidents);
function eventDetails(container) {
  container.addEventListener("click", (e) => {
    const target = e.target.closest("[data-incident-detail]");
    if (target)
      void on(() => openIncidentDetail(target.dataset.incidentDetail));
  });
}
eventDetails(el("incident-list"));
eventDetails(el("student-incident-list"));
const incidentDialog = el("incident-detail-dialog"),
  incidentInline = el("incident-inline");
function closeIncidentDetail() {
  incidentDetailRequest++;
  openedIncident = null;
  incidentInline.classList.add("hidden");
  if (incidentDialog.open) incidentDialog.close();
  if (activeRole === "admin") renderIncidentBoard();
}
el("incident-detail-close").onclick = closeIncidentDetail;
async function openIncidentDetail(id) {
  const incident = incidentCache.find((item) => item.id === id);
  if (incident?.roomCode && activeRole === "chair")
    apiRoomCode = incident.roomCode;
  const current = activeRole && users[activeRole];
  if (!current) throw Error("Cần đăng nhập");
  const request = ++incidentDetailRequest,
    i = await api(
      "/incidents/" + encodeURIComponent(id),
      "GET",
      undefined,
      current.token,
    );
  if (users[activeRole] !== current || request !== incidentDetailRequest)
    return;
  openedIncident = i;
  const destination = activeRole === "admin" ? incidentInline : incidentDialog;
  for (const node of [
    el("incident-detail-heading").closest(".incident-dialog-heading"),
    el("incident-details"),
    el("incident-actions"),
  ])
    destination.append(node);
  const history = (i.history || [])
    .map(
      (h) =>
        `<li><b>${html(incidentLabel(h.status))}</b> · ${date(h.at)} · ${html(h.by)}${h.note ? `<div>${html(h.note)}</div>` : ""}</li>`,
    )
    .join("");
  el("incident-details").innerHTML =
    `<div class="incident-detail-status">${incidentBadge(i.status)}<span>${date(i.at)}</span></div><div class="incident-detail-grid"><div><small>Loại sự cố</small><strong>${html(i.category)}</strong></div><div><small>Sinh viên</small><strong>${html(i.studentCode || "Toàn phòng")}</strong></div><div><small>Người báo</small><strong>${html(i.reportedBy)}</strong></div><div><small>Cập nhật</small><strong>${date(i.updatedAt)}</strong></div></div><h3>Nội dung</h3><p class="incident-detail-message">${html(i.message)}</p>${i.resolution ? `<h3>Kết quả xử lý</h3><p class="incident-detail-message">${html(i.resolution)}</p>` : ""}${i.attachments?.length || i.attachment ? '<div id="incident-evidence"></div>' : ""}${history ? `<h3>Lịch sử xử lý</h3><ul class="incident-history">${history}</ul>` : ""}`;
  const allowed = activeRole === "chair";
  el("incident-actions").innerHTML =
    allowed && i.status === "NEW"
      ? '<button class="btn" type="button" id="incident-acknowledge">Tiếp nhận sự cố</button>'
      : allowed && i.status === "ACKNOWLEDGED"
        ? `<form id="incident-resolve-form">${i.studentCode ? '<div class="field"><label for="incident-resolve-decision">Hướng giải quyết</label><select id="incident-resolve-decision"><option value="record">Chỉ ghi nhận</option><option value="release">Thu hồi phiên</option></select></div>' : ""}<div class="field"><label for="incident-resolution">Kết quả xử lý</label><textarea id="incident-resolution" minlength="8" maxlength="600" required placeholder="Ghi rõ biện pháp đã thực hiện..."></textarea></div><div class="actions"><button class="btn" type="submit">Đánh dấu đã xử lý</button></div></form>`
        : "";
  if (["chair", "proctor"].includes(activeRole) && !i.notifyAdmin) {
    const field = document.createElement("textarea");
    field.placeholder =
      "Mô tả kỹ thuật để Admin hỗ trợ (không đưa thông tin cá nhân)";
    const notify = document.createElement("button");
    notify.className = "btn secondary";
    notify.textContent = "Chuyển thông báo thiết bị cho Admin";
    notify.onclick = () =>
      on(async () => {
        await api(
          "/staff/notify-device",
          "POST",
          { incidentId: i.id, message: field.value },
          adminToken(),
        );
        notify.disabled = true;
        notice("Đã chuyển thông báo kỹ thuật");
      });
    el("incident-actions").append(field, notify);
  }
  for (const attachment of i.attachments?.length
    ? i.attachments
    : i.attachment
      ? [i.attachment]
      : []) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn secondary";
    button.textContent = `Tải ${attachment.name}`;
    button.onclick = () => {
      const bytes = Uint8Array.from(atob(attachment.data), (c) =>
        c.charCodeAt(0),
      );
      const blob = new Blob([bytes], { type: attachment.mime });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = attachment.name;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
    };
    el("incident-evidence").append(button);
  }
  const ack = el("incident-acknowledge");
  if (ack)
    ack.onclick = () =>
      on(async () => {
        await updateIncident("ACKNOWLEDGED");
      });
  const form = el("incident-resolve-form");
  if (form)
    form.onsubmit = (e) => {
      e.preventDefault();
      void submitIncident(form, async () => {
        const decision = el("incident-resolve-decision")?.value || "record",
          resolution = el("incident-resolution").value;
        let confirm;
        if (decision === "release") {
          if (
            !(await lanConfirm(
              `Thu hồi phiên ${i.studentCode}? Bài thi đã lưu và thời gian còn lại được giữ nguyên.`,
            ))
          )
            return;
          confirm = `RELEASE_${i.studentCode}`;
        }
        await updateIncident("RESOLVED", resolution, decision, confirm);
      });
    };
  if (activeRole === "admin") {
    if (incidentDialog.open) incidentDialog.close();
    incidentInline.classList.remove("hidden");
    renderIncidentBoard();
    if (selectedView === "incidents")
      incidentInline.scrollIntoView({ block: "nearest" });
  } else if (!incidentDialog.open) incidentDialog.showModal();
}
async function updateIncident(
  status,
  resolution = "",
  decision = "record",
  confirm,
) {
  await api(
    "/incidents/status",
    "POST",
    { incidentId: openedIncident.id, status, resolution, decision, confirm },
    users[activeRole].token,
  );
  const id = openedIncident.id;
  await refreshIncidentBadge();
  await openIncidentDetail(id);
  notice(status === "RESOLVED" ? "Đã lưu kết quả xử lý" : "Đã tiếp nhận sự cố");
}

async function refreshAuditLog() {
  const r = await api("/admin/audit", "GET", undefined, adminToken());
  const labels = {
    ROOM_STARTED: "Mở ca thi",
    TIME_EXTENDED: "Cộng giờ sinh viên",
    ROOM_TIME_EXTENDED: "Cộng giờ toàn phòng",
    ROOM_FORCE_STOPPED: "Dừng ca thi",
    RESULT_EXPORTED: "Xuất kết quả",
    INCIDENT_REPORTED: "Báo sự cố",
    INCIDENT_STATUS_CHANGED: "Xử lý sự cố",
    STUDENT_SUBMITTED: "Sinh viên nộp bài",
    STUDENT_SESSION_RELEASED: "Thu hồi phiên đăng nhập",
  };
  el("audit-log").innerHTML =
    newestFirst(r.events || [])
      .map(
        (a) =>
          `<div class="lan-audit-item"><strong>${html(labels[a.action] || a.action)}</strong><small>${date(a.at)} · ${html(a.studentCode || a.studentCodes?.join(", ") || "Toàn phòng")}</small><p>${html([a.category, a.reason || a.resolution || a.message, a.minutes ? `Cộng ${a.minutes} phút` : "", a.exportId ? `Mã kết quả: ${a.exportId}` : "", a.incidentId ? `Sự cố: ${a.incidentId}` : "", a.by ? `Thực hiện: ${a.by}` : ""].filter(Boolean).join(" · "))}</p></div>`,
      )
      .join("") || "<p>Chưa có quyết định nào.</p>";
}
el("room-decision-kind").onchange = () => {
  const stop = el("room-decision-kind").value === "stop";
  el("extend-room-form").classList.toggle("hidden", stop);
  el("room-stop-fields").classList.toggle("hidden", !stop);
};
el("extend-room-form").onsubmit = (e) => {
  e.preventDefault();
  void on(async () => {
    const f = new FormData(e.target);
    const minutes = Number(f.get("minutes")),
      reason = String(f.get("reason") || "");
    if (
      !(await lanConfirm(
        `Cộng ${minutes} phút cho toàn bộ sinh viên còn thi? Quyết định sẽ được ghi vào nhật ký.`,
      ))
    )
      return;
    const r = await api(
      "/admin/extend-room",
      "POST",
      { minutes, reason, category: el("room-decision-category").value },
      adminToken(),
    );
    notice(`Đã cộng ${r.minutes} phút cho ${r.studentCount} sinh viên`);
    await refreshRoom();
  });
};
el("force-stop").onclick = () =>
  on(async () => {
    const reason = el("force-stop-reason").value,
      confirmCode = el("force-stop-confirm").value;
    if (
      !(await lanConfirm(
        "NGỪNG THI TOÀN PHÒNG? Bài đang làm sẽ tự nộp, SV chưa vào sẽ vắng thi.",
      ))
    )
      return;
    const r = await api(
      "/admin/force-stop",
      "POST",
      {
        reason,
        confirm: confirmCode,
        category: el("room-decision-category").value,
      },
      adminToken(),
    );
    notice(`Đã ngừng ca: ${r.autoSubmitted} tự nộp, ${r.absent} vắng thi`);
    await refreshRoom();
  });
el("register-campaign-key").onclick = () =>
  on(async () => {
    const f = el("campaign-key-file").files[0];
    if (activeRole !== "admin")
      throw Error("Chỉ Admin được đăng ký key kỳ thi");
    if (
      !f ||
      !f.name.toLowerCase().endsWith(".key") ||
      !f.size ||
      f.size > 3_000_000
    )
      throw Error("Chọn file key kỳ thi (.key) hợp lệ");
    let envelope;
    try {
      envelope = JSON.parse(await f.text());
    } catch {
      throw Error("File .key không hợp lệ hoặc bị hỏng");
    }
    const r = await api(
      "/admin/register-campaign",
      "POST",
      envelope,
      adminToken(),
    );
    renderIssuedCredentials("Tài khoản Chủ tịch vừa cấp", [
      { label: r.campaignName, code: r.chair.code, pin: r.chair.pin },
    ]);
    // Re-read the persistent registry so this exam remains available after re-login.
    await refreshRoleCredentials();
    el("campaign-key-file").value = "";
    notice(`Đã đăng ký ${r.roomCount} ca thi`);
  });
let pendingLanImport = null;
const pendingSubjectFolds = new Map();
const pendingRoomChoices = new Map();
const resultSubjectFolds = new Map();
let pendingSubjectFilter = "ALL";
let pendingSortMode = "schedule";
function mergeProctorCredentialEntries(entries = []) {
  const grouped = new Map();
  for (const entry of entries) {
    const code = String(entry.code || "").toUpperCase();
    if (!code) continue;
    const separator = String(entry.label || "").lastIndexOf(" · ");
    const room = separator >= 0 ? entry.label.slice(0, separator) : "Phòng";
    const name = separator >= 0 ? entry.label.slice(separator + 3) : entry.label || code;
    const current = grouped.get(code) || {
      code,
      pin: entry.pin,
      name,
      rooms: new Set(),
      details: new Set(),
      hasPrimaryAssignment: false,
    };
    current.hasPrimaryAssignment ||= entry.role === "PRIMARY";
    current.rooms.add(room);
    if (entry.detail) current.details.add(`${room}: ${entry.detail}`);
    grouped.set(code, current);
  }
  return sortProctorCredentialEntries([...grouped.values()].map((entry) => ({
    label: `${[...entry.rooms].join(", ")} · ${entry.name}`,
    detail: [...entry.details].join(" | "),
    role: entry.hasPrimaryAssignment ? "PRIMARY" : "SECONDARY",
    code: entry.code,
    pin: entry.pin,
  })));
}

function renderIssuedCredentials(
  title,
  entries,
  parent = el("issued-role-credentials"),
) {
  if (!parent) return;
  parent.classList.remove("hidden");
  parent.innerHTML = `<div class="lan-issued-credentials"><h3>${html(title)}</h3><p>PIN được lưu an toàn và có thể xem lại bất cứ lúc nào theo quyền truy cập.</p>${entries.length ? sortProctorCredentialEntries(entries).map((entry) => `<div class="lan-issued-credential"><strong>${html(entry.label)} ${entry.role === "PRIMARY" ? `<span class="tag proctor-primary-badge">${entry.mixed ? "Có ca giám thị chính" : "Giám thị chính"}</span>` : entry.role === "SECONDARY" ? '<span class="tag">Giám thị phụ</span>' : ""}</strong><code>${html(entry.code)}</code>${entry.detail ? `<small class="lan-credential-detail">${html(entry.detail)}</small>` : ""}<span>PIN: <code>${html(entry.pin)}</code></span></div>`).join("") : '<p>Chưa có tài khoản PIN nào.</p>'}</div>`;
}
function renderPendingPackages(container, packages = [], rooms = [], endpoint) {
  if (!container) return;
  if (!packages.length) {
    container.innerHTML =
      '<div class="lan-empty-state">Không có gói thi nào đang chờ phân phòng.</div>';
    return;
  }
  const roomOptions = [...rooms].sort((a, b) => viNatural.compare(a.code, b.code));
  const availableRooms = roomOptions.filter((room) => !room.physicalCode && !room.active && !room.scheduledCount);
  const eligibleRoomsForPackage = (item) => {
    const physicalCode = String(item.physicalCode || item.roomCode || "").trim().toUpperCase();
    const mapped = roomOptions.filter((room) => String(room.physicalCode || "").trim().toUpperCase() === physicalCode);
    return mapped.length ? mapped : availableRooms;
  };
  for (const [bundleId, roomCode] of pendingRoomChoices.entries()) {
    const item = packages.find((entry) => entry.bundleId === bundleId);
    if (!item || !eligibleRoomsForPackage(item).some((room) => room.code === roomCode)) pendingRoomChoices.delete(bundleId);
  }
  const allCampaigns = groupLanPackages(packages, { sortMode: pendingSortMode });
  const subjectOptionsMap = new Map();
  for (const campaign of allCampaigns) {
    for (const subject of campaign.subjects) {
      if (!subjectOptionsMap.has(subject.subjectKey)) {
        subjectOptionsMap.set(subject.subjectKey, {
          key: subject.subjectKey,
          name: subject.subjectName,
          count: 0,
        });
      }
      subjectOptionsMap.get(subject.subjectKey).count += subject.items.length;
    }
  }
  const subjectOptions = [...subjectOptionsMap.values()].sort((a, b) =>
    viNatural.compare(a.name, b.name),
  );
  if (pendingSubjectFilter !== "ALL" && !subjectOptionsMap.has(pendingSubjectFilter)) {
    pendingSubjectFilter = "ALL";
  }
  const visibleCampaigns = allCampaigns
    .map((campaign) => ({
      ...campaign,
      subjects: campaign.subjects.filter(
        (subject) => pendingSubjectFilter === "ALL" || subject.subjectKey === pendingSubjectFilter,
      ),
    }))
    .filter((campaign) => campaign.subjects.length > 0);
  const visibleSubjectKeys = visibleCampaigns.flatMap((campaign) =>
    campaign.subjects.map((subject) => subject.key),
  );
  const totalVisibleSubjects = visibleSubjectKeys.length;
  const toolbarHtml = `<div class="lan-pending-toolbar">
    <div class="lan-pending-control">
      <label for="pending-subject-filter">Lọc theo môn</label>
      <select id="pending-subject-filter" data-chair-filter="subject">
        <option value="ALL" ${pendingSubjectFilter === "ALL" ? "selected" : ""}>Tất cả môn thi (${packages.length} gói)</option>
        ${subjectOptions
          .map(
            (opt) =>
              `<option value="${html(opt.key)}" ${pendingSubjectFilter === opt.key ? "selected" : ""}>${html(opt.name)} (${opt.count} gói)</option>`,
          )
          .join("")}
      </select>
    </div>
    <div class="lan-pending-control">
      <label for="pending-sort-mode">Sắp xếp môn</label>
      <select id="pending-sort-mode" data-chair-filter="sort">
        <option value="schedule" ${pendingSortMode === "schedule" ? "selected" : ""}>Theo lịch thi &amp; tên môn</option>
        <option value="subject" ${pendingSortMode === "subject" ? "selected" : ""}>Theo tên môn A–Z</option>
      </select>
    </div>
    ${
      totalVisibleSubjects > 1
        ? `<div class="lan-pending-fold-actions">
            <button type="button" class="btn secondary lan-btn-compact" data-pending-fold-all="open">Mở tất cả</button>
            <button type="button" class="btn secondary lan-btn-compact" data-pending-fold-all="close">Thu gọn tất cả</button>
          </div>`
        : ""
    }
  </div>`;
  const campaignsHtml = visibleCampaigns
    .map(
      (cg) => `<section class="lan-campaign-group">
        <div class="lan-campaign-banner">
          <div class="lan-campaign-title">
            <span class="lan-campaign-code">${html(cg.campaignCode || "KỲ THI")}</span>
            <h3>${html(cg.campaignName)}</h3>
          </div>
          <div class="lan-chair-badges">
            <span class="tag">${cg.subjects.length} môn</span>
            <span class="tag">${cg.packageCount} gói chờ</span>
            <span class="tag">${cg.studentCount} sinh viên</span>
          </div>
        </div>
        ${cg.subjects
          .map((sg) => {
            return `<details class="lan-subject-fold" data-subject-fold="${html(sg.key)}" ${pendingSubjectFolds.get(sg.key) !== false ? "open" : ""}>
              <summary class="lan-subject-summary">
                <div class="lan-subject-heading">
                  <span class="lan-subject-name">Môn: ${html(sg.subjectName)}</span>
                  ${sg.plannedStart ? `<span class="lan-subject-schedule">Lịch: ${html(date(sg.plannedStart))}</span>` : ""}
                </div>
                <div class="lan-subject-badges">
                  <span class="tag">${sg.items.length} phòng</span>
                  <span class="tag">${sg.studentCount} sinh viên</span>
                </div>
              </summary>
              ${
                sg.items.some((item) => eligibleRoomsForPackage(item).length)
                  ? `<div class="lan-subject-tools">
                      <button type="button" class="btn secondary lan-btn-compact" data-autofill-subject="${html(sg.key)}">Gợi ý xếp phòng/phiên</button>
                    </div>`
                  : ""
              }
              <div class="lan-pending-grid">
                ${sg.items
                  .map((item) => {
                    const itemRooms = eligibleRoomsForPackage(item);
                    return `<article class="lan-pending-card">
                      <div class="lan-pending-card-head">
                        <div class="lan-origin-badge"><small>Phòng thực tế</small><strong>${html(item.physicalCode || item.roomCode || "—")}</strong></div>
                        <span class="tag">${item.studentCount} sinh viên</span>
                      </div>
                      <div class="lan-pending-paper"><p><strong>Đề:</strong> ${html(item.paperTitle)}</p>
                        <p class="lan-active-room-meta">${item.plannedStart ? `Lịch: ${html(date(item.plannedStart))}` : "Chưa có lịch"}${item.durationMinutes ? ` · ${html(item.durationMinutes)} phút` : ""}</p>
                      </div>
                      <div class="lan-pending-assign">
                        <label for="assign-room-${html(item.bundleId)}">Gán vào phòng LAN</label>
                        <div class="lan-pending-assign-row">
                          <select data-pending-room="${html(item.bundleId)}" id="assign-room-${html(item.bundleId)}">
                            <option value="">Chọn phòng LAN</option>
                            ${itemRooms.map((room) => `<option value="${html(room.code)}" ${pendingRoomChoices.get(item.bundleId) === room.code ? "selected" : ""}>${html(room.code)}${room.active ? " · đang có phiên" : ""}${room.scheduledCount ? ` · ${room.scheduledCount} phiên chờ` : ""}</option>`).join("")}
                          </select>
                          <button class="btn" data-assign-pending="${html(item.bundleId)}" data-assign-endpoint="${html(endpoint)}" ${itemRooms.length ? "" : "disabled"} type="button">${itemRooms.some((room) => room.active) ? "Xếp phiên tiếp theo" : "Phân phòng"}</button>
                        </div>
                        ${itemRooms.length ? "" : '<p class="field-hint">Chưa có phòng LAN phù hợp cho phòng thực tế này.</p>'}
                      </div>
                    </article>`;
                  })
                  .join("")}
              </div>
              <div class="lan-subject-footer">
                <button
                  type="button"
                  class="btn"
                  data-quick-assign-subject="${html(sg.key)}"
                  data-assign-endpoint="${html(endpoint)}"
                  ${sg.items.some((item) => eligibleRoomsForPackage(item).length) ? "" : "disabled"}
                >Phân phòng nhanh</button>
              </div>
            </details>`;
          })
          .join("")}
      </section>`,
    )
    .join("");
  container.innerHTML = toolbarHtml + campaignsHtml;
  const subjectFilterEl = container.querySelector("#pending-subject-filter");
  if (subjectFilterEl) {
    subjectFilterEl.onchange = () => {
      pendingSubjectFilter = subjectFilterEl.value;
      renderPendingPackages(container, packages, rooms, endpoint);
    };
  }
  const sortModeEl = container.querySelector("#pending-sort-mode");
  if (sortModeEl) {
    sortModeEl.onchange = () => {
      pendingSortMode = sortModeEl.value;
      renderPendingPackages(container, packages, rooms, endpoint);
    };
  }
  container.querySelectorAll("[data-pending-fold-all]").forEach((button) => {
    button.onclick = () => {
      const open = button.dataset.pendingFoldAll === "open";
      for (const key of visibleSubjectKeys) pendingSubjectFolds.set(key, open);
      renderPendingPackages(container, packages, rooms, endpoint);
    };
  });
  container.querySelectorAll("details[data-subject-fold]").forEach((details) => {
    details.addEventListener("toggle", () => {
      pendingSubjectFolds.set(details.dataset.subjectFold, details.open);
    });
  });
  container.querySelectorAll("select[data-pending-room]").forEach((select) => {
    select.addEventListener("change", () => {
      const bundleId = select.dataset.pendingRoom;
      if (select.value) pendingRoomChoices.set(bundleId, select.value);
      else pendingRoomChoices.delete(bundleId);
    });
  });
  container.querySelectorAll("[data-autofill-subject]").forEach((button) => {
    button.onclick = () => {
      const subjectFold = button.closest("details[data-subject-fold]");
      if (!subjectFold) return;
      const selects = [...subjectFold.querySelectorAll("select[data-pending-room]")];
      const subjectItems = selects.map((select) => packages.find((item) => item.bundleId === select.dataset.pendingRoom)).filter(Boolean);
      const plan = planQuickSubjectAssignment(subjectItems, roomOptions, new Map());
      const mapByBundle = new Map(plan.pairs.map((pair) => [pair.bundleId, pair.roomCode]));
      selects.forEach((select) => {
        const nextRoom = mapByBundle.get(select.dataset.pendingRoom) || "";
        select.value = nextRoom;
        if (nextRoom) pendingRoomChoices.set(select.dataset.pendingRoom, nextRoom);
        else pendingRoomChoices.delete(select.dataset.pendingRoom);
      });
    };
  });
  const subjectByKey = new Map(
    visibleCampaigns.flatMap((cg) =>
      cg.subjects.map((sg) => [sg.key, { campaign: cg, subject: sg }]),
    ),
  );
  container.querySelectorAll("[data-quick-assign-subject]").forEach((button) => {
    button.onclick = () =>
      void on(async () => {
        const entry = subjectByKey.get(button.dataset.quickAssignSubject);
        if (!entry) return;
        const { subject } = entry;
        const subjectFold = button.closest("details[data-subject-fold]");
        const currentSelections = new Map();
        subjectFold?.querySelectorAll("select[data-pending-room]").forEach((select) => {
          if (select.value) currentSelections.set(select.dataset.pendingRoom, select.value);
        });
        const plan = planQuickSubjectAssignment(subject.items, roomOptions, currentSelections);
        if (plan.mode === "auto") {
          const mapByBundle = new Map(plan.pairs.map((p) => [p.bundleId, p.roomCode]));
          subjectFold?.querySelectorAll("select[data-pending-room]").forEach((select) => {
            const roomCode = mapByBundle.get(select.dataset.pendingRoom) || "";
            select.value = roomCode;
            if (roomCode) pendingRoomChoices.set(select.dataset.pendingRoom, roomCode);
            else pendingRoomChoices.delete(select.dataset.pendingRoom);
          });
        }
        const lines = plan.pairs.map((p) => `• ${p.physicalCode} → ${p.roomCode}`).join("\n");
        const tail =
          plan.remaining > 0
            ? `\n\nCòn ${plan.remaining} gói chưa đủ phòng LAN trống sẽ giữ lại danh sách chờ.`
            : "";
        if (
          !(await lanConfirm(
            `Phân phòng nhanh môn "${subject.subjectName}" (${plan.pairs.length} phòng)?\n\n${lines}${tail}`,
          ))
        )
          return;
        const assignedRooms = [];
        const allProctorCredentials = [];
        try {
          for (const pair of plan.pairs) {
            apiRoomCode = pair.roomCode;
            const result = await api(
              button.dataset.assignEndpoint,
              "POST",
              { bundleId: pair.bundleId, roomCode: pair.roomCode },
              adminToken(),
            );
            pendingRoomChoices.delete(pair.bundleId);
            assignedRooms.push(result.room.code);
            for (const person of result.credentials?.proctors || []) {
              allProctorCredentials.push({
                label: `${result.room.code} (${pair.physicalCode}) · ${person.name}`,
                detail: `${person.role === "PRIMARY" ? "Giám thị chính" : "Giám thị phụ"}${person.subjectName ? ` · ${person.subjectName}` : ""}`,
                role: person.role,
                code: person.code,
                pin: person.pin,
              });
            }
          }
        } finally {
          apiRoomCode = "";
          if (assignedRooms.length && activeRole === "chair") {
            await refreshRoom();
            if (allProctorCredentials.length) {
              renderIssuedCredentials(
                `Giám thị · ${subject.subjectName} (${assignedRooms.join(", ")})`,
                mergeProctorCredentialEntries(allProctorCredentials),
                el("chair-proctor-credentials"),
              );
            }
          }
        }
        notice(
          `Đã xếp ${assignedRooms.length} gói/phiên môn ${subject.subjectName} (${assignedRooms.join(", ")})`,
        );
      });
  });
  container.querySelectorAll("[data-assign-pending]").forEach((button) => {
    button.onclick = () =>
      void on(async () => {
        const bundleId = button.dataset.assignPending,
          roomCode = container.querySelector(
            `[data-pending-room="${CSS.escape(bundleId)}"]`,
          ).value;
        if (!roomCode) throw Error("Chọn phòng LAN phù hợp với phòng thực tế và lịch thi");
        apiRoomCode = roomCode;
        const result = await api(
          button.dataset.assignEndpoint,
          "POST",
          { bundleId, roomCode },
          adminToken(),
        );
        pendingRoomChoices.delete(bundleId);
        const proctorCredentials = result.credentials.proctors.map(
          (person) => ({
            label: `${result.room.code} · ${person.name}`,
            detail: person.role === "PRIMARY" ? "Giám thị chính · Có quyền mở phòng" : "Giám thị phụ · Không có quyền mở phòng",
            role: person.role,
            code: person.code,
            pin: person.pin,
          }),
        );
        notice(
          result.scheduled
            ? `Đã xếp phiên ${result.campaign.name} nối tiếp tại phòng ${result.room.code}`
            : `Đã phân gói ${result.campaign.name} vào phòng ${result.room.code}`,
        );
        if (activeRole === "chair") {
          apiRoomCode = "";
          await refreshRoom();
          renderIssuedCredentials(
            `Giám thị · ${result.room.code}`,
            proctorCredentials,
            el("chair-proctor-credentials"),
          );
        }
      });
  });
}
async function previewChairPackages(input) {
  if (activeRole !== "chair") throw Error("Chỉ Chủ tịch được nhập gói thi");
  const files = [...input.files];
  if (!files.length || files.length > 100)
    throw Error("Chọn từ 1 đến 100 gói/file");
  if (
    files.some((file) =>
      file.name.toLowerCase().endsWith(".zip")
        ? file.size > 40_000_000
        : file.size > 9_000_000,
    ) ||
    files.reduce((sum, file) => sum + file.size, 0) > 40_000_000
  )
    throw Error(
      "Mỗi gói .exam/JSON/Excel tối đa 9 MB; ZIP và tổng dung lượng tối đa 40 MB",
    );
  const packages = [];
  for (const file of files) {
    const name = file.name.toLowerCase();
    if (name.endsWith(".exam"))
      packages.push({ format: "exam", content: await fileToBase64(file) });
    else if (name.endsWith(".xlsx"))
      packages.push({ format: "xlsx", content: await fileToBase64(file) });
    else if (name.endsWith(".zip"))
      packages.push({ format: "zip", content: await fileToBase64(file) });
    else if (name.endsWith(".json"))
      packages.push({ format: "json", content: JSON.parse(await file.text()) });
    else
      throw Error(
        `Không hỗ trợ file ${file.name}; chỉ nhận .exam, JSON, XLSX hoặc ZIP`,
      );
  }
  const preview = await api(
    "/chair/package-batch-preview",
    "POST",
    { packages },
    adminToken(),
  );
  pendingLanImport = packages;
  const groupedPreview = groupLanPackages(preview.packages);
  el("lan-import-summary").innerHTML = `${groupedPreview
    .map(
      (cg) => `<section class="lan-campaign-group">
        <div class="lan-campaign-banner">
          <div class="lan-campaign-title">
            <span class="lan-campaign-code">${html(cg.campaignCode || "KỲ THI")}</span>
            <h3>${html(cg.campaignName)}</h3>
          </div>
          <div class="lan-chair-badges">
            <span class="tag">${cg.subjects.length} môn</span>
            <span class="tag">${cg.packageCount} gói</span>
          </div>
        </div>
        ${cg.subjects
          .map(
            (sg) => `<details class="lan-subject-fold" open>
              <summary class="lan-subject-summary">
                <div class="lan-subject-heading">
                  <span class="lan-subject-name">Môn: ${html(sg.subjectName)}</span>
                  ${sg.plannedStart ? `<span class="lan-subject-schedule">Lịch: ${html(date(sg.plannedStart))}</span>` : ""}
                </div>
                <div class="lan-subject-badges">
                  <span class="tag">${sg.items.length} phòng</span>
                  <span class="tag">${sg.studentCount} sinh viên</span>
                </div>
              </summary>
              <div class="lan-pending-grid">${sg.items
                .map(
                  (item) => `<article class="lan-pending-card">
                    <div class="lan-pending-card-head">
                      <div class="lan-origin-badge">
                        <small>Phòng gốc</small>
                        <strong>${html(item.physicalCode || item.roomCode || "—")}</strong>
                      </div>
                      <span class="tag">${item.studentCount} sinh viên</span>
                    </div>
                    <div class="lan-pending-paper">
                      <p><strong>Đề:</strong> ${html(item.paperTitle)}</p>
                      <p>${item.questionCount} câu · ${item.proctorCount} giám thị</p>
                    </div>
                  </article>`,
                )
                .join("")}</div>
            </details>`,
          )
          .join("")}
      </section>`,
    )
    .join("")}<p>Các gói sẽ được nhập vào danh sách chờ, chưa gán phòng LAN.</p>`;
  el("lan-import-preview").showModal();
}
el("lan-import-cancel").onclick = () => {
  pendingLanImport = null;
  el("lan-import-preview").close();
};
el("lan-import-confirm").onclick = () =>
  on(async () => {
    if (activeRole !== "chair") throw Error("Chỉ Chủ tịch được nhập gói thi");
    if (!pendingLanImport) throw Error("Chưa xem trước gói thi");
    const result = await api(
      "/chair/import-batch",
      "POST",
      { packages: pendingLanImport },
      adminToken(),
    );
    pendingLanImport = null;
    el("lan-import-preview").close();
    if (el("chair-package-file")) el("chair-package-file").value = "";
    notice(
      `Đã nhập ${result.packages.length} gói vào danh sách chờ phân phòng`,
    );
    apiRoomCode = "";
    await refreshRoom();
  });
el("refresh").onclick = () =>
  on(async () => {
    if (selectedView === "monitor") await refreshRoom();
    else if (selectedView === "student" && users.student) {
      await loadStudentEntry();
      await refreshStudentIncidents();
    } else if (selectedView === "exam" && users.student) {
      renderAttempt(
        await api("/student/attempt", "GET", undefined, users.student.token),
      );
    } else if (selectedView === "incidents") await refreshIncidents();
    else if (selectedView === "timeline") await refreshAuditLog();
    else if (activeRole === "admin") await refreshAdminStatus();
    else if (selectedView === "incident-actions") await refreshRoom();
    notice("Đã cập nhật");
  });
async function checkServer() {
  try {
    const h = await api("/health");
    const ok = h.app === "thi" && h.ok === true;
    el("connection-dot").classList.toggle("online", ok);
    el("connection-state").textContent = ok
      ? "Máy chủ hoạt động"
      : "Chưa xác định máy chủ";
    el("login-connection-dot").classList.toggle("online", ok);
    el("login-connection-state").textContent = ok
      ? h.hasBundle
        ? "Sẵn sàng"
        : "Chưa có gói thi"
      : "Máy chủ không xác định";
  } catch {
    el("connection-dot").classList.remove("online");
    el("connection-state").textContent = "Mất kết nối máy chủ";
    el("login-connection-dot").classList.remove("online");
    el("login-connection-state").textContent = "Mất kết nối máy chủ";
  }
}
void checkServer();
window.setInterval(() => {
  if (!document.hidden) void checkServer();
}, 30_000);
// Local LAN polling: prioritize reports over the slower monitoring dashboard.
// Serialize requests so long-running networks do not accumulate concurrent updates.
let incidentPolling = false;
window.setInterval(() => {
  if (activeRole !== "admin" || document.hidden || incidentPolling) return;
  incidentPolling = true;
  void Promise.all([refreshAdminStatus(), fetchIncidents()])
    .catch(() => {})
    .finally(() => {
      incidentPolling = false;
    });
}, 2500);
let staffPolling = false;
window.setInterval(() => {
  if (
    !["chair", "proctor"].includes(activeRole) ||
    document.hidden ||
    pending ||
    staffPolling
  )
    return;
  staffPolling = true;
  void (async () => {
    if (selectedView === "monitor") await refreshRoom({ background: true });
    else if (selectedView === "incidents") await refreshIncidents();
  })()
    .catch(() => {})
    .finally(() => {
      staffPolling = false;
    });
}, 5000);
let studentHeartbeatBusy = false;
function pollStudentHeartbeat() {
  if (
    activeRole !== "student" ||
    !users.student ||
    !studentRecordingActive ||
    studentHeartbeatBusy
  )
    return;
  const actor = users.student;
  studentHeartbeatBusy = true;
  void api(
    "/student/heartbeat",
    "POST",
    { visibility: studentVisibility() },
    actor.token,
  )
    .then(async (r) => {
      if (users.student !== actor) return;
      syncStudentTiming(r);
      if (
        r.status === "IN_PROGRESS" &&
        hasQuestionsRendered &&
        Number.isFinite(Date.parse(r.deadline))
      ) {
        examDeadline = Date.parse(r.deadline);
        el("exam-deadline").textContent = `Kết thúc ${date(r.deadline)}`;
        updateExamClock();
      }
      if (
        ["SUBMITTED", "AUTO_SUBMITTED", "ABSENT", "DISQUALIFIED"].includes(
          r.status,
        )
      ) {
        document.querySelectorAll("dialog[open]").forEach((d) => d.close());
        renderAttempt(r);
      } else if (r.status === "WAITING") {
        el("load-attempt").disabled = false;
        el("student-exam-status").textContent =
          "Phòng thi đã mở — bấm vào bài để bắt đầu";
      }
      if (users.student === actor && studentRecordingActive)
        await refreshStudentIncidents();
    })
    .catch((e) => {
      if (users.student === actor)
        el("student-exam-status").textContent =
          "Không kết nối được máy chủ — câu trả lời chưa lưu cần kiểm tra lại";
    })
    .finally(() => {
      studentHeartbeatBusy = false;
    });
}
window.setInterval(pollStudentHeartbeat, 5000);
window.setInterval(() => {
  if (activeRole !== "admin" || pending > 0) return;
  if (selectedView === "monitor")
    void refreshRoom().catch((e) =>
      notice("Không lấy được trạng thái phòng: " + e.message, true),
    );
  else void refreshAdminStatus().catch(() => {});
  void refreshIncidentBadge().catch(() => {});
}, 10000);
window.setInterval(updateExamClock, 1000);
document.addEventListener("visibilitychange", () => {
  if (activeRole === "student" && users.student && studentRecordingActive)
    void api(
      "/student/heartbeat",
      "POST",
      { visibility: studentVisibility() },
      users.student.token,
    ).catch(() => {});
});

initializeUi();

for (const id of ["monitor-search", "monitor-sort"])
  el(id).addEventListener(id === "monitor-sort" ? "change" : "input", () => {
    if (latestMonitor) renderRoom(latestMonitor, "monitor-room");
  });
el("monitor-room").addEventListener("click", (e) => {
  const quick = e.target.closest("[data-quick-incident]");
  if (quick) {
    selectedView = "incident-actions";
    showView();
    renderIncidentStudentOptions();
    el("incident-form").elements.studentCode.value =
      quick.dataset.quickIncident;
    renderIncidentStudentInfo();
    return;
  }
  const b = e.target.closest("[data-monitor-student]");
  if (!b) return;
  const student = latestMonitor?.students.find(
    (s) => s.code === b.dataset.monitorStudent,
  );
  if (!student) return;
  selectedStudentCode = student.code;
  el("lan-student-detail-title").textContent =
    `${student.code} · ${student.name}`;
  el("lan-student-detail-body").innerHTML =
    `<div class="lan-detail-metrics"><p><strong>Trạng thái:</strong> ${html(formatStatus(student.status))}</p><p><strong>Phiên đăng nhập:</strong> ${student.loginStatus === "SIGNED_IN" ? "Đang đăng nhập" : "Không hoạt động"} ${student.loginAt ? date(student.loginAt) : ""}</p><p><strong>Kết nối:</strong> ${student.online ? "Đang kết nối" : "Mất / chưa kết nối"}</p><p><strong>Đã làm:</strong> ${student.answered}/${student.questionCount} câu</p><p><strong>Đã chuyển hiển thị:</strong> ${student.visibilityChanges} lần (bao gồm chuyển tab, ẩn cửa sổ hoặc mất focus khi trình duyệt báo được)</p><p><strong>Lần cuối:</strong> ${date(student.lastSeenAt)}</p><p><strong>Thời gian còn lại:</strong> ${countdown(student.secondsLeft)}</p></div>`;
  el("lan-student-release-reason").value = "";
  el("lan-student-release").disabled = student.loginStatus !== "SIGNED_IN";
  el("lan-student-detail").showModal();
});
el("lan-student-detail-close").onclick = () => el("lan-student-detail").close();
el("lan-student-release").onclick = () =>
  on(async () => {
    if (!selectedStudentCode) throw Error("Chưa chọn sinh viên");
    if (
      !(await lanConfirm(`Thu hồi phiên đăng nhập của ${selectedStudentCode}?`))
    )
      return;
    const result = await api(
      "/admin/release-student-login",
      "POST",
      {
        studentCode: selectedStudentCode,
        reason: el("lan-student-release-reason").value,
      },
      adminToken(),
    );
    notice(`Đã thu hồi phiên ${result.studentCode}`);
    el("lan-student-detail").close();
    await refreshRoom();
  });

// Focus events supplement visibilitychange: browsers do not expose which application received focus.
window.addEventListener("blur", () => {
  if (activeRole === "student" && studentRecordingActive && users.student)
    void api(
      "/student/heartbeat",
      "POST",
      { visibility: "blurred" },
      users.student.token,
    ).catch(() => {});
});
window.addEventListener("focus", () => {
  if (activeRole === "student" && studentRecordingActive && users.student)
    void api(
      "/student/heartbeat",
      "POST",
      { visibility: studentVisibility() },
      users.student.token,
    ).catch(() => {});
});

function renderIncidentStudentOptions() {
  el("incident-student-options").innerHTML = (latestMonitor?.students || [])
    .map((s) => `<option value="${html(s.code)}">${html(s.name)}</option>`)
    .join("");
  renderIncidentStudentInfo();
}
function renderIncidentStudentInfo() {
  const code = el("incident-form")
      .elements.studentCode.value.trim()
      .toUpperCase(),
    student = latestMonitor?.students?.find((s) => s.code === code);
  el("incident-student-info").textContent = student
    ? `${student.code} · ${student.name} · ${formatStatus(student.status)} · ${student.answered}/${student.questionCount} câu · Còn ${countdown(student.secondsLeft)}`
    : "";
}
el("incident-form").elements.studentCode.addEventListener(
  "input",
  renderIncidentStudentInfo,
);
el("incident-decision").onchange = () =>
  el("incident-extra-time").classList.toggle(
    "hidden",
    el("incident-decision").value !== "extend",
  );
async function restoreLanSession() {
  const prior = readLanSession();
  if (
    !prior?.token ||
    !Object.hasOwn(roleMeta, String(prior.role).toLowerCase())
  ) {
    el("role-gate").classList.remove("auth-restoring");
    return;
  }
  try {
    el("app-shell").classList.add("auth-checking");
    // Verify before rendering any role-specific workspace or starting polling.
    // Refresh without activating a role from sessionStorage.
    let candidate = prior;
    // A room hint is not authorization; the API checks the session's bundle.
    if (
      ["PROCTOR", "STUDENT"].includes(String(prior.role).toUpperCase()) &&
      prior.room?.code
    )
      apiRoomCode = prior.room.code;
    if (
      prior.refreshToken &&
      !(Date.parse(prior.expiresAt) > Date.now() + 60000)
    ) {
      const tokens = await api("/auth/refresh", "POST", {
        refreshToken: prior.refreshToken,
      });
      candidate = { ...prior, ...tokens };
    }
    const me = await api("/me", "GET", undefined, candidate.token);
    const verified = verifiedLanActor(candidate, me);
    const entryRole = {
      "system-admin": "ADMIN",
      chair: "CHAIR",
      "proctor-login": "PROCTOR",
      "student-login": "STUDENT",
    }[lanRoute()?.view];
    enterAuthenticatedRole(verified);
    // Keep the valid session (especially a student mid-exam). Do not discard
    // its token and strand its server-side login merely because of a URL.
    const entryMismatch = entryRole && entryRole !== verified.role;
    if (activeRole === "student") {
      await loadStudentEntry();
      await refreshStudentIncidents();
      void connectStudentSocket();
    } else if (activeRole === "admin") {
      await refreshAdminStatus();
      await refreshIncidentBadge();
      refreshLanView();
      void connectAdminSocket();
    } else {
      refreshLanView();
      await refreshIncidentBadge();
    }
    if (entryMismatch)
      notice(
        `Bạn đang đăng nhập với vai trò ${lanRoleBadge(verified.role)}. Đăng xuất để đổi vai trò.`,
      );
  } catch (e) {
    if ([401, 403].includes(e.status)) resetAuthentication();
    else {
      activeRole = null;
      el("active-role-badge").textContent = "";
      el("active-role-badge").classList.add("hidden");
      users = { student: null, admin: null };
      studentRecordingActive = false;
      adminSocket?.disconnect();
      studentSocket?.disconnect();
      el("app-shell").inert = true;
      el("app-shell").classList.add("is-locked");
      el("role-gate").classList.remove("hidden");
      el("room-auth-error").textContent =
        "Chưa khôi phục được phiên. Tải lại trang khi máy chủ kết nối. " +
        e.message;
      el("room-auth-error").classList.remove("hidden");
    }
  } finally {
    el("app-shell").classList.remove("auth-checking");
    el("role-gate").classList.remove("auth-restoring");
  }
}
function configureLanEntry() {
  if (activeRole) return;
  const route = lanRoute(),
    form = el("room-login"),
    entry = el("lan-entry");
  const lobby = el("entry-lobby"),
    roomRoles = el("entry-room-roles"),
    globalRoles = el("entry-global-roles");
  el("role-gate").classList.toggle("lan-lobby-mode", route?.view === "lobby");
  entry
    .querySelector('[data-entry-action="global"]')
    .classList.toggle("hidden", route?.view !== "lobby");
  const fixedRoles = {
    "proctor-login": ["PROCTOR", "Đăng nhập giảng viên"],
    "student-login": ["STUDENT", "Đăng nhập sinh viên"],
    "system-admin": ["ADMIN", "Đăng nhập Admin"],
    chair: ["CHAIR", "Đăng nhập Chủ tịch"],
  };
  const loginRole = fixedRoles[route?.view];
  entry.classList.add("hidden");
  form.classList.add("hidden");
  lobby.classList.add("hidden");
  roomRoles.classList.add("hidden");
  globalRoles.classList.add("hidden");

  if (!loginRole) {
    entry.classList.remove("hidden");
    if (route?.view === "room-login") {
      roomRoles.classList.remove("hidden");
      el("entry-room-title").textContent =
        `Phòng ${route.roomCode} · Chọn vai trò`;
      el("entry-room-summary").textContent =
        "Chọn vai trò được cấp cho bạn trong phòng thi này.";
    } else if (route?.view === "global-login") {
      globalRoles.classList.remove("hidden");
    } else {
      lobby.classList.remove("hidden");
      fetch("/api/public/rooms")
        .then((response) => {
          if (!response.ok) throw Error("Không tải được danh sách phòng");
          return response.json();
        })
        .then(({ rooms = [] }) => {
          mountLanRoomCards(el("public-room-list"), rooms);
        })
        .catch(() => {
          mountLanRoomCards(el("public-room-list"), [], true);
        });
    }
    return;
  }

  form.classList.remove("hidden");
  el("room-login-role").value = loginRole[0];
  el("room-auth-title").textContent = loginRole[1];
  const back = form.querySelector('[data-entry-action="back-login"]');
  back.textContent =
    route.view === "proctor-login" || route.view === "student-login"
      ? `← Quay lại chọn vai trò phòng ${route.roomCode}`
      : "← Quay lại chọn vai trò";
  if (route.roomCode) {
    apiRoomCode = route.roomCode;
  } else {
    apiRoomCode = "";
  }
}
el("lan-entry").addEventListener("click", (event) => {
  const button = event.target.closest("[data-entry-action]");
  if (!button) return;
  const route = lanRoute(),
    action = button.dataset.entryAction;
  let path = null;
  if (action === "global") path = "/login";
  if (action === "room") path = `/${encodeURIComponent(button.dataset.room)}`;
  if (action === "proctor" && route?.roomCode)
    path = `/${encodeURIComponent(route.roomCode)}/giamthi`;
  if (action === "student" && route?.roomCode)
    path = `/${encodeURIComponent(route.roomCode)}/sinhvien`;
  if (action === "admin") path = "/admin";
  if (action === "chair") path = "/chutich";
  // "Danh sách phòng" must always return to the public room lobby.
  // Returning to /:roomCode would render the same room-role picker again.
  if (action === "back-room" || action === "back-lobby") path = "/";
  if (path) {
    writePortalPath("thi", path);
    configureLanEntry();
  }
});
el("room-login")
  .querySelector('[data-entry-action="back-login"]')
  .addEventListener("click", () => {
    const route = lanRoute();
    const path =
      ["proctor-login", "student-login"].includes(route?.view) && route.roomCode
        ? `/${encodeURIComponent(route.roomCode)}`
        : "/login";
    writePortalPath("thi", path);
    configureLanEntry();
  });
window.addEventListener("popstate", configureLanEntry);
configureLanEntry();
void restoreLanSession();

}
