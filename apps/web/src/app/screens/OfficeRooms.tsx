"use client";
import type { ScreenModel } from "../ExamApp";
import type { D } from "../ExamUI";
import { Heading, Chip, CampaignDetail, PaperQuestionPicker, API, I, B, C, vietnamDateTimeToIso, displayVietnamDateTime, initQ, errorMessage, formatScore, stateName, menus } from "../ExamUI";
import { RulesPanel, AccountsPanel, GradingAdminPanel, GradingWorkspace, RoomEventPanel, IncidentDashboard, SettingsPanel } from "../ExtraPanels";
export function OfficeRooms({ model }: { model: ScreenModel }) {
  const { data, setInfo, busy, editingRoomId, setEditingRoomId, roomForm, setRoomForm, api, run, refresh } = model;
  return (
                <>
                  <Heading
                    title="Quản lý phòng thi"
                    sub="Tạo và cập nhật phòng; phòng đã gán vào phiên thi không thể xóa."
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
                    <section className={C}>
                      <h3 className="font-bold mb-4">
                        Danh sách phòng ({data.examRooms?.length || 0})
                      </h3>
                      <div className="space-y-2">
                        {(data.examRooms || []).map((r: D) => (
                          <div
                            className="flex flex-wrap items-center justify-between gap-3 border rounded-xl p-3"
                            key={r.id}
                          >
                            <div>
                              <p className="font-semibold">
                                {r.code} · {r.name}
                              </p>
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
                        {!data.examRooms?.length && (
                          <p className="text-sm text-slate-500">
                            Chưa có phòng nào.
                          </p>
                        )}
                      </div>
                    </section>
                  </div>
                </>
              );
}
