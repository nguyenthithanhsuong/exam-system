"use client";
import { useMemo, useState } from "react";
import type { ScreenModel } from "../ExamApp";
import type { D } from "../ExamUI";
import { Heading, Chip, I, B, C } from "../ExamUI";
export function OfficeRooms({ model }: { model: ScreenModel }) {
  const { data, setInfo, busy, editingRoomId, setEditingRoomId, roomForm, setRoomForm, api, run, refresh, goTo } = model;
  const [query,setQuery] = useState('');
  const [sort,setSort] = useState('code');
  const [status,setStatus] = useState('ALL');
  const [pageSize,setPageSize] = useState(20);
  const [page,setPage] = useState(0);
  const filtered = useMemo(()=>{
    const q=query.trim().toLocaleLowerCase('vi-VN');
    const list=(data.examRooms||[]).filter((r:D)=>
      (status==='ALL'||r.status===status) &&
      [r.code,r.name,r.location,r.room_type].some(x=>String(x||'').toLocaleLowerCase('vi-VN').includes(q)));
    return [...list].sort((a:D,b:D)=>sort==='capacity' ? Number(b.capacity||0)-Number(a.capacity||0)
      :sort==='sessions' ? (b.session_rooms_room_id_rel?.length||0)-(a.session_rooms_room_id_rel?.length||0)
      :String(a[sort]||'').localeCompare(String(b[sort]||''),'vi'));
  },[data.examRooms,query,sort,status]);
  const shown=filtered.slice(page*pageSize,(page+1)*pageSize);
  return (
                <>
                  <Heading
                    title="Quản lý phòng thi"
                  />
                  <div className="grid lg:grid-cols-[360px_1fr] gap-5">
                    <section className={`${C} space-y-3`}>
                      <h3 className="font-bold">
                        {editingRoomId ? "Sửa phòng" : "Thêm phòng mới"}
                      </h3>
                      <label className="block text-sm font-semibold">
                        Mã phòng
                        <input
                          className={`${I} mt-1`}
                          value={roomForm.code}
                          onChange={(e) =>
                            setRoomForm((v) => ({ ...v, code: e.target.value }))
                          }
                        />
                      </label>
                      <label className="block text-sm font-semibold">
                        Tên phòng (ảo)
                        <input
                          className={`${I} mt-1`}
                          value={roomForm.name}
                          onChange={(e) =>
                            setRoomForm((v) => ({ ...v, name: e.target.value }))
                          }
                        />
                      </label>
                      <label className="block text-sm font-semibold">
                        Vị trí phòng (thực tế)
                        <input
                          className={`${I} mt-1`}
                          value={roomForm.location}
                          onChange={(e) =>
                            setRoomForm((v) => ({
                              ...v,
                              location: e.target.value,
                            }))
                          }
                        />
                      </label>
                      <label className="block text-sm font-semibold">Loại phòng
                        <select className={`${I} mt-1`} value={roomForm.roomType} onChange={e=>setRoomForm(v=>({...v,roomType:e.target.value}))}>
                          <option value="COMPUTER">Phòng máy</option><option value="CLASSROOM">Phòng học</option><option value="OTHER">Khác</option>
                        </select>
                      </label>
                      <label className="block text-sm font-semibold">
                        Sức chứa
                        <input
                          className={`${I} mt-1`}
                          type="number"
                          min="1"
                          step="1"
                          value={roomForm.capacity}
                          onChange={(e) =>
                            setRoomForm((v) => ({
                              ...v,
                              capacity: e.target.value,
                            }))
                          }
                        />
                      </label>
                      <button
                        className={`${B} w-full`}
                        disabled={
                          busy || !roomForm.code.trim() || !roomForm.name.trim()
                        }
                        onClick={() =>
                          run(async () => {
                            const payload = {
                              ...roomForm,
                              capacity: roomForm.capacity || null,
                            };
                            if (editingRoomId)
                              await api(
                                `/exam-rooms/${editingRoomId}`,
                                "PATCH",
                                payload,
                              );
                            else await api("/exam-rooms", "POST", payload);
                            setRoomForm({
                              code: "",
                              name: "",
                              location: "",
                              capacity: "",
                              roomType: "COMPUTER",
                            });
                            setEditingRoomId("");
                            await refresh();
                            setInfo(
                              editingRoomId
                                ? "Đã cập nhật phòng."
                                : "Đã thêm phòng.",
                            );
                          })
                        }
                      >
                        {editingRoomId ? "Lưu thay đổi" : "Thêm phòng"}
                      </button>
                      {editingRoomId && (
                        <button
                          className="w-full border rounded-xl px-4 py-2 text-sm"
                          onClick={() => {
                            setEditingRoomId("");
                            setRoomForm({
                              code: "",
                              name: "",
                              location: "",
                              capacity: "",
                              roomType: "COMPUTER",
                            });
                          }}
                        >
                          Hủy sửa
                        </button>
                      )}
                    </section>
                    <section className={`${C} min-w-0`}>
                      <h3 className="font-bold mb-4">Danh sách phòng ({filtered.length}/{data.examRooms?.length || 0})</h3>
                      <div className="grid grid-cols-2 gap-2 md:grid-cols-4 mb-4">
                        <input className={`${I} col-span-2`} aria-label="Tìm phòng" placeholder="Mã, tên, vị trí phòng…" value={query} onChange={e=>{setQuery(e.target.value);setPage(0)}} />
                        <select className={I} aria-label="Trạng thái" value={status} onChange={e=>{setStatus(e.target.value);setPage(0)}}><option value="ALL">Mọi trạng thái</option><option value="ACTIVE">Hoạt động</option><option value="INACTIVE">Ngừng hoạt động</option></select>
                        <select className={I} aria-label="Sắp xếp" value={sort} onChange={e=>setSort(e.target.value)}><option value="code">Theo mã phòng</option><option value="name">Theo tên</option><option value="capacity">Sức chứa giảm dần</option><option value="sessions">Số phiên giảm dần</option></select>
                      </div>
                      <div className="space-y-2">
                        {shown.map((r: D) => (
                          <div
                            className="flex flex-wrap items-center justify-between gap-3 border rounded-xl p-3"
                            key={r.id}
                          >
                            <div>
                              <p className="font-semibold">
                                {r.code} · {r.name}
                              </p>
                              <p className="text-xs text-blue-700">{r.session_rooms_room_id_rel?.slice(0,2).map((sr:D)=>sr.session_subject_id_relation?.session_id_relation?.campaign_id_relation?.name).filter(Boolean).join(' · ')||'Chưa sử dụng trong kỳ thi'}</p>
                              <p className="text-xs text-slate-500">
                                {r.location || "Chưa có vị trí"} · Sức chứa:{" "}
                                {r.capacity ?? "—"} · Loại: {r.room_type || 'COMPUTER'} ·{" "}
                                {r.session_rooms_room_id_rel?.length || 0} phiên
                              </p>
                            </div>
                            <div className="flex items-center gap-3">
                              <Chip
                                tone={r.status === "ACTIVE" ? "green" : "gray"}
                              >
                                {r.status === "ACTIVE"
                                  ? "Đang hoạt động"
                                  : "Ngừng hoạt động"}
                              </Chip>
                              {!!r.session_rooms_room_id_rel?.length&&<button type="button" className="text-sm text-indigo-700 font-semibold" onClick={()=>{
                                window.sessionStorage.setItem('exam_monitor_filter_room',String(r.code)); goTo('monitoring');
                              }}>Lịch thi</button>}
                              <button
                                className="text-sm text-blue-700 font-semibold"
                                onClick={() => {
                                  setEditingRoomId(r.id);
                                  setRoomForm({
                                    code: r.code,
                                    name: r.name,
                                    location: r.location || "",
                                    capacity:
                                      r.capacity == null
                                        ? ""
                                        : String(r.capacity),
                                    roomType: r.room_type || "COMPUTER",
                                  });
                                }}
                              >
                                Sửa
                              </button>
                              <button
                                className="text-sm text-rose-700 font-semibold"
                                onClick={() => {
                                  if (
                                    confirm(`Xóa phòng ${r.code} — ${r.name}?`)
                                  )
                                    run(async () => {
                                      await api(
                                        `/exam-rooms/${r.id}`,
                                        "DELETE",
                                      );
                                      await refresh();
                                      setInfo("Đã xóa phòng.");
                                    });
                                }}
                              >
                                Xóa
                              </button>
                            </div>
                          </div>
                        ))}
                        {!filtered.length && <p className="text-sm text-slate-500">Không tìm thấy phòng phù hợp.</p>}
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mt-4 pt-3 border-t text-xs">
                        <label>Hiện <select className="border rounded-lg px-2 py-1" value={pageSize} onChange={e=>{setPageSize(Number(e.target.value));setPage(0)}}>{[10,20,50].map(n=><option key={n} value={n}>{n}</option>)}</select> phòng/trang</label>
                        <div className="flex items-center gap-2"><button type="button" className="border rounded-lg px-2 py-1" disabled={!page} onClick={()=>setPage(p=>p-1)}>Trước</button><span>Trang {Math.min(page+1,Math.max(1,Math.ceil(filtered.length/pageSize)))}/{Math.max(1,Math.ceil(filtered.length/pageSize))}</span><button type="button" className="border rounded-lg px-2 py-1" disabled={(page+1)*pageSize>=filtered.length} onClick={()=>setPage(p=>p+1)}>Sau</button></div>
                      </div>
                    </section>
                  </div>
                </>
              );
}
