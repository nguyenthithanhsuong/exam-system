"use client";
import { MathText } from "../MathText";
import type { ScreenModel } from "../ExamApp";
import type { D } from "../ExamUI";
import { Heading, Chip, CampaignDetail, PaperQuestionPicker, API, I, B, C, vietnamDateTimeToIso, displayVietnamDateTime, initQ, errorMessage, formatScore, stateName, menus } from "../ExamUI";
import { RulesPanel, AccountsPanel, GradingAdminPanel, GradingWorkspace, RoomEventPanel, IncidentDashboard, SettingsPanel } from "../ExtraPanels";
export function OfficeImport({ model }: { model: ScreenModel }) {
  const { data, busy, subject, setSubject, importText, setImportText, importRows, setImportRows, importValidated, setImportValidated, importIssues, setImportIssues, advancedJson, setAdvancedJson, docErrors, setDocErrors, parseDocx, parseImport, updateImportRow, validateImportRows, importSubmit } = model;
  return (
                <>
                  <Heading
                    title="Import câu hỏi"
                    sub="Tải tệp Word .docx, nhận biết đáp án đúng bằng gạch chân, kiểm tra trước khi nhập"
                  />
                  <div className="grid xl:grid-cols-[minmax(0,1fr)_minmax(480px,1.1fr)] gap-5">
                    <section className={`${C} space-y-4`}>
                      <div>
                        <label className="font-semibold text-sm">
                          Học phần đích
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
                      <div className="rounded-xl border-2 border-dashed border-blue-200 bg-blue-50/70 p-4 space-y-2">
                        <label className="block font-semibold text-sm">
                          Nhập file Word (.docx)
                        </label>
                        <input
                          type="file"
                          accept=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                          className="block w-full text-sm"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) void parseDocx(f);
                          }}
                        />
                        <p className="text-xs text-slate-600">
                          Trắc nghiệm: Câu N. Nội dung &lt;Độ khó: 1&gt; &lt;Điểm: 1&gt; rồi các lựa chọn A./B./C./D. (gạch chân đáp án đúng trong Word). Tự luận: chỉ cần dòng Câu N. Nội dung &lt;Độ khó: 1&gt; &lt;Điểm: 1&gt;, không có các lựa chọn. Dòng &lt;br&gt; hoặc &lt;end&gt; có thể dùng để phân cách. Tối đa 4 MB và 100 câu.
                        </p>
                        <p className="text-xs text-amber-800">
                          Hãy xem trước và đối chiếu dấu ✓ trước khi ghi vào
                          ngân hàng. Tệp Word .doc (định dạng cũ) chưa được hỗ
                          trợ.
                        </p>
                      </div>
                      <label className="flex items-center gap-2 rounded-xl border p-3 text-sm font-semibold cursor-pointer">
                        <input
                          type="checkbox"
                          checked={advancedJson}
                          onChange={(e) => {
                            setAdvancedJson(e.target.checked);
                          }}
                        />{" "}
                        Hoặc nhập JSON (nâng cao)
                      </label>
                      {advancedJson && (
                        <div className="space-y-2">
                          <textarea
                            className={`${I} min-h-[220px] font-mono text-xs`}
                            value={importText}
                            onChange={(e) => {
                              setImportText(e.target.value);
                              setImportRows([]);
                              setImportValidated(false);
                              setImportIssues([]);
                            }}
                            placeholder='[{"type":"MCQ_SINGLE","content":"2+2?","options":[{"key":"A","text":"3","correct":false},{"key":"B","text":"4","correct":true}],"difficulty":1,"score":1}]'
                          />
                          <input
                            type="file"
                            accept=".json,application/json"
                            className="block text-sm w-full"
                            onChange={async (e) => {
                              const f = e.target.files?.[0];
                              if (f) {
                                setImportRows([]);
                                setImportValidated(false);
                                setImportIssues([]);
                                setDocErrors([]);
                                setImportText(await f.text());
                              }
                            }}
                          />
                          <p className="text-xs text-slate-500">
                            Dán JSON hoặc chọn tệp .json, sau đó nhấn Kiểm tra
                            để xem trước.
                          </p>
                        </div>
                      )}
                      <div className="flex gap-2">
                        {(importRows.length > 0 || advancedJson) && (
                          <button
                            className={`${B} !bg-slate-700`}
                            disabled={busy}
                            onClick={importRows.length ? validateImportRows : parseImport}
                          >
                            {importRows.length ? "Kiểm tra lại câu hỏi" : "Kiểm tra & xem trước"}
                          </button>
                        )}
                        <button
                          className={B}
                          disabled={
                            !importRows.length ||
                            busy ||
                            docErrors.length > 0 ||
                            importIssues.length > 0 ||
                            !importValidated
                          }
                          onClick={importSubmit}
                        >
                          Xác nhận import {importRows.length} câu
                        </button>
                      </div>
                    </section>
                    <section className={`${C} max-h-[850px] overflow-y-auto`}>
                      <h3 className="font-bold mb-4">Xem trước ({importRows.length})</h3>
                      {!!importRows.length && !importValidated && (
                        <p className="rounded-lg bg-amber-50 border border-amber-200 text-amber-800 p-3 text-sm mb-3">
                          Bạn vừa chỉnh sửa hoặc thay đổi câu hỏi. Nhấn <b>Kiểm tra lại câu hỏi</b> bên trái để xác nhận import; không cần tải lại file Word.
                        </p>
                      )}
                      {importValidated && (
                        <p className="bg-emerald-50 text-emerald-800 rounded p-2 text-sm mb-2">
                          Đã kiểm tra hợp lệ. Có thể xác nhận import.
                        </p>
                      )}
                      {importIssues.length > 0 && (
                        <div className="rounded-lg bg-rose-50 p-3 text-sm text-rose-800 mb-3">
                          {importIssues.map((x) => (
                            <p key={x.row}>
                              Câu {x.row}: {x.issues.join("; ")}
                            </p>
                          ))}
                        </div>
                      )}
                      {docErrors.length > 0 && (
                        <div className="rounded-lg bg-rose-50 p-3 text-sm text-rose-800">
                          {docErrors.map((x, i) => (
                            <p key={i}>
                              Khối {x.block}: {x.message}
                            </p>
                          ))}
                          <p className="mt-2 font-semibold">
                            Sửa file và tải lại trước khi import.
                          </p>
                        </div>
                      )}
                      {importRows.length ? (
                        importRows.map((q: D, i: number) => (
                          <div className="border rounded-xl p-3 mb-3" key={i}>
                            <div className="flex justify-between items-center mb-2">
                              <Chip tone="gray">
                                Câu {i + 1} · {q.type}
                              </Chip>
                              <button
                                type="button"
                                className="text-sm text-rose-700 font-semibold"
                                onClick={() => {
                                  setImportRows((rows) =>
                                    rows.filter((_, j) => j !== i),
                                  );
                                  setImportValidated(false);
                                  setImportIssues([]);
                                }}
                              >
                                Xóa câu
                              </button>
                            </div>
                            <label className="block text-xs font-semibold text-slate-600">Loại câu hỏi</label>
                            <select className={`${I} mt-1 mb-2`} value={q.type} onChange={e=>updateImportRow(i,row=>({...row,type:e.target.value,options:e.target.value==='ESSAY'?[]:row.options?.length?row.options:[{key:'A',text:'',correct:true},{key:'B',text:'',correct:false}]}))}>
                              <option value="MCQ_SINGLE">Một đáp án</option><option value="MCQ_MULTI">Nhiều đáp án</option><option value="ESSAY">Tự luận</option>
                            </select>
                            <label className="block text-xs font-semibold text-slate-600">
                              Nội dung
                            </label>
                            <textarea
                              className={`${I} mt-1`}
                              rows={2}
                              value={q.content || ""}
                              onChange={(e) =>
                                updateImportRow(i, (row) => ({
                                  ...row,
                                  content: e.target.value,
                                }))
                              }
                            />
                            <div className="mt-2 text-sm bg-slate-50 p-2 rounded"><b>Xem trước:</b> <MathText text={q.content}/></div>
                            <div className="mt-3 space-y-2">
                              {(q.options || []).map((o: D, j: number) => (
                                <div
                                  className="flex items-center gap-2"
                                  key={j}
                                >
                                  <span className="w-6 text-xs font-bold">
                                    {o.key || String.fromCharCode(65 + j)}.
                                  </span>
                                  <input
                                    className={I}
                                    value={o.text || ""}
                                    onChange={(e) =>
                                      updateImportRow(i, (row) => ({
                                        ...row,
                                        options: row.options.map(
                                          (opt: D, k: number) =>
                                            k === j
                                              ? { ...opt, text: e.target.value }
                                              : opt,
                                        ),
                                      }))
                                    }
                                  />
                                  <label className="flex items-center gap-1 whitespace-nowrap text-xs">
                                    <input
                                      type="checkbox"
                                      checked={!!o.correct}
                                      onChange={(e) =>
                                        updateImportRow(i, (row) => ({
                                          ...row,
                                          options: row.options.map(
                                            (opt: D, k: number) => ({
                                              ...opt,
                                              correct:
                                                k === j
                                                  ? e.target.checked
                                                  : row.type === "MCQ_SINGLE" &&
                                                      e.target.checked
                                                    ? false
                                                    : opt.correct,
                                            }),
                                          ),
                                        }))
                                      }
                                    />
                                    Đúng
                                  </label>
                                </div>
                              ))}
                            </div>
                            <div className="grid grid-cols-2 gap-2 mt-3">
                              <label className="text-xs">
                                Độ khó
                                <input
                                  type="number"
                                  min={1}
                                  max={5}
                                  className={`${I} mt-1`}
                                  value={q.difficulty ?? 1}
                                  onChange={(e) =>
                                    updateImportRow(i, (row) => ({
                                      ...row,
                                      difficulty: Number(e.target.value),
                                    }))
                                  }
                                />
                              </label>
                              <label className="text-xs">
                                Điểm
                                <input
                                  type="number"
                                  min={0}
                                  step="0.25"
                                  className={`${I} mt-1`}
                                  value={q.score ?? 1}
                                  onChange={(e) =>
                                    updateImportRow(i, (row) => ({
                                      ...row,
                                      score: Number(e.target.value),
                                    }))
                                  }
                                />
                              </label>
                            </div>
                          </div>
                        ))
                      ) : (
                        <p className="text-sm text-slate-500">
                          Chọn tệp JSON hoặc dán dữ liệu rồi nhấn xem trước.
                        </p>
                      )}
                      <p className="text-xs text-amber-700 mt-5">
                        Parser hỗ trợ mẫu Word .docx nêu trên; không phải bộ
                        giải mã mọi định dạng McMix Pro.
                      </p>
                    </section>
                  </div>
                </>
              );
}
