"use client";
import { useMemo, useState } from "react";
import { RoomMonitorModal } from "../RoomMonitorModal";
import { isLiveExamRoom } from "../ExamUI";
import type { ScreenModel } from "../ExamApp";
import type { D } from "../ExamUI";
import { Heading, Chip, I, B, C, vietnamDateTimeToIso, displayVietnamDateTime } from "../ExamUI";

type RoomPlan = { roomId: string; count: number; proctorId: string };

function safeVietnamTimestamp(value: string): number {
  try { return Date.parse(vietnamDateTimeToIso(value)); }
  catch { return Number.NaN; }
}

function vietnamEnd(startLocal: string, minutes: number) {
  if (!startLocal || !Number.isFinite(minutes)) return "";
  const timestamp = safeVietnamTimestamp(startLocal);
  return Number.isFinite(timestamp) ? new Date(timestamp + minutes * 60000 + 7 * 3600000).toISOString().slice(0, 16) : "";
}

function distributeStudents(total: number, rooms: D[], preferred: number): RoomPlan[] {
  if (!rooms.length || total < rooms.length || rooms.some(r => !Number.isInteger(Number(r.capacity)) || Number(r.capacity) <= 0)) return [];
  if (rooms.reduce((sum, r) => sum + Number(r.capacity), 0) < total) return [];
  // Prefer balanced rooms. For example, 50 people / 3 rooms -> [18, 18, 14]
  // when the configured per-room target is 18, not [48, 1, 1].
  if (preferred * rooms.length < total) return [];
  const balancedLimit = Math.min(preferred, 2 * Math.ceil(Math.ceil(total / rooms.length) / 2));
  const result: RoomPlan[] = [];
  let remaining = total;
  for (let index = 0; index < rooms.length; index++) {
    const stillNeedRooms = rooms.length - index - 1;
    const capacity = Number(rooms[index].capacity);
    const laterCapacity = rooms.slice(index + 1).reduce((n, r) => n + Number(r.capacity), 0);
    const minimum = Math.max(1, remaining - laterCapacity);
    const target = index === rooms.length - 1 ? remaining : Math.min(balancedLimit, remaining - stillNeedRooms);
    const count = Math.min(capacity, Math.max(minimum, target));
    if (count < 1 || remaining - count < stillNeedRooms) return [];
    result.push({ roomId: String(rooms[index].id), count, proctorId: "" });
    remaining -= count;
  }
  return remaining === 0 ? result : [];
}

