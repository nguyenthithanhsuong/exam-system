"use client";
import { RefreshAction } from "../RefreshAction";
import { useEffect, useMemo, useState } from "react";
import type { ScreenModel } from "../ExamApp";
import type { D } from "../ExamUI";
import { B, C, Heading, I, formatScore } from "../ExamUI";

type RegradingCase = {
  id: string;
  result_id: string;
  status: string;
  request_note: string;
  requested_essay_score: string | null;
  requested_final_score: string | null;
  resolution_note: string | null;
  resolved_essay_score: string | null;
  resolved_final_score: string | null;
  created_at: string;
  updated_at: string;
  resolved_at: string | null;
  student_name: string | null;
  student_code: string | null;
  campaign_name: string | null;
  subject_name: string | null;
};

const createFormDefault = {
  resultId: "",
  requestNote: "",
  requestedEssayScore: "",
};

const resolveFormDefault = {
  status: "COMPLETED",
  resolutionNote: "",
  resolvedEssayScore: "",
};

function studentNameOf(result: D) {
  return result.attempt_id_relation?.registration_id_relation?.student_id_relation?.user_id_relation?.full_name || "—";
}

function studentCodeOf(result: D) {
  return result.attempt_id_relation?.registration_id_relation?.student_id_relation?.student_code || "—";
}

function campaignNameOf(result: D) {
  return result.attempt_id_relation?.registration_id_relation?.session_room_id_relation?.session_subject_id_relation?.session_id_relation?.campaign_id_relation?.name || "—";
}

function subjectNameOf(result: D) {
  return result.attempt_id_relation?.paper_id_relation?.title
    || result.attempt_id_relation?.registration_id_relation?.session_room_id_relation?.session_subject_id_relation?.campaign_subject_id_relation?.subject_id_relation?.name
    || "—";
}

