"use client";
import { MathText } from "../MathText";
import type { ScreenModel } from "../ExamApp";
import type { D } from "../ExamUI";
import { Heading, Chip, CampaignDetail, PaperQuestionPicker, API, I, B, C, vietnamDateTimeToIso, displayVietnamDateTime, initQ, errorMessage, formatScore, stateName, menus } from "../ExamUI";
import { RulesPanel, AccountsPanel, GradingAdminPanel, GradingWorkspace, RoomEventPanel, IncidentDashboard, SettingsPanel } from "../ExtraPanels";
export function StudentExam({ model }: { model: ScreenModel }) {
  const { auth, busy, attemptId, exam, setExam, activeQuestion, setActiveQuestion, saveState, seqRef, essayDrafts, setEssayDrafts, role, goTo, questionPaneRef, api, run, answer, current, remaining } = model;
  // A route can mount before the exam has been restored from the server.
  // Do not dereference auth/exam until both are present.
  if (!auth || !exam) {
    return (
      <section className="rounded-2xl border border-slate-200 bg-white p-6 text-center">
        <h2 className="text-lg font-semibold">Chưa có bài thi để hiển thị</h2>
        <p className="mt-2 text-sm text-slate-600">
          {auth ? "Hãy chọn lại bài thi từ danh sách." : "Bạn cần đăng nhập để tiếp tục."}
        </p>
        {auth && (
          <button
            type="button"
            className="mt-4 rounded-xl border px-4 py-2 text-sm"
            onClick={() => goTo("exams")}
          >
            Về danh sách kỳ thi
          </button>
        )}
      </section>
    );
  }
  return (
                <>
                  <Heading
                    title="Bài thi trên máy tính"
                    sub="Đề được hoán vị cố định cho từng thí sinh"
                    action={
                      <button
                        className="border rounded-xl px-4 py-2 text-sm"
                        onClick={() => {
                          goTo("exams");
                          setExam(null);
                        }}
                      >
                        Quay lại
                      </button>
                    }
                  />
                  <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-[#2E3F62] text-white">
                    <div>
                      <div className="text-xs text-blue-200">THÍ SINH</div>
                      <div className="font-semibold">{auth.user.full_name}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xs text-slate-300">Trạng thái</div>
                      <div className="font-semibold">
                        {stateName(exam.status)}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-blue-200">
                        THỜI GIAN CÒN LẠI
                      </div>
                      <div
                        className={`font-bold text-2xl tabular-nums ${remaining <= 900 ? "text-amber-300" : ""}`}
                      >
                        {String(Math.floor(remaining / 3600)).padStart(2, "0")}:
                        {String(Math.floor((remaining % 3600) / 60)).padStart(
                          2,
                          "0",
                        )}
                        :{String(remaining % 60).padStart(2, "0")}
                      </div>
                    </div>
                  </div>
                  {exam.active && remaining > 0 && remaining <= 300 && (
                    <div role="alert" aria-live="polite" className="mt-3 rounded-xl border border-amber-400 bg-amber-50 p-4 text-amber-950 font-semibold">
                      ⚠ Chỉ còn {Math.ceil(remaining / 60)} phút! Hãy kiểm tra câu trả lời và tình trạng đã lưu. Khi hết giờ, hệ thống tự động nộp bài.
                    </div>
                  )}
                  {!exam.active ? (
                    <section className={`${C} py-14 text-center`}>
                      <div className="text-4xl mb-3">
                        {exam.result ? "✓" : "◷"}
                      </div>
                      <h3 className="text-xl font-bold">
                        {exam.status === "EXPELLED" ? "Bài thi đã bị đình chỉ" : exam.result ? "Đã nộp bài thành công" : "Phòng chờ"}
                      </h3>
                      {exam.status === 'EXPELLED' ? (
                        <p role="alert" className="text-rose-700 font-bold mt-3">Giám thị đã đình chỉ lượt thi. Bạn không được tiếp tục làm bài; vui lòng liên hệ cán bộ coi thi.</p>
                      ) : exam.result?.hasEssay ? <p className="mt-3">Đã nộp bài; kết quả chờ giảng viên chấm tự luận và Khảo thí chốt.</p>
                      : exam.result ? (
                        <p className="text-3xl font-bold text-blue-700 mt-3">
                          {formatScore(exam.result.mcqScore)}/
                          {formatScore(exam.result.mcqTotal)}
                        </p>
                      ) : (
                        <p className="text-sm text-slate-500 mt-2">
                          Phòng chưa mở hoặc bài thi đã hết hạn.
                        </p>
                      )}
                      {/* <button
                        className={`${B} mt-5`}
                        onClick={() => getExam(attemptId)}
                      >
                        Kiểm tra lại
                      </button> */}
                    </section>
                  ) : (
                    <div className="grid lg:grid-cols-[265px_1fr] gap-5">
                      <aside
                        className={`${C} lg:sticky lg:top-28 lg:self-start`}
                      >
                        <h3 className="font-bold">Danh sách câu hỏi</h3>
                        <p className="text-sm text-slate-500 mt-1">
                          {
                            exam.questions.filter((q: D) => q.selected?.length || q.essay?.trim())
                              .length
                          }
                          /{exam.questions.length} câu đã trả lời
                        </p>
                        <div className="grid grid-cols-5 gap-2 mt-5">
                          {exam.questions.map((q: D, i: number) => (
                            <button
                              key={q.id}
                              onClick={() => setActiveQuestion(i)}
                              className={`aspect-square rounded-lg border text-sm font-bold ${activeQuestion === i ? "ring-2 ring-blue-600" : (q.selected?.length || q.essay?.trim()) ? "bg-blue-600 text-white" : "bg-white"} ${q.flagged ? "border-amber-500" : "border-slate-200"}`}
                            >
                              {i + 1}
                            </button>
                          ))}
                        </div>
                        <div className="text-xs text-slate-500 mt-5 space-y-2">
                          <p>■ Xanh: đã trả lời</p>
                          <p>□ Trắng: chưa trả lời</p>
                          <p>Viền cam: câu được đánh dấu</p>
                        </div>
                      </aside>
                      <section
                        className={`${C} min-w-0 min-h-[370px] scroll-mt-28`}
                        ref={(el) => {
                          questionPaneRef.current = el;
                        }}
                      >
                        <div className="flex justify-between gap-2">
                          <Chip>
                            Câu {activeQuestion + 1}/{exam.questions.length}
                          </Chip>
                          <Chip tone="gray">{current?.score} điểm</Chip>
                        </div>
                        <h3 className="text-xl font-semibold mt-6 mb-6">
                          <MathText text={current?.content}/>
                        </h3>
                        <div className="space-y-3">
                          {current?.type === "ESSAY" && <div className="space-y-2"><textarea key={current.id} className={`${I} min-h-48`} placeholder="Nhập câu trả lời tự luận..." value={essayDrafts[current.id] ?? current.essay ?? ""} onChange={e=>setEssayDrafts(old=>({...old,[current.id]:e.target.value}))} onBlur={e=>{if(e.target.value !== (current.essay || '')) void answer(current,[],current.flagged,e.target.value)}}/><p className="text-xs text-slate-500">Tự lưu khi rời ô nội dung. Hãy kiểm tra trạng thái xác nhận lưu từ server trước khi nộp.</p></div>}
                          {(current?.options || []).map((o: D) => (
                            <label
                              key={o.key}
                              className={`flex min-w-0 items-start sm:items-center gap-3 border rounded-xl px-3 sm:px-4 py-3 sm:py-4 cursor-pointer ${current?.selected?.includes(o.key) ? "bg-blue-50 border-blue-400" : "hover:bg-slate-50"}`}
                            >
                              <input
                                className="mt-1 shrink-0 sm:mt-0"
                                type={
                                  current?.type === "MCQ_MULTI"
                                    ? "checkbox"
                                    : "radio"
                                }
                                name={`q-${current?.id}`}
                                checked={
                                  current?.selected?.includes(o.key) || false
                                }
                                onChange={(e) => {
                                  const next =
                                    current?.type === "MCQ_MULTI"
                                      ? e.target.checked
                                        ? [...(current.selected || []), o.key]
                                        : (current.selected || []).filter(
                                            (x: string) => x !== o.key,
                                          )
                                      : [o.key];
                                  answer(current, next);
                                }}
                              />
                              <span className="min-w-0 flex-1 break-words text-sm leading-relaxed">
                                <strong className="mr-2">{o.key}.</strong>
                                <MathText text={o.text}/>
                              </span>
                            </label>
                          ))}
                        </div>
                        <div className="flex flex-wrap justify-between gap-3 mt-7">
                          <button
                            className="text-sm text-amber-700 font-semibold"
                            onClick={() =>
                              answer(
                                current,
                                current.selected || [],
                                !current.flagged,
                              )
                            }
                          >
                            {current?.flagged
                              ? "Bỏ đánh dấu"
                              : "⚑ Đánh dấu câu này"}
                          </button>
                          <div className="flex flex-wrap items-center gap-3">
                            <button
                              type="button"
                              className="text-sm font-semibold text-rose-700 disabled:opacity-40"
                              disabled={busy || (!current?.selected?.length && !current?.essay?.trim())}
                              onClick={() => answer(current, [], current.flagged, "")}
                            >
                              Xóa lựa chọn
                            </button>
                            <p className="text-xs text-slate-500">
                              {saveState || "Chưa có cập nhật mới"}
                            </p>
                          </div>
                        </div>
                        <div className="border-t mt-7 pt-5 flex flex-wrap justify-between gap-3">
                          <button
                            className="border rounded-xl px-4 py-2 text-sm"
                            disabled={activeQuestion === 0}
                            onClick={() => setActiveQuestion((i) => i - 1)}
                          >
                            ← Câu trước
                          </button>
                          <div className="flex gap-2">
                            <button
                              className="border rounded-xl px-4 py-2 text-sm"
                              disabled={
                                activeQuestion >= exam.questions.length - 1
                              }
                              onClick={() => setActiveQuestion((i) => i + 1)}
                            >
                              Câu tiếp →
                            </button>
                            <button
                              className="bg-rose-700 text-white rounded-xl px-5 py-2 text-sm font-semibold"
                              disabled={busy}
                              onClick={() => {
                                if (
                                  confirm(
                                    "Xác nhận nộp bài? Sau khi nộp bạn không thể sửa đáp án.",
                                  )
                                )
                                  run(async () => {
                                    // Flush the focused essay before locking the attempt.
                                    if (current?.type === 'ESSAY' && essayDrafts[current.id] !== undefined && essayDrafts[current.id] !== current.essay) {
                                      const seq = Math.max(seqRef.current[current.id]||0, current.version||0) + 1;
                                      seqRef.current[current.id] = seq;
                                      const saved = await api(`/student/attempt/${attemptId}/answers/${current.id}`,'PATCH', { selected: [], flagged: current.flagged, essay: essayDrafts[current.id], seq });
                                      if (saved.stale) throw Error('Không thể xác nhận lưu tự luận. Kiểm tra lại trước khi nộp');
                                    }
                                    const a = await api(
                                      `/student/attempt/${attemptId}/submit`,
                                      "POST",
                                    );
                                    setExam(a);
                                  });
                              }}
                            >
                              Nộp bài
                            </button>
                          </div>
                        </div>
                        {remaining <= 900 && (
                          <p className="mt-4 text-sm bg-amber-50 text-amber-800 p-3 rounded-lg">
                            Còn dưới 15 phút, hãy rà soát câu chưa làm.
                          </p>
                        )}
                      </section>
                    </div>
                  )}
                </>
              );
}
