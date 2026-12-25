import type { IncomingMessage, ServerResponse } from "node:http";
export interface RuntimePort {
  dispatch(req: IncomingMessage, res: ServerResponse): Promise<void>;
  checkDatabase(): Promise<unknown>;
  hasBundle?(): boolean;
  tick?(): Promise<boolean | undefined>;
}
interface HttpResponse extends ServerResponse {
  status(code: number): HttpResponse;
  json(value: unknown): void;
}
export class ExamDispatchService {
  private tail: Promise<void> = Promise.resolve();
  private pending = 0;
  private closing = false;
  private maintenanceQueued = false;

  private readonly runtime: RuntimePort;
  private readonly appName: "khao-thi" | "thi";
  private readonly onMutation: (path?: string) => void;

  constructor(
    runtime: RuntimePort,
    appName: "khao-thi" | "thi",
    onMutation: (path?: string) => void,
  ) {
    this.runtime = runtime;
    this.appName = appName;
    this.onMutation = onMutation;
  }
  async health() {
    await this.runtime.checkDatabase();
    return {
      ok: true,
      app: this.appName,
      database: "postgresql",
      candidate: true,
      sourceRevision: "FINAL-QA-08",
      ...(this.runtime.hasBundle
        ? { hasBundle: this.runtime.hasBundle() }
        : {}),
      independent: true,
    };
  }
  private async enqueue(task: () => Promise<void>) {
    this.pending++;
    const previous = this.tail;
    let release!: () => void;
    this.tail = new Promise<void>((resolve) => {
      release = resolve;
    });
    try {
      await previous;
      await task();
    } finally {
      this.pending--;
      release();
    }
  }
  async route(req: IncomingMessage, res: HttpResponse) {
    if (
      !this.closing &&
      req.method === "GET" &&
      ((this.appName === "khao-thi"
        ? /^\/(?:dashboard|subjects?|questions|matrices|campaigns|papers|rooms|handoff|results|incidents|help)\/?(?:\?.*)?$/
        : /^\/(?:admin|monitor|incident-actions|incidents|timeline|results|student|exam)\/?(?:\?.*)?$/
      ).test(req.url ?? "") ||
        /^(?:\/|\/index\.html|\/app\.js|\/styles\.css|\/icons\.svg|\/favicon\.svg|\/ui\/(?:design-system\.css|tokens\.css|components\.css|components\.js|question-tree\.js|page-routes\.js|assets\/(?:uhs-emblem\.png|uhs-wordmark\.png|InterVariable\.woff2)))(?:\?.*)?$/.test(
          req.url ?? "",
        ))
    ) {
      await this.runtime.dispatch(req, res);
      return;
    }
    if (this.closing || this.pending >= 128) {
      res.status(503).json({ error: "Máy chủ đang bận, vui lòng thử lại" });
      return;
    }
    await this.enqueue(async () => {
      if (req.aborted || res.destroyed) return;
      await this.runtime.dispatch(req, res);
      const url = req.url ?? "";
      if (
        req.method !== "GET" &&
        req.method !== "HEAD" &&
        url.startsWith("/api/") &&
        !url.startsWith("/api/auth") &&
        res.statusCode >= 200 &&
        res.statusCode < 300
      )
        this.onMutation(url);
    });
  }
  async maintenance() {
    if (this.closing || this.maintenanceQueued || !this.runtime.tick) return;
    this.maintenanceQueued = true;
    try {
      await this.enqueue(async () => {
        if (await this.runtime.tick?.()) this.onMutation();
      });
    } finally {
      this.maintenanceQueued = false;
    }
  }
  async stop() {
    this.closing = true;
    await this.tail;
  }
}