export function OfficeRegrading({ model }: { model: ScreenModel }) {
  const { api, data, run, setResultDetailId } = model;
  const [rows, setRows] = useState<RegradingCase[]>([]);
  const [query, setQuery] = useState("");
  const [caseFilter, setCaseFilter] = useState("ALL");
  const [createForm, setCreateForm] = useState(createFormDefault);
  const [resolveId, setResolveId] = useState("");
  const [resolveForm, setResolveForm] = useState(resolveFormDefault);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const results = useMemo<D[]>(() => Array.isArray(data.results) ? data.results : [], [data.results]);

  const load = async () => {
    setLoading(true);
    setLoadError("");
    try {
      const result = await api("/regrading/cases");
      setRows(Array.isArray(result) ? result : []);
    } catch (error: unknown) {
      setLoadError(error instanceof Error ? error.message : String(error));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    void api("/regrading/cases")
      .then((result) => { if (active) setRows(Array.isArray(result) ? result : []); })
      .catch((error: unknown) => { if (active) setLoadError(error instanceof Error ? error.message : String(error)); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [api]);

  const openResultIds = useMemo(() => new Set(rows.filter((row) => row.status !== "REJECTED").map((row) => row.result_id)), [rows]);

  const eligibleResults = useMemo(() => {
    const keyword = query.trim().toLocaleLowerCase("vi-VN");
    return results
      .filter((result) => result.status === "FINALIZED")
      .filter((result) => !openResultIds.has(result.id))
      .filter((result) => {
        if (!keyword) return true;
        const target = [studentNameOf(result), studentCodeOf(result), campaignNameOf(result), subjectNameOf(result)]
          .join(" ")
          .toLocaleLowerCase("vi-VN");
        return target.includes(keyword);
      });
  }, [openResultIds, query, results]);

  const filteredCases = useMemo(() => {
    const keyword = query.trim().toLocaleLowerCase("vi-VN");
    return rows.filter((row) => {
      if (caseFilter !== "ALL" && row.status !== caseFilter) return false;
      if (!keyword) return true;
      return [row.student_name || "", row.student_code || "", row.campaign_name || "", row.subject_name || "", row.request_note || ""]
        .join(" ")
        .toLocaleLowerCase("vi-VN")
        .includes(keyword);
    });
  }, [caseFilter, query, rows]);

  const createCase = () => void run(async () => {
    await api("/regrading/cases", "POST", {
      resultId: createForm.resultId,
      requestNote: createForm.requestNote,
      requestedEssayScore: createForm.requestedEssayScore || undefined,
    });
    setCreateForm(createFormDefault);
    await load();
  });

  const selectedCase = rows.find((row) => row.id === resolveId) || null;

  const openResolve = (row: RegradingCase) => {
    setResolveId(row.id);
    setResolveForm({
      status: row.status === "REJECTED" ? "REJECTED" : "COMPLETED",
      resolutionNote: row.resolution_note || "",
      resolvedEssayScore: row.resolved_essay_score || row.requested_essay_score || "",
    });
  };

  const resolveCase = () => void run(async () => {
    await api(`/regrading/cases/${resolveId}/resolve`, "PATCH", {
      status: resolveForm.status,
      resolutionNote: resolveForm.resolutionNote,
      resolvedEssayScore: resolveForm.resolvedEssayScore || undefined,
    });
    setResolveId("");
    setResolveForm(resolveFormDefault);
    await load();
  });

  return (
    <div className="space-y-5">
      {loadError && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">{loadError}</p>}
      <Heading
        title="Chấm phúc khảo"
        action={<RefreshAction onClick={() => void load()} loading={loading}/>}
      />
      <div className="grid gap-5 xl:grid-cols-[420px_minmax(0,1fr)] items-start">
        <section className={`${C} space-y-4`}>
          <h3 className="text-base font-semibold">Tạo hồ sơ phúc khảo</h3>
          <input className={I} value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Tìm theo sinh viên, đợt thi hoặc môn..." />
          <div className="rounded-2xl border border-slate-200">
            <div className="max-h-[420px] overflow-y-auto divide-y divide-slate-200">
              {eligibleResults.map((result) => {
                const checked = createForm.resultId === result.id;
                return (
                  <label key={result.id} className={`flex cursor-pointer gap-3 p-4 ${checked ? "bg-blue-50" : "bg-white"}`}>
                    <input type="radio" name="regrading-result" checked={checked} onChange={() => setCreateForm((v) => ({ ...v, resultId: result.id }))} />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="font-semibold text-slate-900">{studentNameOf(result)}</div>
                        <div className="text-sm font-semibold text-blue-700">{result.final_score == null ? "—" : formatScore(Number(result.final_score))}</div>
                      </div>
                      <div className="mt-1 text-sm text-slate-600">{studentCodeOf(result)} · {campaignNameOf(result)}</div>
                      <div className="mt-1 text-xs text-slate-500">{subjectNameOf(result)}</div>
                      <div className="mt-3 flex gap-2">
                        <button type="button" className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50" onClick={(e) => { e.preventDefault(); setResultDetailId(result.id); }}>
                          Xem bài và lượt chấm
                        </button>
                      </div>
                    </div>
                  </label>
                );
              })}
              {!eligibleResults.length && <div className="px-4 py-8 text-center text-sm text-slate-500">Không có kết quả phù hợp để mở phúc khảo.</div>}
            </div>
          </div>
          <label className="block text-sm font-medium text-slate-700">Ghi chú tiếp nhận
            <textarea className={`${I} mt-1 min-h-28`} value={createForm.requestNote} onChange={(e) => setCreateForm((v) => ({ ...v, requestNote: e.target.value }))} placeholder="Lý do phúc khảo, nội dung sinh viên phản ánh, ghi chú tiếp nhận..." />
          </label>
          <label className="block text-sm font-medium text-slate-700">Điểm tự luận đề nghị (nếu có)
            <input className={`${I} mt-1`} type="number" min="0" step="0.25" value={createForm.requestedEssayScore} onChange={(e) => setCreateForm((v) => ({ ...v, requestedEssayScore: e.target.value }))} placeholder="Ví dụ: 6.5" />
          </label>
          <button className={`${B} w-full`} disabled={!createForm.resultId || !createForm.requestNote.trim()} onClick={createCase}>Tạo hồ sơ phúc khảo</button>
        </section>

        <section className={`${C} space-y-4`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-base font-semibold">Hồ sơ phúc khảo</h3>
            <select className="w-full sm:w-52 rounded-xl border border-slate-200 px-3 py-2.5 text-sm shadow-sm" value={caseFilter} onChange={(e) => setCaseFilter(e.target.value)}>
              <option value="ALL">Tất cả trạng thái</option>
              <option value="OPEN">Đang mở</option>
              <option value="COMPLETED">Đã cập nhật điểm</option>
              <option value="REJECTED">Đóng không đổi điểm</option>
            </select>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4"><div className="text-xs text-slate-500">Tổng hồ sơ</div><div className="mt-2 text-2xl font-bold">{rows.length}</div></div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4"><div className="text-xs text-slate-500">Đang mở</div><div className="mt-2 text-2xl font-bold">{rows.filter((row) => row.status === "OPEN").length}</div></div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4"><div className="text-xs text-slate-500">Đã hoàn tất</div><div className="mt-2 text-2xl font-bold">{rows.filter((row) => row.status === "COMPLETED").length}</div></div>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="min-w-[1040px] w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  {['Sinh viên', 'Đợt thi / môn', 'Tiếp nhận', 'Điểm đề nghị', 'Kết quả xử lý', 'Trạng thái', ''].map((cell) => (
                    <th key={cell} className="px-4 py-3 font-semibold">{cell}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredCases.map((row) => (
                  <tr key={row.id} className="border-t border-slate-200 align-top">
                    <td className="px-4 py-3">
                      <div className="font-semibold text-slate-900">{row.student_name || '—'}</div>
                      <div className="text-xs text-slate-500">{row.student_code || '—'}</div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-medium text-slate-900">{row.campaign_name || '—'}</div>
                      <div className="text-xs text-slate-500">{row.subject_name || '—'}</div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-slate-700 line-clamp-3">{row.request_note}</div>
                      <div className="mt-1 text-xs text-slate-500">{new Date(row.created_at).toLocaleString('vi-VN')}</div>
                    </td>
                    <td className="px-4 py-3 font-medium">{row.requested_essay_score || '—'}</td>
                    <td className="px-4 py-3">
                      <div className="font-medium text-slate-900">{row.resolved_essay_score || '—'}</div>
                      {row.resolution_note && <div className="mt-1 text-xs text-slate-500 line-clamp-3">{row.resolution_note}</div>}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${row.status === 'COMPLETED' ? 'bg-emerald-50 text-emerald-700' : row.status === 'REJECTED' ? 'bg-slate-100 text-slate-600' : 'bg-amber-50 text-amber-700'}`}>
                        {row.status === 'COMPLETED' ? 'Đã cập nhật điểm' : row.status === 'REJECTED' ? 'Đóng không đổi điểm' : 'Đang mở'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button type="button" className="rounded-xl border border-slate-200 px-3 py-2 font-medium text-slate-700 hover:bg-slate-50" onClick={() => setResultDetailId(row.result_id)}>
                          Xem bài và lượt chấm
                        </button>
                        <button type="button" className="rounded-xl border border-slate-200 px-3 py-2 font-medium text-slate-700 hover:bg-slate-50" onClick={() => openResolve(row)}>
                          Xử lý
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {!filteredCases.length && <div className="rounded-xl border border-dashed border-slate-300 px-4 py-8 text-center text-sm text-slate-500">Chưa có hồ sơ phúc khảo phù hợp.</div>}
        </section>
      </div>

      {selectedCase && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/55 p-4" onClick={() => setResolveId("")}>
          <div className="w-full max-w-2xl rounded-3xl bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-slate-900">Xử lý phúc khảo</h3>
                <p className="mt-1 text-sm text-slate-500">{selectedCase.student_name || '—'} · {selectedCase.student_code || '—'}</p>
              </div>
              <button type="button" className="rounded-xl border border-slate-200 px-3 py-1.5 text-sm text-slate-600" onClick={() => setResolveId("")}>Đóng</button>
            </div>
            <div className="mt-5 space-y-4">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
                <div className="font-semibold text-slate-900">Tiếp nhận</div>
                <div className="mt-2 whitespace-pre-wrap">{selectedCase.request_note}</div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-medium text-slate-700">Kết quả xử lý
                  <select className={`${I} mt-1`} value={resolveForm.status} onChange={(e) => setResolveForm((v) => ({ ...v, status: e.target.value }))}>
                    <option value="COMPLETED">Cập nhật điểm</option>
                    <option value="REJECTED">Đóng không đổi điểm</option>
                  </select>
                </label>
                <label className="block text-sm font-medium text-slate-700">Điểm tự luận sau phúc khảo
                  <input className={`${I} mt-1`} type="number" min="0" step="0.25" disabled={resolveForm.status !== 'COMPLETED'} value={resolveForm.resolvedEssayScore} onChange={(e) => setResolveForm((v) => ({ ...v, resolvedEssayScore: e.target.value }))} placeholder="Ví dụ: 7.25" />
                </label>
              </div>
              <label className="block text-sm font-medium text-slate-700">Ghi chú xử lý
                <textarea className={`${I} mt-1 min-h-28`} value={resolveForm.resolutionNote} onChange={(e) => setResolveForm((v) => ({ ...v, resolutionNote: e.target.value }))} placeholder="Kết luận sau khi chấm phúc khảo..." />
              </label>
              <div className="flex justify-end gap-3">
                <button type="button" className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700" onClick={() => setResolveId("")}>Hủy</button>
                <button className={B} disabled={!resolveForm.resolutionNote.trim() || (resolveForm.status === 'COMPLETED' && !resolveForm.resolvedEssayScore)} onClick={resolveCase}>Lưu xử lý</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
