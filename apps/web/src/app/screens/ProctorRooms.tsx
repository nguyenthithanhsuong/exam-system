"use client";
import { useState } from "react";
import type { ScreenModel } from "../ExamApp";
import type { D } from "../ExamUI";
import { Heading, Chip, CampaignDetail, PaperQuestionPicker, API, I, B, C, vietnamDateTimeToIso, displayVietnamDateTime, initQ, errorMessage, formatScore, stateName, menus } from "../ExamUI";
import { RulesPanel, AccountsPanel, GradingAdminPanel, GradingWorkspace, RoomEventPanel, IncidentDashboard, SettingsPanel } from "../ExtraPanels";
export function ProctorRooms({ model }: { model: ScreenModel }) {
  const { data, monitorRoom, setMonitorRoom, monitor, setMonitor, now, api, run, refresh } = model;
  const [selectedStudent, setSelectedStudent] = useState<D | null>(null);
  const [activeRoomId, setActiveRoomId] = useState("");
  return (
            <>
              <Heading
                title="Phòng thi được phân công"
                sub="Theo dõi trạng thái và số câu đã lưu; không hiển thị đáp án hoặc điểm"
                action={
                  <button className={B} onClick={() => run(refresh)}>
                    Làm mới phòng
                  </button>
                }
              />
              {(data.rooms || []).length === 0 && <section className={`${C} text-sm text-slate-500`}>Bạn chưa được phân công phòng thi nào.</section>}
              {(data.rooms || []).map((r: D) => {
                const ss = r.session_subject_id_relation;
                const startTime = new Date(ss?.session_id_relation?.start_time || 0).getTime();
                const endTime = new Date(ss?.end_time || 0).getTime();
                const live = now >= startTime && now < endTime && !r.closed_at && r.status !== 'CLOSED' && ss?.status !== 'CLOSED' && !!r.opened_at && new Date(r.opened_at).getTime() <= now && !!r.released_at && new Date(r.released_at).getTime() <= now;
                const upcoming = now < startTime;
                const waiting = !upcoming && now < endTime && !live;
                return (
                <section className={`${C} space-y-4`} key={r.id}>
                  <div className="flex justify-between items-center gap-3">
                    <div>
                      <h3 className="text-lg font-bold">
                        {r.room_id_relation?.name}
                      </h3>
                      <p className="text-sm text-slate-500">
                        {
                          r.session_subject_id_relation?.paper_id_relation?.title ||
                          r.session_subject_id_relation?.campaign_subject_id_relation?.subject_id_relation?.name ||
                          "Đợt thi"
                        }{" "}
                        ·{" "}
                        {r.exam_registrations_session_room_id_rel?.length || 0}{" "}
                        thí sinh
                      </p>
                    </div>
                    <Chip
                      tone={
                        upcoming ? "amber" : live ? "green" : "gray"
                      }
                    >
                      {upcoming ? 'Sắp diễn ra' : live ? 'Đang thi' : waiting ? 'Chờ mở phòng' : 'Đã kết thúc'}
                    </Chip>
                  </div>
                  <p className="text-sm text-slate-600">Bắt đầu: {displayVietnamDateTime(ss?.session_id_relation?.start_time)} · Kết thúc: {displayVietnamDateTime(ss?.end_time)}</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="text-sm text-slate-600 self-center">Bạn có thể theo dõi danh sách, tiến độ trước và trong giờ thi; chỉ được xử lý sự cố khi phòng đang thi.</span>
                    <button
                      className="rounded-xl border px-4 py-2 text-sm font-semibold"
                      onClick={() => setMonitorRoom(monitorRoom === r.id ? "" : r.id)}
                    >
                      {monitorRoom === r.id ? "Dừng theo dõi" : "Theo dõi thời gian thực"}
                    </button>
                  </div>
                  {monitorRoom === r.id && (
                    <div className="border-t pt-4">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-semibold">Giám sát thí sinh</h4>
                        <div className="flex gap-2 items-center text-xs text-emerald-700">
                          <span className="animate-pulse h-2 w-2 bg-emerald-500 rounded-full" />
                          Tự cập nhật mỗi 2.5 giây
                        </div>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="text-sm w-full">
                          <thead className="bg-slate-50 text-left">
                            <tr>
                              {[
                                "MSSV",
                                "Họ tên",
                                "Trạng thái",
                                "Số câu đã trả lời",
                                "Lưu gần nhất",
                                "Thao tác",
                              ].map((t) => (
                                <th className="p-3" key={t}>
                                  {t}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {monitor.map((m: D) => (
                              <tr key={m.registrationId} className="border-t">
                                <td className="p-3">{m.studentCode}</td>
                                <td className="p-3 font-medium">{m.name}</td>
                                <td className="p-3">
                                  <Chip
                                    tone={
                                      m.status === "IN_PROGRESS"
                                        ? "blue"
                                        : m.status === "SUBMITTED"
                                          ? "green"
                                          : "gray"
                                    }
                                  >
                                    {stateName(m.status)}
                                  </Chip>
                                </td>
                                <td className="p-3">
                                  <div className="flex items-center gap-2">
                                    <div className="w-20 bg-slate-100 h-2 rounded">
                                      <div
                                        className="bg-blue-600 h-2 rounded"
                                        style={{
                                          width: `${m.total ? (100 * m.progress) / m.total : 0}%`,
                                        }}
                                      />
                                    </div>
                                    {m.progress}/{m.total}
                                  </div>
                                </td>
                                <td className="p-3 text-slate-500">
                                  {m.lastSave
                                    ? new Date(m.lastSave).toLocaleTimeString(
                                        "vi-VN",
                                      )
                                    : "—"}
                                </td>
                                <td className="p-3"><button type="button" disabled={!live} className="whitespace-nowrap rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-800 hover:bg-blue-100 disabled:opacity-40 disabled:cursor-not-allowed" title={!live ? 'Chỉ xử lý sự cố trong giờ thi' : 'Quản lý thí sinh'} onClick={() => {setActiveRoomId(r.id);setSelectedStudent(m);}}>Quản lý</button></td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <p className="text-xs text-slate-500 mt-3">
                        Giám thị không có API xem điểm, nội dung đáp án hay đáp
                        án đúng của SV.
                      </p>
                    </div>
                  )}
                </section>
              ); })}
              {selectedStudent && activeRoomId && (
                <div className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/50 p-4" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setSelectedStudent(null);}}>
                  <section className="w-full max-w-lg max-h-[85vh] overflow-y-auto bg-white rounded-2xl shadow-xl p-6" role="dialog" aria-modal="true" aria-label="Quản lý thí sinh">
                    <div className="flex justify-between items-center mb-4"><h3 className="font-bold text-lg">Thao tác thí sinh</h3><button type="button" className="rounded-lg border px-3 py-2 text-sm" onClick={()=>setSelectedStudent(null)}>Đóng</button></div>
                    <RoomEventPanel key={`${activeRoomId}:${selectedStudent.registrationId}`} api={api} roomId={activeRoomId} students={[selectedStudent]} initialRegistrationId={selectedStudent.registrationId} onSaved={()=>{
                      void api(`/rooms/${activeRoomId}/monitor`).then(setMonitor).catch(()=>{});
                    }}/>
                  </section>
                </div>
              )}
            </>
          );
}
