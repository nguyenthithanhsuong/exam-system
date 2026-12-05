export type Role = "ADMIN" | "STUDENT";
export interface Session {
  token: string;
  refreshToken: string;
  expiresAt: string;
  role?: Role;
  code?: string;
  name?: string;
  username?: string;
  exam?: string | null;
  room?: { code: string; physicalCode?: string } | null;
}
export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}
const isObject = (value: unknown): value is Record<string, unknown> =>
  !!value && typeof value === "object" && !Array.isArray(value);
const sessionValid = (value: unknown): value is Session =>
  isObject(value) &&
  typeof value.token === "string" &&
  typeof value.refreshToken === "string" &&
  typeof value.expiresAt === "string" &&
  Number.isFinite(Date.parse(value.expiresAt));
export const messageOf = (e: unknown) =>
  e instanceof Error ? e.message : String(e);
export async function request<T>(
  path: string,
  method = "GET",
  body?: unknown,
  token?: string,
): Promise<T> {
  if (!path.startsWith("/") || path.startsWith("//"))
    throw Error("Invalid API path");
  const response = await fetch("/api" + path, {
    method,
    cache: "no-store",
    credentials: "same-origin",
    headers: {
      ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(30000),
  });
  const data: unknown = await response.json().catch(() => null);
  if (!response.ok)
    throw new ApiError(
      isObject(data) && typeof data.error === "string"
        ? data.error
        : `HTTP ${response.status}`,
      response.status,
    );
  if (data === null) throw Error("Phản hồi không hợp lệ");
  return data as T;
}
export class ApiClient {
  private session: Session | null = null;
  private rotating: Promise<string> | null = null;
  private epoch = 0;
  constructor(
    private readonly key: string,
    private readonly role?: Role,
    private readonly changed?: (value: Session | null) => void,
  ) {}
  get current() {
    return this.session;
  }
  restore() {
    try {
      const stored: unknown = JSON.parse(
        sessionStorage.getItem(this.key) || "null",
      );
      if (sessionValid(stored) && (!this.role || stored.role === this.role)) {
        this.session = stored;
        this.changed?.(stored);
        return stored;
      }
    } catch {}
    return null;
  }
  set(value: Session | null) {
    if (
      !value ||
      !this.session ||
      value.code !== this.session.code ||
      value.username !== this.session.username ||
      value.role !== this.session.role
    )
      this.epoch++;
    this.session = value;
    try {
      if (value) sessionStorage.setItem(this.key, JSON.stringify(value));
      else sessionStorage.removeItem(this.key);
    } catch {}
    this.changed?.(value);
  }
  async login(path: string, body: unknown) {
    const r = await request<Session>(path, "POST", body);
    if (!sessionValid(r)) throw Error("Phản hồi đăng nhập không hợp lệ");
    if (this.role && r.role !== this.role) {
      await request("/auth/logout", "POST", {}, r.token).catch(() => {});
      throw Error("Tài khoản không đúng vai trò");
    }
    this.set(r);
    return r;
  }
  async access() {
    const prior = this.session;
    if (!prior) throw new ApiError("Chưa đăng nhập", 401);
    if (Date.parse(prior.expiresAt) > Date.now() + 60000) return prior.token;
    if (!this.rotating) {
      this.rotating = (async () => {
        try {
          const r = await request<Session>("/auth/refresh", "POST", {
            refreshToken: prior.refreshToken,
          });
          if (!sessionValid(r) || this.session !== prior)
            throw Error("Phiên đã thay đổi");
          const next = { ...prior, ...r };
          this.set(next);
          return next.token;
        } catch (e) {
          if (
            this.session === prior &&
            e instanceof ApiError &&
            [401, 403].includes(e.status)
          )
            this.set(null);
          throw e;
        }
      })().finally(() => {
        this.rotating = null;
      });
    }
    return this.rotating;
  }
  async call<T>(path: string, method = "GET", body?: unknown) {
    const epoch = this.epoch;
    const token = await this.access();
    if (epoch !== this.epoch) throw Error("Phiên đã thay đổi");
    const result = await request<T>(path, method, body, token);
    if (epoch !== this.epoch) throw Error("Phiên đã thay đổi");
    return result;
  }
  async download(
    path: string,
    filename: string,
    method = "GET",
    body?: unknown,
  ) {
    const token = await this.access();
    const r = await fetch("/api" + path, {
      method,
      cache: "no-store",
      headers: {
        Authorization: `Bearer ${token}`,
        ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: AbortSignal.timeout(30000),
    });
    if (!r.ok) {
      const e = await r.json().catch(() => null);
      throw new ApiError(e?.error || `HTTP ${r.status}`, r.status);
    }
    downloadBlob(await r.blob(), filename);
  }
  async logout() {
    const s = this.session;
    if (s) {
      await request("/auth/logout", "POST", {}, s.token);
    }
    this.set(null);
  }
}
export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export const downloadJson = (value: unknown, filename: string) =>
  downloadBlob(
    new Blob([JSON.stringify(value)], { type: "application/json" }),
    filename,
  );
export function downloadBase64(
  data: string,
  filename: string,
  mime = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
) {
  const raw = atob(data);
  downloadBlob(
    new Blob([Uint8Array.from(raw, (c) => c.charCodeAt(0))], { type: mime }),
    filename,
  );
}
export async function fileBase64(file: File, max = 6_000_000): Promise<string> {
  if (!file.size || file.size > max)
    throw Error(`Tệp phải có dữ liệu và không vượt ${max} byte`);
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () =>
      typeof r.result === "string"
        ? resolve(r.result.split(",")[1])
        : reject(Error("Không đọc được tệp"));
    r.onerror = () => reject(Error("Không đọc được tệp"));
    r.readAsDataURL(file);
  });
}
