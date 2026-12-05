"use client";
import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import type { FormEvent } from "react";
import {
  downloadBase64,
  downloadJson,
  fileBase64,
  messageOf,
} from "../../lib/api";
import {
  date,
  Feedback,
  Field,
  Login,
  Shell,
  statusLabel,
  Table,
  usePortal,
} from "../../components/common";
interface RoomStatus {
  hasBundle: boolean;
  room?: { code: string; physicalCode: string };
  campaign?: { name: string; durationMinutes: number };
  startedAt?: string;
  finished?: boolean;
  exported?: boolean;
  acknowledged?: boolean;
  paper?: { title: string; questionCount: number };
}
interface Student {
  code: string;
  name: string;
  status: string;
  online: boolean;
  answered: number;
  questionCount: number;
  deadline: string;
  loginStatus: string;
  extensions: number;
  lastSeenAt: string;
}
interface Incident {
  id: string;
  category: string;
  message: string;
  status: string;
  studentCode: string;
  at: string;
  attachments?: { name: string; mime: string }[];
}
interface Audit {
  at: string;
  action: string;
  studentCode?: string;
  reason?: string;
}
export default function Lan() {
  const p = usePortal("thi", "ADMIN");
  const { client, session, locked } = p;
  const [status, setStatus] = useState<RoomStatus | null>(null),
    [students, setStudents] = useState<Student[]>([]),
    [incidents, setIncidents] = useState<Incident[]>([]),
    [audit, setAudit] = useState<Audit[]>([]),
    [preview, setPreview] = useState<{
      format: "json" | "xlsx";
      body: unknown;
      summary: unknown;
    } | null>(null),
    [view, setView] = useState("monitor");
  async function refresh() {
    const s = await client.call<RoomStatus>("/admin/status");
    setStatus(s);
    if (s.hasBundle) {
      setStudents(
        (await client.call<{ students: Student[] }>("/room")).students,
      );
      setIncidents(
        (await client.call<{ incidents: Incident[] }>("/admin/incidents"))
          .incidents,
      );
      setAudit((await client.call<{ events: Audit[] }>("/admin/audit")).events);
    } else {
      setStudents([]);
      setIncidents([]);
      setAudit([]);
    }
  }
  useEffect(() => {
    if (!session) return;
    let busy = false;
    let alive = true;
    let last = 0;
    async function poll() {
      if (!alive || busy || locked.current || Date.now() - last < 3000) return;
      last = Date.now();
      busy = true;
      try {
        await refresh();
      } catch (e) {
        if (alive) p.setError(messageOf(e));
      } finally {
        busy = false;
      }
    }
    void poll();
    const i = setInterval(() => void poll(), 15000);
    const socket = io({
      auth: { token: session.token },
      transports: ["polling", "websocket"],
    });
    socket.on("exam:changed", () => void poll());
    return () => {
      alive = false;
      clearInterval(i);
      socket.disconnect();
    };
  }, [session?.token]);
  const mutate = (path: string, body: unknown, confirm?: string) =>
    void p.run(async () => {
      if (confirm && !window.confirm(confirm)) return;
      await client.call(path, "POST", body);
      await refresh();
      p.setNotice("Đã thực hiện");
    });
  async function prepare(file: File) {
    if (!file.size || file.size > 45_000_000)
      throw Error("Tệp rỗng hoặc quá lớn");
    const format = file.name.toLowerCase().endsWith(".xlsx") ? "xlsx" : "json";
    const body =
      format === "xlsx"
        ? { base64: await fileBase64(file) }
        : JSON.parse(await file.text());
    const summary = await client.call(
      "/admin/package-preview" + (format === "xlsx" ? "-xlsx" : ""),
      "POST",
      body,
    );
    setPreview({ format, body, summary });
  }
  function extend(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const studentCode = String(f.get("studentCode") || "");
    mutate(
      studentCode ? "/admin/extend" : "/admin/extend-room",
      {
        ...(studentCode ? { studentCode } : {}),
        minutes: Number(f.get("minutes")),
        reason: f.get("reason"),
      },
      "Xác nhận cộng giờ?",
    );
  }
  function incident(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    void p.run(async () => {
      const category = String(f.get("category")),
        studentCode = String(f.get("studentCode") || "");
      if (
        category === "Đình chỉ" &&
        (!studentCode || !window.confirm(`Đình chỉ ${studentCode}?`))
      )
        return;
      const attachments = [];
      for (const file of f.getAll("attachment"))
        if (file instanceof File && file.size)
          attachments.push({
            name: file.name,
            mime: file.type,
            data: await fileBase64(file, 1_000_000),
          });
      await client.call("/admin/incident", "POST", {
        category,
        studentCode,
        message: f.get("message"),
        attachments,
        ...(category === "Đình chỉ"
          ? { confirm: `DISQUALIFY_${studentCode}` }
          : {}),
      });
      await refresh();
    });
  }
  const code = status?.room?.code || "";
  return (
    <Shell
      title="Quản trị Thi LAN"
      session={session}
      busy={p.busy}
      onLogout={() =>
        void p.run(async () => {
          await client.logout();
          setStatus(null);
          setStudents([]);
          setIncidents([]);
          setAudit([]);
          setPreview(null);
        })
      }
    >
      <Feedback {...p} />
      {p.ready && !session && (
        <Login
          busy={p.busy}
          onLogin={(code, pin) =>
            void p.run(async () => {
              await client.login("/auth", { code, pin });
              await refresh();
            })
          }
        />
      )}
      {session && (
        <>
          <nav className="flex flex-wrap gap-2">
            {[
              ["monitor", "Giám sát"],
              ["handoff", "Gói thi & bàn giao"],
              ["incidents", "Sự cố"],
              ["audit", "Nhật ký"],
            ].map(([k, label]) => (
              <button
                key={k}
                className={view === k ? "btn" : "secondary"}
                onClick={() => setView(k)}
              >
                {label}
              </button>
            ))}
            <button
              className="secondary"
              disabled={p.busy}
              onClick={() => void p.run(refresh)}
            >
              Làm mới
            </button>
          </nav>
          <section className="panel flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold">
                {status?.campaign?.name || "Chưa có gói thi"}
              </h2>
              <p>
                {code} {status?.paper?.title} ·{" "}
                {status?.campaign?.durationMinutes || "—"} phút
              </p>
              <p className="text-sm text-slate-500">
                Mở ca: {date(status?.startedAt)}
              </p>
            </div>
            <button
              className="btn"
              disabled={p.busy || !status?.hasBundle || !!status.startedAt}
              onClick={() => mutate("/room/start", {}, "Xác nhận mở ca thi?")}
            >
              Mở ca thi
            </button>
          </section>
          {view === "monitor" && (
            <>
              <div className="grid gap-3 sm:grid-cols-4">
                {[
                  ["Sinh viên", students.length],
                  [
                    "Đang làm",
                    students.filter((s) => s.status === "IN_PROGRESS").length,
                  ],
                  ["Kết nối", students.filter((s) => s.online).length],
                  [
                    "Đã nộp",
                    students.filter((s) =>
                      ["SUBMITTED", "AUTO_SUBMITTED"].includes(s.status),
                    ).length,
                  ],
                ].map(([label, n]) => (
                  <section key={label} className="panel">
                    <p className="text-sm">{label}</p>
                    <strong className="text-3xl">{n}</strong>
                  </section>
                ))}
              </div>
              <Table
                headers={[
                  "MSSV",
                  "Họ tên",
                  "Trạng thái",
                  "Kết nối",
                  "Tiến độ",
                  "Hạn thi",
                  "Thao tác",
                ]}
                rows={students.map((s) => [
                  s.code,
                  s.name,
                  statusLabel(s.status),
                  s.online ? "Online" : "Offline",
                  `${s.answered}/${s.questionCount}`,
                  date(s.deadline),
                  <button
                    key={s.code}
                    className="secondary"
                    disabled={p.busy}
                    onClick={() => {
                      const reason = window.prompt(
                        "Lý do thu hồi phiên (ít nhất 8 ký tự)",
                      );
                      if (reason)
                        mutate(
                          "/admin/release-student-login",
                          { studentCode: s.code, reason },
                          `Thu hồi phiên ${s.code}?`,
                        );
                    }}
                  >
                    Thu hồi phiên
                  </button>,
                ])}
              />
              <form
                className="panel grid gap-3 md:grid-cols-2"
                onSubmit={extend}
              >
                <h2 className="col-span-full font-bold">Cộng giờ thi</h2>
                <Field label="Sinh viên">
                  <select name="studentCode">
                    <option value="">Cả phòng</option>
                    {students.map((s) => (
                      <option key={s.code} value={s.code}>
                        {s.code} — {s.name}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Số phút">
                  <input
                    name="minutes"
                    type="number"
                    min="1"
                    max="60"
                    required
                  />
                </Field>
                <Field label="Lý do">
                  <input name="reason" required minLength={8} maxLength={400} />
                </Field>
                <button
                  className="btn self-end"
                  disabled={p.busy || !status?.startedAt}
                >
                  Cộng giờ
                </button>
              </form>
            </>
          )}
          {view === "handoff" && (
            <section className="panel grid gap-4">
              <h2 className="font-bold">Nhập gói thi</h2>
              <input
                type="file"
                accept=".json,.xlsx"
                disabled={p.busy || status?.hasBundle}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) void p.run(() => prepare(file));
                }}
              />
              {preview && (
                <>
                  <pre className="max-h-64 overflow-auto rounded bg-slate-100 p-3 text-xs">
                    {JSON.stringify(preview.summary, null, 2)}
                  </pre>
                  <button
                    className="btn"
                    disabled={p.busy}
                    onClick={() =>
                      void p.run(async () => {
                        if (!window.confirm("Xác nhận nhận gói?")) return;
                        await client.call(
                          "/admin/import" +
                            (preview.format === "xlsx" ? "-xlsx" : ""),
                          "POST",
                          preview.body,
                        );
                        setPreview(null);
                        await refresh();
                      })
                    }
                  >
                    Xác nhận nhập
                  </button>
                </>
              )}
              <h2 className="font-bold">Bàn giao kết quả</h2>
              <div className="flex flex-wrap gap-2">
                <button
                  className="secondary"
                  disabled={p.busy || !status?.finished}
                  onClick={() =>
                    void p.run(async () => {
                      const r = await client.call<{ base64: string }>(
                        "/admin/export-results-xlsx",
                        "POST",
                        {},
                      );
                      downloadBase64(r.base64, `ket-qua-${code}.xlsx`);
                      await refresh();
                    })
                  }
                >
                  Xuất Excel
                </button>
                <button
                  className="secondary"
                  disabled={p.busy || !status?.finished}
                  onClick={() =>
                    void p.run(async () => {
                      const r = await client.call<{ envelope: unknown }>(
                        "/admin/export-results",
                        "POST",
                        {},
                      );
                      downloadJson(r.envelope, `ket-qua-${code}.json`);
                      await refresh();
                    })
                  }
                >
                  Xuất JSON
                </button>
                <button
                  className="danger"
                  disabled={p.busy || !status?.startedAt || status?.finished}
                  onClick={() => {
                    const reason = window.prompt(
                      "Lý do dừng ca (ít nhất 8 ký tự)",
                    );
                    if (reason)
                      mutate(
                        "/admin/force-stop",
                        { reason, confirm: `STOP_${code}` },
                        `Dừng toàn bộ ca ${code}?`,
                      );
                  }}
                >
                  Dừng ca
                </button>
                <button
                  className="secondary"
                  disabled={p.busy || !status?.finished || !status.exported}
                  onClick={() =>
                    mutate(
                      "/admin/close",
                      {
                        confirm: `CLOSE_${code}`,
                        reason: "Đóng ca sau khi bàn giao",
                      },
                      `Đóng ca ${code}?`,
                    )
                  }
                >
                  Đóng ca
                </button>
              </div>
              <Field label="Nhận biên nhận từ Khảo thí">
                <input
                  type="file"
                  accept=".json,.xlsx"
                  disabled={p.busy || !status?.exported}
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file)
                      void p.run(async () => {
                        const x = file.name.endsWith(".xlsx");
                        await client.call(
                          "/admin/receipt" + (x ? "-xlsx" : ""),
                          "POST",
                          x
                            ? { base64: await fileBase64(file) }
                            : JSON.parse(await file.text()),
                        );
                        await refresh();
                      });
                  }}
                />
              </Field>
              <p className="text-sm">
                {status?.acknowledged
                  ? "Đã xác nhận biên nhận"
                  : "Chưa có biên nhận"}
              </p>
              <button
                className="danger justify-self-start"
                disabled={p.busy || !status?.hasBundle || !!status.startedAt}
                onClick={() => {
                  const reason = window.prompt(
                    "Lý do hủy gói (ít nhất 8 ký tự)",
                  );
                  if (reason)
                    mutate(
                      "/admin/cancel-package",
                      { reason, confirm: `CANCEL_${code}` },
                      `Hủy gói ${code}?`,
                    );
                }}
              >
                Hủy gói chưa thi
              </button>
            </section>
          )}
          {view === "incidents" && (
            <>
              <form
                className="panel grid gap-3 md:grid-cols-2"
                onSubmit={incident}
              >
                <h2 className="col-span-full font-bold">Ghi nhận sự cố</h2>
                <Field label="Loại">
                  <select name="category">
                    <option>Kết nối</option>
                    <option>Thiết bị</option>
                    <option>Vi phạm quy chế</option>
                    <option>Đình chỉ</option>
                    <option>Khác</option>
                  </select>
                </Field>
                <Field label="Sinh viên">
                  <select name="studentCode">
                    <option value="">Cả phòng</option>
                    {students.map((s) => (
                      <option key={s.code} value={s.code}>
                        {s.code}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Nội dung">
                  <textarea
                    name="message"
                    required
                    minLength={8}
                    maxLength={1200}
                  />
                </Field>
                <Field label="Minh chứng (tối đa 5 tệp)">
                  <input
                    name="attachment"
                    type="file"
                    multiple
                    accept=".png,.jpg,.jpeg,.pdf,.txt,.docx"
                  />
                </Field>
                <button
                  className="btn"
                  disabled={p.busy || !status?.hasBundle || status.exported}
                >
                  Ghi nhận
                </button>
              </form>
              <Table
                headers={["SV", "Loại", "Nội dung", "Trạng thái", "Thao tác"]}
                rows={incidents.map((i) => [
                  i.studentCode,
                  i.category,
                  i.message,
                  statusLabel(i.status),
                  <div key={i.id} className="flex gap-2">
                    {i.status === "NEW" && (
                      <button
                        className="secondary"
                        disabled={p.busy}
                        onClick={() =>
                          mutate("/incidents/status", {
                            incidentId: i.id,
                            status: "ACKNOWLEDGED",
                          })
                        }
                      >
                        Tiếp nhận
                      </button>
                    )}
                    {i.status === "ACKNOWLEDGED" && (
                      <button
                        className="secondary"
                        disabled={p.busy}
                        onClick={() => {
                          const resolution = window.prompt(
                            "Kết quả xử lý (ít nhất 8 ký tự)",
                          );
                          if (resolution)
                            mutate("/incidents/status", {
                              incidentId: i.id,
                              status: "RESOLVED",
                              resolution,
                            });
                        }}
                      >
                        Xử lý
                      </button>
                    )}
                  </div>,
                ])}
              />
            </>
          )}
          {view === "audit" && (
            <Table
              headers={["Thời điểm", "Thao tác", "MSSV", "Lý do"]}
              rows={audit.map((a) => [
                date(a.at),
                a.action,
                a.studentCode,
                a.reason,
              ])}
            />
          )}
        </>
      )}
    </Shell>
  );
}
