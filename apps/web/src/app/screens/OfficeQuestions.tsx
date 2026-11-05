"use client";
import { MathText } from "../MathText";
import type { ScreenModel } from "../ExamApp";
import type { D } from "../ExamUI";
import { Heading, Chip, CampaignDetail, PaperQuestionPicker, API, I, B, C, vietnamDateTimeToIso, displayVietnamDateTime, initQ, errorMessage, formatScore, stateName, menus } from "../ExamUI";
import { RulesPanel, AccountsPanel, GradingAdminPanel, GradingWorkspace, RoomEventPanel, IncidentDashboard, SettingsPanel } from "../ExtraPanels";
export function questionScoreBound(value: string): number | null | undefined {
  const text = value.trim();
  if (!text || text === "ALL") return undefined;
  if (!/^(?:\d+(?:[.,]\d+)?|[.,]\d+)$/.test(text)) return null;
  const score = Number(text.replace(",", "."));
  return Number.isFinite(score) ? score : null;
}
export function OfficeQuestions({ model }: { model: ScreenModel }) {
  const { difficultyFrom, setDifficultyFrom, difficultyTo, setDifficultyTo, scoreFrom, setScoreFrom, scoreTo, setScoreTo, setTab, data, busy, subject, setSubject, question, setQuestion, setSelectedQuestions, searchQ, setSearchQ, sortQ, setSortQ, filterQ, setFilterQ, selectedBank, setSelectedBank, subjectModalOpen, setSubjectModalOpen, questionFormOpen, setQuestionFormOpen, questionSubjectFilter, setQuestionSubjectFilter, newSubjectCode, setNewSubjectCode, newSubjectName, setNewSubjectName, editingSubject, setEditingSubject, cancelSubjectEdit, role, run, refresh, setQ, saveQuestion, editQuestion, archiveQuestion, restoreQuestion, addSubject, deleteSubject, deleteArchivedQuestions, batchBank, filteredBank } = model;
  const minScore = questionScoreBound(scoreFrom), maxScore = questionScoreBound(scoreTo);
  const invalidScoreRange = minScore === null || maxScore === null ||
    (minScore !== undefined && maxScore !== undefined && minScore > maxScore);
  return (
                <>
                  <Heading
                    title="Ngân hàng câu hỏi"
                    sub="Thêm mới và chỉnh sửa theo phiên bản; hỗ trợ một đáp án hoặc nhiều đáp án đúng"
                    action={
                      <div className="flex items-center gap-3">
                        <Chip>{data.questions?.length || 0} câu hỏi</Chip>
                        <button type="button" className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-blue-700 disabled:opacity-40" disabled={busy} onClick={() => run(refresh)}>
                          Làm mới danh sách
                        </button>
                      </div>
                    }
                  />
                  <section className={`${C} mb-4 flex flex-wrap items-center gap-3 justify-between`}>
                    <div className="min-w-0">
                      <h3 className="font-bold">Học phần</h3>
                      <p className="text-sm text-slate-500">Chọn học phần hoặc mở quản lý để thêm, sửa, xóa.</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <select aria-label="Chọn học phần" className={`${I} min-w-48 max-w-xs`} value={subject} onChange={e=>setSubject(e.target.value)}>
                        {(data.subjects||[]).map((item:D)=><option key={item.id} value={item.id}>{item.code} — {item.name}</option>)}
                      </select>
                      <button type="button" className={B} onClick={()=>setSubjectModalOpen(true)}>Quản lý học phần ({data.subjects?.length||0})</button>
                    </div>
                  </section>
                  {subjectModalOpen && <div role="presentation" className="fixed inset-0 z-50 grid place-items-center bg-slate-950/50 p-4" onMouseDown={e=>{if(e.target===e.currentTarget)setSubjectModalOpen(false)}}>
                    <div role="dialog" aria-modal="true" aria-label="Quản lý học phần" className="bg-slate-50 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl p-5 shadow-2xl space-y-4">
                      <div className="flex justify-between items-center"><h2 className="text-xl font-bold">Quản lý học phần</h2><button type="button" aria-label="Đóng" className="border rounded-lg px-3 py-2" onClick={()=>{setSubjectModalOpen(false);cancelSubjectEdit()}}>Đóng ✕</button></div>
                      <details open className="border rounded-xl p-3 bg-white">
                        <summary className="font-semibold cursor-pointer">Thêm / chỉnh sửa học phần</summary>
                        <div className="pt-3 space-y-3">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <input className={I} placeholder="Mã học phần" value={newSubjectCode} onChange={e=>setNewSubjectCode(e.target.value)}/>
                            <input className={I} placeholder="Tên học phần" value={newSubjectName} onChange={e=>setNewSubjectName(e.target.value)}/>
                          </div>
                          <div className="flex gap-2"><button className={B} disabled={busy||!newSubjectCode.trim()||!newSubjectName.trim()} onClick={addSubject}>{editingSubject?'Lưu học phần':'Tạo học phần'}</button>
                          {editingSubject&&<button className="border rounded-lg px-3" onClick={cancelSubjectEdit}>Hủy sửa</button>}</div>
                        </div>
                      </details>
                      <details open className="border rounded-xl p-3 bg-white"><summary className="font-semibold cursor-pointer">Danh sách học phần ({data.subjects?.length||0})</summary>
                        <div className="pt-3 max-h-72 overflow-y-auto divide-y">
                          {(data.subjects||[]).map((item:D)=><div key={item.id} className="py-3 flex flex-wrap items-center gap-3">
                            <div className="flex-1 min-w-48"><b>{item.code}</b> — {item.name} <span className="text-xs text-slate-500">({item.status})</span></div>
                            <button className="text-blue-700 text-sm" onClick={()=>{setEditingSubject(item.id);setNewSubjectCode(item.code);setNewSubjectName(item.name)}}>Sửa</button>
                            <button className="text-rose-700 text-sm" disabled={busy} onClick={()=>deleteSubject(item)}>Xóa</button>
                          </div>)}
                        </div>
                      </details>
                    </div>
                  </div>}
                  <div className="grid xl:grid-cols-[420px_1fr] gap-5">
                    <section className={`${C} space-y-4`}>
                      <button
                        type="button"
                        className="w-full flex justify-between items-center text-left font-bold text-lg"
                        aria-expanded={questionFormOpen}
                        onClick={() => setQuestionFormOpen((open) => !open)}
                      >
                        {question.id ? "Chỉnh sửa câu hỏi" : "Tạo câu hỏi mới"}
                        <span>{questionFormOpen ? "−" : "+"}</span>
                      </button>
                      {questionFormOpen && (
                        <div className="space-y-4">
                          <div>
                            <label className="text-sm font-semibold">
                              Học phần
                            </label>
                            <select
                              className={`${I} mt-2`}
                              value={subject}
                              onChange={(e) => setSubject(e.target.value)}
                            >
                              {(data.subjects || []).map((x: D) => (
                                <option key={x.id} value={x.id}>
                                  {x.name}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label className="text-sm font-semibold">
                              Loại câu hỏi
                            </label>
                            <select
                              disabled={!!question.id}
                              className={`${I} mt-2`}
                              value={question.type}
                              onChange={(e) => {
                                setQ("type", e.target.value);
                                setQ("correct", ["A"]);
                              }}
                            >
                              <option value="MCQ_SINGLE">
                                Single choice — 1 đáp án đúng
                              </option>
                              <option value="MCQ_MULTI">
                                Multiple choice — nhiều đáp án đúng
                              </option>
                              <option value="ESSAY">Tự luận — nhập văn bản</option>
                            </select>
                          </div>
                          <div>
                            <label className="text-sm font-semibold">
                              Nội dung câu hỏi
                            </label>
                            <textarea
                              className={`${I} mt-2 min-h-28`}
                              value={question.content}
                              onChange={(e) => setQ("content", e.target.value)}
                              placeholder="Nhập nội dung câu hỏi..."
                            />
                            <div className="rounded-xl border bg-slate-50 mt-2 p-3 text-sm"><b>Xem trước công thức:</b> <MathText text={question.content}/></div>
                          </div>
                          <div className="grid grid-cols-2 gap-3">
                            <label className="text-sm font-semibold">
                              Độ khó (1–5)
                              <input
                                className={`${I} mt-2`}
                                type="number"
                                min={1}
                                max={5}
                                value={question.difficulty}
                                onChange={(e) =>
                                  setQ("difficulty", Number(e.target.value))
                                }
                              />
                            </label>
                            <label className="text-sm font-semibold">
                              Điểm mỗi câu
                              <input
                                className={`${I} mt-2`}
                                type="number"
                                min={0}
                                step="0.25"
                                value={question.score}
                                onChange={(e) =>
                                  setQ("score", Number(e.target.value))
                                }
                              />
                            </label>
                          </div>
                          {question.type !== "ESSAY" && <div className="space-y-2">
                            <label className="text-sm font-semibold">
                              Phương án trả lời{" "}
                              <span className="text-slate-400 font-normal">
                                (chọn đáp án đúng)
                              </span>
                            </label>
                            {question.options.map((text, i) => {
                              const key = String.fromCharCode(65 + i);
                              return (
                                <div
                                  className="flex gap-2 items-center"
                                  key={key}
                                >
                                  <input
                                    type={
                                      question.type === "MCQ_MULTI"
                                        ? "checkbox"
                                        : "radio"
                                    }
                                    name="correct"
                                    checked={question.correct.includes(key)}
                                    onChange={(e) =>
                                      setQ(
                                        "correct",
                                        question.type === "MCQ_SINGLE"
                                          ? [key]
                                          : e.target.checked
                                            ? [...question.correct, key]
                                            : question.correct.filter(
                                                (v) => v !== key,
                                              ),
                                      )
                                    }
                                  />
                                  <span className="text-sm font-bold w-5">
                                    {key}
                                  </span>
                                  <input
                                    className={I}
                                    value={text}
                                    placeholder={`Phương án ${key}`}
                                    onChange={(e) =>
                                      setQ(
                                        "options",
                                        question.options.map((o, j) =>
                                          i === j ? e.target.value : o,
                                        ),
                                      )
                                    }
                                  />
                                </div>
                              );
                            })}
                          </div>}
                          <div className="flex gap-2">
                            <button
                              disabled={busy}
                              className={B}
                              onClick={saveQuestion}
                            >
                              {question.id
                                ? "Lưu phiên bản mới"
                                : "Thêm vào ngân hàng"}
                            </button>
                            <button
                              className="border rounded-xl px-4 text-sm"
                              onClick={() => setQuestion({ ...initQ })}
                            >
                              Làm mới
                            </button>
                          </div>
                        </div>
                      )}
                    </section>
                    <section className={C}>
                      <h3 className="font-bold mb-4">Danh sách câu hỏi</h3>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
                        {([
                          ["Độ khó từ",difficultyFrom,setDifficultyFrom],
                          ["Đến độ khó",difficultyTo,setDifficultyTo],
                        ] as const).map(([title,value,setValue])=><label key={title} className="text-xs font-medium text-slate-700">{title}
                          <select className={`${I} mt-1`} value={value} onChange={e=>setValue(e.target.value)}>
                            <option value="ALL">Tất cả</option>
                            {[1,2,3,4,5].map(n=><option key={n} value={n}>{n}</option>)}
                          </select>
                        </label>)}
                        {([
                          ["Điểm từ",scoreFrom,setScoreFrom],
                          ["Đến điểm",scoreTo,setScoreTo],
                        ] as const).map(([title,value,setValue])=><label key={title} className="text-xs font-medium text-slate-700">{title}
                          <input className={`${I} mt-1`} type="text" inputMode="decimal" aria-label={title}
                            aria-invalid={invalidScoreRange} aria-describedby={invalidScoreRange ? "question-score-filter-error" : undefined}
                            placeholder="Tất cả" value={value === "ALL" ? "" : value} onChange={e=>setValue(e.target.value || "ALL")}/>
                        </label>)}
                      </div>
                      {invalidScoreRange && <p id="question-score-filter-error" role="alert" className="text-sm text-rose-700 mb-3">Nhập điểm không âm bằng dấu phẩy hoặc dấu chấm; điểm từ không được lớn hơn điểm đến. Chưa hiển thị kết quả khi khoảng điểm không hợp lệ.</p>}
                      <div className="flex flex-wrap gap-2 mb-3">
                        <select
                          aria-label="Lọc theo môn học"
                          className={`${I} min-w-[180px]`}
                          value={questionSubjectFilter}
                          onChange={(e) =>
                            setQuestionSubjectFilter(e.target.value)
                          }
                        >
                          <option value="ALL">Tất cả môn học</option>
                          {(data.subjects || []).map((x: D) => (
                            <option key={x.id} value={x.id}>
                              {x.name}
                            </option>
                          ))}
                        </select>
                        <input
                          aria-label="Tìm câu hỏi"
                          className={`${I} min-w-[170px] flex-1`}
                          placeholder="Tìm câu hỏi hoặc đáp án..."
                          value={searchQ}
                          onChange={(e) => setSearchQ(e.target.value)}
                        />
                        <select
                          aria-label="Sắp xếp câu hỏi"
                          className={`${I} w-auto`}
                          value={sortQ}
                          onChange={(e) => setSortQ(e.target.value)}
                        >
                          <option value="az">A–Z</option>
                          <option value="za">Z–A</option>
                          <option value="hard">Độ khó giảm dần</option>
                          <option value="easy">Độ khó tăng dần</option>
                        </select>
                        <select
                          aria-label="Lọc trạng thái"
                          className={`${I} w-auto`}
                          value={filterQ}
                          onChange={(e) => setFilterQ(e.target.value)}
                        >
                          <option value="ALL">Tất cả</option>
                          <option value="ACTIVE">Đang dùng</option>
                          <option value="ARCHIVED">Đã lưu trữ</option>
                        </select>
                      </div>
                      <div className="flex flex-wrap items-center gap-3 mb-3 text-sm">
                        <label className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={
                              filteredBank.length > 0 &&
                              filteredBank.every((q: D) =>
                                selectedBank.includes(q.id),
                              )
                            }
                            onChange={(e) =>
                              setSelectedBank((old) =>
                                e.target.checked
                                  ? [
                                      ...new Set([
                                        ...old,
                                        ...filteredBank.map((q: D) => q.id),
                                      ]),
                                    ]
                                  : old.filter(
                                      (id) =>
                                        !filteredBank.some(
                                          (q: D) => q.id === id,
                                        ),
                                    ),
                              )
                            }
                          />{" "}
                          Chọn tất cả kết quả ({filteredBank.length})
                        </label>
                        <button
                          disabled={!selectedBank.length || busy}
                          className="text-rose-700 font-semibold"
                          onClick={() => batchBank("archive")}
                        >
                          Lưu trữ ({selectedBank.length})
                        </button>
                        <button
                          disabled={!selectedBank.length || busy}
                          className="text-blue-700 font-semibold"
                          onClick={() => batchBank("restore")}
                        >
                          Khôi phục
                        </button>
                        {filterQ === "ARCHIVED" && (
                          <button
                            disabled={
                              !selectedBank.some((id) =>
                                (data.questions || []).some(
                                  (q: D) =>
                                    q.id === id && q.status === "ARCHIVED",
                                ),
                              ) || busy
                            }
                            className="text-rose-800 font-bold"
                            onClick={deleteArchivedQuestions}
                          >
                            Xóa vĩnh viễn (
                            {
                              selectedBank.filter((id) =>
                                (data.questions || []).some(
                                  (q: D) =>
                                    q.id === id && q.status === "ARCHIVED",
                                ),
                              ).length
                            }
                            )
                          </button>
                        )}
                        {questionSubjectFilter !== "ALL" && (
                          <button
                            disabled={!selectedBank.length}
                            className="text-emerald-700 font-semibold"
                            onClick={() => {
                              setSelectedQuestions(selectedBank);
                              setTab("campaigns");
                            }}
                          >
                            Chọn vào đề ({selectedBank.length})
                          </button>
                        )}
                      </div>
                      <div className="space-y-3 max-h-[800px] overflow-y-auto">
                        {filteredBank.map((q: D, i: number) => (
                          <div
                            className="p-4 rounded-xl border border-slate-200"
                            key={q.id}
                          >
                            <div className="flex flex-wrap gap-2 mb-2">
                              <input
                                aria-label="Chọn câu hỏi"
                                type="checkbox"
                                checked={selectedBank.includes(q.id)}
                                onChange={(e) =>
                                  setSelectedBank((v) =>
                                    e.target.checked
                                      ? [...v, q.id]
                                      : v.filter((id) => id !== q.id),
                                  )
                                }
                              />
                              <Chip>
                                {q.type === "ESSAY" ? "Tự luận" : q.type === "MCQ_MULTI" ? "Nhiều đáp án" : q.type === "MCQ_SINGLE" ? "Một đáp án" : "Chưa xác định loại"}
                              </Chip>
                              <Chip tone="gray">
                                Độ khó {q.difficulty_level}
                              </Chip>
                              <Chip tone="gray">v{q.current_version}</Chip>
                              <Chip
                                tone={
                                  q.status === "ARCHIVED" ? "amber" : "green"
                                }
                              >
                                {q.status === "ARCHIVED"
                                  ? "Đã lưu trữ"
                                  : "Đang dùng"}
                              </Chip>
                              <span className="text-slate-400 text-xs ml-auto">
                                #{i + 1}
                              </span>
                            </div>
                            <p className="font-semibold mb-2">
                              <MathText text={q.question_versions_question_id_rel?.[0]?.content}/>
                            </p>
                            <div className="text-xs text-slate-500">
                              {(q.question_versions_question_id_rel?.[0]?.options_snapshot || []).map((o:D)=><span key={o.key} className="mr-3 inline-block">{o.key}. <MathText text={o.text}/>{o.correct?' ✓':''}</span>)}
                            </div>
                            <button
                              className="mt-3 text-sm font-semibold text-blue-700"
                              onClick={() => editQuestion(q)}
                            >
                              Chỉnh sửa câu hỏi →
                            </button>
                            <button
                              className="mt-3 ml-3 text-sm font-semibold text-rose-700"
                              onClick={() =>
                                q.status === "ARCHIVED"
                                  ? restoreQuestion(q)
                                  : archiveQuestion(q)
                              }
                            >
                              {q.status === "ARCHIVED"
                                ? "Khôi phục"
                                : "Lưu trữ"}
                            </button>
                          </div>
                        ))}
                      </div>
                    </section>
                  </div>
                </>
              );
}
