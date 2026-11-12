"use client";
import { useCallback, useEffect, useState } from 'react';
import type { ScreenModel } from '../ExamApp';
import { C, displayVietnamDateTime, type D } from '../ExamUI';
import { incidentHistory } from '../incident-history';
const statusLabel = (status: string) => status === 'RESOLVED' ? 'Đã xử lý' : status === 'REVIEWING' ? 'Đang xử lý' : 'Mới';
export function ProctorIncidents({ model }: { model: ScreenModel }) {
  const { api } = model;
  const [rows, setRows] = useState<D[]>([]);
  const [categories, setCategories] = useState<D[]>([]);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('ALL');
  const [selectedId, setSelectedId] = useState('');
  const [error, setError] = useState('');
  const load = useCallback(() => { void api('/proctor/incidents').then(setRows).catch((e: unknown) => setError(e instanceof Error ? e.message : 'Không tải được sự cố')); }, [api]);
  useEffect(() => {
    const initial = window.setTimeout(load, 0);
    const timer = window.setInterval(load, 15_000);
    return () => { window.clearTimeout(initial); window.clearInterval(timer); };
  }, [load]);
  useEffect(() => {
    let active = true;
    void api('/incident-categories').then((list: D[]) => { if (active) setCategories(list.filter(c => c.status === 'ACTIVE')); }).catch(() => {});
    return () => { active = false; };
  }, [api]);
  const selected = rows.find(e => e.id === selectedId);
  const filtered = rows.filter(e => (status === 'ALL' || (e.detail?.officeStatus || 'NEW') === status) &&
    [e.type, e.detail?.note, e.detail?.category?.name, e.session_room_id_relation?.room_id_relation?.name,
      e.registration_id_relation?.student_id_relation?.student_code].join(' ').toLocaleLowerCase('vi').includes(query.toLocaleLowerCase('vi').trim()));
  return <div className="space-y-4">
    <div className="flex flex-wrap justify-between items-center gap-3"><div><h2 className="text-xl font-bold">Sự cố</h2><p className="text-sm text-slate-500 mt-1">Báo cáo do bạn đã gửi và quá trình Khảo thí xử lý</p></div><button className="rounded-xl border border-slate-200 px-4 py-2 text-sm" onClick={load}>Làm mới</button></div>
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">{[['Tất cả', rows.length], ['Mới', rows.filter(e => !e.detail?.officeStatus || e.detail.officeStatus === 'NEW').length], ['Đang xử lý', rows.filter(e => e.detail?.officeStatus === 'REVIEWING').length], ['Đã xử lý', rows.filter(e => e.detail?.officeStatus === 'RESOLVED').length]].map(([name,total]) => <div className={C} key={name}><p className="text-xs text-slate-500">{name}</p><strong className="text-xl">{total}</strong></div>)}</div>
    <details className={`${C} space-y-2`}><summary className="font-semibold text-sm cursor-pointer">Danh mục sự cố đang áp dụng ({categories.length})</summary>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2 mt-3">{categories.map(c => <div key={c.id} className="rounded-lg bg-slate-50 p-3 text-sm"><p className="font-semibold">{c.name}</p><p className="text-xs text-slate-500 mt-1">{c.code} · {c.severity}</p></div>)}</div>
      <p className="text-xs text-slate-500 mt-2">Danh mục được quản lý bởi Khảo thí; Giám thị chỉ xem và chọn khi báo cáo.</p>
    </details>
    <div className={`${C} space-y-3`}><div className="grid sm:grid-cols-[1fr_200px] gap-3"><label className="text-sm font-medium">Tìm kiếm<input className="w-full rounded-lg border border-slate-200 p-2.5 mt-1" type="search" placeholder="Nội dung, phòng, MSSV..." value={query} onChange={e => setQuery(e.target.value)}/></label><label className="text-sm font-medium">Trạng thái<select className="w-full rounded-lg border border-slate-200 p-2.5 mt-1" value={status} onChange={e => setStatus(e.target.value)}><option value="ALL">Tất cả</option><option value="NEW">Mới</option><option value="REVIEWING">Đang xử lý</option><option value="RESOLVED">Đã xử lý</option></select></label></div>
      {error && <p role="alert" className="text-red-700 text-sm">{error}</p>}
      <div className="overflow-x-auto"><table className="min-w-[650px] w-full text-sm text-left"><thead className="bg-slate-50"><tr>{['Loại / danh mục','Phòng','Nội dung','Trạng thái','Ngày gửi',''].map(h => <th key={h} className="p-3">{h}</th>)}</tr></thead><tbody>{filtered.map(e => <tr key={e.id} className="border-t border-slate-100"><td className="p-3"><b>{e.detail?.category?.name || e.type}</b></td><td className="p-3">{e.session_room_id_relation?.room_id_relation?.name || '—'}</td><td className="p-3 max-w-[220px] truncate" title={e.detail?.note}>{e.detail?.note || '—'}</td><td className="p-3">{statusLabel(e.detail?.officeStatus)}</td><td className="p-3 whitespace-nowrap">{displayVietnamDateTime(e.created_at)}</td><td className="p-3"><button className="text-blue-700 font-semibold" onClick={() => setSelectedId(e.id)}>Xem lịch sử</button></td></tr>)}</tbody></table></div>
      {!filtered.length && <p className="text-sm text-slate-500">Không có báo cáo phù hợp.</p>}
      <p className="text-xs text-slate-500">Để tạo báo cáo: vào Phòng thi → Theo dõi → chọn thí sinh → Báo sự cố. Danh mục sự cố do Khảo thí quản lý.</p>
    </div>
    {selected && <div className="fixed inset-0 z-[90] grid place-items-center bg-slate-950/50 p-3" role="presentation" onMouseDown={e => { if (e.target === e.currentTarget) setSelectedId(''); }}><div role="dialog" aria-modal="true" aria-label="Chi tiết báo cáo" className="bg-white rounded-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto p-5 space-y-3 shadow-xl">
      <div className="flex justify-between gap-3 items-start"><h3 className="text-lg font-bold">Chi tiết báo cáo</h3><button className="border border-slate-200 rounded-lg px-3 py-1" onClick={() => setSelectedId('')}>Đóng</button></div>
      <p className="text-sm"><b>Loại:</b> {selected.detail?.category?.name || selected.type} · <b>Trạng thái:</b> {statusLabel(selected.detail?.officeStatus)}</p><p className="text-sm"><b>Ngày gửi:</b> {displayVietnamDateTime(selected.created_at)}</p>
      <div className="bg-slate-50 rounded-lg p-3 text-sm whitespace-pre-wrap break-words">{selected.detail?.note}</div><h4 className="font-semibold">Nhật ký xử lý của Khảo thí</h4>
      {incidentHistory(selected.detail).map((h,i) => <div key={i} className="rounded-lg border border-slate-200 p-3 text-sm"><p className="font-semibold">{h.actorName || 'Khảo thí'} <span className="font-normal text-slate-500">{displayVietnamDateTime(h.at)}</span></p>{h.toStatus && <p>{statusLabel(h.fromStatus || 'NEW')} → {statusLabel(h.toStatus)}</p>}{h.note && <p className="mt-1 whitespace-pre-wrap break-words">{h.note}</p>}</div>)}
      {!incidentHistory(selected.detail).length && <p className="text-sm text-slate-500">Chưa có cập nhật xử lý.</p>}
    </div></div>}
  </div>;
}
