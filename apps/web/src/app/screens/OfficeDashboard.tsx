"use client";
import { useState } from "react";
import { RoomMonitorModal } from "../RoomMonitorModal";
import { B, C, Heading, isLiveExamRoom } from "../ExamUI";
import type { ScreenModel } from "../ExamApp";
import type { D } from "../ExamUI";
export function OfficeDashboard({ model }: { model: ScreenModel }) {
  const { api, now, data, run, refresh, busy, error } = model;
  const [watchedRoomId, setWatchedRoomId] = useState("");
  const overview = data.overview;
  const rooms: D[] | undefined = Array.isArray(data.rooms) ? data.rooms : undefined;
  const initialLoading = !Object.keys(data).length && !error;
  const unavailableText = initialLoading
    ? "Đang tải dữ liệu…"
    : error ? "Không tải được dữ liệu. Hãy thử làm mới." : "Chưa có dữ liệu.";
  const watchedRoom = rooms?.find(room => room.id === watchedRoomId);
  const currentRooms = rooms?.filter(room => isLiveExamRoom(room, now)) || [];
  const liveCampaigns = new Map<string | null, { name: string; rooms: D[] }>();
  for (const room of currentRooms) {
    const campaign = room.session_subject_id_relation?.session_id_relation?.campaign_id_relation;
    const id = typeof campaign?.id === "string" && campaign.id.trim() ? campaign.id : null;
    const group: { name: string; rooms: D[] } = liveCampaigns.get(id) || {
      name: typeof campaign?.name === "string" && campaign.name.trim()
        ? campaign.name : id ? "Đợt thi chưa có tên" : "Chưa xác định đợt thi",
      rooms: [],
    };
    group.rooms.push(room);
    liveCampaigns.set(id, group);
  }
  // Missing campaign IDs must not silently undercount the number of live campaigns.
  const liveCampaignCount = rooms && !liveCampaigns.has(null) ? liveCampaigns.size : undefined;
  const count = (value: unknown) => typeof value === "number" && Number.isInteger(value) && value >= 0
    ? value.toLocaleString("vi-VN") : "—";
  const byType: D[] | undefined = Array.isArray(overview?.byType) ? overview.byType : undefined;
  const typeNames: Record<string, string> = {
    MCQ_SINGLE: "Trắc nghiệm một đáp án",
    MCQ_MULTI: "Trắc nghiệm nhiều đáp án",
    ESSAY: "Tự luận",
  };

  return (
    <div className="space-y-5" aria-busy={initialLoading || busy}>
      <Heading title="Tổng quan hoạt động" action={
        <button className={B} disabled={busy || initialLoading} onClick={() => run(refresh)}>
          {busy ? "Đang làm mới…" : "Làm mới dữ liệu"}
        </button>
      } />
      {initialLoading && <p role="status" className="text-sm text-slate-500">Đang tải dữ liệu tổng quan…</p>}
      {error && <p role="status" className="text-sm text-amber-700">
        {Object.keys(data).length
          ? "Không thể làm mới. Đang hiển thị dữ liệu từ lần tải thành công gần nhất."
          : "Không tải được dữ liệu tổng quan. Hãy thử làm mới."}
      </p>}
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          { label: "Tổng đợt thi đã tạo", value: overview?.campaigns },
          { label: "Tổng hồ sơ sinh viên", value: overview?.students },
          { label: "Đợt có phòng đang thi", value: liveCampaignCount },
          { label: "Phòng đang thi", value: rooms ? currentRooms.length : undefined },
        ].map(({ label, value }) => <section className={C} key={label}>
          <div className="text-slate-500 text-sm">{label}</div>
          <div className="text-4xl mt-5 font-bold text-slate-900">{count(value)}</div>
          <div className="h-1 rounded bg-blue-100 mt-5" />
        </section>)}
      </div>
      <section className="rounded-2xl border border-blue-100 bg-blue-50/70 p-4">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
          <h3 className="font-bold text-sm">Đợt và phòng đang thi</h3>
          <span className="text-xs text-slate-500">Chỉ tải dữ liệu giám sát khi mở</span>
        </div>
        {!rooms ? <p className="text-sm text-slate-500">{unavailableText}</p>
          : !currentRooms.length ? <p className="text-sm text-slate-500">Không có phòng đang thi.</p>
          : <div className="space-y-3">
            {liveCampaigns.has(null) && <p className="text-sm text-amber-700">Chưa đủ thông tin để đếm chính xác số đợt có phòng đang thi.</p>}
            {[...liveCampaigns].map(([id, group]) => <div key={id || "unknown-campaign"}>
              <h4 className="font-semibold text-sm mb-2 break-words">{group.name}</h4>
              <div className="flex flex-wrap gap-2">{group.rooms.map(room => <button
                type="button" key={room.id}
                className="rounded-lg bg-white border px-3 py-2 text-sm font-semibold text-blue-800 break-words max-w-full"
                onClick={() => setWatchedRoomId(room.id)}
              >{room.room_id_relation?.name || room.room_id_relation?.code || "Phòng chưa có tên"} · Theo dõi</button>)}</div>
            </div>)}
          </div>}
      </section>
      <section className={C}>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-5">
          {[
            ["questions", "Câu hỏi đang hoạt động trong ngân hàng"],
            ["rooms", "Tổng phòng theo phiên"],
            ["attempts", "Tổng lượt thi đã ghi nhận"],
            ["proctors", "Giám thị"],
            ["graders", "Giảng viên chấm"],
            ["pendingEssays", "Bài chờ chấm tự luận"],
          ].map(([key, label]) => <div className="border rounded-xl p-3" key={key}>
            <p className="text-sm text-slate-500">{label}</p>
            <b className="text-2xl">{count(overview?.[key])}</b>
          </div>)}
        </div>
        <p className="text-xs text-slate-500 mb-5">Phòng theo phiên và lượt thi gồm dữ liệu đã ghi nhận trong toàn hệ thống. Lượt thi không phải số sinh viên duy nhất và có thể gồm lượt được ghi nhận vắng thi.</p>
        <h3 className="font-semibold mb-2">Số lượng câu hỏi theo loại</h3>
        {!byType ? <p className="text-sm text-slate-500">{unavailableText}</p>
          : !byType.length ? <p className="text-sm text-slate-500">
            {overview?.questions === 0 ? "Chưa có câu hỏi đang hoạt động." : "Chưa có dữ liệu phân bố câu hỏi."}
          </p> : byType.map(item => {
            const validCount = typeof item.count === "number" && Number.isInteger(item.count) && item.count >= 0;
            const total = overview?.questions;
            return <div className="mb-2" key={item.type}>
              <div className="flex justify-between text-sm gap-3"><span>{typeNames[item.type] || item.type}</span><b>{count(item.count)}</b></div>
              {validCount && typeof total === "number" && total > 0 && <div className="h-3 bg-slate-100 rounded overflow-hidden">
                <div className="h-full bg-blue-600" style={{ width: `${Math.min(100, item.count / total * 100)}%` }} />
              </div>}
            </div>;
          })}
      </section>
      {watchedRoom && <RoomMonitorModal api={api} room={watchedRoom} onClose={() => setWatchedRoomId("")} />}
    </div>
  );
}
