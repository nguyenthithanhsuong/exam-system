"use client";
import type { ScreenModel } from "../ExamApp";
import type { D } from "../ExamUI";
import { Heading, Chip, CampaignDetail, PaperQuestionPicker, API, I, B, C, vietnamDateTimeToIso, displayVietnamDateTime, initQ, errorMessage, formatScore, stateName, menus } from "../ExamUI";
import { RulesPanel, AccountsPanel, GradingAdminPanel, GradingWorkspace, RoomEventPanel, IncidentDashboard, SettingsPanel } from "../ExtraPanels";
export function OfficeCampaigns({ model }: { model: ScreenModel }) {
  const { data, setInfo, busy, setSubject, campaignName, setCampaignName, selectedCampaign, setSelectedCampaign, selectedQuestions, setSelectedQuestions, structureOpen, setStructureOpen, editingCampaignId, setEditingCampaignId, newCampaignSubjectIds, setNewCampaignSubjectIds, selectedCampaignSubjectId, setSelectedCampaignSubjectId, selectedRuleId, setSelectedRuleId, compositeMode, setCompositeMode, compositeRuleIds, setCompositeRuleIds, basketOpen, setBasketOpen, detail, setDetail, role, api, run, refresh, buildPaper, lockDraftPaper, viewCampaign } = model;
  return (
                <>
                  <Heading
                    title="Đợt thi & bộ đề"
                    sub="Tạo đợt, chọn tập câu hỏi gốc cố định rồi khóa đề"
                  />
                  <section className={`${C} space-y-3`}>
                    <button type="button" className="w-full flex items-center justify-between text-left" aria-expanded={structureOpen} onClick={()=>setStructureOpen(v=>!v)}>
                      <div><h3 className="font-bold text-lg">Cấu trúc đề</h3><p className="text-sm text-slate-500">Tạo và ban hành quy tắc lựa chọn câu theo môn ngay trong Đợt thi & bộ đề.</p></div>
                      <span className="text-lg">{structureOpen?'−':'+'}</span>
                    </button>
                    {structureOpen && <RulesPanel api={api} subjects={data.subjects||[]}/>} 
                  </section>
                  <div className="grid lg:grid-cols-[360px_1fr] gap-5">
                    <section className={`${C} space-y-3`}>
                      <h3 className="font-bold">
                        {editingCampaignId ? "Sửa đợt thi" : "Tạo đợt thi mới"}
                      </h3>
                      <input
                        className={I}
                        placeholder="Ví dụ: Kiểm tra giữa kỳ Toán cơ bản"
                        value={campaignName}
                        onChange={(e) => setCampaignName(e.target.value)}
                      />
                      <div className="border rounded-xl p-3 max-h-40 overflow-auto space-y-2">
                        <p className="text-sm font-semibold">Học phần trong đợt (chọn nhiều)</p>
                        {(data.subjects || []).map((x:D)=><label className="flex items-center gap-2 text-sm" key={x.id}><input type="checkbox" disabled={!!editingCampaignId} checked={newCampaignSubjectIds.includes(x.id)} onChange={e=>setNewCampaignSubjectIds(old=>e.target.checked?[...old,x.id]:old.filter(id=>id!==x.id))}/>{x.code} — {x.name}</label>)}
                      </div>
                      <button
                        className={`${B} w-full`}
                        disabled={busy || !campaignName.trim() || (!editingCampaignId && !newCampaignSubjectIds.length)}
                        onClick={() =>
                          run(async () => {
                            if (editingCampaignId) {
                              await api(
                                `/campaigns/${editingCampaignId}`,
                                "PATCH",
                                { name: campaignName },
                              );
                              setInfo("Đã cập nhật đợt thi.");
                            } else {
                              const c = await api("/campaigns", "POST", {
                                name: campaignName,
                                subjectIds: newCampaignSubjectIds,
                              });
                              setSelectedCampaign(c.id);
                              setSelectedCampaignSubjectId("");
                              setNewCampaignSubjectIds([]);
                              setSelectedQuestions([]);
                              setInfo("Đợt thi đã được tạo.");
                            }
                            setCampaignName("");
                            setEditingCampaignId("");
                            await refresh();
                          })
                        }
                      >
                        {editingCampaignId ? "Lưu thay đổi" : "Tạo đợt thi"}
                      </button>
                      {editingCampaignId && (
                        <button
                          className="w-full border rounded-xl px-4 py-2"
                          onClick={() => {
                            setEditingCampaignId("");
                            setCampaignName("");
                          }}
                        >
                          Hủy sửa
                        </button>
                      )}
                      <h3 className="font-bold pt-4">
                        Chọn đợt để thiết kế đề
                      </h3>
                      <select
                        className={I}
                        value={selectedCampaign}
                        onChange={(e) => {
                          setSelectedCampaign(e.target.value);
                          setSelectedCampaignSubjectId(""); setSelectedRuleId("");
                          setSelectedQuestions([]);
                        }}
                      >
                        <option value="">-- Chọn đợt thi --</option>
                        {(data.campaigns || []).map((x: D) => (
                          <option key={x.id} value={x.id}>
                            {x.name}
                          </option>
                        ))}
                      </select>
                      <label className="flex gap-2 items-center text-sm rounded-lg border p-3">
                        <input type="checkbox" checked={compositeMode} onChange={e=>{setCompositeMode(e.target.checked);setSelectedQuestions([])}}/>
                        <span>Đề tổng hợp nhiều môn (một đề chứa câu của các môn trong cùng đợt). Khi phân phòng, chọn môn đại diện của đề.</span>
                      </label>
                      {compositeMode && <div className="rounded-xl border p-3 space-y-2"><h4 className="font-semibold">Barem theo từng môn (dùng khi tự tạo đề)</h4>
                        {(data.campaigns?.find((c:D)=>c.id===selectedCampaign)?.campaign_subjects_campaign_id_rel||[]).map((item:D)=><label key={item.id} className="text-xs block">{item.subject_id_relation?.name}
                          <select className={`${I} mt-1`} value={compositeRuleIds[item.id]||''} onChange={e=>setCompositeRuleIds(old=>({...old,[item.id]:e.target.value}))}>
                            <option value="">-- Chưa chọn barem --</option>
                            {(data.rules||[]).filter((r:D)=>r.status==='PUBLISHED'&&r.subject_id===item.subject_id).map((r:D)=><option key={r.id} value={r.id}>{r.name}</option>)}
                          </select></label>)}
                      </div>}
                      <h3 className="font-bold">Môn thiết kế đề</h3>
                      <select className={I} value={selectedCampaignSubjectId || data.campaigns?.find((x:D)=>x.id===selectedCampaign)?.campaign_subjects_campaign_id_rel?.[0]?.id || ""}
                        onChange={e=>{setSelectedCampaignSubjectId(e.target.value);setSelectedQuestions([]);setSelectedRuleId("")}}>
                        {(data.campaigns?.find((x:D)=>x.id===selectedCampaign)?.campaign_subjects_campaign_id_rel || []).map((x:D)=><option key={x.id} value={x.id}>{x.subject_id_relation?.name || x.subject_id}{x.exam_papers_campaign_subject_id_rel?' (Đã khóa đề)':''}</option>)}
                      </select>
                      <label className="font-bold text-sm">Barem đã ban hành (chọn để tạo đề tự động)</label>
                      <select className={I} value={selectedRuleId} onChange={e=>setSelectedRuleId(e.target.value)}><option value="">-- Tạo đề thủ công không áp barem --</option>
                        {(data.rules||[]).filter((r:D)=>r.status==='PUBLISHED'&&r.subject_id===(data.campaigns?.find((x:D)=>x.id===selectedCampaign)?.campaign_subjects_campaign_id_rel||[]).find((cs:D)=>cs.id===(selectedCampaignSubjectId||data.campaigns?.find((x:D)=>x.id===selectedCampaign)?.campaign_subjects_campaign_id_rel?.[0]?.id))?.subject_id).map((r:D)=><option value={r.id} key={r.id}>{r.name}</option>)}
                      </select>
                      <p className="text-xs text-slate-500">
                        Chọn các câu trong ngân hàng. Hệ thống vẫn hoán vị thứ
                        tự riêng cho mỗi SV khi đăng nhập.
                      </p>
                      <button
                        className={`${B} w-full`}
                        disabled={
                          busy ||
                          !selectedQuestions.length ||
                          !!(data.campaigns?.find((x:D)=>x.id===selectedCampaign)?.campaign_subjects_campaign_id_rel || []).find((cs:D)=>cs.id===(selectedCampaignSubjectId||data.campaigns?.find((x:D)=>x.id===selectedCampaign)?.campaign_subjects_campaign_id_rel?.[0]?.id))?.exam_papers_campaign_subject_id_rel
                        }
                        onClick={() => buildPaper(false)}
                      >
                        Tạo đề DRAFT từ giỏ ({selectedQuestions.length} câu)
                      </button>
                      <button className={`${B} w-full !bg-emerald-700`} disabled={busy || !selectedCampaign || (!compositeMode && !selectedRuleId)} onClick={() => buildPaper(true)}>Tự tạo đề DRAFT theo barem</button>
                      <button className={`${B} w-full !bg-slate-700`} disabled={busy||!selectedCampaign} onClick={()=>lockDraftPaper(selectedCampaign,selectedCampaignSubjectId||undefined)}>KT duyệt / khóa đề DRAFT</button>
                    </section>
                    <section className={C}>
                      <PaperQuestionPicker
                        questions={data.questions || []}
                        subjects={data.subjects || []}
                        campaignSubjectId={(data.campaigns?.find((c: D) => c.id === selectedCampaign)?.campaign_subjects_campaign_id_rel||[]).find((cs:D)=>cs.id===(selectedCampaignSubjectId||data.campaigns?.find((c:D)=>c.id===selectedCampaign)?.campaign_subjects_campaign_id_rel?.[0]?.id))?.subject_id || null}
                        campaignSubjectIds={compositeMode?(data.campaigns?.find((c:D)=>c.id===selectedCampaign)?.campaign_subjects_campaign_id_rel||[]).map((x:D)=>x.subject_id):undefined}
                        selected={selectedQuestions}
                        onSelectionChange={setSelectedQuestions}
                        disabled={busy || !selectedCampaign || !!(data.campaigns?.find((c:D)=>c.id===selectedCampaign)?.campaign_subjects_campaign_id_rel||[]).find((cs:D)=>cs.id===(selectedCampaignSubjectId||data.campaigns?.find((c:D)=>c.id===selectedCampaign)?.campaign_subjects_campaign_id_rel?.[0]?.id))?.exam_papers_campaign_subject_id_rel}
                        onDifficultyChange={async (id, difficulty) => {
                          await api(`/questions/${id}/difficulty`, 'PATCH', { difficulty });
                          await refresh();
                        }}
                      />
                      <button className="fixed bottom-8 right-8 z-30 bg-blue-700 text-white px-5 py-4 rounded-full shadow-xl font-semibold" onClick={()=>setBasketOpen(true)}>🛒 Giỏ câu hỏi ({selectedQuestions.length})</button>
                      {basketOpen && <div className="fixed inset-0 bg-black/40 z-40 flex justify-center items-center p-4" onClick={()=>setBasketOpen(false)}><div role="dialog" aria-modal="true" aria-label="Giỏ câu hỏi" className="bg-white p-6 rounded-2xl w-full max-w-3xl max-h-[85vh] overflow-auto space-y-3" onClick={e=>e.stopPropagation()}>
                        <div className="flex justify-between gap-3 items-center"><h3 className="text-xl font-bold">Giỏ câu hỏi đã chọn</h3><button onClick={()=>setBasketOpen(false)}>✕ Đóng</button></div>
                        {selectedQuestions.map(id=>{const q=(data.questions||[]).find((x:D)=>x.id===id);return q?<div key={id} className="flex gap-3 border-t py-2"><div className="flex-1"><b>{q.question_versions_question_id_rel?.[0]?.content}</b><p className="text-xs">{q.pool_id_relation?.subject_id_relation?.name||'Môn thuộc đợt'} · Độ khó {q.difficulty_level} · {q.default_score} điểm</p></div><button className="text-rose-700 text-sm" onClick={()=>setSelectedQuestions(old=>old.filter(x=>x!==id))}>Bỏ</button></div>:null})}
                        {!selectedQuestions.length && <p>Giỏ đang trống</p>}
                        {selectedRuleId && <p className="text-sm text-amber-700">Barem được xác thực lại trên server khi tạo đề; nếu thiếu câu hoặc sai tỷ lệ sẽ không khóa đề.</p>}
                        <button className={B} disabled={busy||!selectedQuestions.length} onClick={()=>buildPaper(false)}>Tạo đề DRAFT</button>
                      </div></div>}
                      <div className="mt-5 border-t pt-4">
                        <h3 className="font-bold mb-3">Các đợt đã tạo</h3>
                        {(data.campaigns || []).map((c: D) => (
                          <div
                            key={c.id}
                            className="flex justify-between items-center py-2 gap-3 border-b"
                          >
                            <div>
                              <p className="text-sm font-semibold">{c.name}</p>
                              <p className="text-xs text-slate-500">
                                {
                                  c.campaign_subjects_campaign_id_rel?.[0]
                                    ?.subject_id_relation?.name
                                }
                              </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                              <button
                                className="text-sm text-indigo-700 font-semibold"
                                disabled={busy}
                                onClick={() => viewCampaign(c.id)}
                              >
                                Xem chi tiết
                              </button>
                              <button
                                className="text-sm text-blue-700 font-semibold"
                                onClick={() => {
                                  setEditingCampaignId(c.id);
                                  setCampaignName(c.name);
                                  setSubject(
                                    c.campaign_subjects_campaign_id_rel?.[0]
                                      ?.subject_id || "",
                                  );
                                  setSelectedCampaign(c.id);
                                }}
                              >
                                Sửa
                              </button>
                              <button
                                className="text-sm text-rose-700 font-semibold"
                                onClick={() => {
                                  if (
                                    confirm(
                                      "Xóa đợt thi này? Chỉ đợt chưa có bộ đề hoặc phiên thi mới xóa được.",
                                    )
                                  )
                                    run(async () => {
                                      await api(`/campaigns/${c.id}`, "DELETE");
                                      if (selectedCampaign === c.id)
                                        setSelectedCampaign("");
                                      if (editingCampaignId === c.id) {
                                        setEditingCampaignId("");
                                        setCampaignName("");
                                      }
                                      await refresh();
                                      setInfo("Đã xóa đợt thi.");
                                    });
                                }}
                              >
                                Xóa
                              </button>
                            </div>
                            <Chip
                              tone={
                                c.campaign_subjects_campaign_id_rel?.[0]
                                  ?.exam_papers_campaign_subject_id_rel
                                  ? "green"
                                  : "amber"
                              }
                            >
                              {c.campaign_subjects_campaign_id_rel?.some((x:D)=>x.exam_papers_campaign_subject_id_rel?.status==='LOCKED'||x.exam_paper_subjects_campaign_subject_id_rel?.some((l:D)=>l.paper_id_relation?.status==='LOCKED'))
                                ? 'Đề đã khóa'
                                : c.campaign_subjects_campaign_id_rel?.some((x:D)=>x.exam_papers_campaign_subject_id_rel || x.exam_paper_subjects_campaign_subject_id_rel?.length)
                                  ? 'Đề DRAFT'
                                  : 'Chưa có đề'}
                            </Chip>
                          </div>
                        ))}
                      </div>
                    </section>
                  </div>
                  {detail && (
                    <CampaignDetail
                      key={detail.campaignId}
                      campaign={(data.campaigns || []).find(
                        (c: D) => c.id === detail.campaignId,
                      )}
                      paper={detail.paper}
                      onClose={() => setDetail(null)}
                    />
                  )}
                </>
              );
}
