"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { FormEvent } from "react";
import type { ScreenModel } from "../ExamApp";
import {
  accountRoles,
  filterAndSortAccounts,
  type AccountRow,
  type AccountSortKey,
} from "../account-list-utils";

type Account = AccountRow & { id: string; status: string };
type Editor = { id: string; mode: "PROFILE" | "ROLES" } | null;
type NewAccount = {
  email: string; fullName: string; role: string; phone: string;
  studentCode: string; className: string;
};

const roles = [
  { code: "SV", name: "Sinh viên" },
  { code: "GT", name: "Giám thị" },
  { code: "GV", name: "Giảng viên" },
  { code: "KT", name: "Khảo thí" },
  { code: "ADM", name: "Admin" },
] as const;
// Legacy role labels remain visible on existing accounts for auditing; Admin can no longer grant them.
const legacyRoleLabels: Record<string, string> = {
  QLD: "Vai trò cũ (QLD)",
  TK: "Vai trò cũ (TK)",
};
const roleLabel = (code: string) => roles.find(role => role.code === code)?.name ?? legacyRoleLabels[code] ?? code;
const blankAccount = (role = "SV"): NewAccount => ({
  email: "", fullName: "", role, phone: "", studentCode: "", className: "DEMO01",
});
const card = "rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5";
const field = "w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus-visible:border-blue-500 focus-visible:ring-2 focus-visible:ring-blue-100";
const primary = "rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 disabled:cursor-not-allowed disabled:opacity-50";
const secondary = "rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:border-blue-300 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-200 disabled:cursor-not-allowed disabled:opacity-50";
const tab = (active: boolean) => `shrink-0 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 ${active ? "bg-blue-700 text-white" : "text-slate-600 hover:bg-slate-100"}`;
const message = (e: unknown) => e instanceof Error ? e.message : String(e);

