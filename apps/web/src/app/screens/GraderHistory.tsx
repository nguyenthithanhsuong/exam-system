"use client";
import { useCallback, useEffect, useState } from 'react';
import type { ScreenModel } from '../ExamApp';
import { C, displayVietnamDateTime, type D } from '../ExamUI';
import { MathText } from '../MathText';
import { HistoryModal } from '../HistoryModal';
import { incidentHistory } from '../incident-history';
import { downloadIncidentAttachment } from '../incident-attachments';

const stateLabel = (state: string) => state === 'RESOLVED' ? 'Đã xử lý' : state === 'REVIEWING' ? 'Đang xử lý' : 'Mới';
export function GraderHistory({ model }: { model: ScreenModel }) {
  const { api, now } = model;
  const [rows, setRows] = useState<D[]>([]);
  const [reports, setReports] = useState<D[]>([]);
  const [selectedId, setSelectedId] = useState('');
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('ALL');
  const [error, setError] = useState('');
  const [attachmentError, setAttachmentError] = useState('');
  const load = useCallback(() => { void api('/grading/mine').then(setRows).catch((e: unknown) => setError(e instanceof Error ? e.message : 'Không tải được lịch sử chấm')); }, [api]);
  const loadReports = useCallback(() => { void api('/grading/incidents').then(setReports).catch(() => {}); }, [api]);
  useEffect(() => {
    const initial = window.setTimeout(() => { load(); loadReports(); }, 0);
    const timer = window.setInterval(loadReports, 20_000);
    return () => { window.clearTimeout(initial); window.clearInterval(timer); };
  }, [load, loadReports]);
  const history = now > 0 ? rows.filter(r => r.status === 'LOCKED' && r.sessionEnd && Date.parse(r.sessionEnd) <= now) : [];
  const filtered = history.filter(r => [r.student, r.campaignName, r.sessionCode, r.round].join(' ').toLocaleLowerCase('vi').includes(query.toLocaleLowerCase('vi').trim()));
  const filteredReports = reports.filter(r => status === 'ALL' || (r.detail?.officeStatus || 'NEW') === status);
  const selected = history.find(r => r.id === selectedId);
  const selectedReports = reports.filter(r => r.detail?.assignmentId === selectedId);
  const fetchAttachment = (id: string) => {
    setAttachmentError('');
    void downloadIncidentAttachment(api, id).catch(e => setAttachmentError(e instanceof Error ? e.message : 'Không tải được file'));
  };
  return <div className="space-y-4">
    <div className="flex flex-wrap gap-2 justify-between items-center"><h2 className="text-xl font-bold">Lịch sử chấm tự luận</h2>
      <button type="button" className="rounded-lg border border-slate-200 px-3 py-2 text-sm" onClick={() => { load(); loadReports(); }}>Làm mới</button></div>
    <section className={`${C} space-y-3`}><label className="text-sm font-semibold">Tìm theo mã phách, kỳ thi, phiên thi
      <input type="search" className="mt-1 w-full rounded-lg border border-slate-200 p-2.5" value={query} onChange={e => setQuery(e.target.value)} placeholder="Nhập mã phách, kỳ thi..." /></label>
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      <p className="text-sm text-slate-600">{filtered.length} / {history.length} lượt chấm đã khóa</p>
      <div className="overflow-x-auto"><table className="w-full min-w-[600px] text-sm text-left"><thead className="bg-slate-50"><tr>{['Mã phách', 'Kỳ thi / Phiên', 'Lượt chấm', 'Ngày chốt', 'Yêu cầu', ''].map(h => <th className="p-3" key={h}>{h}</th>)}</tr></thead><tbody>{filtered.map(r => {
        const related = reports.filter(e => e.detail?.assignmentId === r.id);
        return <tr key={r.id} className="border-t border-slate-100"><td className="p-3 font-semibold">{r.student}</td><td className="p-3">{r.campaignName || '—'} · {r.sessionCode || '—'}</td><td className="p-3">{r.round}</td><td className="p-3 whitespace-nowrap">{displayVietnamDateTime(r.doneAt)}</td>
          <td className="p-3">{related.length ? `${related.length} · ${stateLabel(related[0].detail?.officeStatus || 'NEW')}` : '—'}</td>
          <td className="p-3"><button type="button" className="text-blue-700 font-semibold" onClick={() => setSelectedId(r.id)}>Xem bài</button></td></tr>;
      })}</tbody></table></div>
      {now === 0 && <p className="text-sm text-slate-500">Đang đồng bộ thời gian...</p>}
      {now > 0 && !filtered.length && <p className="text-sm text-slate-500">Không có lượt chấm đã khóa phù hợp.</p>}
    </section>
    {selected && <HistoryModal title={`${selected.student} · Lượt chấm ${selected.round}`} onClose={() => setSelectedId('')}>
      <p className="text-xs text-slate-500">Đã chốt {displayVietnamDateTime(selected.doneAt)} · Chỉ xem, không chỉnh sửa</p>
      {(selected.questions || []).map((q: D, i: number) => <div key={q.answerId || i} className="rounded-xl border border-slate-200 p-4 space-y-2">
        <p className="font-semibold text-sm">Câu {i + 1} · Tối đa {q.maxScore} điểm</p>
        <div className="text-sm"><MathText text={q.content || ''} /></div>
        <div className="rounded-lg bg-slate-50 p-3 text-sm whitespace-pre-wrap break-words"><MathText text={q.response || '(Không trả lời)'} /></div>
        <p className="text-sm"><b>Điểm đã chốt:</b> {q.myGrade ?? '—'}</p><p className="text-sm"><b>Nhận xét:</b> {q.myComment || 'Không có'}</p>
      </div>)}
      <h3 className="font-bold">Yêu cầu xử lý liên quan đến bài này</h3>
      {selectedReports.map(e => <article key={e.id} className="rounded-xl border border-slate-200 p-3 text-sm space-y-2">
        <p className="font-semibold">{stateLabel(e.detail?.officeStatus || 'NEW')} · {displayVietnamDateTime(e.created_at)}</p>
        <p className="whitespace-pre-wrap break-words">{e.detail?.note}</p>
        {e.detail?.attachment?.fileId && <button type="button" className="font-semibold text-blue-700" onClick={() => fetchAttachment(e.id)}>Tải minh chứng: {e.detail.attachment.filename}</button>}
        {incidentHistory(e.detail).map((item, i) => <div key={i} className="border-t border-slate-100 pt-2"><b>{item.actorName || 'Khảo thí'}:</b> {item.note || 'Đã cập nhật trạng thái'} <span className="text-slate-500">· {displayVietnamDateTime(item.at)}</span></div>)}
      </article>)}
      {!selectedReports.length && <p className="text-sm text-slate-500">Chưa gửi yêu cầu cho bài này.</p>}
      {attachmentError && <p role="alert" className="text-rose-700 text-sm">{attachmentError}</p>}
    </HistoryModal>}
    <section className={`${C} space-y-3`}><h3 className="font-semibold text-lg">Yêu cầu đã gửi Khảo thí</h3>
      <div className="flex flex-wrap items-center gap-2 text-sm"><label htmlFor="grader-incident-status">Trạng thái</label>
        <select id="grader-incident-status" className="rounded-lg border border-slate-200 p-2" value={status} onChange={e => setStatus(e.target.value)}>
          <option value="ALL">Tất cả</option><option value="NEW">Mới</option><option value="REVIEWING">Đang xử lý</option><option value="RESOLVED">Đã xử lý</option>
        </select></div>
      {filteredReports.map(e => <article key={e.id} className="rounded-lg border border-slate-200 p-3 text-sm space-y-2">
        <div className="flex flex-wrap justify-between gap-2"><b>{stateLabel(e.detail?.officeStatus || 'NEW')}</b><span className="text-slate-500">{displayVietnamDateTime(e.created_at)}</span></div>
        <p className="whitespace-pre-wrap break-words">{e.detail?.note}</p>
        {e.detail?.attachment?.fileId && <button type="button" className="font-semibold text-blue-700" onClick={() => fetchAttachment(e.id)}>Tải file minh chứng</button>}
        {incidentHistory(e.detail).map((item, i) => <div key={i} className="border-t border-slate-100 pt-2 text-slate-700"><b>{item.actorName || 'Khảo thí'}</b> · {item.note || 'Cập nhật trạng thái'} · {displayVietnamDateTime(item.at)}</div>)}
      </article>)}
      {!filteredReports.length && <p className="text-sm text-slate-500">Không có yêu cầu phù hợp.</p>}
      {attachmentError && <p role="alert" className="text-rose-700 text-sm">{attachmentError}</p>}
    </section>
  </div>;
}
