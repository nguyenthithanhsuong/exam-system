"use client";
import {useState} from "react";
import { MathText } from "../MathText";
import { BasketBaremComparison } from "../BasketBaremComparison";
import type { ScreenModel } from "../ExamApp";
import type { D } from "../ExamUI";
import { Heading, Chip, CampaignDetail, PaperQuestionPicker, API, I, B, C, vietnamDateTimeToIso, displayVietnamDateTime, initQ, errorMessage, formatScore, stateName, menus } from "../ExamUI";
import { RulesPanel, AccountsPanel, GradingAdminPanel, GradingWorkspace, RoomEventPanel, IncidentDashboard, SettingsPanel } from "../ExtraPanels";
function draftPapers(campaign:D):D[]{
  const found=new Map<string,D>();
  for(const cs of (campaign.campaign_subjects_campaign_id_rel||[])){
    const direct=cs.exam_papers_campaign_subject_id_rel;
    if(direct?.id && direct.status==='DRAFT')found.set(direct.id,direct);
    for(const link of cs.exam_paper_subjects_campaign_subject_id_rel||[]){
      const paper=link.paper_id_relation;
      if(paper?.id && paper.status==='DRAFT')found.set(paper.id,paper);
    }
  }
  return [...found.values()];
}
const normalizeBasketSearch = (value: unknown) =>
  String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLocaleLowerCase('vi');

