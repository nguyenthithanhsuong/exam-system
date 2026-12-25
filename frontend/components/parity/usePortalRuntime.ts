"use client";

import { useEffect } from "react";

type Portal = "khao-thi" | "thi";
type Initializer = () => void;
const loadController: Record<Portal, () => Promise<Initializer>> = {
  "khao-thi": () => import("../../runtime/office-controller.js").then(m => m.initializeOfficeController),
  thi: () => import("../../runtime/lan-controller.js").then(m => m.initializeLanController),
};
const marker = "examWorkflowPortal";

export function usePortalRuntime(app: Portal) {
  useEffect(() => {
    if (document.documentElement.dataset[marker]) {
      // Controller still owns mutable DOM and timers: never run it twice.
      if (process.env.NODE_ENV === "development") location.reload();
      return;
    }
    let disposed = false;
    document.documentElement.dataset[marker] = app;
    void loadController[app]().then(initialize => {
      if (!disposed) initialize();
    }).catch((cause: unknown) => {
      if (disposed) return;
      console.error("Exam portal initialization failed", app, cause);
      // Do not let a partially initialized office controller accept credentials.
      if (app === "khao-thi") {
        const connect = document.getElementById("connect") as HTMLButtonElement | null;
        if (connect) connect.disabled = true;
      }
      const gate = document.getElementById(app === "khao-thi" ? "auth-gate" : "role-gate");
      gate?.classList.remove("auth-restoring");
      const error = document.getElementById(app === "khao-thi" ? "auth-error" : "room-auth-error");
      if (error) {
        error.textContent = "Không thể tải chức năng hệ thống. Hãy tải lại trang.";
        error.classList.remove("hidden");
      }
    });
    let timer: ReturnType<typeof setInterval> | undefined;
    if (process.env.NODE_ENV === "development") {
      let previousRevision: string | undefined;
      async function checkRevision() {
        try {
          const res = await fetch("/__exam_live_revision", { cache: "no-store" });
          if (!res.ok || disposed) return;
          const next = await res.text();
          if (disposed) return;
          if (previousRevision !== undefined && previousRevision !== next) location.reload();
          previousRevision = next;
        } catch { /* Local server may be restarting. */ }
      }
      void checkRevision();
      timer = setInterval(checkRevision, 1500);
    }
    return () => { disposed = true; if (timer) clearInterval(timer); };
  }, [app]);
}
