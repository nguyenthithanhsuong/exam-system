"use client";
import { useEffect, useMemo, useState } from "react";
import type { ScreenModel } from "../ExamApp";
import { B, C, Heading, I } from "../ExamUI";

type IncidentCategory = {
  id: string;
  code: string;
  name: string;
  severity: string;
  requires_minutes_approval: boolean;
  default_note: string | null;
  status: string;
  created_at: string;
  updated_at: string;
};

const emptyForm = {
  code: "",
  name: "",
  severity: "MEDIUM",
  requiresMinutesApproval: false,
  defaultNote: "",
  status: "ACTIVE",
};

export function OfficeIncidentCatalog({ model }: { model: ScreenModel }) {
  const { api, run } = model;
  const [rows, setRows] = useState<IncidentCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [editingId, setEditingId] = useState("");
  const [query, setQuery] = useState("");
  const [form, setForm] = useState(emptyForm);

  const load = async () => {
    setLoading(true);
    setLoadError("");
    try {
      const result = await api("/incident-categories");
      setRows(Array.isArray(result) ? result : []);
    } catch (error: unknown) {
      setLoadError(error instanceof Error ? error.message : String(error));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    void api("/incident-categories")
      .then((result) => { if (active) setRows(Array.isArray(result) ? result : []); })
      .catch((error: unknown) => { if (active) setLoadError(error instanceof Error ? error.message : String(error)); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [api]);

  const filtered = useMemo(() => {
    const keyword = query.trim().toLocaleLowerCase("vi-VN");
    return rows.filter((row) => {
      if (!keyword) return true;
      return [row.code, row.name, row.default_note || "", row.severity]
        .join(" ")
        .toLocaleLowerCase("vi-VN")
        .includes(keyword);
    });
  }, [query, rows]);

  const resetForm = () => {
    setEditingId("");
    setForm(emptyForm);
  };

  const startEdit = (row: IncidentCategory) => {
    setEditingId(row.id);
    setForm({
      code: row.code,
      name: row.name,
      severity: row.severity,
      requiresMinutesApproval: row.requires_minutes_approval,
      defaultNote: row.default_note || "",
      status: row.status,
    });
  };

  const save = () => void run(async () => {
    const payload = {
      code: form.code,
      name: form.name,
      severity: form.severity,
      requiresMinutesApproval: form.requiresMinutesApproval,
      defaultNote: form.defaultNote,
      status: form.status,
    };
    if (editingId) await api(`/incident-categories/${editingId}`, "PATCH", payload);
    else await api("/incident-categories", "POST", payload);
    resetForm();
    await load();
  });

  const toggleStatus = (row: IncidentCategory) => void run(async () => {
    await api(`/incident-categories/${row.id}`, "PATCH", {
      status: row.status === "ACTIVE" ? "INACTIVE" : "ACTIVE",
    });
    await load();
  });

  return (
    <div className="space-y-5">
      {loadError && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">{loadError}</p>}
      <Heading
        title="Danh mục sự cố"
        action={<button className={B} onClick={() => void load()} disabled={loading}>{loading ? "Đang tải..." : "Làm mới"}</button>}
      />
      <div className="grid gap-5 xl:grid-cols-[360px_minmax(0,1fr)] items-start">
        <section className={`${C} space-y-4`}>
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-base font-semibold">{editingId ? "Cập nhật loại sự cố" : "Thêm loại sự cố"}</h3>
            {editingId && (
              <button type="button" className="text-sm font-medium text-slate-500 hover:text-slate-900" onClick={resetForm}>
                Hủy
              </button>
            )}
          </div>
          <div className="space-y-3">
            <label className="block text-sm font-medium text-slate-700">Mã loại sự cố
              <input className={`${I} mt-1`} value={form.code} onChange={(e) => setForm((v) => ({ ...v, code: e.target.value }))} placeholder="VD: NETWORK_LOSS" />
            </label>
            <label className="block text-sm font-medium text-slate-700">Tên hiển thị
              <input className={`${I} mt-1`} value={form.name} onChange={(e) => setForm((v) => ({ ...v, name: e.target.value }))} placeholder="Mất kết nối mạng" />
            </label>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block text-sm font-medium text-slate-700">Mức độ
                <select className={`${I} mt-1`} value={form.severity} onChange={(e) => setForm((v) => ({ ...v, severity: e.target.value }))}>
                  <option value="LOW">Thấp</option>
                  <option value="MEDIUM">Trung bình</option>
                  <option value="HIGH">Cao</option>
                  <option value="CRITICAL">Nghiêm trọng</option>
                </select>
              </label>
              <label className="block text-sm font-medium text-slate-700">Trạng thái
                <select className={`${I} mt-1`} value={form.status} onChange={(e) => setForm((v) => ({ ...v, status: e.target.value }))}>
                  <option value="ACTIVE">Đang dùng</option>
                  <option value="INACTIVE">Ngừng dùng</option>
                </select>
              </label>
            </div>
            <label className="flex items-center gap-3 rounded-xl border border-slate-200 px-3 py-3 text-sm text-slate-700">
              <input type="checkbox" checked={form.requiresMinutesApproval} onChange={(e) => setForm((v) => ({ ...v, requiresMinutesApproval: e.target.checked }))} />
              Yêu cầu phê duyệt riêng nếu cần bù giờ hoặc xử lý thời gian
            </label>
            <label className="block text-sm font-medium text-slate-700">Gợi ý xử lý mặc định
              <textarea className={`${I} mt-1 min-h-28`} value={form.defaultNote} onChange={(e) => setForm((v) => ({ ...v, defaultNote: e.target.value }))} placeholder="Mô tả ngắn cho cán bộ xử lý..." />
            </label>
          </div>
          <button className={`${B} w-full`} onClick={save}>{editingId ? "Lưu cập nhật" : "Thêm loại sự cố"}</button>
        </section>

        <section className={`${C} space-y-4`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-base font-semibold">Danh sách loại sự cố</h3>
            <input className="w-full sm:w-72 rounded-xl border border-slate-200 px-3 py-2.5 text-sm shadow-sm" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Tìm theo mã, tên hoặc mô tả..." />
          </div>
          <div className="grid gap-3 sm:grid-cols-4">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4"><div className="text-xs text-slate-500">Tổng loại sự cố</div><div className="mt-2 text-2xl font-bold">{rows.length}</div></div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4"><div className="text-xs text-slate-500">Đang dùng</div><div className="mt-2 text-2xl font-bold">{rows.filter((row) => row.status === "ACTIVE").length}</div></div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4"><div className="text-xs text-slate-500">Mức cao / nghiêm trọng</div><div className="mt-2 text-2xl font-bold">{rows.filter((row) => ["HIGH", "CRITICAL"].includes(row.severity)).length}</div></div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4"><div className="text-xs text-slate-500">Cần phê duyệt riêng</div><div className="mt-2 text-2xl font-bold">{rows.filter((row) => row.requires_minutes_approval).length}</div></div>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="min-w-[880px] w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  {['Mã', 'Tên loại sự cố', 'Mức độ', 'Phê duyệt riêng', 'Trạng thái', 'Cập nhật', ''].map((cell) => (
                    <th key={cell} className="px-4 py-3 font-semibold">{cell}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((row) => (
                  <tr key={row.id} className="border-t border-slate-200 align-top">
                    <td className="px-4 py-3 font-semibold text-slate-900">{row.code}</td>
                    <td className="px-4 py-3">
                      <div className="font-medium text-slate-900">{row.name}</div>
                      {row.default_note && <div className="mt-1 text-xs text-slate-500 line-clamp-2">{row.default_note}</div>}
                    </td>
                    <td className="px-4 py-3">{row.severity}</td>
                    <td className="px-4 py-3">{row.requires_minutes_approval ? "Có" : "Không"}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${row.status === "ACTIVE" ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>
                        {row.status === "ACTIVE" ? "Đang dùng" : "Ngừng dùng"}
                      </span>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-slate-500">{new Date(row.updated_at).toLocaleString("vi-VN")}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button type="button" className="rounded-xl border border-slate-200 px-3 py-2 font-medium text-slate-700 hover:bg-slate-50" onClick={() => startEdit(row)}>
                          Sửa
                        </button>
                        <button type="button" className="rounded-xl border border-slate-200 px-3 py-2 font-medium text-slate-700 hover:bg-slate-50" onClick={() => toggleStatus(row)}>
                          {row.status === "ACTIVE" ? "Ngừng dùng" : "Kích hoạt"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {!filtered.length && <div className="rounded-xl border border-dashed border-slate-300 px-4 py-8 text-center text-sm text-slate-500">Không có loại sự cố phù hợp.</div>}
        </section>
      </div>
    </div>
  );
}