export function AdminAccounts({ model }: { model: ScreenModel }) {
  const { api } = model;
  const createMenu = useRef<HTMLDetailsElement>(null);
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [loading, setLoading] = useState(true);
  const [working, setWorking] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [showCreate, setShowCreate] = useState(false);
  const [newAccount, setNewAccount] = useState<NewAccount>(blankAccount);
  const [status, setStatus] = useState("ALL");
  const [role, setRole] = useState("ALL");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<AccountSortKey>("NAME_ASC");
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(0);
  const [editor, setEditor] = useState<Editor>(null);
  const [profile, setProfile] = useState({ email: "", fullName: "", phone: "" });
  const [draftRoles, setDraftRoles] = useState<string[]>([]);

  const load = useCallback(async () => {
    const rows: Account[] = await api("/accounts");
    if (!Array.isArray(rows)) throw Error("Dữ liệu tài khoản không hợp lệ.");
    setAccounts(rows);
  }, [api]);

  useEffect(() => {
    let active = true;
    void api("/accounts")
      .then((rows: Account[]) => {
        if (!active) return;
        if (!Array.isArray(rows)) throw Error("Dữ liệu tài khoản không hợp lệ.");
        setAccounts(rows);
      })
      .catch((e: unknown) => { if (active) setError(message(e)); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [api]);

  const totals = useMemo(() => ({
    all: accounts.length,
    active: accounts.filter(a => a.status === "ACTIVE").length,
    locked: accounts.filter(a => a.status === "LOCKED").length,
  }), [accounts]);
  const matched = useMemo(() => filterAndSortAccounts(accounts, {
    query, roles: role === "ALL" ? [] : [role], roleMatch: "ANY", status, sort,
  }), [accounts, query, role, sort, status]);
  const totalPages = Math.max(1, Math.ceil(matched.length / pageSize));
  const currentPage = Math.min(page, totalPages - 1);
  const visible = matched.slice(currentPage * pageSize, (currentPage + 1) * pageSize);
  const first = matched.length ? currentPage * pageSize + 1 : 0;
  const last = Math.min((currentPage + 1) * pageSize, matched.length);
  const resetPage = () => setPage(0);

  const run = async (action: () => Promise<unknown>, success: string, after?: () => void) => {
    setWorking(true); setError(""); setNotice("");
    try {
      await action();
      await load();
      setNotice(success);
      after?.();
    } catch (e) { setError(message(e)); }
    finally { setWorking(false); }
  };

  const chooseCreateRole = (code: string) => {
    setNewAccount(blankAccount(code));
    setShowCreate(true);
    setError("");
    createMenu.current?.removeAttribute("open");
  };
  const create = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (working || !newAccount.email.trim() || !newAccount.fullName.trim()) return;
    void run(
      () => api("/accounts/demo", "POST", newAccount),
      `Đã tạo tài khoản ${newAccount.email.trim().toLowerCase()}.`,
      () => { setShowCreate(false); setNewAccount(blankAccount()); },
    );
  };
  const openEditor = (account: Account, mode: "PROFILE" | "ROLES") => {
    if (editor?.id === account.id && editor.mode === mode) { setEditor(null); return; }
    setEditor({ id: account.id, mode });
    setProfile({ email: account.email || "", fullName: account.full_name || "", phone: account.phone || "" });
    setDraftRoles(accountRoles(account));
    setError("");
  };
  const updateProfile = (event: FormEvent<HTMLFormElement>, account: Account) => {
    event.preventDefault();
    if (working) return;
    void run(() => api(`/accounts/${account.id}`, "PATCH", profile), "Đã cập nhật thông tin tài khoản.", () => setEditor(null));
  };
  const rolesChanged = (account: Account) => draftRoles.slice().sort().join("|") !== accountRoles(account).slice().sort().join("|");
  const saveRoles = (account: Account) => {
    if (working || !draftRoles.length || !rolesChanged(account)) return;
    void run(() => api(`/accounts/${account.id}/roles`, "PATCH", { roles: draftRoles }), "Đã lưu phân quyền và ghi nhật ký.", () => setEditor(null));
  };
  const toggleStatus = (account: Account) => {
    const locked = account.status === "LOCKED";
    if (!locked && !window.confirm(`Khóa tài khoản ${account.email || account.username}? Lịch sử thi vẫn được giữ.`)) return;
    void run(() => locked
      ? api(`/accounts/${account.id}/enable`, "POST")
      : api(`/accounts/${account.id}`, "DELETE"),
      locked ? "Đã mở khóa tài khoản." : "Đã khóa tài khoản; lịch sử thi vẫn được giữ.",
      () => setEditor(null));
  };
  const clearFilters = () => { setStatus("ALL"); setRole("ALL"); setQuery(""); setSort("NAME_ASC"); resetPage(); };

  return <main className="space-y-4">
    <section className={`${card} flex flex-wrap items-center justify-between gap-3`}>
      <div>
        <h2 className="text-xl font-bold text-slate-900">Quản lý tài khoản</h2>
        <p className="mt-1 text-sm text-slate-500">Tài khoản và phân quyền truy cập</p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" className={secondary} disabled={loading || working}
          onClick={() => { setLoading(true); setError(""); void load().catch(e => setError(message(e))).finally(() => setLoading(false)); }}>
          Làm mới
        </button>
        <details ref={createMenu} className="relative">
          <summary className={`${primary} flex cursor-pointer list-none items-center gap-2 marker:hidden [&::-webkit-details-marker]:hidden`}>
            <span aria-hidden="true">+</span> Tạo tài khoản <span aria-hidden="true">⌄</span>
          </summary>
          <div className="absolute right-0 z-30 mt-2 max-h-80 w-56 overflow-y-auto rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl">
            <p className="px-3 py-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Chọn vai trò</p>
            {roles.map(item => <button key={item.code} type="button"
              className="block w-full rounded-lg px-3 py-2 text-left text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
              onClick={() => chooseCreateRole(item.code)}>{item.name} <span className="text-xs text-slate-400">({item.code})</span></button>)}
          </div>
        </details>
      </div>
    </section>

    {showCreate && <section className={card} aria-label="Tạo tài khoản demo">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="font-bold text-slate-900">Tạo tài khoản · {roleLabel(newAccount.role)}</h3>
        <button type="button" className={secondary} onClick={() => setShowCreate(false)}>Đóng</button>
      </div>
      <form onSubmit={create} className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <label className="space-y-1 text-sm font-medium text-slate-700">Email *
            <input className={field} type="email" required maxLength={254} autoComplete="off" placeholder="example@test.local"
              value={newAccount.email} onChange={e => setNewAccount(x => ({ ...x, email: e.target.value }))}/>
          </label>
          <label className="space-y-1 text-sm font-medium text-slate-700">Họ và tên *
            <input className={field} required minLength={2} maxLength={160} value={newAccount.fullName}
              onChange={e => setNewAccount(x => ({ ...x, fullName: e.target.value }))}/>
          </label>
          <label className="space-y-1 text-sm font-medium text-slate-700">Vai trò
            <select className={field} value={newAccount.role} onChange={e => setNewAccount(x => ({ ...x, role: e.target.value }))}>
              {roles.map(item => <option key={item.code} value={item.code}>{item.name}</option>)}
            </select>
          </label>
          <label className="space-y-1 text-sm font-medium text-slate-700">Số điện thoại
            <input className={field} type="tel" value={newAccount.phone}
              onChange={e => setNewAccount(x => ({ ...x, phone: e.target.value }))}/>
          </label>
          {newAccount.role === "SV" && <>
            <label className="space-y-1 text-sm font-medium text-slate-700">MSSV (tùy chọn)
              <input className={field} placeholder="Tự tạo nếu để trống" value={newAccount.studentCode}
                onChange={e => setNewAccount(x => ({ ...x, studentCode: e.target.value }))}/>
            </label>
            <label className="space-y-1 text-sm font-medium text-slate-700">Lớp
              <input className={field} value={newAccount.className}
                onChange={e => setNewAccount(x => ({ ...x, className: e.target.value }))}/>
            </label>
          </>}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-amber-700">Chỉ dùng trên môi trường dev/test. Mật khẩu demo mặc định: <b>password</b>.</p>
          <button type="submit" className={primary} disabled={working}>{working ? "Đang tạo..." : "Tạo tài khoản"}</button>
        </div>
      </form>
    </section>}

    {error && <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">{error}</p>}
    {notice && <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">{notice}</p>}

    <section className={card}>
      <div className="mb-4 grid gap-3 sm:grid-cols-3">
        {[["Tổng tài khoản", totals.all], ["Đang hoạt động", totals.active], ["Đã khóa", totals.locked]].map(([label, value]) =>
          <div key={String(label)} className="rounded-xl border border-slate-100 bg-slate-50 px-4 py-3">
            <p className="text-xs text-slate-500">{label}</p>
            <strong className="mt-1 block text-2xl tabular-nums text-slate-900">{loading ? "…" : value}</strong>
          </div>)}
      </div>

      <div aria-label="Lọc theo trạng thái" className="mb-3 flex gap-1 overflow-x-auto border-b border-slate-200 pb-2">
        {[["ALL", "Tất cả", totals.all], ["ACTIVE", "Đang hoạt động", totals.active], ["LOCKED", "Đã khóa", totals.locked]]
          .map(([code, label, count]) => <button key={String(code)} type="button" className={tab(status === code)} aria-pressed={status === code}
            onClick={() => { setStatus(String(code)); resetPage(); }}>{label} ({count})</button>)}
      </div>
      <div aria-label="Lọc theo vai trò" className="mb-4 flex gap-1 overflow-x-auto pb-1">
        {[{ code: "ALL", name: "Mọi vai trò" }, ...roles].map(item => <button key={item.code} type="button"
          className={tab(role === item.code)} aria-pressed={role === item.code}
          onClick={() => { setRole(item.code); resetPage(); }}>{item.name}</button>)}
      </div>
      <div className="mb-4 grid gap-3 sm:grid-cols-[minmax(0,1fr)_210px_auto] sm:items-end">
        <label className="text-sm font-medium text-slate-700">Tìm kiếm
          <input className={field} type="search" placeholder="Họ tên, email, tên đăng nhập, điện thoại..." value={query}
            onChange={e => { setQuery(e.target.value); resetPage(); }}/>
        </label>
        <label className="text-sm font-medium text-slate-700">Sắp xếp
          <select className={field} value={sort} onChange={e => { setSort(e.target.value as AccountSortKey); resetPage(); }}>
            <option value="NAME_ASC">Tên A → Z</option><option value="NAME_DESC">Tên Z → A</option>
            <option value="EMAIL_ASC">Email A → Z</option><option value="EMAIL_DESC">Email Z → A</option>
            <option value="ROLE_ASC">Vai trò A → Z</option><option value="STATUS_ASC">Trạng thái</option>
          </select>
        </label>
        <button type="button" className={secondary} onClick={clearFilters}>Xóa bộ lọc</button>
      </div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-sm text-slate-500">
        <span>{loading ? "Đang tải tài khoản..." : `Hiển thị ${first}–${last} / ${matched.length} tài khoản`}</span>
        <label className="flex items-center gap-2">Số dòng
          <select className={`${field} !w-auto`} value={pageSize} onChange={e => { setPageSize(Number(e.target.value)); resetPage(); }}>
            {[10, 20, 50, 100].map(size => <option key={size} value={size}>{size}</option>)}
          </select>
        </label>
      </div>
      <div className="overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-slate-50 text-slate-600"><tr>
            <th scope="col" className="px-4 py-3 font-semibold">Tài khoản</th>
            <th scope="col" className="px-4 py-3 font-semibold">Vai trò</th>
            <th scope="col" className="px-4 py-3 font-semibold">Trạng thái</th>
            <th scope="col" className="px-4 py-3 font-semibold">Điện thoại</th>
            <th scope="col" className="px-4 py-3 text-right font-semibold">Thao tác</th>
          </tr></thead>
          <tbody className="divide-y divide-slate-100">
            {visible.map(account => <AccountTableEntry key={account.id} account={account} editor={editor}
              profile={profile} setProfile={setProfile} draftRoles={draftRoles} setDraftRoles={setDraftRoles}
              working={working} onEdit={openEditor} onProfileSave={updateProfile} onRolesSave={saveRoles}
              rolesChanged={rolesChanged} onStatusToggle={toggleStatus} onClose={() => setEditor(null)}/>)}
          </tbody>
        </table>
        {!loading && !visible.length && <p className="px-4 py-10 text-center text-sm text-slate-500">Không có tài khoản phù hợp với bộ lọc.</p>}
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-end gap-3 text-sm">
        <button type="button" className={secondary} disabled={currentPage === 0} onClick={() => setPage(x => Math.max(0, x - 1))}>Trước</button>
        <span className="tabular-nums text-slate-600">Trang {currentPage + 1}/{totalPages}</span>
        <button type="button" className={secondary} disabled={currentPage + 1 >= totalPages} onClick={() => setPage(x => Math.min(totalPages - 1, x + 1))}>Sau</button>
      </div>
    </section>
  </main>;
}

type RowProps = {
  account: Account; editor: Editor;
  profile: { email: string; fullName: string; phone: string };
  setProfile: (profile: { email: string; fullName: string; phone: string }) => void;
  draftRoles: string[]; setDraftRoles: (roles: string[]) => void;
  working: boolean;
  onEdit: (account: Account, mode: "PROFILE" | "ROLES") => void;
  onProfileSave: (event: FormEvent<HTMLFormElement>, account: Account) => void;
  onRolesSave: (account: Account) => void;
  rolesChanged: (account: Account) => boolean;
  onStatusToggle: (account: Account) => void;
  onClose: () => void;
};
function AccountTableEntry(props: RowProps) {
  const { account, editor, profile, setProfile, draftRoles, setDraftRoles, working,
    onEdit, onProfileSave, onRolesSave, rolesChanged, onStatusToggle, onClose } = props;
  const open = editor?.id === account.id;
  const assigned = accountRoles(account);
  return <>
    <tr className="align-top hover:bg-slate-50/60">
      <td className="px-4 py-3"><strong className="text-slate-900">{account.full_name || "—"}</strong>
        <div className="max-w-64 break-all text-xs text-slate-500">{account.email || account.username || "—"}</div></td>
      <td className="px-4 py-3"><div className="flex max-w-64 flex-wrap gap-1.5">
        {assigned.length ? assigned.map(code => <span key={code} title={roleLabel(code)} className="rounded-lg bg-blue-50 px-2 py-1 text-xs font-medium text-blue-800">{roleLabel(code)}</span>) : <span className="text-slate-400">Chưa phân quyền</span>}
      </div></td>
      <td className="px-4 py-3"><span className={`inline-flex rounded-lg px-2 py-1 text-xs font-semibold ${account.status === "ACTIVE" ? "bg-emerald-50 text-emerald-800" : "bg-slate-100 text-slate-600"}`}>
        {account.status === "ACTIVE" ? "Hoạt động" : account.status === "LOCKED" ? "Đã khóa" : account.status}</span></td>
      <td className="px-4 py-3 text-slate-600">{account.phone || "—"}</td>
      <td className="px-4 py-3"><div className="flex justify-end gap-2">
        <button type="button" className={secondary} aria-expanded={open && editor?.mode === "PROFILE"} onClick={() => onEdit(account, "PROFILE")}>Sửa</button>
        <button type="button" className={secondary} aria-expanded={open && editor?.mode === "ROLES"} onClick={() => onEdit(account, "ROLES")}>Phân quyền</button>
        <button type="button" className={`${secondary} ${account.status === "LOCKED" ? "!text-blue-700" : "!text-rose-700"}`} disabled={working} onClick={() => onStatusToggle(account)}>
          {account.status === "LOCKED" ? "Mở khóa" : "Khóa"}
        </button>
      </div></td>
    </tr>
    {open && editor && <tr className="bg-blue-50/40"><td colSpan={5} className="px-4 py-4">
      <div className="rounded-xl border border-blue-100 bg-white p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-semibold text-slate-900">{editor.mode === "PROFILE" ? "Sửa thông tin" : "Phân quyền"} · {account.full_name || account.email}</h3>
          <button className={secondary} type="button" onClick={onClose}>Đóng</button>
        </div>
        {editor.mode === "PROFILE" ? <form className="space-y-3" onSubmit={event => onProfileSave(event, account)}>
          <div className="grid gap-3 md:grid-cols-3">
            <label className="text-sm font-medium text-slate-700">Email
              <input className={field} type="email" required value={profile.email} onChange={e => setProfile({ ...profile, email: e.target.value })}/></label>
            <label className="text-sm font-medium text-slate-700">Họ và tên
              <input className={field} required value={profile.fullName} onChange={e => setProfile({ ...profile, fullName: e.target.value })}/></label>
            <label className="text-sm font-medium text-slate-700">Số điện thoại
              <input className={field} type="tel" value={profile.phone} onChange={e => setProfile({ ...profile, phone: e.target.value })}/></label>
          </div>
          <button className={primary} disabled={working} type="submit">Lưu thông tin</button>
        </form> : <div className="space-y-3">
          <div className="flex flex-wrap gap-x-5 gap-y-3">
            {roles.map(item => <label key={item.code} className="flex cursor-pointer items-center gap-2 text-sm text-slate-700">
              <input className="h-4 w-4 accent-blue-700" type="checkbox" checked={draftRoles.includes(item.code)} onChange={e =>
                setDraftRoles(e.target.checked ? [...draftRoles, item.code] : draftRoles.filter(code => code !== item.code))}/>
              {item.name}
            </label>)}
          </div>
          {draftRoles.some(code => code === "QLD" || code === "TK") &&
            <p className="text-xs text-amber-700">Tài khoản đang có vai trò cũ QLD/TK. Các vai trò này được giữ nguyên khi sửa quyền khác và không thể cấp thêm cho tài khoản mới.</p>}
          <p className="text-xs text-slate-500">Một số vai trò yêu cầu hồ sơ sinh viên/giảng viên tương ứng. Không thể tự tước quyền Admin cuối cùng.</p>
          <button className={primary} type="button" disabled={working || !draftRoles.length || !rolesChanged(account)} onClick={() => onRolesSave(account)}>Lưu phân quyền</button>
        </div>}
      </div>
    </td></tr>}
  </>;
}
