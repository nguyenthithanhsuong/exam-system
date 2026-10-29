"use client";
import { useState } from "react";
import { RoomMonitorModal } from "../RoomMonitorModal";
import { isLiveExamRoom } from "../ExamUI";
import type { ScreenModel } from "../ExamApp";
import type { D } from "../ExamUI";
import { Heading, Chip, CampaignDetail, PaperQuestionPicker, API, I, B, C, vietnamDateTimeToIso, displayVietnamDateTime, initQ, errorMessage, formatScore, stateName, menus } from "../ExamUI";
import { RulesPanel, AccountsPanel, GradingAdminPanel, GradingWorkspace, RoomEventPanel, IncidentDashboard, SettingsPanel } from "../ExtraPanels";
export function OfficeAssignments({ model }: { model: ScreenModel }) {
  const { api, data, busy, selectedCampaign, setSelectedCampaign, selectedStudents, setSelectedStudents, studentsExpanded, setStudentsExpanded, selectedProctor, setSelectedProctor, selectedRoom, setSelectedRoom, minutes, setMinutes, startTimeVN, setStartTimeVN, now, autoRoomIds, setAutoRoomIds, autoAssignProctors, setAutoAssignProctors, sheetPreview, sheetFileBase64, sheetExamName, previewStudentXlsx, confirmStudentXlsx, autoSchedule, schedule } = model;
  const [watchedRoomId, setWatchedRoomId] = useState("");
  const watchedRoom = (data.rooms || []).find((room:D)=>room.id === watchedRoomId);

  return (
                <>
                  <Heading
                    title="Phân phòng & phân công"
                    sub="Đặt lịch thi theo giờ Việt Nam (GMT+7), phân phòng và phân công giám thị"
                  />
                  <div className="grid xl:grid-cols-[420px_1fr] gap-5">
                    <section className={`${C} space-y-4`}>
                      <label className="block font-semibold text-sm">
                        Đợt thi
                        <select
                          className={`${I} mt-2`}
                          value={selectedCampaign}
                          onChange={(e) => setSelectedCampaign(e.target.value)}
                        >
                          <option value="">-- Chọn đợt --</option>
                          {(data.campaigns || []).map((c: D) => (
                            <option key={c.id} value={c.id}>
                              {c.name}
                            </option>
                          ))}
                        </select>
                      </label>
                      <label className="block font-semibold text-sm">
                        Giám thị được phân công
                        <select
                          className={`${I} mt-2`}
                          value={selectedProctor}
                          onChange={(e) => setSelectedProctor(e.target.value)}
                        >
                          {(data.proctors || []).map((p: D) => (
                            <option key={p.id} value={p.id}>
                              {p.user_id_relation.full_name}
                            </option>
                          ))}
                        </select>
                      </label>
                      <label className="block font-semibold text-sm">
                        Phòng vật lý
                        <select
                          className={`${I} mt-2`}
                          value={selectedRoom}
                          onChange={(e) => setSelectedRoom(e.target.value)}
                        >
                          <option value="">Phòng mặc định</option>
                          {(data.examRooms || [])
                            .filter((r: D) => r.status === "ACTIVE")
                            .map((r: D) => (
                              <option key={r.id} value={r.id}>
                                {r.name}
                              </option>
                            ))}
                        </select>
                      </label>
                      <label className="block font-semibold text-sm">
                        Thời gian làm bài (phút)
                        <input
                          className={`${I} mt-2`}
                          type="number"
                          min="5"
                          max="180"
                          value={minutes}
                          onChange={(e) => setMinutes(Number(e.target.value))}
                        />
                      </label>
                      <label className="block font-semibold text-sm">
                        Ngày và giờ bắt đầu thi (GMT+7 · Asia/Ho_Chi_Minh)
                        <input
                          className={`${I} mt-2`}
                          type="datetime-local"
                          step="60"
                          value={startTimeVN}
                          onChange={(e) => setStartTimeVN(e.target.value)}
                        />
                      </label>
                      <p className="border rounded-xl p-3 text-sm">Đề được mở tự động khi đến giờ thi đã đặt (theo quyết định mới của Supervisor).</p>
                      <div className="rounded-xl border p-3 space-y-3">
                        <h3 className="font-bold text-sm">Nhập Excel sinh viên: Kỳ thi, STT, MSSV, Họ và Tên, Lớp, Email, SDT</h3>
                        <input type="file" accept=".xlsx" className="w-full text-sm" onChange={e=>{const file=e.target.files?.[0];if(file)void previewStudentXlsx(file)}}/>
                        {sheetPreview.length>0 && <div className="text-xs max-h-40 overflow-y-auto space-y-1">
                          <b>Kỳ thi trong file: {sheetExamName || 'Chưa ghi'} · {sheetPreview.filter((r:D)=>!r.issue).length}/{sheetPreview.length} dòng hợp lệ</b>
                          <p>Dự kiến tạo mới: {sheetPreview.filter((r:D)=>r.action==='CREATE'&&!r.issue).length} · Đã tồn tại: {sheetPreview.filter((r:D)=>r.action==='EXISTS'&&!r.issue).length} · Gắn tài khoản: {sheetPreview.filter((r:D)=>r.action==='LINK'&&!r.issue).length}</p>
                          {sheetPreview.filter((r:D)=>r.issue).map((r:D)=><p key={r.row} className="text-rose-700">Dòng {r.row}, MSSV {r.studentCode}: {r.issue}</p>)}
                        </div>}
                        <button className={`${B} w-full`} disabled={busy||!sheetFileBase64||!sheetPreview.length||sheetPreview.some((r:D)=>r.issue)} onClick={confirmStudentXlsx}>Xác nhận import và tự tạo tài khoản còn thiếu</button>
                        <p className="text-xs text-amber-800">Chỉ tạo tài khoản khi bấm xác nhận. Mật khẩu khởi tạo là <b>password</b> (chỉ dùng demo, phải đổi trước khi sử dụng thực tế). Sau import có thể tự chọn danh sách SV để phân phòng.</p>
                        <p className="text-xs font-semibold">Chọn các phòng vật lý để tạo phòng ảo trong phiên</p>
                        <div className="max-h-32 overflow-y-auto space-y-1">
                          {(data.examRooms||[]).filter((room:D)=>room.status==='ACTIVE').map((room:D)=><label className="flex items-center gap-2 text-xs" key={room.id}><input type="checkbox" checked={autoRoomIds.includes(room.id)} onChange={e=>setAutoRoomIds(old=>e.target.checked?[...old,room.id]:old.filter(id=>id!==room.id))}/>{room.code} — {room.name} ({room.capacity??'?'} chỗ)</label>)}
                        </div>
                        <label className="text-xs flex gap-2 items-center"><input type="checkbox" checked={autoAssignProctors} onChange={e=>setAutoAssignProctors(e.target.checked)}/>Tự gán giám thị (yêu cầu đủ GT hợp lệ)</label>
                        <button className={`${B} w-full`} disabled={busy||!selectedCampaign||!startTimeVN||!selectedStudents.length||!autoRoomIds.length} onClick={autoSchedule}>Tạo phiên và tự phân {selectedStudents.length} SV vào {autoRoomIds.length} phòng</button>
                        <p className="text-xs text-slate-500">Excel phải khớp tên đợt thi đang chọn. Các dòng trùng email/MSSV hoặc mâu thuẫn tài khoản sẽ bị chặn để đối chiếu; không tự ghi đè dữ liệu.</p>
                      </div>
                      <p className="text-xs text-slate-500">Thời gian được hiểu cố định là GMT+7, kể cả khi máy đang ở múi giờ khác. Sinh viên không thể vào làm bài trước giờ bắt đầu.</p>
                      {selectedStudents.length === 0 && <p className="text-sm font-semibold text-amber-700">Chưa chọn sinh viên. Mở rộng danh sách sinh viên bên phải để chọn trước khi tạo phiên.</p>}
                      <button
                        className={`${B} w-full`}
                        disabled={busy || !selectedCampaign || !startTimeVN || selectedStudents.length === 0}
                        onClick={schedule}
                      >
                        Tạo phiên & phân công (
                        {selectedStudents.length} SV)
                      </button>
                      <p className="text-xs text-slate-500">
                        Bắt buộc chọn ít nhất 1 sinh viên trước khi phân phòng. Hệ thống kiểm tra trùng lịch phòng, giám thị và sinh viên tại API.
                      </p>
                    </section>
                    <section className={C}>
                      <button
                        type="button"
                        className="mb-4 flex w-full items-center justify-between gap-3 text-left"
                        aria-expanded={studentsExpanded}
                        aria-controls="assignment-student-list"
                        onClick={() => setStudentsExpanded((expanded) => !expanded)}
                      >
                        <span className="font-bold">
                          Danh sách sinh viên ({selectedStudents.length} đã chọn)
                        </span>
                        <span className="flex shrink-0 items-center gap-2 text-sm font-semibold text-blue-700">
                          {studentsExpanded ? "Thu gọn" : "Mở rộng"}
                          <span aria-hidden="true">{studentsExpanded ? "▴" : "▾"}</span>
                        </span>
                      </button>
                      {studentsExpanded && (
                        <div id="assignment-student-list">
                        <div className="flex gap-2 mb-3">
                          <button
                            className="text-sm text-blue-700 font-semibold"
                            onClick={() =>
                              setSelectedStudents(
                                (data.students || []).map((x: D) => x.id),
                              )
                            }
                          >
                            Chọn tất cả
                          </button>
                          <button
                            className="text-sm text-slate-500"
                            onClick={() => setSelectedStudents([])}
                          >
                            Bỏ chọn
                          </button>
                        </div>
                        <div className="space-y-2">
                          {(data.students || []).map((s: D) => (
                            <label
                              key={s.id}
                              className="flex items-center gap-3 border rounded-xl p-3 cursor-pointer"
                            >
                              <input
                                type="checkbox"
                                checked={selectedStudents.includes(s.id)}
                                onChange={(e) =>
                                  setSelectedStudents((a) =>
                                    e.target.checked
                                      ? [...a, s.id]
                                      : a.filter((x) => x !== s.id),
                                  )
                                }
                              />
                              <div>
                                <p className="text-sm font-semibold">
                                  {s.user_id_relation.full_name}
                                </p>
                                <p className="text-xs text-slate-500">
                                  {s.student_code} · {s.user_id_relation.email || s.user_id_relation.username}
                                </p>
                              </div>
                            </label>
                          ))}
                        </div>
                        </div>
                      )}
                      <div className="mt-6">
                        <h3 className="font-bold mb-3">Phiên đã phân phòng</h3>
                        {(data.rooms || []).map((r: D) => (
                          <div className="border-b py-3 text-sm" key={r.id}>
                            <strong>{r.room_id_relation?.name}</strong> ·{" "}
                            {r.exam_registrations_session_room_id_rel?.length ||
                              0}{" "}
                            SV <Chip tone="gray">{r.status}</Chip>
                            <p className="text-xs text-slate-500 mt-1">
                              {r.session_subject_id_relation?.session_id_relation?.campaign_id_relation?.name || '—'}
                              {' · '}{r.session_subject_id_relation?.campaign_subject_id_relation?.subject_id_relation?.name || '—'}
                            </p>
                            {isLiveExamRoom(r, now) ? <button type="button" className="mt-2 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-800" onClick={()=>setWatchedRoomId(r.id)}>Giám sát trực tiếp</button> :
                              <p className="mt-1 text-xs text-slate-500">{new Date(r.session_subject_id_relation?.end_time || 0).getTime() <= now ? 'Phiên thi đã kết thúc' : 'Chưa đến giờ giám sát'}</p>}
                            <p className="text-xs text-slate-500 mt-1">
                              Bắt đầu: {displayVietnamDateTime(r.session_subject_id_relation?.session_id_relation?.start_time)} (GMT+7)
                              {' · '}{r.released_at ? (new Date(r.released_at).getTime() > Date.now() ? 'Tự động theo lịch' : 'Đề đã phát') : 'Chờ giám thị phát đề'}
                            </p>
                          </div>
                        ))}
                      </div>
                    </section>
                  </div>
                  {watchedRoom && <RoomMonitorModal api={api} room={watchedRoom} onClose={()=>setWatchedRoomId("")}/>}
                </>
              );
}
