"use client";
import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { io } from "socket.io-client";
import { ApiError, messageOf } from "../../lib/api";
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
interface Question {
  id: string;
  stem: string;
  subjectName: string;
  outcomeCode: string;
  difficulty: number;
  choices: string[];
}
interface Result {
  correct: number;
  answered: number;
  total: number;
}
interface Entry {
  status: string;
  deadline?: string | null;
  startedAt?: string | null;
  plannedStart?: string | null;
  serverTime?: string;
  submittedAt?: string;
  result?: Result;
}
interface Attempt extends Entry {
  questions: Question[];
  answers: Record<string, number>;
  answerVersions: Record<string, number>;
  marked: string[];
}
interface Pending {
  questionId: string;
  choice: number;
  expectedVersion: number;
}
interface Incident {
  id: string;
  category: string;
  at: string;
  status: string;
}
const terminal = (s: string) =>
  ["SUBMITTED", "AUTO_SUBMITTED", "ABSENT", "DISQUALIFIED"].includes(s);
export default function Student() {
  const p = usePortal("thi", "STUDENT");
  const { client, session, locked, setError, setNotice } = p;
  const [entry, setEntry] = useState<Entry | null>(null),
    [attempt, setAttempt] = useState<Attempt | null>(null),
    [index, setIndex] = useState(0),
    [pending, setPending] = useState<Pending | null>(null),
    [clock, setClock] = useState(0),
    [incidents, setIncidents] = useState<Incident[]>([]),
    [connected, setConnected] = useState(true);
  const ended = useRef(false);
  const offset = useRef(0);
  const polling = useRef(false);
  const generation = useRef(0);
  const pendingRef = useRef<Pending | null>(null);
  const attemptRef = useRef<Attempt | null>(null);
  function updateAttempt(value: Attempt | null) {
    attemptRef.current = value;
    setAttempt(value);
  }
  function updatePending(value: Pending | null) {
    pendingRef.current = value;
    setPending(value);
  }
  function timing(value: Entry) {
    if (ended.current && !terminal(value.status)) return;
    if (terminal(value.status)) ended.current = true;
    if (value.serverTime) {
      offset.current = Date.parse(value.serverTime) - Date.now();
    }
    setEntry(value);
    if (terminal(value.status)) {
      updateAttempt(null);
      updatePending(null);
    }
  }
  async function loadAttempt() {
    const g = generation.current;
    const a = await client.call<Attempt>("/student/attempt");
    if (g !== generation.current || (ended.current && !terminal(a.status)))
      return;
    if (terminal(a.status)) ended.current = true;
    if (a.status === "IN_PROGRESS") {
      if (
        !Array.isArray(a.questions) ||
        a.questions.some(
          (q) => q.choices.length !== 4 || Object.hasOwn(q, "correctIndex"),
        )
      )
        throw Error("Đề thi không hợp lệ");
      updateAttempt(a);
      setIndex((i) => Math.min(i, a.questions.length - 1));
    } else updateAttempt(null);
    setEntry((old) => ({ ...old, ...a }));
    if (terminal(a.status)) updatePending(null);
  }
  async function poll(force = false) {
    if (!client.current || polling.current || (!force && locked.current))
      return;
    const g = generation.current;
    polling.current = true;
    try {
      const r = await client.call<Entry>("/student/heartbeat", "POST", {
        visibility:
          document.visibilityState === "hidden"
            ? "hidden"
            : document.hasFocus()
              ? "visible"
              : "blurred",
      });
      if (g !== generation.current) return;
      setConnected(true);
      timing(r);
    } catch (e) {
      if (g !== generation.current) return;
      setConnected(false);
      setError("Chưa nhận được xác nhận từ máy chủ. " + messageOf(e));
      if (e instanceof ApiError && [401, 403].includes(e.status)) {
        client.set(null);
        updateAttempt(null);
        updatePending(null);
      }
    } finally {
      polling.current = false;
    }
  }
  useEffect(() => {
    setClock(Date.now());
    const i = setInterval(() => setClock(Date.now()), 1000);
    return () => clearInterval(i);
  }, []);
  // A refresh rotates the token but must not re-enter the exam. Login identity/code is stable.
  useEffect(() => {
    if (!session?.code) {
      ended.current = false;
      generation.current++;
      setEntry(null);
      updateAttempt(null);
      updatePending(null);
      return;
    }
    const g = ++generation.current;
    let cancelled = false;
    void (async () => {
      try {
        const r = await client.call<Entry>("/student/entry");
        if (cancelled || g !== generation.current) return;
        timing(r);
        if (r.status === "IN_PROGRESS") await loadAttempt();
      } catch (e) {
        if (!cancelled) {
          setError(messageOf(e));
          if (e instanceof ApiError && [401, 403].includes(e.status))
            client.set(null);
        }
      }
    })();
    const i = setInterval(() => void poll(), 10000);
    const visibility = () => void poll();
    document.addEventListener("visibilitychange", visibility);
    window.addEventListener("online", visibility);
    return () => {
      cancelled = true;
      clearInterval(i);
      document.removeEventListener("visibilitychange", visibility);
      window.removeEventListener("online", visibility);
    };
  }, [session?.code, client]);
  useEffect(() => {
    if (!session?.token) return;
    const socket = io({
      auth: { token: session.token },
      transports: ["polling", "websocket"],
      reconnection: true,
    });
    socket.on("exam:changed", () => void poll());
    return () => {
      socket.disconnect();
    };
  }, [session?.token]);
  async function saveChoice(payload: Pending) {
    updatePending(payload);
    try {
      const r = await client.call<{ saved: boolean; version: number }>(
        "/student/answer",
        "POST",
        payload,
      );
      if (!r.saved) throw Error("Máy chủ chưa xác nhận lưu");
      const a = attemptRef.current;
      if (a)
        updateAttempt({
          ...a,
          answers: { ...a.answers, [payload.questionId]: payload.choice },
          answerVersions: {
            ...a.answerVersions,
            [payload.questionId]: r.version,
          },
        });
      updatePending(null);
      setConnected(true);
      setNotice("Đã lưu câu trả lời");
    } catch (e) {
      if (e instanceof ApiError && e.status === 409) {
        await loadAttempt();
        updatePending(null);
        throw Error(
          "Đáp án đã thay đổi. Bài đã tải lại; hãy kiểm tra và chọn lại.",
        );
      }
      throw Error(
        "Chưa xác nhận lưu. Gửi lại cùng lựa chọn hoặc tải lại dữ liệu máy chủ. " +
          messageOf(e),
      );
    }
  }
  async function go(i: number) {
    const a = attemptRef.current;
    if (!a || i < 0 || i >= a.questions.length) return;
    await client.call("/student/navigate", "POST", {
      questionId: a.questions[i].id,
    });
    setIndex(i);
  }
  async function report(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    await p.run(async () => {
      await client.call("/student/incidents", "POST", {
        category: f.get("category"),
        message: f.get("message"),
      });
      form.reset();
      setNotice("Đã gửi sự cố");
      setIncidents(
        (await client.call<{ incidents: Incident[] }>("/student/incidents"))
          .incidents,
      );
    });
  }
  const remaining =
    entry?.deadline && clock
      ? Math.max(
          0,
          Math.ceil(
            (Date.parse(entry.deadline) - clock - offset.current) / 1000,
          ),
        )
      : null;
  const q = attempt?.questions[index];
  const count = attempt ? Object.keys(attempt.answers).length : 0;
  const blocked = p.busy || !!pending || !connected || remaining === 0;
  return (
    <Shell
      title="Sinh viên dự thi"
      session={session}
      busy={p.busy || !!pending}
      onLogout={() =>
        void p.run(async () => {
          if (pendingRef.current)
            throw Error("Cần xác nhận lưu trước khi đăng xuất");
          if (window.confirm("Đăng xuất khỏi phòng thi?"))
            await client.logout();
        })
      }
    >
      <Feedback {...p} />
      {p.ready && !session && (
        <Login
          student
          busy={p.busy}
          onLogin={(code, pin) =>
            void p.run(async () => {
              await client.login("/auth", { code, pin });
            })
          }
        />
      )}
      {session && (
        <>
          <section className="panel flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold">
                {session.exam || "Thông tin ca thi"}
              </h2>
              <p className="text-sm">
                {session.code} · {session.name} · {session.room?.code || "—"}
              </p>
              <p className="text-sm">
                {entry ? statusLabel(entry.status) : "Đang tải trạng thái"}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-slate-500">Thời gian còn lại</p>
              <p
                className={`text-3xl font-bold tabular-nums ${remaining !== null && remaining <= 900 ? "text-red-700" : ""}`}
              >
                {remaining === null
                  ? "—"
                  : `${String(Math.floor(remaining / 60)).padStart(2, "0")}:${String(remaining % 60).padStart(2, "0")}`}
              </p>
              <p className="text-xs">{date(entry?.deadline)}</p>
            </div>
          </section>
          {remaining !== null && remaining > 0 && remaining <= 900 && (
            <div role="status" className="error">
              CÒN {Math.ceil(remaining / 60)} PHÚT LÀ HẾT GIỜ LÀM BÀI
            </div>
          )}
          {!connected && (
            <div className="error">
              Mất kết nối hoặc chưa nhận xác nhận. Không được coi lựa chọn chưa
              xác nhận là đã lưu.{" "}
              <button className="secondary" onClick={() => void poll(true)}>
                Kiểm tra kết nối
              </button>
            </div>
          )}
          {entry?.status === "WAITING" && (
            <section className="panel">
              <p>
                Thời gian tính từ lúc mở ca chung, không bắt đầu lại khi bạn vào
                muộn.
              </p>
              <button
                className="btn mt-3"
                disabled={p.busy}
                onClick={() =>
                  void p.run(async () => {
                    if (window.confirm("Xác nhận vào bài thi?")) {
                      await loadAttempt();
                      const first = attemptRef.current?.questions[0];
                      if (first) await go(0);
                    }
                  })
                }
              >
                Vào bài thi
              </button>
            </section>
          )}
          {entry && terminal(entry.status) && (
            <section className="panel grid gap-4">
              <h2 className="text-xl font-bold">{statusLabel(entry.status)}</h2>
              {entry.result && (
                <div className="grid gap-3 sm:grid-cols-3">
                  {[
                    ["Số câu đúng", entry.result.correct],
                    ["Đã trả lời", entry.result.answered],
                    ["Tổng số câu", entry.result.total],
                  ].map(([label, n]) => (
                    <div key={label} className="rounded-lg bg-slate-100 p-4">
                      <div className="text-sm">{label}</div>
                      <strong className="text-3xl">{n}</strong>
                    </div>
                  ))}
                </div>
              )}
              <p>Không được xem lại hoặc sửa bài đã kết thúc.</p>
            </section>
          )}
          {attempt && q && entry?.status === "IN_PROGRESS" && (
            <>
              <div className="grid gap-4 lg:grid-cols-[1fr_2fr]">
                <aside className="panel grid content-start gap-3">
                  <h2 className="font-bold">Danh sách câu hỏi</h2>
                  <p className="text-sm">
                    {count}/{attempt.questions.length} câu đã lưu
                  </p>
                  <div className="grid grid-cols-5 gap-2 sm:grid-cols-8 lg:grid-cols-5">
                    {attempt.questions.map((item, i) => (
                      <button
                        key={item.id}
                        type="button"
                        aria-label={`Đến câu ${i + 1}`}
                        aria-current={i === index ? "step" : undefined}
                        disabled={blocked}
                        onClick={() => void p.run(() => go(i))}
                        className={`rounded-lg border p-2 text-sm ${i === index ? "ring-2 ring-brand" : ""} ${Object.hasOwn(attempt.answers, item.id) ? "bg-brand text-white" : "bg-white"} ${attempt.marked.includes(item.id) ? "border-amber-500 border-2" : ""}`}
                      >
                        {i + 1}
                        {attempt.marked.includes(item.id) ? "★" : ""}
                      </button>
                    ))}
                  </div>
                  <button
                    className="btn"
                    disabled={blocked}
                    onClick={() =>
                      void p.run(async () => {
                        const a = attemptRef.current;
                        if (!a || pendingRef.current) return;
                        const n =
                          a.questions.length - Object.keys(a.answers).length;
                        if (
                          !window.confirm(
                            `Còn ${n} câu chưa trả lời. Xác nhận nộp bài?`,
                          )
                        )
                          return;
                        const result = await client.call<Entry>(
                          "/student/submit",
                          "POST",
                          {},
                        );
                        timing(result);
                      })
                    }
                  >
                    Nộp bài
                  </button>
                  <button
                    className="secondary"
                    disabled={p.busy}
                    onClick={() =>
                      void p.run(async () => {
                        const r = await client.call<Entry>("/student/entry");
                        timing(r);
                        if (r.status === "IN_PROGRESS") await loadAttempt();
                        updatePending(null);
                      })
                    }
                  >
                    Đọc lại dữ liệu máy chủ
                  </button>
                </aside>
                <section className="panel grid content-start gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm">
                      Câu {index + 1}/{attempt.questions.length} ·{" "}
                      {q.subjectName} · {q.outcomeCode}
                    </p>
                    <button
                      className="secondary"
                      disabled={blocked}
                      onClick={() =>
                        void p.run(async () => {
                          const r = await client.call<{ marked: string[] }>(
                            "/student/mark",
                            "POST",
                            {
                              questionId: q.id,
                              marked: !attempt.marked.includes(q.id),
                            },
                          );
                          const a = attemptRef.current;
                          if (a) updateAttempt({ ...a, marked: r.marked });
                        })
                      }
                    >
                      {attempt.marked.includes(q.id)
                        ? "★ Bỏ đánh dấu"
                        : "☆ Đánh dấu"}
                    </button>
                  </div>
                  <h2 className="whitespace-pre-wrap text-lg font-semibold">
                    {q.stem}
                  </h2>
                  <fieldset disabled={blocked} className="grid gap-3">
                    <legend className="sr-only">Chọn một đáp án</legend>
                    {q.choices.map((c, i) => (
                      <label
                        key={i}
                        className={`flex cursor-pointer items-start gap-3 rounded-lg border p-4 text-base ${attempt.answers[q.id] === i ? "border-brand bg-blue-50" : "border-slate-200"}`}
                      >
                        <input
                          type="radio"
                          name="choice"
                          checked={attempt.answers[q.id] === i}
                          onChange={() =>
                            void p.run(() =>
                              saveChoice({
                                questionId: q.id,
                                choice: i,
                                expectedVersion:
                                  attempt.answerVersions[q.id] ?? 0,
                              }),
                            )
                          }
                        />
                        <span className="whitespace-pre-wrap">
                          {"ABCD"[i]}. {c}
                        </span>
                      </label>
                    ))}
                  </fieldset>
                  {pending && (
                    <div className="error">
                      Câu trả lời đang chờ xác nhận.{" "}
                      <button
                        disabled={p.busy}
                        className="secondary"
                        onClick={() => void p.run(() => saveChoice(pending))}
                      >
                        Gửi lại
                      </button>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <button
                      className="secondary"
                      disabled={blocked || index === 0}
                      onClick={() => void p.run(() => go(index - 1))}
                    >
                      Câu trước
                    </button>
                    <button
                      className="secondary"
                      disabled={
                        blocked || index === attempt.questions.length - 1
                      }
                      onClick={() => void p.run(() => go(index + 1))}
                    >
                      Câu tiếp
                    </button>
                  </div>
                </section>
              </div>
              <section className="panel grid gap-3">
                <h2 className="font-bold">Báo sự cố</h2>
                <form className="grid gap-3" onSubmit={report}>
                  <Field label="Loại sự cố">
                    <select name="category">
                      <option>Kết nối</option>
                      <option>Thiết bị</option>
                      <option>Khác</option>
                    </select>
                  </Field>
                  <Field label="Nội dung">
                    <textarea
                      name="message"
                      minLength={8}
                      maxLength={1000}
                      required
                    />
                  </Field>
                  <button className="btn justify-self-start" disabled={blocked}>
                    Gửi sự cố
                  </button>
                </form>
                <button
                  className="secondary justify-self-start"
                  disabled={p.busy}
                  onClick={() =>
                    void p.run(async () =>
                      setIncidents(
                        (
                          await client.call<{ incidents: Incident[] }>(
                            "/student/incidents",
                          )
                        ).incidents,
                      ),
                    )
                  }
                >
                  Xem sự cố đã gửi
                </button>
                <Table
                  headers={["Loại", "Thời gian", "Trạng thái"]}
                  rows={incidents.map((i) => [
                    i.category,
                    date(i.at),
                    statusLabel(i.status),
                  ])}
                />
              </section>
            </>
          )}
        </>
      )}
    </Shell>
  );
}
