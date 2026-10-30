"use client";
import type { ScreenModel } from "../ExamApp";
import type { D } from "../ExamUI";
import { Heading, Chip, CampaignDetail, PaperQuestionPicker, API, I, B, C, vietnamDateTimeToIso, displayVietnamDateTime, initQ, errorMessage, formatScore, stateName, menus } from "../ExamUI";
import { RulesPanel, AccountsPanel, GradingAdminPanel, GradingWorkspace, RoomEventPanel, IncidentDashboard, SettingsPanel } from "../ExtraPanels";
export function StudentExams({ model }: { model: ScreenModel }) {
  const { data, run, refresh, enter } = model;
  return (
                <>
                  <Heading
                    title="Kỳ thi của tôi"
                    sub="Đăng nhập phòng được phân công và chờ giám thị mở đề"
                    action={
                      <button className={B} onClick={() => run(refresh)}>
                        Làm mới
                      </button>
                    }
                  />
                  {(data.registrations || []).map((r: D) => (
                    <section
                      className={`${C} flex flex-wrap justify-between gap-4 items-center`}
                      key={r.id}
                    >
                      <div>
                        <h3 className="font-bold text-lg">
                          {
                            r.session_room_id_relation?.session_subject_id_relation?.paper_id_relation?.title ||
                            r.session_room_id_relation?.session_subject_id_relation?.campaign_subject_id_relation?.subject_id_relation?.name ||
                            "Đợt thi"
                          }
                        </h3>
                        <p className="text-sm text-slate-500 mt-1">
                          {r.session_room_id_relation?.room_id_relation?.name} ·{" "}
                          {stateName(
                            r.exam_attempts_registration_id_rel?.status ||
                              "NOT_JOINED",
                          )}
                        </p>
                      </div>
                      <button className={B} onClick={() => enter(r.id)}>
                        Vào phòng / Tiếp tục
                      </button>
                    </section>
                  ))}
                </>
              );
}
