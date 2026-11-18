"use client";
import { MathText } from "./MathText";
import { GradingAuditView } from "./GradingAudit";
import { useEffect, useState } from "react";
import type { D } from "./ExamUI";
import type { ScreenModel } from "./ExamApp";

type Obj = D;
type Fetcher = (path: string, method?: string, body?: unknown) => ReturnType<ScreenModel["api"]>;
const date = (v: unknown) => v ? new Date(String(v)).toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh", hour12: false }) : "—";
export function ResultDetailModal({api,resultId,onClose}:{api:Fetcher;resultId:string;onClose:()=>void}) {
  const [data,setData] = useState<Obj|null>(null);
  const [error,setError] = useState("");
  const [mode,setMode] = useState<"questions"|"timeline"|"grading">("questions");
  useEffect(()=>{
    let live=true;
    void api(`/results/${encodeURIComponent(resultId)}/detail`).then(d=>{if(live){setData(d);setError("");}}).catch(e=>{if(live)setError(e instanceof Error?e.message:String(e))});
    return ()=>{live=false};
  },[api,resultId]);
  useEffect(()=>{
    const key=(e:KeyboardEvent)=>{if(e.key==="Escape")onClose()};
    document.addEventListener("keydown",key);
    return ()=>document.removeEventListener("keydown",key);
  },[onClose]);
  const exportExam = () => {
    if (!data) return;
    const exportedAt = new Date().toISOString();
    const filenameCode = String(data.student?.code || resultId).replace(/[^a-zA-Z0-9_-]/g,'_');
    const blob = new Blob([JSON.stringify({ exportedAt, resultId, ...data },null,2)],{type:'application/json;charset=utf-8'});
    const href = URL.createObjectURL(blob);
    const link = document.createElement('a'); link.href = href; link.download = `bai-thi-${filenameCode}.json`;
    document.body.append(link); link.click(); link.remove(); URL.revokeObjectURL(href);
  };
  const info:Obj=data||{};
  return <div className="fixed inset-0 z-[70] bg-slate-950/60 p-3 sm:p-6 flex items-center justify-center" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)onClose()}}>
    <section role="dialog" aria-modal="true" aria-labelledby="result-detail-title" className="bg-white rounded-2xl w-full max-w-6xl max-h-[94vh] overflow-y-auto shadow-2xl p-4 sm:p-7 space-y-5">
      <div className="flex items-start justify-between gap-3"><div><h2 id="result-detail-title" className="text-xl font-bold">Chi tiết bài thi cá nhân</h2>
