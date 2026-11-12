"use client";
import { useCallback, useEffect, useState } from 'react';
import type { ScreenModel } from '../ExamApp';
import { C, displayVietnamDateTime, type D } from '../ExamUI';
import { MathText } from '../MathText';
import { GradingIssueReport } from './GradingIssueReport';

export function GraderHistory({ model }: { model: ScreenModel }) {
  const { api, now } = model;
  const [rows, setRows] = useState<D[]>([]);
  const [reports, setReports] = useState<D[]>([]);
  const [selectedId, setSelectedId] = useState('');
  const [query, setQuery] = useState('');
  const [error, setError] = useState('');
  const load = useCallback(() => { void api('/grading/mine').then(setRows).catch((e: unknown) => setError(e instanceof Error ? e.message : 'Không tải được lịch sử chấm')); }, [api]);
  const loadReports = useCallback(() => { void api('/grading/incidents').then(setReports).catch(() => {}); }, [api]);
  useEffect(() => {
    const initial = window.setTimeout(() => { load(); loadReports(); }, 0);
    const timer = window.setInterval(loadReports, 20_000);
    return () => { window.clearTimeout(initial); window.clearInterval(timer); };
  }, [load, loadReports]);
  const history = now > 0 ? rows.filter(r => r.status === 'LOCKED' && r.sessionEnd && Date.parse(r.sessionEnd) <= now) : [];
  const filtered = history.filter(r => [r.student, r.campaignName, r.sessionCode, r.round].join(' ').toLocaleLowerCase('vi').includes(query.toLocaleLowerCase('vi').trim()));
  const selected = history.find(r => r.id === selectedId);
  return <div className="space-y-4">
    <div className="flex flex-wrap gap-2 justify-between items-center"><div><h2 className="text-xl font-bold">Lịch sử chấm tự luận</h2><p className="text-sm text-slate-500 mt-1">Lượt chấm đã chốt, thuộc các phiên thi đã kết thúc. Chỉ xem, không chỉnh sửa.</p></div><button type="button" className="rounded-lg border border-slate-200 px-3 py-2 text-sm" onClick={load}>Làm mới</button></div>
    <div className={`${C} space-y-3`}><label className="text-sm font-semibold">Tìm theo mã phách, kỳ thi, phiên thi<input type="search" className="mt-1 w-full rounded-lg border border-slate-200 p-2.5" value={query} onChange={e => setQuery(e.target.value)} placeholder="Nhập mã phách, kỳ thi..."/></label>
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      <p className="text-sm text-slate-600">{filtered.length} / {history.length} lượt chấm đã khóa</p>
      <div className="overflow-x-auto"><table className="w-full min-w-[600px] text-sm text-left"><thead className="bg-slate-50"><tr>{['Mã phách','Kỳ thi / Phiên','Lượt chấm','Ngày chốt',''].map(h => <th className="p-3" key={h}>{h}</th>)}</tr></thead><tbody>{filtered.map(r => <tr key={r.id} className="border-t border-slate-100"><td className="p-3 font-semibold">{r.student}</td><td className="p-3">{r.campaignName || '—'} · {r.sessionCode || '—'}</td><td className="p-3">{r.round}</td><td className="p-3 whitespace-nowrap">{displayVietnamDateTime(r.doneAt)}</td><td className="p-3"><button className="text-blue-700 font-semibold" onClick={() => setSelectedId(r.id)}>Xem bài</button></td></tr>)}</tbody></table></div>
      {now === 0 && <p className="text-sm text-slate-500">Đang đồng bộ thời gian...</p>}
      {now > 0 && !filtered.length && <p className="text-sm text-slate-500">Không có lượt chấm đã khóa phù hợp.</p>}
    </div>
    {selected && <section className={`${C} space-y-4`}><div className="flex justify-between gap-3"><div><h3 className="font-bold text-lg">{selected.student} · Lượt {selected.round}</h3><p className="text-xs text-slate-500">Đã chốt {displayVietnamDateTime(selected.doneAt)}</p></div><button className="rounded-lg border border-slate-200 px-3 py-2 text-sm" onClick={() => setSelectedId('')}>Đóng</button></div>
      {(selected.questions || []).map((q: D,i: number) => <div key={q.answerId || i} className="rounded-xl border border-slate-200 p-4 space-y-2"><p className="font-semibold text-sm">Câu {i+1} · Tối đa {q.maxScore} điểm</p><div className="text-sm"><MathText text={q.content || ''}/></div><div className="bg-slate-50 rounded-lg p-3 text-sm whitespace-pre-wrap break-words"><MathText text={q.response || '(Không trả lời)'}/></div><p className="text-sm"><b>Điểm đã chốt:</b> {q.myGrade ?? '—'}</p><p className="text-sm"><b>Nhận xét:</b> {q.myComment || 'Không có'}</p></div>)}
      <p className="text-xs text-slate-500">Bài đã chốt không có nút sửa hoặc chấm lại. Việc yêu cầu phúc khảo do Khảo thí quản lý.</p>
      <GradingIssueReport api={api} assignmentId={selected.id} afterSent={loadReports}/>
    </section>}
    <section className={`${C} space-y-3`}><h3 className="font-semibold text-lg">Yêu cầu đã gửi Khảo thí</h3>
      {reports.map(e => <article key={e.id} className="rounded-lg border border-slate-200 p-3 text-sm"><div className="flex flex-wrap justify-between gap-2"><b>{e.detail?.officeStatus === 'RESOLVED' ? 'Đã xử lý' : e.detail?.officeStatus === 'REVIEWING' ? 'Đang xử lý' : 'Mới'}</b><span className="text-slate-500">{displayVietnamDateTime(e.created_at)}</span></div><p className="mt-1 whitespace-pre-wrap break-words">{e.detail?.note}</p></article>)}
      {!reports.length && <p className="text-sm text-slate-500">Chưa có yêu cầu nào được gửi.</p>}
    </section>
  </div>;
}
