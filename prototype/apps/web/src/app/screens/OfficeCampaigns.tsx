"use client";
import {useEffect,useMemo,useRef,useState} from "react";
import { MathText } from "../MathText";
import { BasketBaremComparison } from "../BasketBaremComparison";
import { PaperBaremPreview } from "../PaperBaremPreview";
import { RefreshAction } from "../RefreshAction";
import { campaignPapers, eligibleForPaper } from "../campaign-eligibility";
import { CampaignDetail } from "../ExamUI";
import { sortBasketIds } from "../paper-basket-sort";
import type { ScreenModel } from "../ExamApp";
import type { D } from "../ExamUI";
import { Heading, PaperQuestionPicker, I, B, C } from "../ExamUI";
const normalizeBasketSearch = (value: unknown) =>
  String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLocaleLowerCase('vi');

export function OfficeCampaigns({ model }: { model: ScreenModel }) {
  const [replacingId,setReplacingId]=useState('');
  const [replacementSearch,setReplacementSearch]=useState('');
  const [basketSubjectFilter, setBasketSubjectFilter] = useState('');
  const [basketSearch, setBasketSearch] = useState('');
  const [basketTab, setBasketTab] = useState<'questions'|'barem'>('questions');
  const [designCampaignPreference, setDesignCampaignPreference] = useState<boolean | null>(null);
  const designCampaignOpen = designCampaignPreference ?? Boolean(model.selectedCampaign);
  const [paperQuery, setPaperQuery] = useState('');
  const [paperStatus, setPaperStatus] = useState('ALL');
  const [autosaveStatus,setAutosaveStatus]=useState('');
  const autoSavedSignature=useRef('');
  const { data, busy, now, auth, selectedCampaign, setSelectedCampaign, selectedQuestions, setSelectedQuestions,
    selectedCampaignSubjectId, setSelectedCampaignSubjectId,
    setInfo, baremPlans, setBaremPlans, basketOpen, setBasketOpen, draftPaperId, setDraftPaperId,
    resumeDraftPaper, api, refresh, buildPaper, run, detail, setDetail, viewCampaign } = model;
  const campaignSubjects = useMemo<D[]>(() => {
    const campaigns = (data.campaigns ?? []) as D[];
    const selected = campaigns.find((campaign) => campaign.id === selectedCampaign);
    return (selected?.campaign_subjects_campaign_id_rel ?? []) as D[];
  }, [data.campaigns, selectedCampaign]);
  const compositeMode = campaignSubjects.length > 1;
  const eligibleCampaigns: D[] = (data.campaigns||[]).filter((c:D)=>eligibleForPaper(c,now));
  const isExistingDraftEditing = Boolean(draftPaperId && campaignSubjects.some((cs:D)=>
    (cs.exam_paper_subjects_campaign_subject_id_rel||[]).some((link:D)=>link.paper_id_relation?.id===draftPaperId && link.paper_id_relation?.status==='DRAFT')));
  const campaignSelectValue = eligibleCampaigns.some(c=>c.id===selectedCampaign)||isExistingDraftEditing ? selectedCampaign : '';
  const allPapers: { campaign: D; paper: D }[] = ((data.campaigns ?? []) as D[])
    .flatMap((campaign) => campaignPapers(campaign).map((paper) => ({ campaign, paper })));
  const paperTerm = normalizeBasketSearch(paperQuery.trim());
  const visiblePapers = allPapers.filter(({campaign,paper}) =>
    (paperStatus === 'ALL' || paper.status === paperStatus) &&
    (!paperTerm || normalizeBasketSearch([paper.title,campaign.name,campaign.code,
      ...(campaign.campaign_subjects_campaign_id_rel || []).map((cs:D)=>cs.subject_id_relation?.name)].join(' ')).includes(paperTerm))
  ).sort((a,b)=>String(a.campaign.name||'').localeCompare(String(b.campaign.name||''),'vi') ||
    String(a.paper.title||'').localeCompare(String(b.paper.title||''),'vi'));
  const savedPaper = campaignSubjects.flatMap(cs => [
    cs.exam_paper_subjects_campaign_subject_id_rel?.[0]?.paper_id_relation,
  ]).find(p => p?.id);
  const existingDraft = savedPaper?.status === 'DRAFT' ? savedPaper : null;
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
  const visibleBasketGroups = [...basketGroups.values()].filter(group=>group.ids.length)
    .sort((a,b)=>a.name.localeCompare(b.name,'vi'));
  for (const group of visibleBasketGroups) group.ids=sortBasketIds(group.ids,questionById);
  const orderedIds=visibleBasketGroups.flatMap(g=>g.ids);
  const ordinalById=new Map(orderedIds.map((id,i)=>[id,i+1]));
  const basketFiltersActive = Boolean(effectiveSubjectFilter || searchTerm);
  // After the first explicit server save, debounce subsequent draft edits to the API.
  // Incomplete configurations are not persisted as a valid paper.
  useEffect(()=>{
    if(!draftPaperId||!isExistingDraftEditing||busy||!selectedQuestions.length||!campaignSubjects.length)return;
    const plans=campaignSubjects.map(cs=>({campaignSubjectId:String(cs.id),baremId:baremPlans[cs.id]?.baremId||'',questionCount:baremPlans[cs.id]?.questionCount}));
    if(plans.some(plan=>!plan.baremId||!Number.isInteger(plan.questionCount)||Number(plan.questionCount)<1||Number(plan.questionCount)>200)
      ||plans.reduce((sum,plan)=>sum+Number(plan.questionCount),0)>200)return;
    const payload={ campaignSubjectIds:campaignSubjects.map(cs=>cs.id),baremPlans:plans,questionIds:selectedQuestions,
      suggestOnly:false,confirmLock:false,allowManualDeviation:true,shuffleQuestions:true,shuffleOptions:true };
    const signature=JSON.stringify([selectedCampaign,draftPaperId,payload]);
    if(signature===autoSavedSignature.current)return;
    const timer=window.setTimeout(()=>{
      setAutosaveStatus('Đang tự lưu...');
      void api(`/campaigns/${selectedCampaign}/papers/${draftPaperId}`,'PATCH',payload).then(()=>{
        autoSavedSignature.current=signature;setAutosaveStatus('Đã tự lưu lên hệ thống');
      }).catch((error:unknown)=>setAutosaveStatus(`Chưa tự lưu được: ${error instanceof Error?error.message:String(error)}`));
    },3500);
    return ()=>window.clearTimeout(timer);
  },[api,busy,selectedCampaign,draftPaperId,isExistingDraftEditing,campaignSubjects,selectedQuestions,baremPlans]);
  // The first unpublished composition can be restored on this browser until server-save.
  useEffect(()=>{
    if(!selectedCampaign||!auth?.user?.id||!selectedQuestions.length||draftPaperId)return;
    const key=`exam-paper-recovery:${auth.user.id}:${selectedCampaign}`;
    const timer=window.setTimeout(()=>{
      window.sessionStorage.setItem(key,JSON.stringify({ids:selectedQuestions,plans:baremPlans}));
      setAutosaveStatus('Đã lưu tạm trên trình duyệt · bấm Lưu đề nháp để lưu trên hệ thống');
    },1000);
    return ()=>window.clearTimeout(timer);
  },[selectedCampaign,auth?.user?.id,selectedQuestions,baremPlans,draftPaperId]);
  const restoreLocal=()=>{
    if(!selectedCampaign||!auth?.user?.id)return;
    const value=window.sessionStorage.getItem(`exam-paper-recovery:${auth.user.id}:${selectedCampaign}`);
    if(!value)return setInfo('Không có bản sao lưu trên trình duyệt.');
    try {const saved=JSON.parse(value) as {ids:unknown;plans:unknown};
      if(!Array.isArray(saved.ids)||!saved.plans||typeof saved.plans!=='object')throw Error('Invalid backup');
      setSelectedQuestions(saved.ids.filter((id):id is string=>typeof id==='string'&&data.questions?.some((q:D)=>q.id===id)));
      setBaremPlans(saved.plans as Record<string,{baremId:string;questionCount:number}>);
      setInfo('Đã khôi phục bản lưu trên trình duyệt. Hãy kiểm tra rồi Lưu đề nháp.');
    } catch {setInfo('Bản sao lưu không hợp lệ.');}
  };
  return (
                <>
                  <Heading title="Đề thi / Soạn đề" action={<RefreshAction disabled={busy} onClick={()=>void run(refresh)}/>} />
                  <section className={`${C} space-y-4`} aria-label="Soạn đề thi">
                    <button type="button" className="flex w-full items-center justify-between gap-3 rounded-xl px-1 py-1 text-left font-semibold text-slate-900 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400" aria-expanded={designCampaignOpen} aria-controls="design-campaign-panel" onClick={() => setDesignCampaignPreference(!designCampaignOpen)}>
                      <span>Soạn đề thi {draftPaperId ? '· Đang chỉnh sửa nháp' : ''}</span>
                      <span className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-blue-700">{designCampaignOpen ? 'Thu gọn −' : 'Mở soạn đề +'}</span>
                    </button>
                    {designCampaignOpen && <div id="design-campaign-panel" className="grid gap-5 border-t border-slate-100 pt-4 lg:grid-cols-[minmax(320px,410px)_minmax(0,1fr)]">
                    <section className="min-w-0 space-y-4 rounded-xl border border-slate-200 bg-slate-50/60 p-4">
                      <div className="space-y-3">
                        <h3 className="text-sm font-bold text-slate-800">Chọn kỳ thi</h3>
                        <div className="space-y-3">
                      <select
                        className={I}
                        value={campaignSelectValue}
                        onChange={(e) => {
                          setSelectedCampaign(e.target.value);
                          setSelectedCampaignSubjectId(''); setBaremPlans({}); setDraftPaperId('');
                          setBasketSubjectFilter(''); setBasketSearch(''); setSelectedQuestions([]);
                        }}
                      >
                        <option value="">-- Chọn đợt thi --</option>
                        {isExistingDraftEditing && !eligibleCampaigns.some(c=>c.id===selectedCampaign) && <option value={selectedCampaign}>Đang sửa nháp · {(data.campaigns||[]).find((c:D)=>c.id===selectedCampaign)?.name}</option>}
                        {eligibleCampaigns.map(x => <option key={x.id} value={x.id}>{x.name}</option>)}
                      </select>

                      {existingDraft && draftPaperId !== existingDraft.id && <div className="space-y-2 rounded-lg border border-amber-200 bg-amber-50 p-3">
                        <p className="text-sm font-medium text-amber-900">Đợt này đã có đề nháp. Hãy tiếp tục đề cũ thay vì tạo đề mới.</p>
                        <button type="button" disabled={busy} className={`${B} w-full !bg-amber-700`} onClick={() => resumeDraftPaper(selectedCampaign)}>Tiếp tục soạn đề nháp</button>
                      </div>}
                      {campaignSelectValue && !draftPaperId && <button type="button" className="text-sm font-medium text-blue-700 underline" onClick={restoreLocal}>Khôi phục bản lưu tạm</button>}
                      {campaignSelectValue && <div className="space-y-3 rounded-xl border bg-slate-50 p-3">
                        <h4 className="font-semibold text-sm">Cấu hình số câu và Barem theo từng môn</h4>
                        
                        <div className="space-y-2 max-h-72 overflow-y-auto">
                        {(compositeMode ? campaignSubjects : campaignSubjects.filter(cs => cs.id === (selectedCampaignSubjectId || campaignSubjects[0]?.id))).map(cs => <details key={cs.id} open className="rounded-lg border border-slate-200 bg-white p-3">
                          <summary className="cursor-pointer font-semibold text-sm">{cs.subject_id_relation?.name || cs.subject_id}</summary>
                          <div className="space-y-2 pt-3">
                          <p className="font-semibold text-sm">{cs.subject_id_relation?.name || cs.subject_id}</p>
                          <label className="block text-xs font-semibold">Số câu của môn
                            <input className={`${I} mt-1`} type="number" min="1" max="200" step="1" aria-label={`Số câu môn ${cs.subject_id_relation?.name || cs.subject_id}`}
                              value={baremPlans[cs.id]?.questionCount ?? 20}
                              onChange={e => setBaremPlans(old => ({ ...old, [cs.id]: { baremId: old[cs.id]?.baremId || '', questionCount: e.target.value === '' ? NaN : Number(e.target.value) } }))} />
                          </label>
                          <label className="block text-xs font-semibold">Barem áp dụng
                            <select className={`${I} mt-1`} value={baremPlans[cs.id]?.baremId || ''}
                              onChange={e => setBaremPlans(old => ({ ...old, [cs.id]: { baremId: e.target.value, questionCount: old[cs.id]?.questionCount ?? 20 } }))}>
                              <option value="">-- Chọn cấu trúc đã ban hành --</option>
                              {(data.barems || []).filter((b:D) => b.status === 'PUBLISHED').map((b:D) => <option key={b.id} value={b.id}>{b.name}</option>)}
                            </select>
                          </label>
                          </div>
                        </details>)}
                        </div>
                        {!(data.barems || []).some((b:D) => b.status === 'PUBLISHED') && <p className="text-xs text-amber-800">Chưa có Barem đã ban hành. Hãy tạo trong mục Cấu trúc ra đề trước.</p>}
                        <div className="text-sm font-semibold text-slate-700">Chỉ số thực tế và Barem</div>
                        <PaperBaremPreview campaignSubjects={campaignSubjects} baremPlans={baremPlans} barems={data.barems||[]} questions={data.questions||[]} selectedQuestions={selectedQuestions}/>
                        {autosaveStatus && <p role="status" className="text-xs text-slate-600">{autosaveStatus}</p>}
                      </div>}
                      <button type="button" className={`${B} w-full !bg-emerald-700`}
                        disabled={busy || !campaignSelectValue || Boolean(savedPaper && draftPaperId !== savedPaper.id) || !(compositeMode ? campaignSubjects : campaignSubjects.filter(cs => cs.id === (selectedCampaignSubjectId || campaignSubjects[0]?.id))).every(cs => {
                          const p = baremPlans[cs.id]; return p?.baremId && Number.isInteger(p.questionCount) && p.questionCount > 0 && p.questionCount <= 200;
                        })}
                        onClick={() => buildPaper(true)}>
                        {selectedQuestions.length ? 'Gợi ý lại → thay giỏ hiện tại' : 'Gợi ý câu ngẫu nhiên theo Barem → đưa vào giỏ'}
                      </button>
                      <button type="button" className={`${B} w-full !bg-slate-700`} disabled={!selectedQuestions.length} onClick={()=>setBasketOpen(true)}>
                        Xem giỏ và xác nhận đề ({selectedQuestions.length} câu)
                      </button>
                        </div>
                      </div>
                    </section>
                    <section className="min-w-0 rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
                      <PaperQuestionPicker
                        questions={data.questions || []}
                        subjects={data.subjects || []}
                        campaignSubjectId={(campaignSubjects.find(cs => cs.id === selectedCampaignSubjectId) || campaignSubjects[0])?.subject_id || null}
                        campaignSubjectIds={compositeMode ? campaignSubjects.map(x => x.subject_id) : undefined}
                        selected={selectedQuestions}
                        onSelectionChange={setSelectedQuestions}
                        disabled={busy || !campaignSelectValue || Boolean(savedPaper && draftPaperId !== savedPaper.id)}
                        onDifficultyChange={async (id, difficulty) => {
                          await api(`/questions/${id}/difficulty`, 'PATCH', { difficulty });
                          await refresh();
                        }}
                      />
                      <button className="fixed bottom-8 right-8 z-30 bg-blue-700 text-white px-5 py-4 rounded-full shadow-xl font-semibold" onClick={()=>setBasketOpen(true)}>Giỏ câu hỏi ({selectedQuestions.length})</button>
                      {basketOpen && (
                        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-2 sm:p-4" onClick={()=>setBasketOpen(false)}>
                          <div role="dialog" aria-modal="true" aria-label="Giỏ câu hỏi" className="flex h-[94dvh] w-full max-w-[1440px] min-h-0 max-h-[920px] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl" onClick={e=>e.stopPropagation()}>
                            <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b px-4 py-3 sm:px-6">
                              <div>
                                <h3 className="text-lg sm:text-xl font-bold">Giỏ câu hỏi đã chọn</h3>
                                <p className="text-xs text-slate-500">{selectedQuestions.length} câu trong giỏ</p>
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
                              <div className="flex flex-wrap gap-2 border-b pb-3" role="tablist" aria-label="Kiểm tra đề">
                                <button type="button" role="tab" aria-selected={basketTab==='questions'} onClick={()=>setBasketTab('questions')}
                                  className={`rounded-lg px-4 py-2 text-sm font-semibold ${basketTab==='questions'?'bg-blue-700 text-white':'border bg-white text-slate-700'}`}>Câu hỏi đã chọn ({selectedQuestions.length})</button>
                                <button type="button" role="tab" aria-selected={basketTab==='barem'} onClick={()=>setBasketTab('barem')}
                                  className={`rounded-lg px-4 py-2 text-sm font-semibold ${basketTab==='barem'?'bg-blue-700 text-white':'border bg-white text-slate-700'}`}>Đối chiếu thực tế với Barem</button>
                              </div>
                              {basketTab==='barem'&&<BasketBaremComparison questions={data.questions||[]} chosenIds={selectedQuestions}
                                campaignSubjects={campaignSubjects} barems={data.barems||[]} baremPlans={Object.fromEntries(campaignSubjects.map(cs => [cs.id, baremPlans[cs.id] || { baremId: '', questionCount: 20 }]))}
                                compositeMode={compositeMode} selectedCampaignSubjectId={selectedCampaignSubjectId}/>}
                              {basketTab==='questions'&&<section className="space-y-3" aria-label="Danh sách câu đã chọn">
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
                                
                                <div className="max-h-[48vh] min-h-[160px] overflow-y-auto rounded-xl border px-3 sm:px-4">
                                  {visibleBasketGroups.map(group=><section key={group.subjectId ?? 'unknown-subject'} aria-label={`Nhóm câu hỏi: ${group.name}`} className="border-t py-2 first:border-t-0">
                                    <h5 className="font-semibold text-sm py-2 break-words">{group.name} <span className="font-normal text-slate-500">— {basketFiltersActive ? `Hiển thị ${group.ids.length}/${group.total} câu` : `${group.total} câu`}</span></h5>
                                    {group.ids.map((id:string,index:number)=>{
                                    const q=questionById.get(id);
                                    if(!q)return null;
                                    return <div key={id} className="border-t py-3 first:border-t-0">
                                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
                                      <div className="min-w-0 flex-1 space-y-1">
                                        <div className="text-sm font-semibold leading-relaxed"><span className="text-slate-500">Câu {ordinalById.get(id) || index+1}. </span><MathText text={q.question_versions_question_id_rel?.[0]?.content}/></div>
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
                              </section>}
                            </div>
                            <div className="shrink-0 space-y-2 border-t bg-white px-4 py-3 sm:px-6">
                              
                              <div className="grid gap-2 sm:grid-cols-2">
                                <button type="button" className={`${B} w-full !bg-slate-700`} disabled={busy||!selectedQuestions.length||Boolean(savedPaper && draftPaperId!==savedPaper.id)}
                                  onClick={()=>buildPaper(false, true)}>
                                  {draftPaperId ? 'Lưu thay đổi đề nháp' : 'Lưu đề nháp'}
                                </button>
                                <button type="button" className={`${B} w-full !bg-emerald-700`} disabled={busy||!selectedQuestions.length||Boolean(savedPaper && draftPaperId!==savedPaper.id)}
                                  onClick={()=>buildPaper(false, false)}>
                                  Xác nhận khóa đề ({selectedQuestions.length} câu)
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </section>
                  </div>}
                  </section>
                  <section className={`${C} space-y-4`} aria-label="Danh sách đề thi">
                    <h3 className="font-bold">Danh sách đề thi ({visiblePapers.length}/{allPapers.length})</h3>
                    <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_180px]">
                      <input type="search" className={I} aria-label="Tìm đề thi" value={paperQuery} onChange={e=>setPaperQuery(e.target.value)} placeholder="Tên đề, kỳ thi, mã kỳ thi, môn học..."/>
                      <select className={I} aria-label="Lọc trạng thái đề thi" value={paperStatus} onChange={e=>setPaperStatus(e.target.value)}>
                        <option value="ALL">Tất cả trạng thái</option>
                        <option value="DRAFT">Đang soạn</option>
                        <option value="LOCKED">Đã khóa</option>
                        <option value="RETIRED">Ngừng sử dụng</option>
                      </select>
                    </div>
                    {!visiblePapers.length && <p className="text-sm text-slate-500">{allPapers.length ? 'Không có đề thi khớp bộ lọc.' : 'Chưa có đề được lưu.'}</p>}
                    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{visiblePapers.map(({campaign,paper})=><div key={paper.id} className="rounded-xl border border-slate-200 p-4 space-y-2">
                      <div className="font-semibold text-sm">{paper.title||campaign.name}</div>
                      <p className="text-xs text-slate-600">{campaign.name} · {paper.paper_questions_paper_id_rel?.length||0} câu</p>
                      <span className={`inline-block rounded-md px-2 py-1 text-xs font-semibold ${paper.status==='LOCKED'?'bg-emerald-50 text-emerald-700':'bg-amber-50 text-amber-700'}`}>{paper.status==='LOCKED'?'Đã khóa':'Đang soạn'}</span>
                      <div className="flex gap-3 text-sm font-semibold"><button className="text-blue-700" disabled={busy} onClick={()=>void viewCampaign(campaign.id)}>Xem</button>
                        {paper.status==='DRAFT' && <button className="text-amber-700" disabled={busy} onClick={()=>{setDesignCampaignPreference(true);void resumeDraftPaper(campaign.id);}}>Tiếp tục soạn</button>}</div>
                    </div>)}</div>
                  </section>
                  {detail && <CampaignDetail key={detail.campaignId} campaign={(data.campaigns||[]).find((c:D)=>c.id===detail.campaignId)} paper={detail.paper} onClose={()=>setDetail(null)}/>}
                </>
              );
}
