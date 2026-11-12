"use client";
import type { ScreenModel } from "../ExamApp";
import type { D } from "../ExamUI";
import { Heading, B, C, displayVietnamDateTime, stateName } from "../ExamUI";
import { isStudentHistory } from "../role-workflows";
export function StudentExams({ model }: { model: ScreenModel }) {
  const { data, run, refresh, enter, now } = model;
  const upcoming = now > 0 ? (data.registrations || []).filter((r: D) => !isStudentHistory(r, now)) : [];
  return (
                <>
                  <Heading
                    title="Kỳ thi"
                    sub="Xem trước lịch và phòng thi; chỉ được vào thi từ giờ bắt đầu đến trước giờ kết thúc."
                    action={
                      <button className={B} onClick={() => run(refresh)}>
                        Làm mới
                      </button>
                    }
                  />
                  {now === 0 && <section className={`${C} text-sm text-slate-500`}>Đang đồng bộ thời gian...</section>}
                  {now > 0 && upcoming.length === 0 && (
                    <section className={`${C} text-sm text-slate-500`}>Không có kỳ thi chưa kết thúc. Xem mục Lịch sử thi để xem các phiên đã xong.</section>
                  )}
                  {upcoming.map((r: D) => {
                    const room = r.session_room_id_relation;
                    const ss = room?.session_subject_id_relation;
                    const startTime = new Date(ss?.session_id_relation?.start_time || 0).getTime();
                    const endTime = new Date(ss?.end_time || 0).getTime();
                    const attemptStatus = r.exam_attempts_registration_id_rel?.status || 'NOT_JOINED';
                    const finished = ['SUBMITTED','AUTO_SUBMITTED','EXPELLED'].includes(attemptStatus);
                    const ended = now >= endTime || !!room?.closed_at || room?.status === 'CLOSED' || r.status === 'ABSENT';
                    const started = now >= startTime && now < endTime && !ended;
                    const released = !!room?.opened_at && new Date(room.opened_at).getTime() <= now && !!room?.released_at && new Date(room.released_at).getTime() <= now;
                    const canEnter = started && released && !finished && !['CLOSED'].includes(ss?.status) && ss?.paper_id_relation?.status !== 'RETIRED';
                    const statusText = r.status === 'ABSENT' ? 'Vắng thi (0 điểm)' : finished ? 'Đã kết thúc bài thi' : ended ? 'Đã hết giờ / Không thể vào lại' : !started ? 'Chưa đến giờ bắt đầu' : !released ? 'Chờ hệ thống mở phòng' : 'Đang diễn ra';
                    return (
                      <section className={`${C} flex flex-wrap justify-between gap-4 items-center`} key={r.id}>
                        <div className="min-w-0">
                          <h3 className="font-bold text-lg">
                            {ss?.paper_id_relation?.title || ss?.campaign_subject_id_relation?.subject_id_relation?.name || 'Đợt thi'}
                          </h3>
                          <p className="text-sm text-slate-500 mt-1">
                            {room?.room_id_relation?.name || 'Chưa có tên phòng'} · {stateName(attemptStatus)}
                          </p>
                          <p className="text-sm text-slate-600 mt-2">
                            Bắt đầu: {displayVietnamDateTime(ss?.session_id_relation?.start_time)} · Kết thúc: {displayVietnamDateTime(ss?.end_time)}
                          </p>
                          <p className={`text-xs font-semibold mt-2 ${canEnter ? 'text-emerald-700' : ended || finished ? 'text-slate-500' : 'text-amber-700'}`}>
                            {statusText}
                          </p>
                        </div>
                        <button className={`${B} disabled:opacity-40 disabled:cursor-not-allowed`} disabled={!canEnter} title={canEnter ? 'Bắt đầu hoặc tiếp tục' : statusText} onClick={() => enter(r.id)}>
                          {canEnter ? 'Vào thi / Tiếp tục' : finished || ended ? 'Đã đóng' : 'Chưa đến giờ' }
                        </button>
                      </section>
                    );
                  })}
                </>
              );
}
