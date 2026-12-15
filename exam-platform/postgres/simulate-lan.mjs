#!/usr/bin/env node
// TEST DATA ONLY. Mutates only an explicitly confirmed local LAN PostgreSQL room.
// Does not contact the network, email students, or overwrite completed submissions.
import { createHash, randomUUID } from "node:crypto";
import { connect } from "./client.mjs";
import { openMultiRoomStore } from "./multi-room-store.mjs";
const args = process.argv.slice(2);
const has = (x) => args.includes(x),
  option = (name) =>
    args.find((x) => x.startsWith(`--${name}=`))?.slice(name.length + 3);
const apply = has("--apply"),
  preview = has("--preview") || !apply,
  scenario = option("scenario") || "mixed";
if (
  !["mixed", "live", "full"].includes(scenario) ||
  (apply && has("--preview"))
)
  throw Error("Chế độ giả lập không hợp lệ");
if (has("--help")) {
  console.log(
    "Sử dụng: npm run simulate:lan:preview --\n          npm run simulate:lan:apply -- --confirm=SIMULATE_LAN_RESULTS\nPhòng: --room=M1 (bắt buộc nếu nhiều phòng đang thi)\nChế độ: --scenario=mixed (mặc định), --scenario=live (có SV đang mất kết nối), --scenario=full (nộp đủ)",
  );
  process.exit(0);
}
if (process.env.NODE_ENV === "production")
  throw Error("Không cho phép tạo kết quả giả lập ở NODE_ENV=production");
if (apply && option("confirm") !== "SIMULATE_LAN_RESULTS")
  throw Error(
    "Chạy thử bằng --preview trước, khi đồng ý dùng --apply --confirm=SIMULATE_LAN_RESULTS",
  );
if (option("data-dir"))
  throw Error("PostgreSQL simulator uses THI_DATABASE_URL, not --data-dir");
