"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { ApiClient, ApiError, messageOf, request } from "../lib/api";
import type { Session, Role } from "../lib/api";
export const date = (s?: string | null) =>
  s
    ? new Date(s).toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" })
    : "—";
export const statusLabel = (s: string) =>
  (
    ({
      NOT_STARTED: "Chưa mở ca",
      WAITING: "Chờ vào bài",
      IN_PROGRESS: "Đang làm bài",
      SUBMITTED: "Đã nộp bài",
      AUTO_SUBMITTED: "Tự động thu bài",
      ABSENT: "Vắng",
      DISQUALIFIED: "Đình chỉ",
      DRAFT: "Bản nháp",
      LOCKED: "Đã khóa",
      NEW: "Mới",
      ACKNOWLEDGED: "Đã tiếp nhận",
      RESOLVED: "Đã xử lý",
    }) as Record<string, string>
  )[s] || s;
export function usePortal(name: "khao-thi" | "thi", role?: Role) {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const locked = useRef(false);
  const client = useMemo(
    () =>
      new ApiClient(`exam-next-${name}-${role || "office"}`, role, setSession),
    [name, role],
  );
  useEffect(() => {
    let live = true;
    request<{ app: string; database: string; ok: boolean }>("/health")
      .then((r) => {
        if (!live) return;
        if (!r.ok || r.app !== name || r.database !== "postgresql")
          throw Error("Không đúng máy chủ của giao diện này");
        client.restore();
        setReady(true);
      })
      .catch((e) => {
        if (live) setError(messageOf(e));
      });
    return () => {
      live = false;
    };
  }, [client, name]);
  async function run(fn: () => Promise<void>) {
    if (locked.current) return;
    locked.current = true;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      await fn();
    } catch (e) {
      setError(messageOf(e));
      if (e instanceof ApiError && e.status === 401) client.set(null);
    } finally {
      locked.current = false;
      setBusy(false);
    }
  }
  return {
    session,
    ready,
    error,
    setError,
    busy,
    notice,
    setNotice,
    client,
    run,
    locked,
  };
}
export function Shell({
  title,
  children,
  session,
  onLogout,
  busy = false,
}: {
  title: string;
  children: ReactNode;
  session?: Session | null;
  onLogout?: () => void;
  busy?: boolean;
}) {
  return (
    <>
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-5 py-4">
          <div className="flex items-center gap-3">
            <img
              src="/ui/assets/uhs-emblem.png"
              alt="UHS"
              className="h-12 w-12 object-contain"
            />
            <div>
              <div className="text-xs font-semibold uppercase text-brand-green">
                Hệ thống thi trên máy tính
              </div>
              <h1 className="text-xl font-bold">{title}</h1>
            </div>
          </div>
          <div className="flex items-center gap-3 text-sm">
            {session && (
              <span>{session.name || session.username || session.code}</span>
            )}
            {onLogout && session && (
              <button className="secondary" disabled={busy} onClick={onLogout}>
                Đăng xuất
              </button>
            )}
            <a className="secondary" href="/">
              Giao diện hiện hành
            </a>
          </div>
        </div>
      </header>
      <main className="mx-auto grid max-w-[1440px] gap-4 p-4 md:p-6">
        <p className="rounded-md bg-amber-50 px-3 py-2 text-xs text-amber-900">
          Giao diện Next.js ứng viên — chỉ dùng kiểm thử cho đến khi nghiệm thu
          đầy đủ.
        </p>
        {children}
      </main>
    </>
  );
}
export function Feedback({
  error,
  notice,
  busy,
}: {
  error?: string;
  notice?: string;
  busy?: boolean;
}) {
  return (
    <>
      {busy && (
        <div role="status" className="text-sm text-slate-600">
          Đang xử lý…
        </div>
      )}
      {error && (
        <div role="alert" className="error">
          {error}
        </div>
      )}
      {notice && (
        <div role="status" className="notice">
          {notice}
        </div>
      )}
    </>
  );
}
export function Login({
  office = false,
  student = false,
  busy,
  onLogin,
}: {
  office?: boolean;
  student?: boolean;
  busy: boolean;
  onLogin: (code: string, password: string) => void;
}) {
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const password = String(f.get("password") || "");
    form.reset();
    onLogin(
      office || student ? String(f.get("code") || "") : "ADMIN",
      password,
    );
  }
  return (
    <form
      onSubmit={submit}
      className="panel mx-auto grid w-full max-w-md gap-4"
    >
      <h2 className="text-lg font-bold">
        {student
          ? "Đăng nhập dự thi"
          : office
            ? "Đăng nhập Khảo thí"
            : "Đăng nhập quản trị LAN"}
      </h2>
      {(office || student) && (
        <label className="field">
          {student ? "Mã sinh viên" : "Tên đăng nhập"}
          <input
            name="code"
            required
            maxLength={student ? 50 : 100}
            autoComplete="username"
          />
        </label>
      )}
      <label className="field">
        {office ? "Mật khẩu" : "PIN"}
        <input
          name="password"
          type="password"
          required
          maxLength={office ? 256 : 200}
          autoComplete="current-password"
        />
      </label>
      <button className="btn" disabled={busy}>
        Đăng nhập
      </button>
    </form>
  );
}
export function Table({
  headers,
  rows,
}: {
  headers: string[];
  rows: ReactNode[][];
}) {
  return (
    <div className="table-wrap">
      <table className="w-full text-sm">
        <thead>
          <tr>
            {headers.map((h, i) => (
              <th key={i}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length ? (
            rows.map((row, i) => (
              <tr key={i} className="hover:bg-slate-50">
                {row.map((c, j) => (
                  <td key={j}>{c}</td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={headers.length}
                className="text-center text-slate-500"
              >
                Chưa có dữ liệu
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
export const Field = ({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) => (
  <label className="field">
    {label}
    {children}
  </label>
);
