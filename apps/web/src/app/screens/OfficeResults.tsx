"use client";
import { useMemo } from "react";
import type { ScreenModel } from "../ExamApp";
import type { D } from "../ExamUI";
import { Heading, Chip, CampaignDetail, PaperQuestionPicker, API, I, B, C, vietnamDateTimeToIso, displayVietnamDateTime, initQ, errorMessage, formatScore, stateName, menus } from "../ExamUI";
import { RulesPanel, AccountsPanel, GradingAdminPanel, GradingWorkspace, RoomEventPanel, IncidentDashboard, SettingsPanel } from "../ExtraPanels";

const SCORE_SCALE = 10_000; // PaperQuestions.score is Decimal(12, 4).
type SectionMaximums = { mcqUnits: number; essayUnits: number; totalUnits: number };

function scoreUnits(value: unknown): number | null {
  if (typeof value !== "string" && typeof value !== "number") return null;
  if (!/^\d+(?:\.\d{1,4})?$/.test(String(value))) return null;
  const [whole, fraction = ""] = String(value).split(".");
  const units = Number(whole) * SCORE_SCALE + Number(fraction.padEnd(4, "0"));
  return Number.isSafeInteger(units) && units <= 999_999_999_999 ? units : null;
}

function getPaperMaximums(paper: D): SectionMaximums | null {
  const totalUnits = scoreUnits(paper.total_score);
  const questions = paper.paper_questions_paper_id_rel;
  if (!["LOCKED", "RETIRED"].includes(paper.status) || totalUnits === null || totalUnits <= 0
    || !Array.isArray(questions) || !questions.length) return null;
  let mcqUnits = 0;
  let essayUnits = 0;
  const ids = new Set<string>();
  const positions = new Set<number>();
  for (const question of questions) {
    if (!question || typeof question.id !== "string" || !question.id || ids.has(question.id)
      || question.paper_id !== paper.id || !Number.isInteger(question.original_sort_no)
      || question.original_sort_no <= 0 || positions.has(question.original_sort_no)) return null;
    ids.add(question.id);
    positions.add(question.original_sort_no);
    const units = scoreUnits(question.score);
    if (units === null || units <= 0) return null;
    if (question.section === "MCQ") mcqUnits += units;
    else if (question.section === "ESSAY") essayUnits += units;
    else return null;
    if (!Number.isSafeInteger(mcqUnits + essayUnits)) return null;
  }
  return mcqUnits + essayUnits === totalUnits ? { mcqUnits, essayUnits, totalUnits } : null;
}

function indexPaperMaximums(campaigns: D[] | undefined): Map<string, SectionMaximums | null> {
  const maximums = new Map<string, SectionMaximums | null>();
  if (!Array.isArray(campaigns)) return maximums;
  for (const campaign of campaigns) {
    if (!Array.isArray(campaign?.campaign_subjects_campaign_id_rel)) continue;
    for (const subject of campaign.campaign_subjects_campaign_id_rel) {
      // Only the anchor relation contains the complete paper; linked subjects contain summaries.
      const paper = subject?.exam_papers_campaign_subject_id_rel;
      if (typeof paper?.id !== "string" || !paper.id) continue;
      maximums.set(paper.id, maximums.has(paper.id) || paper.campaign_subject_id !== subject.id
        ? null : getPaperMaximums(paper));
    }
  }
  return maximums;
}

function formatSectionScore(score: unknown, maximumUnits: number | undefined): string {
  const units = scoreUnits(score);
  if (units === null) return "—";
  const achieved = formatScore(units / SCORE_SCALE);
  if (maximumUnits === 0) return units === 0 ? "Không áp dụng" : achieved;
  return maximumUnits === undefined ? achieved : `${achieved}/${formatScore(maximumUnits / SCORE_SCALE)}`;
}

export function OfficeResults({ model }: { model: ScreenModel }) {
  const { data, busy, resultCampaignFilter, setResultCampaignFilter, resultRoomFilter, setResultRoomFilter, resultRoomOptions, resultMissingRoomCount, resultSubjectFilter, setResultSubjectFilter, resultSearch, setResultSearch, resultSort, setResultSort, setResultDetailId, run, refresh, filteredResults, exportResultsXlsx, finalizeResult, exportResultsCsv } = model;
  const maximumsByPaper = useMemo(() => indexPaperMaximums(data.campaigns), [data.campaigns]);
  return (
                <>
                  <Heading
                    title="Kết quả thi"
                    sub="Lọc, sắp xếp và đối soát kết quả theo đợt thi, môn học, phòng thi và sinh viên"
                    action={<div className="flex flex-wrap gap-2"><button className={B} onClick={()=>run(refresh)}>Cập nhật điểm</button><button className={B} disabled={busy} onClick={exportResultsXlsx}>Xuất XLSX (toàn bộ)</button>
                      <button className={B} onClick={exportResultsCsv}>Xuất CSV (đã lọc)</button></div>}
                  />
                  <section className={`${C} space-y-4`}>
                    <div className="grid min-w-0 sm:grid-cols-2 xl:grid-cols-3 gap-3">
                      <select
                        aria-label="Lọc đợt thi"
                        className={I}
                        value={resultCampaignFilter}
                        onChange={(e) =>
                          { setResultCampaignFilter(e.target.value); setResultRoomFilter("ALL"); }
                        }
                      >
                        <option value="ALL">Tất cả đợt thi</option>
                        {(data.campaigns || []).map((c: D) => (
                          <option key={c.id} value={c.id}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                      <select aria-label="Lọc phòng theo phiên" className={`${I} min-w-0`} value={resultRoomFilter}
                        disabled={!resultRoomOptions.length} onChange={e=>setResultRoomFilter(e.target.value)}>
                        <option value="ALL">{resultRoomOptions.length ? "Tất cả phòng theo phiên" : "Chưa có phòng trong kết quả đã tải"}</option>
                        {resultRoomOptions.map(room=><option key={room.id} value={room.id}>{room.label}</option>)}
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
                    <p className="text-xs text-slate-500">Phòng được lấy từ kết quả đã tải và giới hạn theo đợt đã chọn. CSV theo bộ lọc; XLSX xuất toàn bộ kết quả.
                      {resultMissingRoomCount > 0 && ` Có ${resultMissingRoomCount} kết quả thiếu ID phòng theo phiên, vẫn hiển thị khi chọn tất cả phòng.`}
                    </p>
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
                              "Điểm tự luận",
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
                            const paperMaximums = maximumsByPaper.get(r.attempt_id_relation?.paper_id);
                            const maximums = paperMaximums && scoreUnits(r.attempt_id_relation?.paper_id_relation?.total_score) === paperMaximums.totalUnits
                              ? paperMaximums : undefined;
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
                                  {formatSectionScore(r.mcq_score, maximums?.mcqUnits)}
                                </td>
                                <td className="p-3 font-semibold text-blue-700">
                                  {formatSectionScore(r.essay_score, maximums?.essayUnits)}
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