if (process.env.EXAM_PG_COMPAT !== "YES") {
  const u = new URL(process.env.THI_DATABASE_URL || "");
  if (
    !["postgres:", "postgresql:"].includes(u.protocol) ||
    !["127.0.0.1", "localhost"].includes(u.hostname) ||
    u.port !== "5546" ||
    !(
      u.pathname === "/exam_lan" ||
      (process.env.EXAM_PG_ISOLATED_TEST === "YES" &&
        /^\/exam_test_lan_[a-z0-9_]+$/.test(u.pathname))
    )
  )
    throw Error("Simulation requires local LAN demo PostgreSQL");
}
const db = await connect("thi");
const store = await openMultiRoomStore(db, undefined, { initialize: false });
try {
  const active = (await store.roomList()).filter(r => store.isConfiguredRoom(r.code) && r.active && r.started);
  const requestedRoom = option("room")?.trim().toUpperCase();
  if (!requestedRoom && active.length !== 1) throw Error("Chỉ định --room=M1 (mã phòng LAN) khi không có đúng một ca đang thi");
  const target = requestedRoom || active[0].code;
  if (!active.some(r => r.code === target)) throw Error("Phòng được chọn không có ca đang thi");
  await store.select(target);
  const s = store.state;
  if (!s.bundle || !s.startedAt)
    throw Error("Cần có một gói thi đã mở ca trước khi giả lập");
  if (s.exports.length || s.acknowledged)
    throw Error("Ca đã xuất kết quả hoặc bàn giao; không được chỉnh bài thi");
  const students = s.bundle.students || [],
    questions = s.bundle.paper.questions || [];
  if (!students.length || !questions.length)
    throw Error("Gói thi không có sinh viên/câu hỏi");
  const terminal = new Set([
    "SUBMITTED",
    "AUTO_SUBMITTED",
    "ABSENT",
    "DISQUALIFIED",
  ]);
  const eligible = students.filter(
    (x) => !terminal.has(s.attempts[x.code]?.status),
  );
  const kinds = [
    "FULL_CORRECT",
    "FULL_MIXED",
    "PARTIAL",
    "ABSENT",
    "DISQUALIFIED",
    "OFFLINE",
    "AUTO_SUBMITTED",
    "BLANK",
    "FULL_WRONG",
  ];
  const plan = eligible.map((student, index) => {
    const prior = s.attempts[student.code];
    let kind = scenario === "full" ? "FULL_MIXED" : kinds[index % kinds.length];
    if (scenario === "live" && index === 0) kind = "OFFLINE";
    if (
      kind === "ABSENT" &&
      (prior?.enteredAt ||
        prior?.status === "IN_PROGRESS" ||
        Object.keys(prior?.answers || {}).length)
    )
      kind = "PARTIAL";
    const deadline =
      Date.parse(s.startedAt) +
      (s.bundle.campaign.durationMinutes + (s.extensions[student.code] || 0)) *
        60_000;
    if (kind === "OFFLINE" && scenario === "live" && Date.now() >= deadline)
      kind = "AUTO_SUBMITTED";
    const status =
      kind === "ABSENT"
        ? "ABSENT"
        : kind === "DISQUALIFIED"
          ? "DISQUALIFIED"
          : kind === "OFFLINE" && scenario === "live"
            ? "IN_PROGRESS"
            : ["OFFLINE", "AUTO_SUBMITTED"].includes(kind)
              ? "AUTO_SUBMITTED"
              : "SUBMITTED";
    const count = ["ABSENT", "DISQUALIFIED", "BLANK"].includes(kind)
      ? 0
      : ["PARTIAL", "OFFLINE", "AUTO_SUBMITTED"].includes(kind)
        ? Math.max(1, Math.ceil(questions.length / 2))
        : questions.length;
    const answers = Object.fromEntries(
      questions.slice(0, count).map((q) => {
        const h = createHash("sha256")
          .update(`${s.bundle.bundleId}|${student.code}|${q.id}`)
          .digest();
        return [
          q.id,
          kind === "FULL_CORRECT" || (kind !== "FULL_WRONG" && h[0] % 10 < 7)
            ? q.correctIndex
            : (q.correctIndex + 1 + (h[1] % 3)) % 4,
        ];
      }),
    );
    return { student, kind, status, answers };
  });
  console.log(
    JSON.stringify(
      {
        mode: preview ? "PREVIEW" : "APPLIED",
        scenario,
        campaign: s.bundle.campaign.code,
        room: s.bundle.room.code,
        studentsTotal: students.length,
        existingFinished: students.length - eligible.length,
        planned: plan.map(({ student, kind, status, answers }) => ({
          studentCode: student.code,
          scenario: kind,
          status,
          answers: Object.keys(answers).length,
        })),
      },
      null,
      2,
    ),
  );
  if (preview) process.exitCode = 0;
  else {
    const at = new Date().toISOString(),
      offlineAt = new Date(Date.now() - 120000).toISOString(),
      by = "SIMULATION";
    function incident(
      code,
      category,
      message,
      status,
      resolution = null,
      withFile = false,
    ) {
      const id = randomUUID();
      message = "[GIẢ LẬP] " + message;
      const history = [{ at, by, status: "NEW" }];
      if (status !== "NEW") history.push({ at, by, status: "ACKNOWLEDGED" });
      if (status === "RESOLVED")
        history.push({ at, by, status: "RESOLVED", note: resolution });
      const attachments = withFile
        ? [
            {
              name: "bien-ban-gia-lap.txt",
              mime: "text/plain",
              data: Buffer.from(message + "\n" + (resolution || "")).toString(
                "base64",
              ),
            },
          ]
        : [];
      s.incidents.push({
        id,
        at,
        updatedAt: at,
        studentCode: code,
        category,
        message,
        reportedBy: by,
        reporterRole: "ADMIN",
        status,
        handledBy: status === "NEW" ? null : by,
        resolution,
        history,
        attachments,
      });
      s.audit.push({
        at,
        action: "INCIDENT_REPORTED",
        incidentId: id,
        studentCode: code,
        by,
      });
      if (status !== "NEW")
        s.audit.push({
          at,
          action: "INCIDENT_STATUS_CHANGED",
          incidentId: id,
          status,
          by,
        });
    }
    for (const { student, kind, status, answers } of plan) {
      const code = student.code,
        prior = s.attempts[code] || {};
      s.attempts[code] = {
        ...prior,
        status,
        answers,
        marked: [],
        enteredAt: status === "ABSENT" ? null : prior.enteredAt || s.startedAt,
        submittedAt: status === "IN_PROGRESS" ? null : at,
      };
      delete s.studentLogins?.[code];
      s.presence ||= {};
      if (kind === "ABSENT") delete s.presence[code];
      else
        s.presence[code] = {
          lastSeenAt: kind === "OFFLINE" ? offlineAt : at,
          firstSeenAt:
            kind === "OFFLINE"
              ? new Date(
                  Math.min(
                    Date.parse(prior.enteredAt || s.startedAt),
                    Date.parse(offlineAt),
                  ),
                ).toISOString()
              : prior.enteredAt || s.startedAt,
          visibility: kind === "OFFLINE" ? "hidden" : "visible",
          visibilityChanges: kind === "OFFLINE" ? 2 : 0,
        };
      if (kind === "OFFLINE") {
        incident(
          code,
          "Kết nối",
          "Mất kết nối máy thi",
          status === "IN_PROGRESS" ? "ACKNOWLEDGED" : "RESOLVED",
          status === "IN_PROGRESS"
            ? "Đang kiểm tra mạng"
            : "Đã ghi nhận mất kết nối và kết thúc bài giả lập",
          true,
        );
        s.audit.push({
          at,
          action: "TEST_SIMULATED_CONNECTION_LOST",
          studentCode: code,
          by,
        });
      } else if (kind === "DISQUALIFIED")
        incident(
          code,
          "Vi phạm quy chế",
          "Đình chỉ thi",
          "RESOLVED",
          "Biên bản đình chỉ giả lập; không chấm bài",
          true,
        );
      else if (kind === "PARTIAL")
        incident(
          code,
          "Thiết bị",
          "Bàn phím phản hồi chậm",
          "RESOLVED",
          "Đã đổi bàn phím",
          true,
        );
      else if (kind === "AUTO_SUBMITTED")
        incident(
          code,
          "Thời gian",
          "Bài làm hết thời gian",
          "ACKNOWLEDGED",
          "Đã tiếp nhận",
        );
      else if (kind === "BLANK")
        incident(code, "Khác", "Sinh viên báo giao diện cần kiểm tra", "NEW");
      s.audit.push({
        at,
        action:
          status === "DISQUALIFIED"
            ? "TEST_SIMULATED_STUDENT_DISQUALIFIED"
            : status === "ABSENT"
              ? "TEST_SIMULATED_STUDENT_ABSENT"
              : status === "IN_PROGRESS"
                ? "TEST_SIMULATED_STUDENT_IN_PROGRESS"
                : "TEST_SIMULATED_STUDENT_SUBMITTED",
        studentCode: code,
        status,
        scenario: kind,
        questionCount: Object.keys(answers).length,
        source: "postgres/simulate-lan.mjs",
      });
    }
    store.state = s;
    await store.save();
    console.log(
      `Đã ghi ${plan.length} tình huống giả lập. Không thay đổi bài đã hoàn tất.`,
    );
  }
} finally {
  await store.close();
}
