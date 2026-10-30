"use client";
import type { ScreenModel } from "../ExamApp";
import type { D } from "../ExamUI";
import { Heading, Chip, CampaignDetail, PaperQuestionPicker, API, I, B, C, vietnamDateTimeToIso, displayVietnamDateTime, initQ, errorMessage, formatScore, stateName, menus } from "../ExamUI";
import { RulesPanel, AccountsPanel, GradingAdminPanel, GradingWorkspace, RoomEventPanel, IncidentDashboard, SettingsPanel } from "../ExtraPanels";
export function OfficeResults({ model }: { model: ScreenModel }) {
  const { data, busy, resultCampaignFilter, setResultCampaignFilter, resultSubjectFilter, setResultSubjectFilter, resultSearch, setResultSearch, resultSort, setResultSort, setResultDetailId, run, refresh, filteredResults, exportResultsXlsx, finalizeResult, exportResultsCsv } = model;
  return (
                <>
                  <Heading
                    title="Kết quả thi"
                    sub="Lọc, sắp xếp và đối soát kết quả theo đợt thi, môn học, phòng thi và sinh viên"
                    action={<div className="flex gap-2"><button className={B} onClick={()=>run(refresh)}>Cập nhật điểm</button><button className={B} disabled={busy} onClick={exportResultsXlsx}>Xuất Excel (.xlsx)</button>
                      <button className={B} onClick={exportResultsCsv}>Xuất CSV (Excel)</button></div>}
                  />
                  <section className={`${C} space-y-4`}>
                    <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-3">
                      <select
                        aria-label="Lọc đợt thi"
                        className={I}
                        value={resultCampaignFilter}
                        onChange={(e) =>
                          setResultCampaignFilter(e.target.value)
                        }
                      >
                        <option value="ALL">Tất cả đợt thi</option>
                        {(data.campaigns || []).map((c: D) => (
                          <option key={c.id} value={c.id}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                      <select
                        aria-label="Lọc môn học"
                        className={I}
                        value={resultSubjectFilter}
                        onChange={(e) => setResultSubjectFilter(e.target.value)}
                      >
                        <option value="ALL">Tất cả môn học</option>
                        {(data.subjects || []).map((x: D) => (
                          <option key={x.id} value={x.id}>
                            {x.name}
                          </option>
                        ))}
                      </select>
                      <input
                        aria-label="Tìm sinh viên"
                        className={I}
                        placeholder="Tìm tên hoặc mã sinh viên..."
                        value={resultSearch}
                        onChange={(e) => setResultSearch(e.target.value)}
                      />
                      <select
                        aria-label="Sắp xếp kết quả"
                        className={I}
                        value={resultSort}
                        onChange={(e) => setResultSort(e.target.value)}
                      >
                        <option value="name-asc">Sinh viên: A–Z</option>
                        <option value="name-desc">Sinh viên: Z–A</option>
                        <option value="score-desc">Điểm: cao đến thấp</option>
                        <option value="score-asc">Điểm: thấp đến cao</option>
                        <option value="newest">Lượt thi: mới nhất</option>
                        <option value="oldest">Lượt thi: cũ nhất</option>
                      </select>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead className="bg-slate-50 text-left text-slate-600">
                          <tr>
                            {[
                              "Sinh viên",
                              "Đợt thi",
                              "Môn học",
                              "Phòng thi",
                              "Điểm trắc nghiệm",
                              "Điểm cuối",
                              "Trạng thái",
                              "Thao tác",
                            ].map((x) => (
                              <th key={x} className="p-3 whitespace-nowrap">
                                {x}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {filteredResults.map((r: D) => {
                            const reg =
                              r.attempt_id_relation?.registration_id_relation;
                            const room = reg?.session_room_id_relation;
                            const ss = room?.session_subject_id_relation;
                            const total = Number(
                              r.attempt_id_relation?.paper_id_relation
                                ?.total_score || 0,
                            );
                            return (
                              <tr key={r.id} className="border-t">
                                <td className="p-3">
                                  <div className="font-medium">
                                    {reg?.student_id_relation?.user_id_relation
                                      ?.full_name || "—"}
                                  </div>
                                  <div className="text-xs text-slate-500">
                                    {reg?.student_id_relation?.student_code ||
                                      reg?.student_id_relation?.user_id_relation
                                        ?.username ||
                                      ""}
                                  </div>
                                </td>
                                <td className="p-3">
                                  {ss?.session_id_relation?.campaign_id_relation
                                    ?.name || "—"}
                                </td>
                                <td className="p-3">
                                  {r.attempt_id_relation?.paper_id_relation?.title || ss?.campaign_subject_id_relation
                                    ?.subject_id_relation?.name || "—"}
                                </td>
                                <td className="p-3">{room?.room_id_relation?.code || '—'}</td>
                                <td className="p-3 font-semibold">
                                  {r.mcq_score === null
                                    ? "—"
                                    : `${formatScore(Number(r.mcq_score))}/${formatScore(total)}`}
                                </td>
                                <td className="p-3 font-semibold text-blue-700">
                                  {r.final_score === null
                                    ? "Chờ chấm"
                                    : `${formatScore(Number(r.final_score))}/${formatScore(total)}`}
                                </td>
                                <td className="p-3">
                                  <Chip
                                    tone={
                                      r.status === "PENDING_ESSAY" || r.status === 'ABSENT'
                                        ? "amber"
                                        : r.status === 'NO_ANSWER' ? 'gray' : "green"
                                    }
                                  >
                                    {r.status === 'ABSENT' ? 'Vắng thi' : r.status === 'NO_ANSWER' ? 'Bỏ trống bài' : r.status === 'PENDING_ESSAY' ? 'Chờ chấm tự luận' : r.status}
                                  </Chip>
                                </td>
                                <td className="p-3"><div className="flex flex-col gap-2 min-w-32">
                                  <button type="button" className="rounded-lg border border-blue-300 text-blue-700 px-3 py-2 text-xs font-semibold" onClick={()=>setResultDetailId(r.id)}>Xem bài thi</button>
                                  {['MCQ_GRADED','ESSAY_GRADED'].includes(r.status) && !r.finalized_at
                                    && <button className={B} onClick={()=>finalizeResult(r.id)}>KT chốt điểm</button>}
                                </div></td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                      {!data.results?.length ? (
                        <div className="text-center text-sm text-slate-500 py-10">
                          Chưa có kết quả. Sau thời gian kết thúc, hệ thống sẽ tự ghi nhận cả sinh viên vắng thi.
                        </div>
                      ) : (
                        !filteredResults.length && (
                          <div className="text-center text-sm text-slate-500 py-10">
                            Không tìm thấy kết quả phù hợp bộ lọc.
                          </div>
                        )
                      )}
                    </div>
                  </section>
                </>
              );
}
