"use client";
import { useEffect, useRef, useState } from "react";
import { RoomMonitorModal } from "../RoomMonitorModal";
import { B, C, Heading, MetricTile, isLiveExamRoom, displayVietnamDateTime } from "../ExamUI";
import type { ScreenModel } from "../ExamApp";
import type { D } from "../ExamUI";
import { questionTypeLabel } from '../question-types';

const compact = (v: unknown) => typeof v === 'number' && Number.isFinite(v) && v >= 0
  ? v.toLocaleString('vi-VN') : '—';
const palette = ['#2458c7','#0d9488','#f59e0b','#a855f7','#e11d48','#64748b'];

type Slice = { name: string; value: number };
function Donut({ data, caption }: { data: Slice[]; caption: string }) {
  const rows = data.filter(x => Number.isFinite(x.value) && x.value > 0);
  const total = rows.reduce((n,x)=>n+x.value,0);
  let offset = 0;
  const stops = rows.map((r,i)=> {
    const start = offset; offset += 100*r.value/total;
    return `${palette[i%palette.length]} ${start}% ${offset}%`;
  });
  return <div className="flex flex-col sm:flex-row items-center gap-4">
    <div role="img" aria-label={`${caption}: ${rows.map(r=>`${r.name} ${r.value}`).join(', ')||'Chưa có dữ liệu'}`}
      className="h-36 w-36 shrink-0 rounded-full border-[1px] border-slate-100 relative"
      style={{background:total?`conic-gradient(${stops.join(',')})`:'#f1f5f9'}}>
      <span className="absolute inset-[30px] flex flex-col items-center justify-center rounded-full bg-white text-sm text-slate-500">
        <b className="text-2xl text-slate-900">{compact(total)}</b>Tổng
      </span>
    </div>
    <div className="space-y-2 text-xs w-full min-w-0">{rows.map((r,i)=><div key={r.name} className="flex items-center gap-2">
      <span className="h-2.5 w-2.5 rounded-sm shrink-0" style={{backgroundColor:palette[i%palette.length]}} />
      <span className="flex-1 break-words">{r.name}</span>
      <b>{compact(r.value)}</b><span className="tabular-nums text-slate-500 w-12 text-right">{(r.value/total*100).toFixed(1)}%</span>
    </div>)}{!total&&<p className="text-slate-500">Chưa có dữ liệu để vẽ biểu đồ.</p>}</div>
  </div>;
}
function Timeline({ rows }: { rows: Array<{date:string;count:number}> }) {
  const max = Math.max(1,...rows.map(r=>r.count));
  const points = rows.map((r,i)=>`${28+i*44},${158-r.count/max*128}`).join(' ');
  return <div className="w-full min-w-0">
    <svg viewBox="0 0 630 195" className="w-full" role="img" aria-label={`Số phiên bắt đầu theo ngày: ${rows.map(r=>`${r.date}: ${r.count}`).join(', ')}`}>
      {[0,1,2,3,4].map(i=><g key={i}><line x1="28" x2="607" y1={158-i*32} y2={158-i*32} stroke="#e2e8f0"/><text x="2" y={162-i*32} fontSize="10" fill="#64748b">{Math.round(max*i/4)}</text></g>)}
      <polyline fill="none" stroke="#2458c7" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" points={points}/>
      {rows.map((r,i)=><g key={r.date}><circle cx={28+i*44} cy={158-r.count/max*128} r="3.5" fill="#2458c7"><title>{r.date}: {r.count} phiên</title></circle>
        {(i%2===0||rows.length<8)&&<text x={28+i*44} y="178" textAnchor="middle" fontSize="9" fill="#64748b">{r.date.slice(5)}</text>}</g>)}
    </svg>
  </div>;
}
function OccupancyBars({ rooms }: { rooms: D[] }) {
  if (!rooms.length) return <p className="text-sm text-slate-500">Không có phòng sắp thi hoặc đang thi.</p>;
  return <div className="space-y-3" role="img" aria-label="Số sinh viên được phân theo phòng thi">
    {rooms.map(room => {
      const name = String(room.room_id_relation?.code || room.room_id_relation?.name || 'Phòng');
      const session = room.session_subject_id_relation?.session_id_relation?.code || 'Phiên';
      const assigned = room.exam_registrations_session_room_id_rel?.length || 0;
      const capacity = Math.max(1, Number(room.room_id_relation?.capacity || assigned));
      return <div key={room.id} className="space-y-1">
        <div className="flex justify-between gap-2 text-sm"><span className="truncate" title={`${session} · ${name}`}>{session} · {name}</span><b className="tabular-nums">{assigned}/{capacity}</b></div>
        <div className="h-2.5 overflow-hidden rounded-full bg-slate-100"><div className={`h-full rounded-full ${assigned > capacity ? 'bg-rose-500' : 'bg-blue-600'}`} style={{width:`${Math.min(100,assigned/capacity*100)}%`}} /></div>
      </div>;
    })}
  </div>;
}
function beep() {
  const ctx = new AudioContext();
  const oscillator = ctx.createOscillator(), gain = ctx.createGain();
  oscillator.frequency.setValueAtTime(780,ctx.currentTime);
  oscillator.frequency.setValueAtTime(620,ctx.currentTime+0.17);
  gain.gain.setValueAtTime(0.04,ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+0.28);
  oscillator.connect(gain);gain.connect(ctx.destination);
  oscillator.start();oscillator.stop(ctx.currentTime+0.3);
  oscillator.onended = () => { void ctx.close(); };
}
export function OfficeDashboard({ model }: { model: ScreenModel }) {
  const { api, now, data, setData, run, refresh, busy, error, goTo } = model;
  const [watchedRoomId,setWatchedRoomId] = useState('');
  const [soundEnabled,setSoundEnabled] = useState(false);
  const [syncError,setSyncError] = useState('');
  const seen = useRef<Set<string>|null>(null);
  const soundRef = useRef(false);
  useEffect(()=>{soundRef.current=soundEnabled;},[soundEnabled]);
  useEffect(()=>{
    let active=true;
    const poll = async () => {
      if (document.hidden) return;
      try {
        const [next,roomData] = await Promise.all([api('/overview'),api('/rooms')]);
        if (!active) return;
        const ids = new Set<string>((next.urgentIncidents||[]).map((incident:D)=>String(incident.id)));
        if (seen.current && [...ids].some(id=>!seen.current!.has(id)) && soundRef.current) {
          try { beep(); } catch { /* Browser may deny audio even after an opt-in. */ }
        }
        seen.current=ids;
        setData(old=>({...old,overview:next,rooms:Array.isArray(roomData)?roomData:old.rooms}));setSyncError('');
      } catch { if(active) setSyncError('Không thể đồng bộ cảnh báo mới.'); }
    };
    void poll();
    const timer=window.setInterval(()=>{void poll();},15_000);
    return ()=>{active=false;window.clearInterval(timer);};
  },[api,setData]);
  const overview = data.overview;
  const rooms: D[] | undefined = Array.isArray(data.rooms)?data.rooms:undefined;
  const currentRooms = rooms?.filter(room=>isLiveExamRoom(room,now)) || [];
  const watchedRoom = rooms?.find(room=>room.id===watchedRoomId);
  const urgent: D[] = overview?.urgentIncidents || [];
  const notAssigned = rooms?.filter(room=>{
    const ss=room.session_subject_id_relation;
    const start=Date.parse(ss?.session_id_relation?.start_time||'');
    return Number.isFinite(start)&&start>=now&&start<now+2*3_600_000&&
      !(room.room_proctors_session_room_id_rel||[]).some((p:D)=>p.status==='ACTIVE');
  }) || [];
  const roomPhases: Record<string,number> = { 'Sắp thi': 0, 'Đang thi': 0, 'Chờ mở': 0, 'Đã kết thúc': 0 };
  for (const room of rooms || []) {
    const start = Date.parse(room.session_subject_id_relation?.session_id_relation?.start_time || '');
    const end = Date.parse(room.session_subject_id_relation?.end_time || '');
    if (!Number.isFinite(start) || !Number.isFinite(end)) continue;
    const phase = now < start ? 'Sắp thi' : (now >= end || room.status === 'CLOSED' || room.closed_at) ? 'Đã kết thúc' :
      isLiveExamRoom(room, now) ? 'Đang thi' : 'Chờ mở';
    roomPhases[phase]++;
  }
  const relevantRooms = (rooms || []).filter(room => {
    const end = Date.parse(room.session_subject_id_relation?.end_time || '');
    const start = Date.parse(room.session_subject_id_relation?.session_id_relation?.start_time || '');
    return now > 0 && Number.isFinite(start) && Number.isFinite(end) && end > now && start < now + 24 * 3600000;
  }).sort((a,b) => Date.parse(a.session_subject_id_relation?.session_id_relation?.start_time || '') -
    Date.parse(b.session_subject_id_relation?.session_id_relation?.start_time || '')).slice(0,8);
  const byType: Slice[] = (overview?.byType||[]).map((x:D)=>({name:questionTypeLabel(String(x.type)),value:Number(x.count)||0}));
  const paperStatus: Slice[] = (overview?.papersByStatus||[]).map((x:D)=>({name:({DRAFT:'Đang soạn',LOCKED:'Đã khóa',RETIRED:'Ngừng sử dụng'} as Record<string,string>)[x.status]||x.status,value:x.count}));
  const roomGroups = new Map<string, {name:string;rooms:D[]}>();
  for (const room of currentRooms) {
    const campaign = room.session_subject_id_relation?.session_id_relation?.campaign_id_relation;
    const key=String(campaign?.id || 'unknown');
    if (!roomGroups.has(key)) roomGroups.set(key,{name:campaign?.name||'Chưa xác định kỳ thi',rooms:[]});
    roomGroups.get(key)!.rooms.push(room);
  }
  return <main className="space-y-5" aria-busy={busy}>
    <Heading title="Tổng quan" action={<div className="flex flex-wrap gap-2">
      <button type="button" className={B} disabled={busy} onClick={()=>void run(refresh)}>{busy?'Đang tải…':'Làm mới'}</button>
      <button type="button" aria-pressed={soundEnabled} className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold" onClick={()=>{if(!soundEnabled) try{beep();}catch{};setSoundEnabled(v=>!v);}}>{soundEnabled?'🔔':'🔕'}</button>
    </div>} />
    {(error||syncError)&&<p role="alert" className="text-sm text-amber-700">{syncError||'Không tải được một phần dữ liệu. Hiển thị dữ liệu đã tải gần nhất.'}</p>}
    <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
      {[
        ['Kỳ thi',overview?.campaigns,'campaigns'],
        ['Đang diễn ra',overview?.campaignPhases?.live,'monitoring'],
        ['Sắp diễn ra',overview?.campaignPhases?.upcoming,'campaigns'],
        ['Phòng đang thi',rooms?currentRooms.length:undefined,'monitoring'],
        ['Đề đã khóa',paperStatus.find(x=>x.name==='Đã khóa')?.value||0,'papers'],
        ['Lượt thi',overview?.attempts,'results'],
        ['Chờ chấm tự luận',overview?.pendingEssays,'grading-admin'],
        ['Sự cố chưa xử lý',overview?.incidentCounts?.unresolved,'incidents'],
      ].map(([label,value,route])=><MetricTile key={String(label)} label={String(label)} value={compact(value)} onClick={()=>goTo(String(route))}/>)}
    </div>
    <section className={`${C} space-y-3`} aria-label="Cảnh báo cần xử lý">
      <div className="flex flex-wrap justify-between gap-3"><h3 className="font-bold">Cần xử lý</h3></div>
      {!urgent.length&&!notAssigned.length?<p className="text-sm text-slate-500">Không có cảnh báo cần xử lý.</p>:<div className="space-y-2">
        {urgent.map(e=><button type="button" key={e.id} onClick={()=>goTo('incidents')} className="w-full text-left rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-sm text-rose-900">Sự cố {e.type} · Phòng {e.roomCode||'—'} · {e.status==='NEW'?'Mới':'Đang xử lý'} · {displayVietnamDateTime(e.createdAt)}</button>)}
        {notAssigned.slice(0,6).map(r=><button type="button" key={r.id} onClick={()=>goTo('assignment')} className="w-full text-left rounded-xl bg-amber-50 border border-amber-200 px-3 py-2 text-sm text-amber-900">Phòng {r.room_id_relation?.code||'—'} chưa có giám thị · Bắt đầu {displayVietnamDateTime(r.session_subject_id_relation?.session_id_relation?.start_time)}</button>)}
      </div>}
    </section>
    <div className="space-y-4" aria-label="Báo cáo thống kê trực quan">
      <h3 className="text-base font-bold text-slate-800">Kỳ thi</h3>
      <div className="grid gap-4 lg:grid-cols-2">
        <section className={C}><h4 className="font-bold mb-3">Số phiên thi theo ngày · 14 ngày</h4>{Array.isArray(overview?.sessionTimeline)?<Timeline rows={overview.sessionTimeline}/>:<p className="text-sm text-slate-500">Đang tải dữ liệu…</p>}</section>
        <section className={C}><h4 className="font-bold mb-4">Phân bố kỳ thi theo tiến độ</h4><Donut caption="Trạng thái kỳ thi theo lịch" data={[
          {name:'Đang diễn ra',value:overview?.campaignPhases?.live||0},
          {name:'Sắp diễn ra',value:overview?.campaignPhases?.upcoming||0},
          {name:'Đã kết thúc',value:overview?.campaignPhases?.ended||0},
          {name:'Chưa có lịch',value:overview?.campaignPhases?.unscheduled||0},
        ]}/></section>
      </div>
      <h3 className="text-base font-bold text-slate-800">Phòng thi</h3>
      <div className="grid gap-4 lg:grid-cols-2">
        <section className={C}><h4 className="font-bold mb-4">Trạng thái phòng theo lịch</h4>{rooms ? <Donut caption="Trạng thái phòng thi" data={Object.entries(roomPhases).map(([name,value])=>({name,value}))} /> : <p className="text-sm text-slate-500">Đang tải phòng thi…</p>}</section>
        <section className={C}><h4 className="font-bold mb-4">Sĩ số phòng sắp và đang thi · 24 giờ tới</h4><OccupancyBars rooms={relevantRooms}/></section>
      </div>
      <h3 className="text-base font-bold text-slate-800">Ngân hàng câu hỏi và đề thi</h3>
      <div className="grid gap-4 lg:grid-cols-2">
        <section className={C}><h4 className="font-bold mb-4">Câu hỏi theo loại</h4><Donut caption="Ngân hàng câu hỏi" data={byType}/></section>
        <section className={C}><h4 className="font-bold mb-4">Trạng thái đề thi</h4><Donut caption="Trạng thái đề thi" data={paperStatus}/></section>
      </div>
    </div>
    <div className="grid gap-4 xl:grid-cols-2">
      <section className={`${C} space-y-3`}><div className="flex items-center justify-between gap-3"><h3 className="font-bold">Kỳ thi sắp diễn ra</h3><button className="text-blue-700 font-semibold text-sm" onClick={()=>goTo('campaigns')}>Xem kỳ thi</button></div>
        {(overview?.upcomingCampaigns||[]).map((c:D)=><div key={c.id} className="border-t pt-2 flex flex-wrap justify-between gap-2 text-sm"><b>{c.name}</b><span className="text-slate-500">{displayVietnamDateTime(c.start)}</span></div>)}
        {!overview?.upcomingCampaigns?.length&&<p className="text-sm text-slate-500">Chưa có kỳ thi sắp diễn ra.</p>}
      </section>
      <section className={`${C} space-y-3`}><div className="flex items-center justify-between gap-3"><h3 className="font-bold">Phòng đang thi</h3><button className="text-blue-700 font-semibold text-sm" onClick={()=>goTo('monitoring')}>Theo dõi phòng</button></div>
        {[...roomGroups.values()].map(g=><div key={g.name}><p className="text-sm font-semibold mb-1">{g.name}</p><div className="flex flex-wrap gap-2">{g.rooms.map(r=><button className="border rounded-lg px-3 py-2 text-sm text-blue-700" key={r.id} onClick={()=>setWatchedRoomId(r.id)}>{r.room_id_relation?.code||'Phòng'} · Theo dõi</button>)}</div></div>)}
        {!currentRooms.length&&<p className="text-sm text-slate-500">Không có phòng đang thi.</p>}
      </section>
    </div>
    {watchedRoom&&<RoomMonitorModal api={api} room={watchedRoom} onClose={()=>setWatchedRoomId('')}/>}
  </main>;
}
