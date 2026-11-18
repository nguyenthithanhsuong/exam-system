"use client";
import { useEffect, useState } from 'react';
import type { ScreenModel } from '../ExamApp';
import { C, Chip, displayVietnamDateTime, stateName, type D } from '../ExamUI';
import { sessionBucket } from '../role-workflows';
import { HistoryModal } from '../HistoryModal';

export function ProctorHistory({ model }: { model: ScreenModel }) {
  const { data, now, api } = model;
  const [query, setQuery] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('ALL');
  const [dateFilter, setDateFilter] = useState('');
  const [sort, setSort] = useState('DESC');
  const [selectedId, setSelectedId] = useState('');
  const [roster, setRoster] = useState<D[]>([]);
  const [events, setEvents] = useState<D[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const history: D[] = now > 0 ? ((data.rooms ?? []) as D[]).filter((r: D) => sessionBucket(
    r.session_subject_id_relation?.session_id_relation?.start_time,
    r.session_subject_id_relation?.end_time, now) === 'HISTORY') : [];
  const subjectNames = (room: D): string[] => {
    const ss = room.session_subject_id_relation;
    const direct = ss?.campaign_subject_id_relation?.subject_id_relation?.name;
    const fromPaper: string[] = ((ss?.paper_id_relation?.exam_paper_subjects_paper_id_rel ?? []) as D[])
      .map((link: D): unknown => link.campaign_subject_id_relation?.subject_id_relation?.name)
      .filter((name: unknown): name is string => typeof name === 'string' && name.trim().length > 0);
    return [...new Set<string>([...(direct ? [String(direct)] : []), ...fromPaper])];
  };
  const subjects: string[] = [...new Set<string>(history.flatMap(subjectNames))]
    .sort((a, b) => a.localeCompare(b, 'vi'));
  const dayInVietnam = (value: unknown) => {
    const date = new Date(String(value || ''));
    if (!Number.isFinite(date.getTime())) return '';
    return new Intl.DateTimeFormat('en-CA', {timeZone:'Asia/Ho_Chi_Minh', year:'numeric',month:'2-digit',day:'2-digit'}).format(date);
  };
  const filtered = history.filter((r: D) => {
    const ss = r.session_subject_id_relation;
    const matchesText = [r.room_id_relation?.name, r.room_id_relation?.code,
      ss?.session_id_relation?.campaign_id_relation?.name, ss?.paper_id_relation?.title, ...subjectNames(r)]
      .join(' ').toLocaleLowerCase('vi').includes(query.trim().toLocaleLowerCase('vi'));
    return matchesText && (subjectFilter === 'ALL' || subjectNames(r).includes(subjectFilter)) &&
      (!dateFilter || dayInVietnam(ss?.session_id_relation?.start_time) === dateFilter);
  }).sort((a: D, b: D) => (sort === 'ASC' ? 1 : -1) *
    (Date.parse(a.session_subject_id_relation?.session_id_relation?.start_time || '') -
     Date.parse(b.session_subject_id_relation?.session_id_relation?.start_time || '')));
  const selected = history.find((r: D) => r.id === selectedId);
  useEffect(() => {
    if (!selectedId) return;
    let live = true;
    const initial = window.setTimeout(() => {
      Promise.all([api(`/rooms/${selectedId}/monitor`), api(`/room-events?roomId=${encodeURIComponent(selectedId)}`)])
        .then(([students, reports]) => { if (live) { setRoster(students); setEvents(reports); } })
        .catch((e: unknown) => { if (live) setError(e instanceof Error ? e.message : 'Không tải được lịch sử phòng'); })
        .finally(() => { if (live) setLoading(false); });
    }, 0);
    return () => { live = false; window.clearTimeout(initial); };
  }, [selectedId, api]);
  const open = (id: string) => { setRoster([]); setEvents([]); setError(''); setLoading(true); setSelectedId(id); };
  return <div className="space-y-4">
    <div><h2 className="text-xl font-bold text-slate-900">Lịch sử coi thi</h2></div>
    <div className={`${C} space-y-3`}>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <label className="text-sm font-semibold">Tìm kỳ thi, phòng, đề thi
          <input type="search" className="mt-1 w-full rounded-xl border border-slate-200 p-2.5" value={query} onChange={e => setQuery(e.target.value)} placeholder="Nhập tên, mã hoặc đề thi" />
        </label>
        <label className="text-sm font-semibold">Ngày thi (giờ VN)
          <input type="date" className="mt-1 w-full rounded-xl border border-slate-200 p-2.5" value={dateFilter} onChange={e => setDateFilter(e.target.value)} />
        </label>
        <label className="text-sm font-semibold">Môn thi
          <select className="mt-1 w-full rounded-xl border border-slate-200 p-2.5" value={subjectFilter} onChange={e => setSubjectFilter(e.target.value)}>
            <option value="ALL">Tất cả môn</option>{subjects.map(name => <option key={name} value={name}>{name}</option>)}
          </select>
        </label>
        <label className="text-sm font-semibold">Sắp xếp
          <select className="mt-1 w-full rounded-xl border border-slate-200 p-2.5" value={sort} onChange={e => setSort(e.target.value)}><option value="DESC">Mới nhất trước</option><option value="ASC">Cũ nhất trước</option></select>
        </label>
      </div>
      <p className="text-sm text-slate-600">{filtered.length} / {history.length} phiên thi</p>
      {now === 0 && <p className="text-sm text-slate-500">Đang đồng bộ thời gian...</p>}
      {now > 0 && !filtered.length && <p className="text-sm text-slate-500">Không có phiên đã kết thúc phù hợp.</p>}
      <div className="space-y-2">{filtered.map((room: D) => {
        const ss = room.session_subject_id_relation;
        return <article key={room.id} className="rounded-xl border border-slate-200 p-3 sm:p-4 flex flex-wrap gap-3 items-center justify-between">
          <div><h3 className="font-semibold">{room.room_id_relation?.code || room.room_id_relation?.name || 'Phòng thi'} · {ss?.session_id_relation?.campaign_id_relation?.name || 'Kỳ thi'}</h3>
            <p className="text-xs text-slate-500 mt-1">{ss?.paper_id_relation?.title || 'Đề thi'} · {subjectNames(room).join(', ') || 'Chưa có môn'} · {room.exam_registrations_session_room_id_rel?.length || 0} thí sinh</p>
            <p className="text-xs text-slate-500 mt-1">{displayVietnamDateTime(ss?.session_id_relation?.start_time)} – {displayVietnamDateTime(ss?.end_time)}</p>
          </div>
          <button type="button" className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-700" onClick={() => open(room.id)}>Xem lịch sử</button>
        </article>;
      })}</div>
    </div>
    {selected && <HistoryModal title={`${selected.room_id_relation?.name || 'Phòng thi'} · Lịch sử coi thi`} onClose={() => setSelectedId('')}>
      {loading && <p role="status" className="text-sm text-slate-500">Đang tải dữ liệu...</p>}
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      {!loading && !error && <><div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
        <div className="rounded-lg bg-slate-50 p-3"><span className="block text-slate-500">Thí sinh</span><b className="text-lg">{roster.length}</b></div>
        <div className="rounded-lg bg-slate-50 p-3"><span className="block text-slate-500">Đã nộp / đình chỉ</span><b className="text-lg">{roster.filter(s => ['SUBMITTED','AUTO_SUBMITTED','EXPELLED'].includes(s.status)).length}</b></div>
        <div className="rounded-lg bg-slate-50 p-3"><span className="block text-slate-500">Báo cáo sự cố</span><b className="text-lg">{events.length}</b></div>
      </div>
      <div className="overflow-x-auto"><table className="w-full min-w-[550px] text-sm text-left"><thead className="bg-slate-50"><tr>{['MSSV','Họ tên','Trạng thái','Câu đã trả lời','Lưu cuối'].map(h => <th className="p-3" key={h}>{h}</th>)}</tr></thead><tbody>{roster.map(s => <tr key={s.registrationId} className="border-t border-slate-100"><td className="p-3">{s.studentCode}</td><td className="p-3">{s.name}</td><td className="p-3"><Chip tone="gray">{stateName(s.status)}</Chip></td><td className="p-3">{s.progress}/{s.total}</td><td className="p-3">{displayVietnamDateTime(s.lastSave)}</td></tr>)}</tbody></table></div>
      <div><h4 className="font-semibold mb-2">Sự kiện trong phòng</h4><div className="space-y-2">{events.map(e => <div key={e.id} className="rounded-lg border border-slate-200 p-3 text-sm"><b>{e.type}</b> · {displayVietnamDateTime(e.created_at)}<p className="mt-1 whitespace-pre-wrap break-words">{e.detail?.note || '—'}</p><p className="mt-1 text-xs text-slate-500">Trạng thái: {e.detail?.officeStatus === 'RESOLVED' ? 'Đã xử lý' : e.detail?.officeStatus === 'REVIEWING' ? 'Đang xử lý' : 'Mới'}</p></div>)}{!events.length && <p className="text-sm text-slate-500">Không có sự kiện nào được ghi nhận.</p>}</div></div>
      </>}
    </HistoryModal>}
  </div>;
}
