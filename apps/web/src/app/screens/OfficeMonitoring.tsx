"use client";
import { useEffect, useMemo, useState } from "react";
import type { ScreenModel } from "../ExamApp";
import type { D } from "../ExamUI";
import { B, C, Heading, I, MetricTile, displayVietnamDateTime } from "../ExamUI";
import { RoomMonitorModal } from "../RoomMonitorModal";
import { RefreshAction } from "../RefreshAction";
import { filterMonitoringRooms, monitoringSummary, phaseOfRoom, type MonitoringRoom, type MonitoringPhase } from "../monitoring-utils";

const labels: Record<MonitoringPhase,string> = { UPCOMING: 'Sắp diễn ra', LIVE: 'Đang diễn ra', ENDED: 'Đã kết thúc', NEEDS_ATTENTION: 'Cần kiểm tra' };
const badgeStyle: Record<MonitoringPhase,string> = {
  UPCOMING: 'bg-sky-50 text-sky-800', LIVE: 'bg-emerald-50 text-emerald-800',
  ENDED: 'bg-slate-100 text-slate-700', NEEDS_ATTENTION: 'bg-amber-50 text-amber-800',
};
const errorText = (error: unknown) => error instanceof Error ? error.message : String(error);

export function OfficeMonitoring({ model }: { model: ScreenModel }) {
  const { api, now, data: modelData } = model;
  const [rooms, setRooms] = useState<MonitoringRoom[]>([]);
  const [campaignId, setCampaignId] = useState('ALL');
  const [phase, setPhase] = useState('ALL');
  const [search, setSearch] = useState('');
  useEffect(() => {
    // Read cross-page navigation state after mount, outside the synchronous effect body.
    const initial = window.setTimeout(() => {
      const hint = window.sessionStorage.getItem('exam_monitor_filter_room');
      if (hint) {
        setSearch(hint);
        window.sessionStorage.removeItem('exam_monitor_filter_room');
      }
    }, 0);
    return () => window.clearTimeout(initial);
  }, []);
  const [selectedId, setSelectedId] = useState('');
  const [selectedView, setSelectedView] = useState<'students'|'incidents'>('students');
  const [error, setError] = useState('');
  const [actionBusy,setActionBusy] = useState('');
  const [selectedProctor,setSelectedProctor] = useState<Record<string,string>>({});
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
  const reload=async()=>{ const next=await api('/rooms'); setRooms(Array.isArray(next)?next:[]);setUpdated(new Date()); };
  const chooseProctor=async(roomId:string,replace:boolean)=>{
    const lecturerId=selectedProctor[roomId]; if(!lecturerId)return;
    if(replace&&!window.confirm('Thay giám thị chính? Phân công cũ được lưu trạng thái thay thế.'))return;
    setActionBusy(roomId);setError('');
    try {await api(`/rooms/${roomId}/assign-proctor`,'POST',{lecturerId,replace});await reload();}
    catch(e){setError(errorText(e));} finally {setActionBusy('');}
  };
  const removeRoom=async(room:MonitoringRoom)=>{
    if(!window.confirm(`Xóa phân bổ phòng ${room.room_id_relation?.code || ''} và danh sách SV chưa thi? Thao tác không thể hoàn tác.`))return;
    setActionBusy(room.id);setError('');
    try {await api(`/rooms/${room.id}`,'DELETE');await reload();}
    catch(e){setError(errorText(e));} finally {setActionBusy('');}
  };
  const selected = rooms.find(r => r.id === selectedId);
  return <div className="space-y-5">
    <Heading title="Theo phòng thi" action={<RefreshAction loading={loading} disabled={Boolean(actionBusy)} onClick={() => {
      setLoading(true); setError('');
      void reload().catch(e => setError(errorText(e))).finally(() => setLoading(false));
    }}/>} />
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 2xl:grid-cols-6">
      {([['Tất cả',summary.total],['Đang thi',summary.live],['Sắp thi',summary.upcoming],['Kết thúc',summary.ended],['Cần kiểm tra',summary.needsAttention],['Chưa phân GT',summary.withoutProctor]] as const).map(([name,value]) => <MetricTile key={name} label={name} value={value}/>)}
    </div>
    <section className={`${C} space-y-4`}>
      <div className="flex flex-wrap justify-between gap-3 items-center"><h2 className="font-bold">Danh sách phòng thi</h2><span className="text-xs text-slate-500">{updated ? `Cập nhật: ${updated.toLocaleTimeString('vi-VN')}` : ''}</span></div>
      <div className="space-y-2" aria-label="Biểu đồ trạng thái phòng thi">
        <div className="h-3 bg-slate-100 overflow-hidden rounded-full flex" role="img" aria-label={`Đang thi ${summary.live}, sắp thi ${summary.upcoming}, kết thúc ${summary.ended}, cần kiểm tra ${summary.needsAttention}`}>
          {([['bg-emerald-500',summary.live],['bg-blue-500',summary.upcoming],['bg-slate-400',summary.ended],['bg-amber-500',summary.needsAttention]] as const).map(([color,count])=><div key={color} className={color} style={{width:`${summary.total?count/summary.total*100:0}%`}} />)}
        </div>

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
          <td className="p-3"><span className={`rounded-lg px-2 py-1 text-xs font-semibold ${badgeStyle[state]}`}>{labels[state]}</span></td>
          <td className="p-3 space-y-2 min-w-48"><button type="button" className={B} onClick={() => {setSelectedView('students');setSelectedId(room.id);}}>Danh sách / tiến độ</button>
            <button type="button" className="block rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 hover:bg-blue-100" onClick={()=>{setSelectedView('incidents');setSelectedId(room.id);}}>Sự cố phòng</button>
            {state==='UPCOMING'&&<div className="space-y-2 text-xs border-t pt-2">
              <label className="block font-medium">Giám thị chính<select className={`${I} mt-1`} aria-label={`Giám thị phòng ${room.room_id_relation?.code||''}`} value={selectedProctor[room.id]||''} onChange={e=>setSelectedProctor(old=>({...old,[room.id]:e.target.value}))}>
                <option value="">Chọn người thay / bổ sung</option>{(modelData.proctors||[]).map((p:D)=><option key={p.id} value={p.id}>{p.user_id_relation?.full_name||p.lecturer_code}</option>)}
              </select></label>
              <button type="button" disabled={actionBusy===room.id||!selectedProctor[room.id]} className="text-blue-700 font-semibold underline" onClick={()=>void chooseProctor(room.id,Boolean(room.room_proctors_session_room_id_rel?.some(p=>p.status==='ACTIVE')))}>Lưu giám thị</button>
              <button type="button" disabled={actionBusy===room.id} className="text-rose-700 font-semibold underline ml-2" onClick={()=>void removeRoom(room)}>Xóa phân bổ</button>
            </div>}
          </td></tr>;
      })}</tbody></table></div>
      {!loading && !error && !filtered.length && <p className="text-sm text-slate-500 py-3">Không có phòng phù hợp bộ lọc.</p>}

    </section>
    {selected && <RoomMonitorModal api={api} room={selected as unknown as D} initialView={selectedView} onClose={() => setSelectedId('')} />}
  </div>;
}
