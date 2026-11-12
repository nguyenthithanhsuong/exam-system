"use client";
import { useEffect, useState } from "react";
import type { D } from "./ExamUI";
import type { ScreenModel } from "./ExamApp";
import { Chip, displayVietnamDateTime, stateName } from "./ExamUI";

type Fetcher = (path: string, method?: string, body?: unknown) => ReturnType<ScreenModel["api"]>;
export function RoomMonitorModal({ api, room, onClose }: { api: Fetcher; room: D; onClose: () => void }) {
  const [students, setStudents] = useState<D[]>([]);
  const [error, setError] = useState("");
  const [updatedAt, setUpdatedAt] = useState<Date | null>(null);
  const [loading, setLoading] = useState(true);
  // Only polls while this dialog is mounted. No background monitoring on office pages.
  useEffect(() => {
    let alive = true;
    const fetchMonitor = async () => {
      try {
        const result = await api(`/rooms/${encodeURIComponent(room.id)}/monitor`);
        if (alive) { setStudents(result); setUpdatedAt(new Date()); setLoading(false); setError(""); }
      } catch (e) {
        if (alive) { setLoading(false); setError(e instanceof Error ? e.message : String(e)); }
      }
    };
    void fetchMonitor();
    const timer = window.setInterval(() => void fetchMonitor(), 2500);
    return () => { alive = false; window.clearInterval(timer); };
  }, [api, room.id]);
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);
  return <div className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/55 p-3 sm:p-6" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)onClose();}}>
    <section role="dialog" aria-modal="true" aria-label="Giám sát phòng thi" className="w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-5 sm:p-7 shadow-2xl">
      <div className="flex flex-wrap justify-between items-start gap-3 border-b pb-4 mb-4">
        <div><h2 className="font-bold text-xl">Giám sát phòng: {room.room_id_relation?.name || room.room_id_relation?.code}</h2>
          <p className="text-sm text-slate-500">{room.session_subject_id_relation?.paper_id_relation?.title || room.session_subject_id_relation?.campaign_subject_id_relation?.subject_id_relation?.name || '—'} · Kết thúc {displayVietnamDateTime(room.session_subject_id_relation?.end_time)} (GMT+7)</p>
          <p className="text-xs text-slate-500 mt-1">Cập nhật 2,5 giây/lần chỉ khi modal mở · {updatedAt ? `Lần cập nhật: ${updatedAt.toLocaleTimeString('vi-VN')}` : 'Chưa tải dữ liệu'}</p>
        </div>
        <button type="button" className="rounded-xl border px-4 py-2 text-sm font-semibold" onClick={onClose}>Đóng</button>
      </div>
      {loading && <p className="p-5 text-sm text-slate-500">Đang tải trạng thái thí sinh...</p>}
      {error && <p role="alert" className="rounded-xl bg-amber-50 p-4 text-sm text-amber-800">{error}</p>}
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left"><thead className="bg-slate-50"><tr>{['MSSV','Họ và tên','Trạng thái','Tiến độ','Lưu gần nhất'].map(h=><th className="p-3 whitespace-nowrap" key={h}>{h}</th>)}</tr></thead>
          <tbody>{students.map(s=><tr key={s.registrationId} className="border-t"><td className="p-3">{s.studentCode}</td><td className="p-3 font-medium">{s.name}</td>
            <td className="p-3"><Chip tone={s.status==='IN_PROGRESS'?'blue':s.status==='SUBMITTED'||s.status==='AUTO_SUBMITTED'?'green':'gray'}>{stateName(s.status)}</Chip></td>
            <td className="p-3">{s.progress}/{s.total} câu</td><td className="p-3 text-slate-500">{s.lastSave ? new Date(s.lastSave).toLocaleTimeString('vi-VN') : '—'}</td></tr>)}</tbody>
        </table>
        {!loading && !students.length && !error && <p className="text-center p-6 text-sm text-slate-500">Phòng chưa có sinh viên được đăng ký.</p>}
      </div>
      <p className="mt-4 text-xs text-slate-500">Khảo thí chỉ theo dõi trạng thái và số câu đã trả lời; không thể xem nội dung câu trả lời qua luồng giám sát.</p>
    </section>
  </div>;
}
