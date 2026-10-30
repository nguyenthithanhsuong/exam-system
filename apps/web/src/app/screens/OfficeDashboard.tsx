"use client";
import { useState } from "react";
import { RoomMonitorModal } from "../RoomMonitorModal";
import { isLiveExamRoom } from "../ExamUI";
import type { ScreenModel } from "../ExamApp";
import type { D } from "../ExamUI";
import { Heading, Chip, CampaignDetail, PaperQuestionPicker, API, I, B, C, vietnamDateTimeToIso, displayVietnamDateTime, initQ, errorMessage, formatScore, stateName, menus } from "../ExamUI";
import { RulesPanel, AccountsPanel, GradingAdminPanel, GradingWorkspace, RoomEventPanel, IncidentDashboard, SettingsPanel } from "../ExtraPanels";
export function OfficeDashboard({ model }: { model: ScreenModel }) {
  const { api, now, data, run, refresh } = model;
  const [watchedRoomId, setWatchedRoomId] = useState("");
  const watchedRoom = (data.rooms || []).find((room:D)=>room.id === watchedRoomId);
  const currentRooms = (data.rooms || []).filter((room:D)=>isLiveExamRoom(room, now));

  return (
                <>
                  <section className="mb-5 rounded-2xl border border-blue-100 bg-blue-50/70 p-4">
                <div className="flex items-center justify-between gap-3 mb-2"><h3 className="font-bold text-sm">Phòng thi đang diễn ra ({currentRooms.length})</h3><span className="text-xs text-slate-500">Chỉ tải dữ liệu giám sát khi mở</span></div>
                <div className="flex flex-wrap gap-2">{currentRooms.map((room:D)=><button type="button" key={room.id} className="rounded-lg bg-white border px-3 py-2 text-sm font-semibold text-blue-800" onClick={()=>setWatchedRoomId(room.id)}>{room.room_id_relation?.name || room.room_id_relation?.code} · Theo dõi</button>)}
                {!currentRooms.length && <span className="text-sm text-slate-500">Không có phòng đang thi.</span>}</div>
              </section>
              <Heading
                    title="Tổng quan hoạt động"
                    // sub="Thống kê tổng hợp dữ liệu đang lưu trong PostgreSQL"
                    action={
                      <button className={B} onClick={() => run(refresh)}>
                        Làm mới dữ liệu
                      </button>
                    }
                  />
                  <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
                    {[
                      ["questions", "Câu hỏi trong ngân hàng"],
                      ["campaigns", "Đợt thi đã tạo"],
                      ["rooms", "Phòng thi trong phiên"],
                      ["attempts", "Lượt thi"],
                    ].map(([key, label]) => (
                      <section className={C} key={key}>
                        <div className="text-slate-500 text-sm">{label}</div>
                        <div className="text-4xl mt-5 font-bold text-slate-900">
                          {data.overview?.[key] ?? "—"}
                        </div>
                        <div className="h-1 rounded bg-blue-100 mt-5" />
                      </section>
                    ))}
                  </div>
                  <section className={C}>
                    {/* <Heading title="Thống kê câu hỏi và tình trạng tổ chức" sub="Số liệu trực tiếp từ PostgreSQL"/> */}
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
                    {[["students","Tài khoản sinh viên"],["proctors","Giám thị"],["graders","Giảng viên chấm"],["activeCampaigns","Đợt đang hoạt động"],["pendingEssays","Bài chờ chấm tự luận"]].map(([k,label])=><div className="border rounded-xl p-3" key={k}><p className="text-sm text-slate-500">{label}</p><b className="text-2xl">{data.overview?.[k]??'—'}</b></div>)}
                    </div>
                    <h3 className="font-semibold mb-2">Số lượng câu hỏi theo loại</h3>
                    {(data.overview?.byType||[]).map((x:D)=><div className="mb-2" key={x.type}><div className="flex justify-between text-sm"><span>{x.type}</span><b>{x.count}</b></div><div className="h-3 bg-slate-100 rounded overflow-hidden"><div className="h-full bg-blue-600" style={{width:`${Math.min(100,x.count/Math.max(1,data.overview?.questions||1)*100)}%`}}/></div></div>)}
                  </section>
                  {watchedRoom && <RoomMonitorModal api={api} room={watchedRoom} onClose={()=>setWatchedRoomId("")}/>}
                </>
              );
}
