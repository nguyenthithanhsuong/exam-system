"use client";
import { useMemo, useState } from "react";
import { RoomMonitorModal } from "../RoomMonitorModal";
import type { ScreenModel } from "../ExamApp";
import type { D } from "../ExamUI";
import { Heading, I, B, C, vietnamDateTimeToIso, displayVietnamDateTime } from "../ExamUI";
import { RefreshAction } from "../RefreshAction";
import { eligibleForAssignment } from "../campaign-eligibility";
import { proctorAvailable, suggestedPerRoomCount } from "../office-room-planning";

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
    selectedStudents, minutes, setMinutes, startTimeVN, setStartTimeVN,
    now, sheetPreview, sheetFileBase64, sheetExamName, previewStudentXlsx, confirmStudentXlsx,
  } = model;
  const [watchedRoomId, setWatchedRoomId] = useState("");
  const [roomCount, setRoomCount] = useState(3);
  const [manualMaxPerRoom, setManualMaxPerRoom] = useState<number | null>(null);
  const [plans, setPlans] = useState<RoomPlan[]>([]);
  const [proctorChoices, setProctorChoices] = useState<Record<string, string>>({});
  const [autoProctorBusy, setAutoProctorBusy] = useState(false);
  const [endTimeManual, setEndTimeManual] = useState(false);
  const [endTimeValue, setEndTimeValue] = useState("");
  const [newRoomVisible, setNewRoomVisible] = useState(false);
  const [roomForm, setRoomForm] = useState({ code: "", name: "", location: "", capacity: 30, roomType: "COMPUTER" });
  const [selectedViewRoom, setSelectedViewRoom] = useState<number | null>(null);

  const usableRooms: D[] = (data.examRooms || []).filter((r: D) => r.status === "ACTIVE" && Number(r.capacity) > 0);
  const proctors: D[] = data.proctors || [];
  const eligibleCampaigns: D[] = (data.campaigns || []).filter((c: D) => eligibleForAssignment(c, now));
  const campaignReady = eligibleCampaigns.some(c => c.id === selectedCampaign);
  const studentById = useMemo(() => new Map<string, D>((data.students || []).map((s: D) => [String(s.id), s])), [data.students]);
  const sortedStudents = useMemo(() => [...new Set(selectedStudents)].sort((left, right) => {
    const a = studentById.get(left), b = studentById.get(right);
    return String(a?.user_id_relation?.full_name || a?.student_code || "").localeCompare(
      String(b?.user_id_relation?.full_name || b?.student_code || ""), "vi");
  }), [selectedStudents, studentById]);
  const maxPerRoom = manualMaxPerRoom ?? suggestedPerRoomCount(sortedStudents.length, roomCount);
  const suggestedEnd = vietnamEnd(startTimeVN, minutes);
  const endTimeVN = endTimeManual ? endTimeValue : suggestedEnd;
  const perRoomStudents = useMemo(() => plans.reduce<{ cursor: number; groups: string[][] }>((acc, plan) => {
    const count = Number.isInteger(plan.count) && plan.count > 0 ? plan.count : 0;
    const ids = sortedStudents.slice(acc.cursor, acc.cursor + count);
    return { cursor: acc.cursor + ids.length, groups: [...acc.groups, ids] };
  }, { cursor: 0, groups: [] }).groups, [plans, sortedStudents]);
  const allocated = plans.reduce((sum, p) => sum + (Number.isInteger(p.count) ? p.count : 0), 0);
  const uniqueRooms = new Set(plans.map(p => p.roomId)).size === plans.length;
  const validCapacities = plans.every(p => {
    const r = usableRooms.find(room => room.id === p.roomId);
    return !!r && Number.isInteger(p.count) && p.count > 0 && p.count <= Number(r.capacity);
  });
  const hasValidTimes = Boolean(startTimeVN && endTimeVN && safeVietnamTimestamp(endTimeVN) > safeVietnamTimestamp(startTimeVN) &&
    safeVietnamTimestamp(endTimeVN) - safeVietnamTimestamp(startTimeVN) === minutes * 60000);
  const validationIssues = [
    !campaignReady && "Chọn kỳ thi chưa bắt đầu và đã có đề tổng hợp được khóa.",
    (!plans.length || plans.length !== roomCount) && "Chưa tạo phương án chia đủ số phòng đã chọn.",
    !sortedStudents.length && "Chưa import danh sách sinh viên bằng Excel.",
    allocated !== sortedStudents.length && `Tổng sĩ số đã chia ${allocated}/${sortedStudents.length}; cần đúng ${sortedStudents.length} sinh viên.`,
    !uniqueRooms && "Có phòng vật lý bị chọn trùng.",
    !validCapacities && "Sĩ số một hoặc nhiều phòng vượt sức chứa hoặc phòng không hợp lệ.",
    !hasValidTimes && "Giờ kết thúc phải bằng giờ bắt đầu + thời lượng làm bài.",
    hasValidTimes && now > 0 && safeVietnamTimestamp(startTimeVN) <= now && "Giờ bắt đầu phải nằm trong tương lai.",
  ].filter((issue): issue is string => typeof issue === "string");
  const canCommit = now > 0 && validationIssues.length === 0 && !busy;
  const watchedRoom = (data.rooms || []).find((r: D) => r.id === watchedRoomId);

  const changeCampaign = (next: string) => { setSelectedCampaign(next); setPlans([]); };
  const makePlan = () => {
    if (!sortedStudents.length) return setInfo("Import Excel và xác nhận danh sách sinh viên trước khi chia phòng.");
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
  const autoAssignProctors = async () => {
    if (!selectedCampaign) return setInfo('Chọn kỳ thi trước khi tự phân công giám thị.');
    const targets: D[] = (data.rooms || []).filter((room: D) =>
      room.session_subject_id_relation?.session_id_relation?.campaign_id === selectedCampaign &&
      room.status !== 'CLOSED' &&
      new Date(room.session_subject_id_relation?.session_id_relation?.start_time || 0).getTime() > now &&
      !room.room_proctors_session_room_id_rel?.some((assignment: D) => assignment.status === 'ACTIVE'))
      .sort((a: D,b: D) => String(a.session_subject_id_relation?.session_id_relation?.start_time).localeCompare(String(b.session_subject_id_relation?.session_id_relation?.start_time)));
    if (!targets.length) return setInfo('Không có phòng sắp thi đang thiếu giám thị.');
    if (!proctors.length) return setInfo('Chưa có giám thị hợp lệ để phân công.');
    if (!window.confirm(`Tự phân giám thị chính cho ${targets.length} phòng chưa có giám thị? Chỉ thao tác với phòng chưa bắt đầu; phân công hiện tại được giữ nguyên.`)) return;
    setAutoProctorBusy(true);
    let assigned=0;
    const failures: string[]=[];
    const existing: {lecturerId:string;start:number;end:number}[]=(data.rooms||[]).flatMap((room:D)=>
      (room.room_proctors_session_room_id_rel||[]).filter((p:D)=>p.status==='ACTIVE').map((p:D)=>({
        lecturerId:String(p.lecturer_id),
        start:new Date(room.session_subject_id_relation?.session_id_relation?.start_time||0).getTime(),
        end:new Date(room.session_subject_id_relation?.end_time||0).getTime(),
      })));
    try {
      for (const room of targets) {
        const start=new Date(room.session_subject_id_relation?.session_id_relation?.start_time||0).getTime();
        const end=new Date(room.session_subject_id_relation?.end_time||0).getTime();
        let success=false;
        if (!Number.isFinite(start)||!Number.isFinite(end)) { failures.push(String(room.room_id_relation?.code||room.id)); continue; }
        for (const gt of proctors) {
          if (!proctorAvailable(existing, gt.id, start, end)) continue;
          try {
            await api(`/rooms/${room.id}/assign-proctor`, 'POST', { lecturerId: gt.id });
            existing.push({lecturerId:String(gt.id),start,end});
            assigned++; success=true; break;
          } catch { continue; }
        }
        if(!success) failures.push(String(room.room_id_relation?.code||room.id));
      }
      await refresh();
      setInfo(`Đã tự phân ${assigned}/${targets.length} phòng.${failures.length?` Cần chọn thủ công: ${failures.join(', ')}.`:''}`);
    } catch (error) {
      setInfo(`Phân công chưa hoàn tất: ${error instanceof Error?error.message:String(error)}. Đã phân ${assigned} phòng.`);
    } finally { setAutoProctorBusy(false); }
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
    if (!canCommit || !campaignReady) throw Error("Kỳ thi chưa đủ điều kiện phân phòng hoặc phương án chưa hợp lệ.");
    if (!window.confirm(`Xác nhận lưu ${plans.length} phòng với ${allocated} sinh viên? Giám thị sẽ được phân công trong bước riêng trước giờ thi.`)) return;
    const roomPlans = plans.map((p, index) => ({ roomId: p.roomId, studentIds: perRoomStudents[index] }));
    const result = await api(`/campaigns/${selectedCampaign}/auto-schedule`, "POST", {
      startTime: vietnamDateTimeToIso(startTimeVN),
      endTime: vietnamDateTimeToIso(endTimeVN), minutes,
      studentIds: sortedStudents, roomPlans, deferProctors: true,
    });
    setInfo(`Đã phân ${result.registered} SV vào ${result.distribution.length} phòng. Chưa phân công giám thị.`);
    setPlans([]); setSelectedViewRoom(null); await refresh();
  });

  return <>
    <Heading title="Phân phòng & phân công" action={<RefreshAction disabled={busy} onClick={() => void run(refresh)}/>} />
    <div className="space-y-5">
      <details className={`${C} space-y-4`} open>
        <summary className="cursor-pointer font-bold text-lg py-1">Phân phòng</summary>
        <div className="space-y-5 mt-4">
        <section className={`${C} space-y-4`}>
          <h3 className="font-bold text-lg">Kỳ thi và thời gian</h3>
          <label className="block text-sm font-semibold">Đợt thi
            <select className={`${I} mt-2`} value={campaignReady ? selectedCampaign : ''} onChange={e => changeCampaign(e.target.value)}>
              <option value="">Chọn kỳ thi có đề đã khóa và chưa thi</option>
              {eligibleCampaigns.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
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
            <button className="text-blue-700 font-semibold underline" type="button" onClick={() => setEndTimeManual(false)}>Tính lại giờ kết thúc</button>
          </div>
          {!hasValidTimes && (startTimeVN || endTimeVN) && <p className="text-xs text-amber-700">Giờ kết thúc phải đúng bằng bắt đầu cộng thời gian làm bài; nếu đổi thời lượng hãy bấm Tính lại.</p>}
        </section>
        <section className={`${C} space-y-3`}>
          <h3 className="font-bold text-lg">Import sinh viên từ Excel</h3>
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
          <h3 className="font-bold text-lg">Phân bổ phòng thi</h3>
          <p className="text-sm text-slate-600">Đã nhập <b>{sortedStudents.length} sinh viên</b>.</p>
          <div className="grid sm:grid-cols-2 gap-3">
            <label className="text-sm font-semibold">Số phòng muốn chia
              <input type="number" min={1} max={20} className={`${I} mt-2`} value={roomCount} onChange={e => { setRoomCount(Number(e.target.value)); setManualMaxPerRoom(null); setPlans([]); }} />
            </label>
            <label className="text-sm font-semibold">Số SV dự kiến / phòng
              <input type="number" min={1} className={`${I} mt-2`} value={maxPerRoom || ""} onChange={e => { setManualMaxPerRoom(e.target.value ? Number(e.target.value) : null); setPlans([]); }} />
            </label>
          </div>
          <button type="button" className={`${B} w-full`} disabled={busy || !sortedStudents.length} onClick={makePlan}>Tự chia {sortedStudents.length} SV vào {roomCount} phòng</button>
          <button type="button" className="w-full rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-blue-700" onClick={() => setNewRoomVisible(v => !v)}>
            {newRoomVisible ? "− Đóng tạo phòng" : "+ Tạo phòng vật lý mới"}
          </button>
          {newRoomVisible && <div className="grid sm:grid-cols-2 gap-3 rounded-xl border border-slate-200 p-3">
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
              return <div className="rounded-xl border border-slate-200 p-3 space-y-2" key={index}>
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
          <h3 className="font-bold text-lg">Xác nhận phân phòng</h3>
          {validationIssues.length > 0 && <div role="alert" className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900 space-y-1">
            <strong>Chưa thể xác nhận vì:</strong>{validationIssues.map((reason, i) => <p key={i}>• {reason}</p>)}
          </div>}
          <button type="button" className={`${B} w-full`} disabled={!canCommit} onClick={commit}>Lưu phiên thi và danh sách phòng ({plans.length} phòng)</button>
        </section>}
        </div>
      </details>
      <section className={`${C} min-w-0 space-y-4`}>
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3"><h3 className="font-bold">Phân công giám thị</h3><button type="button" className={B} disabled={busy||autoProctorBusy||!proctors.length||!selectedCampaign} onClick={()=>void autoAssignProctors()}>{autoProctorBusy?'Đang phân công…':'Tự phân giám thị chính'}</button></div>
          <label className="block text-sm font-semibold">Kỳ thi
            <select className={`${I} mt-2`} value={selectedCampaign} onChange={e=>setSelectedCampaign(e.target.value)}>
              <option value="">Chọn kỳ thi cần phân công</option>
              {(data.campaigns||[]).filter((c:D)=>(data.rooms||[]).some((r:D)=>r.session_subject_id_relation?.session_id_relation?.campaign_id===c.id)).map((c:D)=><option value={c.id} key={c.id}>{c.name}</option>)}
            </select>
          </label>
          {(data.rooms || []).filter((r: D) => r.session_subject_id_relation?.session_id_relation?.campaign_id===selectedCampaign && !r.room_proctors_session_room_id_rel?.some((p: D) => p.status === 'ACTIVE') && r.status !== 'CLOSED'
            && new Date(r.session_subject_id_relation?.session_id_relation?.start_time || 0).getTime() > now)
            .map((r: D) => <div key={r.id} className="rounded-xl border border-slate-200 p-3 space-y-2">
              <p className="text-sm font-semibold">{r.room_id_relation?.code || r.room_id_relation?.name} · {r.session_subject_id_relation?.session_id_relation?.campaign_id_relation?.name}</p>
              <p className="text-xs text-slate-600">{displayVietnamDateTime(r.session_subject_id_relation?.session_id_relation?.start_time)}</p>
              <label className="block text-xs font-semibold">Chọn giám thị
                <select className={`${I} mt-1`} value={proctorChoices[r.id] || ''} onChange={e => setProctorChoices(old => ({ ...old, [r.id]: e.target.value }))}>
                  <option value="">-- Chọn GT --</option>
                  {proctors.map(gt => <option key={gt.id} value={gt.id}>{gt.user_id_relation?.full_name || gt.lecturer_code}</option>)}
                </select>
              </label>
              <button type="button" className={B} disabled={busy || !proctorChoices[r.id]} onClick={() => void run(async () => {
                await api(`/rooms/${r.id}/assign-proctor`, 'POST', { lecturerId: proctorChoices[r.id] });
                setProctorChoices(old => ({ ...old, [r.id]: '' }));
                await refresh(); setInfo('Đã phân công giám thị cho phòng thi.');
              })}>Xác nhận phân công GT</button>
            </div>)}
        </section>
      </section>
    </div>
    {watchedRoom && <RoomMonitorModal api={api} room={watchedRoom} onClose={() => setWatchedRoomId("")} />}
  </>;
}