</div>
        <button type="button" className="border rounded-xl px-3 py-2 shrink-0" aria-label="Đóng chi tiết bài thi" onClick={onClose}>Đóng ✕</button>
      </div>
      {error && <p role="alert" className="rounded-lg bg-rose-50 text-rose-700 p-4">{error}</p>}
      {!data&&!error&&<p role="status">Đang tải bài thi từ server…</p>}
      {data && <>
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-3 text-sm">
          <div className="bg-slate-50 rounded-xl p-3"><p className="text-slate-500">Sinh viên</p><b>{info.student?.name}</b><p>{info.student?.code}</p><p>{info.student?.email}</p></div>
          <div className="bg-slate-50 rounded-xl p-3"><p className="text-slate-500">Đợt · Môn · Phòng</p><b>{info.campaign}</b><p>{info.subject}</p><p>{info.room?.code} — {info.room?.name}</p></div>
          <div className="bg-slate-50 rounded-xl p-3"><p className="text-slate-500">Đề và trạng thái</p><b>{info.paper?.title}</b><p>{info.attempt?.status} · {info.status}</p><p>{info.questions?.length||0} câu</p></div>
          <div className="bg-slate-50 rounded-xl p-3"><p className="text-slate-500">Điểm số</p><b>Cuối: {info.scores?.final ?? "Chờ chấm"} / {info.scores?.total}</b><p>TN: {info.scores?.mcq ?? "—"} · TL: {info.scores?.essay ?? "—"}</p></div>
        </div>
        <div className="text-sm border rounded-xl p-4 grid sm:grid-cols-2 xl:grid-cols-4 gap-2">
          <span>Tạo đề: <b>{date(info.attempt?.generatedAt)}</b></span><span>Bắt đầu: <b>{date(info.attempt?.startedAt)}</b></span>
          <span>Hạn nộp: <b>{date(info.attempt?.deadlineAt)}</b></span><span>Nộp: <b>{date(info.attempt?.submittedAt)}</b></span>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2"><button type="button" className="rounded-xl bg-blue-700 text-white px-4 py-2 font-semibold text-sm" onClick={exportExam}>Xuất bài thi sinh viên (JSON)</button></div>
        <div className="flex gap-2 border-b pb-3"><button className={`px-4 py-2 text-sm rounded-lg ${mode==='questions'?'bg-blue-700 text-white':'border'}`} onClick={()=>setMode('questions')}>Đề và đáp án ({info.questions?.length||0})</button>
          <button className={`px-4 py-2 text-sm rounded-lg ${mode==='timeline'?'bg-blue-700 text-white':'border'}`} onClick={()=>setMode('timeline')}>Dòng thời gian ({info.timeline?.length||0})</button>
          <button className={`px-4 py-2 text-sm rounded-lg ${mode==='grading'?'bg-blue-700 text-white':'border'}`} onClick={()=>setMode('grading')}>Chi tiết chấm tự luận ({info.grading?.assignments?.length||0})</button></div>
        {mode==='grading'&&<GradingAuditView audit={info.grading}/>}
        {mode==='questions'&&<div className="space-y-4">{(info.questions||[]).map((q:Obj)=><article key={q.order} className="border rounded-xl p-4 space-y-3">
          <div className="flex flex-wrap justify-between gap-2"><h3 className="font-semibold">Câu {q.order} (vị trí gốc {q.originalOrder}) — {q.type}</h3><span className="text-sm text-slate-500">{q.score} điểm · {q.flagged?'Đã đánh dấu · ':''}Lưu: {date(q.lastSavedAt)}</span></div>
          <p className="whitespace-pre-wrap"><MathText text={q.content}/></p>
          {q.type==='ESSAY' ? <div className="bg-slate-50 rounded-lg p-3 text-sm whitespace-pre-wrap"><b>Bài làm tự luận:</b><p>{q.essay||'(Không có câu trả lời)'}</p></div> : <div className="space-y-2">{(q.options||[]).map((o:Obj)=><div key={o.key} className={`flex flex-wrap gap-2 text-sm border rounded-lg px-3 py-2 ${q.selected?.includes(o.key)?'border-blue-400 bg-blue-50':''}`}>
            <span className="font-semibold min-w-12">{o.displayOrder}. {o.key}</span><span className="flex-1"><MathText text={o.text}/></span>
            {q.selected?.includes(o.key)&&<span className="text-blue-700 font-bold">SV chọn</span>}{o.correct&&<span className="text-emerald-700 font-bold">Đúng</span>}
          </div>)}<p className="text-xs text-slate-500">Đã chọn: {q.selected?.join(', ')||'Chưa trả lời'} · Phiên bản lưu: {q.answerVersion}, client_seq: {q.clientSeq}</p></div>}
        </article>)}{!info.questions?.length&&<p>Chưa tìm thấy câu hỏi của lượt thi.</p>}</div>}
        {mode==='timeline'&&<div className="space-y-3">{(info.timeline||[]).map((e:Obj,i:number)=><div className="rounded-xl border p-3 text-sm" key={i}>
          <div className="flex flex-wrap justify-between gap-2"><b>{e.type}{e.question?` · Câu ${e.question}`:''}</b><time>{date(e.at)}</time></div>
          <p className="text-slate-600 whitespace-pre-wrap">{typeof e.detail==='string'?e.detail:JSON.stringify(e.detail??{})}</p>
        </div>)}<p className="text-xs text-amber-700">{info.limitations?.join(' ')}</p></div>}
      </>}
    </section>
  </div>;
}