export function OfficeAssignments({ model }: { model: ScreenModel }) {
  const {
    api, data, busy, run, refresh, setInfo, selectedCampaign, setSelectedCampaign,
    selectedStudents, setSelectedStudents,
    studentsExpanded, setStudentsExpanded, minutes, setMinutes, startTimeVN, setStartTimeVN,
    now, sheetPreview, sheetFileBase64, sheetExamName, previewStudentXlsx, confirmStudentXlsx,
  } = model;
  const [watchedRoomId, setWatchedRoomId] = useState("");
  const [roomCount, setRoomCount] = useState(3);
  const [maxPerRoom, setMaxPerRoom] = useState(17);
  const [plans, setPlans] = useState<RoomPlan[]>([]);
  const [assignmentMode, setAssignmentMode] = useState<"auto" | "manual">("auto");
  const [endTimeManual, setEndTimeManual] = useState(false);
  const [endTimeValue, setEndTimeValue] = useState("");
  const [newRoomVisible, setNewRoomVisible] = useState(false);
  const [roomForm, setRoomForm] = useState({ code: "", name: "", location: "", capacity: 30, roomType: "COMPUTER" });
  const [selectedViewRoom, setSelectedViewRoom] = useState<number | null>(null);

  const usableRooms: D[] = (data.examRooms || []).filter((r: D) => r.status === "ACTIVE" && Number(r.capacity) > 0);
  const proctors: D[] = data.proctors || [];
  const studentById = new Map<string, D>((data.students || []).map((s: D) => [String(s.id), s]));
  const sortedStudents = useMemo(() => [...new Set(selectedStudents)].sort((left, right) => {
    const a = studentById.get(left), b = studentById.get(right);
    return String(a?.user_id_relation?.full_name || a?.student_code || "").localeCompare(
      String(b?.user_id_relation?.full_name || b?.student_code || ""), "vi");
  }), [selectedStudents, data.students]);
  const suggestedEnd = vietnamEnd(startTimeVN, minutes);
  const endTimeVN = endTimeManual ? endTimeValue : suggestedEnd;
  const perRoomStudents = useMemo(() => {
    let offset = 0;
    return plans.map(p => {
      const ids = sortedStudents.slice(offset, offset + (Number.isInteger(p.count) && p.count > 0 ? p.count : 0));
      offset += ids.length;
      return ids;
    });
  }, [plans, sortedStudents]);
  const allocated = plans.reduce((sum, p) => sum + (Number.isInteger(p.count) ? p.count : 0), 0);
  const uniqueRooms = new Set(plans.map(p => p.roomId)).size === plans.length;
  const validCapacities = plans.every(p => {
    const r = usableRooms.find(room => room.id === p.roomId);
    return !!r && Number.isInteger(p.count) && p.count > 0 && p.count <= Number(r.capacity);
  });
  const proctorIds = plans.map(p => p.proctorId);
  const validProctors = assignmentMode === "auto"
    ? proctors.length >= plans.length
    : (proctorIds.every(Boolean) && new Set(proctorIds).size === proctorIds.length &&
      proctorIds.every(id => proctors.some(p => p.id === id)));
  const hasValidTimes = Boolean(startTimeVN && endTimeVN && safeVietnamTimestamp(endTimeVN) > safeVietnamTimestamp(startTimeVN) &&
    safeVietnamTimestamp(endTimeVN) - safeVietnamTimestamp(startTimeVN) === minutes * 60000);
  const validationIssues = [
    !selectedCampaign && "Chưa chọn đợt thi.",
    (!plans.length || plans.length !== roomCount) && "Chưa tạo phương án chia đủ số phòng đã chọn.",
    !sortedStudents.length && "Chưa chọn sinh viên.",
    allocated !== sortedStudents.length && `Tổng sĩ số đã chia ${allocated}/${sortedStudents.length}; cần đúng ${sortedStudents.length} sinh viên.`,
    !uniqueRooms && "Có phòng vật lý bị chọn trùng.",
    !validCapacities && "Sĩ số một hoặc nhiều phòng vượt sức chứa hoặc phòng không hợp lệ.",
    !hasValidTimes && "Giờ kết thúc phải bằng giờ bắt đầu + thời lượng làm bài.",
    hasValidTimes && safeVietnamTimestamp(startTimeVN) <= Date.now() && "Giờ bắt đầu phải nằm trong tương lai.",
    assignmentMode === "auto" && proctors.length < plans.length &&
      `Cần ${plans.length} GT, hệ thống chỉ tìm thấy ${proctors.length} GT đang hoạt động có hồ sơ giảng viên.`,
    assignmentMode === "manual" && !validProctors &&
      "Hãy chọn một GT hợp lệ, khác nhau cho từng phòng.",
  ].filter((issue): issue is string => typeof issue === "string");
  const canCommit = validationIssues.length === 0 && !busy;
  const watchedRoom = (data.rooms || []).find((r: D) => r.id === watchedRoomId);

  // The plan is a preview only: changing selection cannot silently commit a stale allocation.
  const changeStudents = (next: string[]) => { setSelectedStudents(next); setPlans([]); setSelectedViewRoom(null); };
  const changeCampaign = (next: string) => { setSelectedCampaign(next); setPlans([]); };
  const makePlan = () => {
    if (!sortedStudents.length) return setInfo("Chọn sinh viên trước khi chia phòng.");
    if (!Number.isInteger(roomCount) || roomCount < 1 || roomCount > 20 || roomCount > sortedStudents.length)
      return setInfo("Số phòng phải từ 1–20 và không vượt tổng sinh viên.");
    if (!Number.isInteger(maxPerRoom) || maxPerRoom < 1) return setInfo("Nhập số sinh viên dự kiến mỗi phòng hợp lệ.");
    if (usableRooms.length < roomCount) return setInfo(`Chưa đủ phòng vật lý: cần ${roomCount}, hiện có ${usableRooms.length}. Tạo thêm phòng ngay bên dưới.`);
    const chosen = [...usableRooms].sort((a, b) => Number(b.capacity) - Number(a.capacity)).slice(0, roomCount);
    const proposal = distributeStudents(sortedStudents.length, chosen, maxPerRoom);
    if (!proposal.length) return setInfo("Không thể chia với sức chứa phòng đang có. Hãy tạo phòng lớn hơn hoặc giảm số phòng.");
    setPlans(proposal); setSelectedViewRoom(null);
    setInfo(`Đã lập phương án chia ${sortedStudents.length} sinh viên: ${proposal.map((p, i) => `Phòng ${i + 1}: ${p.count}`).join(" · ")}. Chưa lưu vào DB.`);
  };
  const createRoom = () => run(async () => {
    const code = roomForm.code.trim(), name = roomForm.name.trim();
    if (!code || !name || !Number.isInteger(roomForm.capacity) || roomForm.capacity < 1)
      throw Error("Cần mã, tên phòng và sức chứa hợp lệ.");
    await api("/exam-rooms", "POST", { ...roomForm, code, name });
    await refresh(); setNewRoomVisible(false); setRoomForm({ code: "", name: "", location: "", capacity: 30, roomType: "COMPUTER" });
    setInfo("Đã tạo phòng vật lý mới. Nhấn Tự chia để cập nhật phương án.");
  });
  const commit = () => run(async () => {
    if (!canCommit) throw Error("Chưa chia đủ sinh viên, trùng phòng/giám thị hoặc ngày giờ không hợp lệ.");
    if (!window.confirm(`Xác nhận tạo phiên ${plans.length} phòng với ${allocated} sinh viên? Sau khi mở phòng sẽ không được thay danh sách.`)) return;
    const roomPlans = plans.map((p, index) => ({
      roomId: p.roomId, studentIds: perRoomStudents[index],
      ...(assignmentMode === "manual" ? { proctorId: p.proctorId } : {}),
    }));
    const result = await api(`/campaigns/${selectedCampaign}/auto-schedule`, "POST", {
      startTime: vietnamDateTimeToIso(startTimeVN),
      endTime: vietnamDateTimeToIso(endTimeVN), minutes,
      studentIds: sortedStudents, roomPlans, autoProctors: assignmentMode === "auto",
    });
    setInfo(`Đã tạo phiên và phân công GT cho ${result.registered} SV: ${result.distribution.map((d: D) => `${d.physicalRoom}: ${d.students} SV — GT ${d.proctorName || d.proctorId || "?"}`).join(" · ")}. Đề tự mở đúng giờ.`);
    setPlans([]); setSelectedViewRoom(null); await refresh();
  });

  return <>
    <Heading title="Phân phòng & phân công" sub="Chia sinh viên theo nhiều phòng, chỉnh sĩ số từng phòng rồi mới phân công giám thị" />
    <div className="grid xl:grid-cols-[minmax(0,1fr)_minmax(320px,0.85fr)] gap-5">
      <div className="min-w-0 space-y-5">
        <section className={`${C} space-y-4`}>
          <h3 className="font-bold text-lg">1. Đợt thi và thời gian</h3>
          <label className="block text-sm font-semibold">Đợt thi
            <select className={`${I} mt-2`} value={selectedCampaign} onChange={e => changeCampaign(e.target.value)}>
              <option value="">-- Chọn đợt --</option>
              {(data.campaigns || []).map((c: D) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </label>
          <div className="grid sm:grid-cols-3 gap-3">
            <label className="block text-sm font-semibold">Thời gian làm bài (phút)
              <input className={`${I} mt-2`} type="number" min={5} max={180} value={minutes} onChange={e => setMinutes(Number(e.target.value))} />
            </label>
            <label className="block text-sm font-semibold">Ngày và giờ bắt đầu (GMT+7)
              <input className={`${I} mt-2`} type="datetime-local" step={60} value={startTimeVN} onChange={e => setStartTimeVN(e.target.value)} />
            </label>
            <label className="block text-sm font-semibold">Ngày và giờ kết thúc (GMT+7)
              <input className={`${I} mt-2`} type="datetime-local" step={60} value={endTimeVN} onChange={e => { setEndTimeManual(true); setEndTimeValue(e.target.value); }} />
            </label>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <span>Ngày kết thúc mặc định = bắt đầu + thời gian làm bài. Hiện mỗi lượt thi dùng hạn nộp chung.</span>
            <button className="text-blue-700 font-semibold underline" type="button" onClick={() => setEndTimeManual(false)}>Tính lại giờ kết thúc</button>
          </div>
          {!hasValidTimes && (startTimeVN || endTimeVN) && <p className="text-xs text-amber-700">Giờ kết thúc phải đúng bằng bắt đầu cộng thời gian làm bài; nếu đổi thời lượng hãy bấm Tính lại.</p>}
        </section>
        <section className={`${C} space-y-3`}>
          <h3 className="font-bold text-lg">2. Danh sách sinh viên</h3>
          <p className="text-sm text-slate-600">Import Excel hoặc chọn các sinh viên hiện có. Chỉ xác nhận import mới tạo tài khoản còn thiếu.</p>
          <input type="file" accept=".xlsx" className="w-full text-sm" onChange={e => { const f = e.target.files?.[0]; if (f) { setPlans([]); void previewStudentXlsx(f); } }} />
          {sheetPreview.length > 0 && <div className="max-h-40 overflow-auto text-xs space-y-1 border rounded-xl p-3">
            <b>Kỳ thi: {sheetExamName || "Chưa ghi"} · {sheetPreview.filter((r: D) => !r.issue).length}/{sheetPreview.length} dòng hợp lệ</b>
            <p>Đã có: {sheetPreview.filter((r: D) => r.action === "EXISTS" && !r.issue).length} · Cần tạo: {sheetPreview.filter((r: D) => r.action === "CREATE" && !r.issue).length}</p>
            {sheetPreview.filter((r: D) => r.issue).map((r: D) => <p key={r.row} className="text-red-700">Dòng {r.row}: {r.issue}</p>)}
          </div>}
          <button className={`${B} w-full`} disabled={busy || !sheetFileBase64 || !sheetPreview.length || sheetPreview.some((r: D) => r.issue)} onClick={confirmStudentXlsx}>
            Xác nhận import / tạo tài khoản còn thiếu
          </button>
        </section>
        <section className={`${C} space-y-4`}>
          <h3 className="font-bold text-lg">3. Tự chia phòng</h3>
          <p className="text-sm text-slate-600">Đã chọn <b>{sortedStudents.length} SV</b>.</p>
          <div className="grid sm:grid-cols-2 gap-3">
            <label className="text-sm font-semibold">Số phòng muốn chia
              <input type="number" min={1} max={20} className={`${I} mt-2`} value={roomCount} onChange={e => { setRoomCount(Number(e.target.value)); setPlans([]); }} />
            </label>
            <label className="text-sm font-semibold">Số SV dự kiến / phòng
              <input type="number" min={1} className={`${I} mt-2`} value={maxPerRoom} onChange={e => { setMaxPerRoom(Number(e.target.value)); setPlans([]); }} />
            </label>
          </div>
          <button type="button" className={`${B} w-full`} disabled={busy || !sortedStudents.length} onClick={makePlan}>Tự chia {sortedStudents.length} SV vào {roomCount} phòng</button>
          <button type="button" className="w-full rounded-xl border px-4 py-2 text-sm font-semibold text-blue-700" onClick={() => setNewRoomVisible(v => !v)}>
            {newRoomVisible ? "− Đóng tạo phòng" : "+ Tạo phòng vật lý mới"}
          </button>
          {newRoomVisible && <div className="grid sm:grid-cols-2 gap-3 rounded-xl border p-3">
            <label className="text-sm">Mã phòng<input className={`${I} mt-1`} value={roomForm.code} onChange={e => setRoomForm(v => ({ ...v, code: e.target.value }))} /></label>
            <label className="text-sm">Tên phòng<input className={`${I} mt-1`} value={roomForm.name} onChange={e => setRoomForm(v => ({ ...v, name: e.target.value }))} /></label>
            <label className="text-sm">Vị trí<input className={`${I} mt-1`} value={roomForm.location} onChange={e => setRoomForm(v => ({ ...v, location: e.target.value }))} /></label>
            <label className="text-sm">Sức chứa<input className={`${I} mt-1`} type="number" min={1} value={roomForm.capacity} onChange={e => setRoomForm(v => ({ ...v, capacity: Number(e.target.value) }))} /></label>
            <label className="text-sm">Loại phòng<select className={`${I} mt-1`} value={roomForm.roomType} onChange={e => setRoomForm(v => ({ ...v, roomType: e.target.value }))}>
              <option value="COMPUTER">Phòng máy</option><option value="CLASSROOM">Phòng học</option><option value="OTHER">Khác</option>
            </select></label>
            <button className={`${B} self-end`} disabled={busy} onClick={createRoom}>Lưu phòng vật lý</button>
          </div>}
          {plans.length > 0 && <div className="space-y-3">
            <h4 className="font-semibold">Phương án phân phòng (chưa lưu)</h4>
            {plans.map((p, index) => {
              const room = usableRooms.find(r => r.id === p.roomId);
              return <div className="rounded-xl border p-3 space-y-2" key={index}>
                <div className="grid sm:grid-cols-[1fr_110px] gap-3">
                  <label className="text-xs font-semibold">Phòng {index + 1} — Phòng vật lý
                    <select className={`${I} mt-1`} value={p.roomId} onChange={e => setPlans(old => old.map((v, j) => j === index ? { ...v, roomId: e.target.value } : v))}>
                      {usableRooms.map(r => <option key={r.id} value={r.id}>{r.code} — {r.name} ({r.capacity} chỗ)</option>)}
                    </select>
                  </label>
                  <label className="text-xs font-semibold">Số sinh viên
                    <input className={`${I} mt-1`} type="number" min={1} max={room?.capacity || undefined} value={p.count} onChange={e => setPlans(old => old.map((v, j) => j === index ? { ...v, count: Number(e.target.value) } : v))} />
                  </label>
                </div>
                <button type="button" className="text-xs font-semibold text-blue-700" onClick={() => setSelectedViewRoom(selectedViewRoom === index ? null : index)}>
                  {selectedViewRoom === index ? "Ẩn danh sách" : `Xem ${perRoomStudents[index]?.length || 0} sinh viên dự kiến`}
                </button>
                {selectedViewRoom === index && <div className="max-h-36 overflow-y-auto rounded-lg bg-slate-50 p-2 text-xs space-y-1">
                  {(perRoomStudents[index] || []).map(studentId => { const s = studentById.get(studentId); return <p key={studentId}>{s?.student_code || studentId} — {s?.user_id_relation?.full_name || "—"}</p>; })}
                </div>}
              </div>;
            })}
            <p className={`text-sm font-semibold ${allocated === sortedStudents.length && uniqueRooms && validCapacities ? "text-emerald-700" : "text-rose-700"}`}>
              Đã chia {allocated}/{sortedStudents.length} SV · {uniqueRooms ? "Không trùng phòng" : "Trùng phòng vật lý"} · {validCapacities ? "Đúng sức chứa" : "Vượt sức chứa / phòng không hợp lệ"}
            </p>
          </div>}
        </section>
        {plans.length > 0 && <section className={`${C} space-y-3`}>
          <h3 className="font-bold text-lg">4. Phân công giám thị — sau khi chia phòng</h3>
          <div className="flex flex-wrap gap-4 text-sm">
            <label className="flex gap-2 items-center"><input type="radio" checked={assignmentMode === "auto"} onChange={() => setAssignmentMode("auto")} />Tự gán GT</label>
            <label className="flex gap-2 items-center"><input type="radio" checked={assignmentMode === "manual"} onChange={() => setAssignmentMode("manual")} />Gán GT thủ công</label>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm space-y-2">
            <p>Giám thị hợp lệ: <b>{proctors.length}</b> · Phòng cần phân: <b>{plans.length}</b></p>
            {proctors.length > 0 ? <p className="text-xs text-slate-600">{proctors.map(gt =>
              `${gt.user_id_relation?.full_name || gt.lecturer_code} (${gt.user_id_relation?.email || gt.lecturer_code})`).join(" · ")}</p> :
              <p className="text-xs text-rose-700">Chưa có GT khả dụng. Vào Khảo thí → Quản lý tài khoản để tạo/kiểm tra GT. Tài khoản phải ACTIVE, có vai trò GT và hồ sơ giảng viên.</p>}
            {assignmentMode === "auto" && <p className="text-xs text-slate-500">Hệ thống sẽ tự tìm GT chưa trùng lịch và gán mỗi phòng một người khi bạn xác nhận. Danh sách trên là GT đủ điều kiện, không phải lịch rảnh đã xác minh.</p>}
          </div>
          {assignmentMode === "manual" && plans.map((p, i) => <label key={i} className="block text-xs font-semibold">Giám thị phòng {i + 1}
            <select className={`${I} mt-1`} value={p.proctorId} onChange={e => setPlans(old => old.map((v, j) => j === i ? { ...v, proctorId: e.target.value } : v))}>
              <option value="">-- Chọn giám thị --</option>
              {proctors.map(gt => <option key={gt.id} value={gt.id} disabled={plans.some((other, j) => j !== i && other.proctorId === gt.id)}>{gt.user_id_relation?.full_name || gt.lecturer_code} — {gt.user_id_relation?.email || gt.lecturer_code}</option>)}
            </select>
          </label>)}
          {validationIssues.length > 0 && <div role="alert" className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900 space-y-1">
            <strong>Chưa thể xác nhận vì:</strong>
            {validationIssues.map((reason, i) => <p key={i}>• {reason}</p>)}
          </div>}
          <button type="button" className={`${B} w-full`} disabled={!canCommit} onClick={commit}>Xác nhận tạo phiên thi và phân công giám thị</button>
          <p className="text-xs text-slate-500">Lịch trùng sẽ được API kiểm tra lại khi tạo phiên. Không có sinh viên hay giám thị nào được phân công chỉ bằng thao tác xem trước.</p>
        </section>}
      </div>
      <section className={`${C} min-w-0 space-y-4`}>
        <button className="w-full flex items-center justify-between text-left" aria-expanded={studentsExpanded} onClick={() => setStudentsExpanded((v: boolean) => !v)}>
          <strong>Danh sách sinh viên ({selectedStudents.length} đã chọn)</strong>
          <span className="text-blue-700 text-sm font-semibold">{studentsExpanded ? "Thu gọn −" : "Mở rộng +"}</span>
        </button>
        {studentsExpanded && <>
          <div className="flex gap-4 text-sm">
            <button className="text-blue-700 font-semibold" onClick={() => changeStudents((data.students || []).map((s: D) => String(s.id)))}>Chọn tất cả</button>
            <button className="text-slate-500" onClick={() => changeStudents([])}>Bỏ chọn</button>
          </div>
          <div className="max-h-96 overflow-y-auto space-y-2">
            {(data.students || []).map((s: D) => <label key={s.id} className="flex gap-3 items-center rounded-xl border p-3 text-sm cursor-pointer">
              <input type="checkbox" checked={selectedStudents.includes(s.id)} onChange={e => changeStudents(e.target.checked ? [...selectedStudents, s.id] : selectedStudents.filter(id => id !== s.id))} />
              <span className="min-w-0"><strong>{s.user_id_relation?.full_name || "—"}</strong><br /><span className="text-xs text-slate-500">{s.student_code} · {s.user_id_relation?.email || "—"}</span></span>
            </label>)}
          </div>
        </>}
        <div className="border-t pt-4">
          <h3 className="font-bold mb-3">Các phiên đã phân phòng</h3>
          {(data.rooms || []).map((r: D) => <div className="border-b py-3 text-sm" key={r.id}>
            <strong>{r.room_id_relation?.name || "—"}</strong> · {r.exam_registrations_session_room_id_rel?.length || 0} SV <Chip tone="gray">{r.status}</Chip>
            <p className="text-xs text-slate-500 mt-1">{r.session_subject_id_relation?.session_id_relation?.campaign_id_relation?.name || "—"} · {r.session_subject_id_relation?.paper_id_relation?.title || r.session_subject_id_relation?.campaign_subject_id_relation?.subject_id_relation?.name || "—"}</p>
            <p className="text-xs text-slate-500">Bắt đầu: {displayVietnamDateTime(r.session_subject_id_relation?.session_id_relation?.start_time)} · Kết thúc: {displayVietnamDateTime(r.session_subject_id_relation?.end_time)}</p>
            {isLiveExamRoom(r, now) && <button type="button" className="mt-2 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-800" onClick={() => setWatchedRoomId(r.id)}>Giám sát trực tiếp</button>}
          </div>)}
        </div>
      </section>
    </div>
    {watchedRoom && <RoomMonitorModal api={api} room={watchedRoom} onClose={() => setWatchedRoomId("")} />}
  </>;
}
