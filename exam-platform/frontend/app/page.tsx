"use client";
import { useEffect, useState } from "react";
import { request, messageOf } from "../lib/api";
export default function Home() {
  const [app, setApp] = useState(""),
    [error, setError] = useState("");
  useEffect(() => {
    let live = true;
    request<{ ok: boolean; app: string; database: string }>("/health")
      .then((r) => {
        if (
          !r.ok ||
          r.database !== "postgresql" ||
          !["khao-thi", "thi"].includes(r.app)
        )
          throw Error("Máy chủ không hợp lệ");
        if (live) setApp(r.app);
      })
      .catch((e) => {
        if (live) setError(messageOf(e));
      });
    return () => {
      live = false;
    };
  }, []);
  return (
    <main className="mx-auto max-w-3xl p-8">
      <section className="panel grid gap-4">
        <h1 className="text-2xl font-bold">Exam Platform</h1>
        <p>Giao diện Next.js ứng viên. Chỉ sử dụng để kiểm thử.</p>
        {error && <p role="alert">{error}</p>}
        {!app && !error && <p>Đang kiểm tra máy chủ…</p>}
        {app === "khao-thi" && (
          <a className="secondary" href="/next/office/">
            Khảo thí
          </a>
        )}
        {app === "thi" && (
          <>
            <a className="secondary" href="/next/lan/">
              Quản trị Thi LAN
            </a>
            <a className="secondary" href="/next/student/">
              Sinh viên
            </a>
          </>
        )}
        <a className="secondary" href="/">
          Giao diện hiện hành
        </a>
      </section>
    </main>
  );
}
