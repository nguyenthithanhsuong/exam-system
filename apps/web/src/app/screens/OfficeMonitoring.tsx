"use client";
import { useEffect, useMemo, useState } from "react";
import type { ScreenModel } from "../ExamApp";
import type { D } from "../ExamUI";
import { B, C, Heading, I, displayVietnamDateTime } from "../ExamUI";
import { RoomMonitorModal } from "../RoomMonitorModal";
import { filterMonitoringRooms, monitoringSummary, phaseOfRoom, type MonitoringRoom, type MonitoringPhase } from "../monitoring-utils";

const labels: Record<MonitoringPhase,string> = { UPCOMING: 'Sắp diễn ra', LIVE: 'Đang diễn ra', ENDED: 'Đã kết thúc', NEEDS_ATTENTION: 'Cần kiểm tra' };
const badgeStyle: Record<MonitoringPhase,string> = {
  UPCOMING: 'bg-sky-50 text-sky-800', LIVE: 'bg-emerald-50 text-emerald-800',
  ENDED: 'bg-slate-100 text-slate-700', NEEDS_ATTENTION: 'bg-amber-50 text-amber-800',
};
const errorText = (error: unknown) => error instanceof Error ? error.message : String(error);

export function OfficeMonitoring({ model }: { model: ScreenModel }) {
  const { api, now } = model;
  const [rooms, setRooms] = useState<MonitoringRoom[]>([]);
  const [campaignId, setCampaignId] = useState('ALL');
  const [phase, setPhase] = useState('ALL');
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [updated, setUpdated] = useState<Date | null>(null);
  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const data = await api('/rooms');
        if (active) { setRooms(Array.isArray(data) ? data : []); setError(''); setLoading(false); setUpdated(new Date()); }
      } catch (e) { if (active) { setLoading(false); setError(errorText(e)); } }
    };
    void load();
    const timer = window.setInterval(() => { if (!document.hidden) void load(); }, 15_000);
    return () => { active = false; window.clearInterval(timer); };
  }, [api]);
  const campaigns = useMemo(() => Array.from(new Map(rooms.map(r => {
    const c = r.session_subject_id_relation?.session_id_relation?.campaign_id_relation;
    return c?.id ? [c.id, { id: c.id, name: c.name || c.id }] as const : null;
  }).filter((c): c is readonly [string, {id:string;name:string}] => Boolean(c))).values()), [rooms]);
  const scoped = useMemo(() => rooms.filter(r => campaignId === 'ALL' || r.session_subject_id_relation?.session_id_relation?.campaign_id_relation?.id === campaignId), [rooms, campaignId]);
  const summary = useMemo(() => monitoringSummary(scoped, now), [scoped, now]);
  const filtered = useMemo(() => filterMonitoringRooms(scoped, { campaignId:'ALL', phase, search }, now), [scoped, phase, search, now]);
  const selected = rooms.find(r => r.id === selectedId);
  return <div className="space-y-5">
    <Heading title="Theo dõi thi / Quản lý phòng" />
    <section className={`${C} space-y-3`}>
      <div className="flex flex-wrap justify-between gap-3 items-center"><h2 className="font-bold">Tổng quan phòng theo phiên</h2><span className="text-xs text-slate-500">Tự đồng bộ 15 giây/lần khi trang đang hiển thị · {updated ? `Lần tải: ${updated.toLocaleTimeString('vi-VN')}` : 'Chưa tải'}</span></div>
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-3 text-sm">
        {([['Tất cả',summary.total],['Đang thi',summary.live],['Sắp thi',summary.upcoming],['Kết thúc',summary.ended],['Cần kiểm tra',summary.needsAttention],['Chưa phân GT',summary.withoutProctor]] as const).map(([name,value]) => <div key={name} className="rounded-xl border bg-slate-50 p-3"><p className="text-xs text-slate-600">{name}</p><p className="text-2xl font-bold mt-1">{value}</p></div>)}
      </div>
      <div className="grid sm:grid-cols-3 gap-3">
        <label className="text-sm font-semibold">Đợt thi<select className={`${I} mt-1`} value={campaignId} onChange={e => setCampaignId(e.target.value)}><option value="ALL">Tất cả đợt thi</option>{campaigns.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
        <label className="text-sm font-semibold">Trạng thái<select className={`${I} mt-1`} value={phase} onChange={e => setPhase(e.target.value)}><option value="ALL">Tất cả trạng thái</option>{Object.entries(labels).map(([key,label]) => <option value={key} key={key}>{label}</option>)}</select></label>
        <label className="text-sm font-semibold">Tìm phòng / đề thi<input className={`${I} mt-1`} value={search} onChange={e => setSearch(e.target.value)} placeholder="Mã phòng, tên phòng, đợt thi..." /></label>
      </div>
      {error && <p role="alert" className="text-sm text-red-700">Không tải được danh sách: {error}</p>}
      {loading && <p className="text-sm text-slate-600">Đang tải phòng theo phiên...</p>}
      <div className="overflow-x-auto"><table className="w-full min-w-[880px] text-sm text-left"><thead className="bg-slate-50"><tr>{['Đợt thi','Phòng','Đề thi','Bắt đầu / Kết thúc','Số SV','Giám thị','Tình trạng','Thao tác'].map(label => <th key={label} className="p-3">{label}</th>)}</tr></thead><tbody>{filtered.map(room => {
        const ss = room.session_subject_id_relation;
        const campaign = ss?.session_id_relation?.campaign_id_relation;
        const state = phaseOfRoom(room, now);
        const proctors = room.room_proctors_session_room_id_rel?.filter(p => p.status === 'ACTIVE').map(p => p.lecturer_id_relation?.user_id_relation?.full_name || 'Giám thị').join(', ');
        return <tr className="border-t align-top" key={room.id}><td className="p-3">{campaign?.name || '—'}</td><td className="p-3 font-semibold">{room.room_id_relation?.code || '—'}<p className="font-normal text-xs text-slate-500">{room.room_id_relation?.name || ''}</p></td>
          <td className="p-3">{ss?.paper_id_relation?.title || '—'}</td><td className="p-3 whitespace-nowrap">{displayVietnamDateTime(ss?.session_id_relation?.start_time)}<p className="text-slate-500">{displayVietnamDateTime(ss?.end_time)}</p></td>
          <td className="p-3">{room.exam_registrations_session_room_id_rel?.length ?? '—'}</td><td className="p-3">{proctors || <span className="text-amber-700">Chưa phân công</span>}</td>
          <td className="p-3"><span className={`rounded-lg px-2 py-1 text-xs font-semibold ${badgeStyle[state]}`}>{labels[state]}</span></td><td className="p-3"><button type="button" className={B} onClick={() => setSelectedId(room.id)}>Danh sách / tiến độ</button></td></tr>;
      })}</tbody></table></div>
      {!loading && !error && !filtered.length && <p className="text-sm text-slate-500 py-3">Không có phòng phù hợp bộ lọc.</p>}
      <p className="text-xs text-slate-500">Số sinh viên là số lượt đăng ký được trả về theo phiên, không phải số thí sinh đang trực tuyến. Tiến độ được tải riêng khi mở chi tiết phòng; không hiển thị nội dung đáp án.</p>
    </section>
    {selected && <RoomMonitorModal api={api} room={selected as unknown as D} onClose={() => setSelectedId('')} />}
  </div>;
}
