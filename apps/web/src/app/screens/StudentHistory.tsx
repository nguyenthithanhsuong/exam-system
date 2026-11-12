"use client";
import type { ScreenModel } from '../ExamApp';
import { C, displayVietnamDateTime, type D } from '../ExamUI';
import { isStudentHistory } from '../role-workflows';
export function StudentHistory({ model }: { model: ScreenModel }) {
  const { data, now, run, refresh } = model;
  const rows: D[] = now > 0 ? (data.registrations || []).filter((r: D) => isStudentHistory(r, now)) : [];
  return <div className="space-y-4"><div className="flex flex-wrap justify-between gap-3"><div><h2 className="text-xl font-bold">Lịch sử thi</h2><p className="text-sm text-slate-500 mt-1">Chỉ thông tin chung về kỳ thi đã hoàn thành</p></div><button className="rounded-lg border border-slate-200 px-3 py-2 text-sm" onClick={() => run(refresh)}>Làm mới</button></div>
    {now === 0 && <p className="text-sm text-slate-500">Đang đồng bộ thời gian...</p>}
    <div className="grid gap-3">{rows.map((r: D) => {
      const room = r.session_room_id_relation;
      const ss = room?.session_subject_id_relation;
      const submitted = r.exam_attempts_registration_id_rel?.status;
      const status = r.status === 'ABSENT' ? 'Vắng thi' : submitted === 'EXPELLED' ? 'Đình chỉ' : ['SUBMITTED','AUTO_SUBMITTED'].includes(submitted) ? 'Đã nộp bài' : 'Đã hết giờ';
      return <article key={r.id} className={`${C} space-y-2`}><div className="flex flex-wrap items-center justify-between gap-2"><h3 className="font-semibold">{ss?.session_id_relation?.campaign_id_relation?.name || ss?.paper_id_relation?.title || 'Kỳ thi'}</h3><span className="rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold px-2.5 py-1">{status}</span></div>
        <p className="text-sm text-slate-600">Phòng: {room?.room_id_relation?.name || '—'} · Phiên: {ss?.session_id_relation?.code || '—'}</p>
        <p className="text-sm text-slate-600">{displayVietnamDateTime(ss?.session_id_relation?.start_time)} – {displayVietnamDateTime(ss?.end_time)}</p>
      </article>;
    })}{now > 0 && !rows.length && <section className={`${C} text-sm text-slate-500`}>Chưa có lịch sử thi.</section>}</div>
  </div>;
}