export function OfficeCampaigns({ model }: { model: ScreenModel }) {
  const [sharedRuleId,setSharedRuleId]=useState('');
  const [replacingId,setReplacingId]=useState('');
  const [replacementSearch,setReplacementSearch]=useState('');
  const [basketSubjectFilter, setBasketSubjectFilter] = useState('');
  const [basketSearch, setBasketSearch] = useState('');
  const [createCampaignOpen, setCreateCampaignOpen] = useState(true);
  const [designCampaignOpen, setDesignCampaignOpen] = useState(true);
  const { data, setInfo, busy, setSubject, campaignName, setCampaignName, selectedCampaign, setSelectedCampaign, selectedQuestions, setSelectedQuestions, structureOpen, setStructureOpen, editingCampaignId, setEditingCampaignId, newCampaignSubjectIds, setNewCampaignSubjectIds, selectedCampaignSubjectId, setSelectedCampaignSubjectId, selectedRuleId, setSelectedRuleId, compositeMode, setCompositeMode, compositeRuleIds, setCompositeRuleIds, basketOpen, setBasketOpen, detail, setDetail, role, api, run, refresh, buildPaper, viewCampaign } = model;
  const campaignSubjects: D[] = data.campaigns?.find((c:D)=>c.id===selectedCampaign)?.campaign_subjects_campaign_id_rel || [];
  const selectableSubjects: { id: string; label: string }[] = campaignSubjects
    .filter((cs:D)=>Boolean(cs.subject_id))
    .filter((cs:D,index:number,items:D[])=>items.findIndex(item=>item.subject_id===cs.subject_id)===index)
    .map((cs:D)=>({id:String(cs.subject_id),label:String(cs.subject_id_relation?.name||cs.subject_id)}));
  const effectiveSubjectFilter = selectableSubjects.some(s=>s.id===basketSubjectFilter) ? basketSubjectFilter : '';
  const searchTerm = normalizeBasketSearch(basketSearch.trim());
  const questionById = new Map<string,D>((data.questions||[]).map((q:D)=>[String(q.id),q]));
  const visibleQuestionIds = selectedQuestions.filter((id:string)=>{
    const q = questionById.get(id);
    if(!q) return false;
    if(effectiveSubjectFilter && String(q.pool_id_relation?.subject_id||'')!==effectiveSubjectFilter) return false;
    if(!searchTerm) return true;
    const searchable = [
      q.question_versions_question_id_rel?.[0]?.content,
      q.pool_id_relation?.subject_id_relation?.name,
      q.pool_id_relation?.subject_id_relation?.code,
      q.type,
      `Câu ${selectedQuestions.indexOf(id)+1}`,
      `Độ khó ${q.difficulty_level}`,
      String(q.id)
    ].map(normalizeBasketSearch).join(' ');
    return searchable.includes(searchTerm);
  });
  const basketGroups = new Map<string | null, { subjectId: string | null; name: string; total: number; ids: string[] }>();
  for (const subject of selectableSubjects) {
    const metadata = campaignSubjects.find(cs=>cs.subject_id===subject.id)?.subject_id_relation;
    basketGroups.set(subject.id, { subjectId: subject.id, name: metadata?.name || metadata?.code || 'Môn chưa có tên', total: 0, ids: [] });
  }
  const visibleIds = new Set(visibleQuestionIds);
  for (const id of selectedQuestions) {
    const subject = questionById.get(id)?.pool_id_relation;
    const subjectId = typeof subject?.subject_id === 'string' && subject.subject_id.trim() ? subject.subject_id : null;
    let group = basketGroups.get(subjectId);
    if (!group) {
      group = { subjectId, name: subjectId ? subject?.subject_id_relation?.name || subject?.subject_id_relation?.code || 'Môn chưa có tên' : 'Chưa xác định môn', total: 0, ids: [] };
      basketGroups.set(subjectId, group);
    }
    group.total++;
    if (visibleIds.has(id)) group.ids.push(id);
  }
  const visibleBasketGroups = [...basketGroups.values()].filter(group=>group.ids.length);
  const basketFiltersActive = Boolean(effectiveSubjectFilter || searchTerm);
  return (
                <>
                  <Heading
                    title="Đợt thi & bộ đề"
                    sub="Tạo đợt, chọn tập câu hỏi gốc cố định rồi khóa đề"
                  />
                  <section className={`${C} space-y-3`}>
                    <button type="button" className="w-full flex items-center justify-between text-left" aria-expanded={structureOpen} onClick={()=>setStructureOpen(v=>!v)}>
                      <div><h3 className="font-bold text-lg">Cấu trúc đề</h3><p className="text-sm text-slate-500">Tạo cấu trúc riêng cho từng đợt; đợt có nhiều môn mới cấu hình theo từng môn thuộc đợt.</p></div>
                      <span className="text-lg">{structureOpen?'−':'+'}</span>
                    </button>
                    {structureOpen && <RulesPanel api={api} campaigns={data.campaigns||[]} onChange={()=>{void refresh()}}/>} 
                  </section>
                  <div className="grid lg:grid-cols-[360px_1fr] gap-5">
                    <section className={`${C} space-y-4`}>
                      <div className="space-y-3 border-b border-slate-200 pb-4">
                        <button type="button" className="flex w-full items-center justify-between gap-3 rounded-lg text-left font-bold hover:text-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500" aria-expanded={createCampaignOpen} aria-controls="create-campaign-panel" onClick={() => setCreateCampaignOpen(open => !open)}>
                          <span>{editingCampaignId ? "Sửa đợt thi" : "Tạo đợt thi"}</span>
                          <span aria-hidden="true" className="text-lg font-normal">{createCampaignOpen ? "−" : "+"}</span>
                        </button>
                        {createCampaignOpen && <div id="create-campaign-panel" className="space-y-3">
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
                            setDesignCampaignOpen(true);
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
                        </div>}
                      </div>
                      <div className="space-y-3">
                        <button type="button" className="flex w-full items-center justify-between gap-3 rounded-lg text-left font-bold hover:text-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500" aria-expanded={designCampaignOpen} aria-controls="design-campaign-panel" onClick={() => setDesignCampaignOpen(open => !open)}>
                          <span>Chọn đợt để thiết kế đề</span>
                          <span aria-hidden="true" className="text-lg font-normal">{designCampaignOpen ? "−" : "+"}</span>
                        </button>
                        {designCampaignOpen && <div id="design-campaign-panel" className="space-y-3">
                      <select
                        className={I}
                        value={selectedCampaign}
                        onChange={(e) => {
                          setSelectedCampaign(e.target.value);
                          setSelectedCampaignSubjectId(""); setSelectedRuleId("");setSharedRuleId(""); setBasketSubjectFilter(""); setBasketSearch("");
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
                        <input type="checkbox" checked={compositeMode} onChange={e=>{setCompositeMode(e.target.checked);setSelectedQuestions([]);setSharedRuleId('');setBasketSubjectFilter('');setBasketSearch('')}}/>
                        <span>Đề tổng hợp nhiều môn (một đề chứa câu của các môn trong cùng đợt). Khi phân phòng, chọn môn đại diện của đề.</span>
                      </label>
                      {compositeMode && <div className="rounded-xl border p-3 space-y-2">
                        <h4 className="font-semibold">Barem chung cho đề đa môn</h4>
                        <select className={I} value={sharedRuleId} onChange={e=>setSharedRuleId(e.target.value)}>
                          <option value="">-- Không dùng Barem chung (dùng riêng từng môn) --</option>
                          {(data.rules||[]).filter((r:D)=>r.status==='PUBLISHED'&&r.campaign_id===selectedCampaign&&Array.isArray(r.subject_allocations)).map((r:D)=><option key={r.id} value={r.id}>{r.name}</option>)}
                        </select>
                        <p className="text-xs text-slate-500">Barem chung chia số câu theo tỷ lệ % các môn. Nếu chọn, barem riêng bên dưới sẽ không được sử dụng.</p>
                        {!sharedRuleId&&<h4 className="font-semibold">Barem riêng theo từng môn</h4>}
                        {!sharedRuleId&&(data.campaigns?.find((c:D)=>c.id===selectedCampaign)?.campaign_subjects_campaign_id_rel||[]).map((item:D)=><label key={item.id} className="text-xs block">{item.subject_id_relation?.name}
                          <select className={`${I} mt-1`} value={compositeRuleIds[item.id]||''} onChange={e=>setCompositeRuleIds(old=>({...old,[item.id]:e.target.value}))}>
                            <option value="">-- Chưa chọn barem --</option>
                            {(data.rules||[]).filter((r:D)=>r.status==='PUBLISHED'&&r.campaign_id===selectedCampaign&&r.campaign_subject_id===item.id).map((r:D)=><option key={r.id} value={r.id}>{r.name}</option>)}
                          </select></label>)}
                      </div>}
                      <h3 className="font-bold">{compositeMode?'Môn đại diện khi lập lịch (đề vẫn gồm tất cả môn)':'Môn thiết kế đề'}</h3>
                      <select className={I} value={selectedCampaignSubjectId || data.campaigns?.find((x:D)=>x.id===selectedCampaign)?.campaign_subjects_campaign_id_rel?.[0]?.id || ""}
                        onChange={e=>{setSelectedCampaignSubjectId(e.target.value);setSelectedQuestions([]);setSelectedRuleId("")}}>
                        {(data.campaigns?.find((x:D)=>x.id===selectedCampaign)?.campaign_subjects_campaign_id_rel || []).map((x:D)=><option key={x.id} value={x.id}>{x.subject_id_relation?.name || x.subject_id}{x.exam_papers_campaign_subject_id_rel?` (${x.exam_papers_campaign_subject_id_rel.status==='LOCKED'?'Đã khóa đề':'Đề chưa khóa'})`:''}</option>)}
                      </select>
                      <label className="font-bold text-sm">Barem đã ban hành (chọn để tạo đề tự động)</label>
                      <select className={I} value={selectedRuleId} onChange={e=>setSelectedRuleId(e.target.value)}><option value="">-- Tạo đề thủ công không áp barem --</option>
                        {(data.rules||[]).filter((r:D)=>r.status==='PUBLISHED'&&r.campaign_id===selectedCampaign&&r.campaign_subject_id===((data.campaigns?.find((x:D)=>x.id===selectedCampaign)?.campaign_subjects_campaign_id_rel||[]).length>1?(selectedCampaignSubjectId||data.campaigns?.find((x:D)=>x.id===selectedCampaign)?.campaign_subjects_campaign_id_rel?.[0]?.id):null)).map((r:D)=><option value={r.id} key={r.id}>{r.name}</option>)}
                      </select>
                      <p className="text-xs text-slate-500">
                        Chọn các câu trong ngân hàng. Hệ thống vẫn hoán vị thứ
                        tự riêng cho mỗi SV khi đăng nhập.
                      </p>
                      <button className={`${B} w-full !bg-emerald-700`}
                        disabled={busy||!selectedCampaign||(!compositeMode&&!selectedRuleId)|| (compositeMode&&!sharedRuleId&&(data.campaigns?.find((c:D)=>c.id===selectedCampaign)?.campaign_subjects_campaign_id_rel||[]).some((cs:D)=>!compositeRuleIds[cs.id]))}
                        onClick={()=>buildPaper(true,compositeMode?sharedRuleId||undefined:undefined)}>
                        {selectedQuestions.length?'Tự chọn lại ngẫu nhiên → thay giỏ hiện tại':'Tự chọn câu ngẫu nhiên theo Barem → đưa vào giỏ'}
                      </button>
                      <p className="text-xs text-slate-600">Tự chọn sẽ đưa câu của tất cả môn trong Barem chung vào giỏ, <b>chưa tạo hoặc khóa đề</b>. Bạn có thể bỏ câu và chọn câu khác trong danh sách.</p>
                      <button type="button" className={`${B} w-full !bg-slate-700`} disabled={!selectedQuestions.length} onClick={()=>setBasketOpen(true)}>
                        Xem giỏ và xác nhận đề ({selectedQuestions.length} câu)
                      </button>
                        </div>}
                      </div>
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
                      <button className="fixed bottom-8 right-8 z-30 bg-blue-700 text-white px-5 py-4 rounded-full shadow-xl font-semibold" onClick={()=>setBasketOpen(true)}>Giỏ câu hỏi ({selectedQuestions.length})</button>
                      {basketOpen && (
                        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-2 sm:p-4" onClick={()=>setBasketOpen(false)}>
                          <div role="dialog" aria-modal="true" aria-label="Giỏ câu hỏi" className="flex w-full max-w-[1440px] max-h-[94dvh] min-h-0 flex-col overflow-hidden rounded-2xl bg-white shadow-2xl" onClick={e=>e.stopPropagation()}>
                            <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b px-4 py-3 sm:px-6">
                              <div>
                                <h3 className="text-lg sm:text-xl font-bold">Giỏ câu hỏi đã chọn</h3>
                                <p className="text-xs text-slate-500">{selectedQuestions.length} câu trong giỏ · Có thể tìm, lọc, bỏ hoặc thay câu</p>
                              </div>
                              <div className="flex flex-wrap items-center gap-2">
                                <button type="button" className="rounded-lg border border-rose-200 px-3 py-2 text-sm font-medium text-rose-700 hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-40"
                                  disabled={busy||selectedQuestions.length===0}
                                  onClick={()=>{
                                    if(!window.confirm(`Xóa toàn bộ ${selectedQuestions.length} câu trong giỏ? Thao tác này không xóa câu hỏi trong ngân hàng hoặc các đề đã tạo.`))return;
                                    setSelectedQuestions([]);setReplacingId('');setReplacementSearch('');
                                    setBasketSubjectFilter('');setBasketSearch('');
                                    setInfo('Đã xóa toàn bộ câu trong giỏ. Ngân hàng câu hỏi vẫn được giữ nguyên.');
                                  }}>Xóa hết giỏ</button>
                                <button type="button" className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100" onClick={()=>setBasketOpen(false)} aria-label="Đóng giỏ câu hỏi">✕ Đóng</button>
                              </div>
                            </div>
                            <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-3 py-4 sm:px-6">
                              <BasketBaremComparison questions={data.questions||[]} chosenIds={selectedQuestions}
                                campaignSubjects={campaignSubjects}
                                rules={data.rules||[]} sharedRuleId={compositeMode?sharedRuleId:''}
                                selectedRuleId={selectedRuleId} compositeRuleIds={compositeRuleIds}
                                compositeMode={compositeMode} selectedCampaignSubjectId={selectedCampaignSubjectId}/>
                              <section className="space-y-3" aria-label="Danh sách câu đã chọn">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <h4 className="font-semibold text-sm sm:text-base">Danh sách câu đã chọn — có thể bỏ hoặc thay từng câu</h4>
                                  <span className="text-sm text-slate-600" aria-live="polite">Hiển thị {visibleQuestionIds.length}/{selectedQuestions.length} câu</span>
                                </div>
                                <div className="grid grid-cols-1 gap-3 sm:grid-cols-[minmax(180px,1fr)_minmax(220px,2fr)_auto] sm:items-end">
                                  <label className="flex min-w-0 flex-col gap-1 text-sm font-medium text-slate-700">
                                    Lọc theo môn
                                    <select className={I} aria-label="Lọc câu đã chọn theo môn" value={effectiveSubjectFilter} onChange={e=>setBasketSubjectFilter(e.target.value)}>
                                      <option value="">Tất cả các môn ({selectedQuestions.length})</option>
                                      {selectableSubjects.map(sub=><option key={sub.id} value={sub.id}>{sub.label}</option>)}
                                    </select>
                                  </label>
                                  <label className="flex min-w-0 flex-col gap-1 text-sm font-medium text-slate-700">
                                    Tìm trong giỏ câu hỏi
                                    <input className={I} type="search" aria-label="Tìm trong giỏ câu hỏi" placeholder="Nhập nội dung, loại câu, độ khó..." value={basketSearch} onChange={e=>setBasketSearch(e.target.value)}/>
                                  </label>
                                  <button type="button" className="rounded-lg border px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 disabled:opacity-40" disabled={!basketSearch&&!effectiveSubjectFilter} onClick={()=>{setBasketSubjectFilter('');setBasketSearch('')}}>
                                    Xóa bộ lọc
                                  </button>
                                </div>
                                <p className="text-xs text-slate-500">Bộ lọc chỉ thay đổi danh sách đang xem, không xóa câu khỏi giỏ hay thay đổi tỷ lệ Barem. Câu n là vị trí gốc trong giỏ.</p>
                                <div className="max-h-[48vh] min-h-[160px] overflow-y-auto rounded-xl border px-3 sm:px-4">
                                  {visibleBasketGroups.map(group=><section key={group.subjectId ?? 'unknown-subject'} aria-label={`Nhóm câu hỏi: ${group.name}`} className="border-t py-2 first:border-t-0">
                                    <h5 className="font-semibold text-sm py-2 break-words">{group.name} <span className="font-normal text-slate-500">— {basketFiltersActive ? `Hiển thị ${group.ids.length}/${group.total} câu` : `${group.total} câu`}</span></h5>
                                    {group.ids.map((id:string)=>{
                                    const q=questionById.get(id);
                                    if(!q)return null;
                                    return <div key={id} className="border-t py-3 first:border-t-0">
                                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
                                      <div className="min-w-0 flex-1 space-y-1">
                                        <div className="text-sm font-semibold leading-relaxed"><span className="text-slate-500">Câu {selectedQuestions.indexOf(id)+1}. </span><MathText text={q.question_versions_question_id_rel?.[0]?.content}/></div>
                                        <p className="text-xs text-slate-600">{q.pool_id_relation?.subject_id_relation?.name||'Môn thuộc đợt'} · Độ khó {q.difficulty_level} · {q.type} · {q.default_score} điểm</p>
                                      </div>
                                      <div className="flex shrink-0 gap-2 sm:flex-col">
                                        <button type="button" className="rounded-lg border border-blue-200 px-3 py-1.5 text-sm font-medium text-blue-700 hover:bg-blue-50" onClick={()=>{setReplacingId(id);setReplacementSearch('')}}>Thay câu</button>
                                        <button type="button" className="rounded-lg border border-rose-200 px-3 py-1.5 text-sm font-medium text-rose-700 hover:bg-rose-50" onClick={()=>{setSelectedQuestions(old=>old.filter(x=>x!==id));if(replacingId===id)setReplacingId('')}}>Bỏ</button>
                                      </div>
                                      </div>
                                      {replacingId===id&&(()=>{
                                  const old=questionById.get(replacingId);
                                  const candidates=(data.questions||[]).filter((q:D)=>q.status==='ACTIVE'&&!selectedQuestions.includes(q.id)&&q.pool_id_relation?.subject_id===old?.pool_id_relation?.subject_id&&
                                    normalizeBasketSearch(q.question_versions_question_id_rel?.[0]?.content).includes(normalizeBasketSearch(replacementSearch))).slice(0,60);
                                  return <div className="space-y-3 rounded-xl border border-blue-200 bg-blue-50 p-3">
                                    <div className="flex flex-wrap items-center justify-between gap-2"><p className="font-semibold text-sm">Chọn câu thay thế (cùng học phần)</p>
                                      <button type="button" className="text-sm text-slate-600" onClick={()=>setReplacingId('')}>Hủy thay</button></div>
                                    <input className={I} placeholder="Tìm nội dung câu hỏi thay thế..." aria-label="Tìm câu hỏi thay thế" value={replacementSearch} onChange={e=>setReplacementSearch(e.target.value)}/>
                                    <div className="max-h-52 overflow-y-auto space-y-2">{candidates.map((q:D)=><button type="button" key={q.id}
                                      className="w-full rounded-lg border bg-white p-2 text-left hover:border-blue-500" onClick={()=>{
                                        setSelectedQuestions(old=>old.map(id=>id===replacingId?q.id:id));setReplacingId('');setReplacementSearch('');}}>
                                      <MathText text={q.question_versions_question_id_rel?.[0]?.content}/>
                                      <span className="block text-xs text-slate-500">Độ khó {q.difficulty_level} · {q.type} · {q.default_score} điểm</span>
                                    </button>)}{!candidates.length&&<p className="text-sm text-slate-500">Không có câu thay thế phù hợp. Bạn có thể bỏ câu rồi chọn thêm trong ngân hàng.</p>}</div>
                                  </div>;
                                })()}
                                    </div>;
                                  })}
                                  </section>)}
                                  {!visibleQuestionIds.length && <p className="py-8 text-center text-sm text-slate-500">{selectedQuestions.length?'Không có câu nào khớp bộ lọc. Hãy thử môn hoặc từ khóa khác.':'Giỏ đang trống — hãy tự chọn theo Barem hoặc thêm câu từ ngân hàng.'}</p>}
                                </div>
                              </section>
                            </div>
                            <div className="shrink-0 space-y-2 border-t bg-white px-4 py-3 sm:px-6">
                              <p className="text-xs text-amber-800">Sau khi xác nhận, đề được khóa và không thể chỉnh sửa. Các bộ lọc không ảnh hưởng đến số câu đưa vào đề.</p>
                              <button type="button" className={`${B} w-full !bg-emerald-700`} disabled={busy||!selectedQuestions.length}
                                onClick={()=>buildPaper(false,compositeMode?sharedRuleId||undefined:undefined)}>
                                Xác nhận tạo đề và khóa ({selectedQuestions.length} câu)
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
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
                                  setCreateCampaignOpen(true);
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
                              {draftPapers(c).map((paper:D)=><button key={paper.id}
                                className="text-sm text-amber-700 font-semibold" disabled={busy}
                                onClick={()=>{
                                  if(!confirm(`Xóa đề CHƯA KHÓA “${paper.title||'Đề thi'}” để có thể chọn lại câu? Không thể hoàn tác.`))return;
                                  run(async()=>{await api(`/campaigns/${c.id}/papers/${paper.id}`,'DELETE');
                                    setSelectedQuestions([]);await refresh();setInfo('Đã xóa đề chưa khóa. Bạn có thể chọn lại câu và tạo đề mới.');});
                                }}>Xóa đề chưa khóa</button>)}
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
                                  ? 'Đề chưa khóa'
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
