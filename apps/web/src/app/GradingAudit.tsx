"use client";
import { useEffect, useState } from "react";
import { MathText } from "./MathText";
import { HistoryModal } from "./HistoryModal";
import type { ScreenModel } from "./ExamApp";

export type GradingAuditData = {
  attemptId: string;
  questions: { answerId: string | null; order: number; content: string; response: string; maxScore: number }[];
  assignments: { id: string; round: number; slot: number; status: string; graderName: string; graderEmail: string | null;
    assignedAt: string; doneAt: string | null; grades: { answerId: string; score: number; comment: string; gradedAt: string }[] }[];
  reviews: { round: number; status: string; grader1Total: number; grader2Total: number; scoreGap: number;
    average: number | null; evaluatedAt: string }[];
};
const datetime=(value: string | null) => value ? new Date(value).toLocaleString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh'}) : '—';

export function GradingAuditView({ audit }: { audit: GradingAuditData | null | undefined }) {
  if(!audit) return <p className="text-sm text-slate-500">Đang tải dữ liệu chấm tự luận...</p>;
  if(!audit.questions.length) return <p className="text-sm text-slate-600">Bài thi không có câu tự luận.</p>;
  return <div className="space-y-5" aria-label="Chi tiết chấm tự luận">
    <div className="flex flex-wrap gap-2 text-sm"><span className="rounded-lg bg-blue-50 px-3 py-2 font-semibold text-blue-800">{audit.questions.length} câu tự luận</span><span className="rounded-lg bg-slate-100 px-3 py-2">{audit.assignments.length} lượt phân chấm</span><span className="rounded-lg bg-slate-100 px-3 py-2">{audit.reviews.length} lần đối soát</span></div>
    {audit.reviews.map(review=><div key={review.round} className="rounded-xl border border-blue-100 bg-blue-50/50 p-3 text-sm">
      <div className="flex flex-wrap justify-between gap-2"><strong>Đối soát lượt {review.round} · {review.status==='ACCEPTED'?'Đã thống nhất':'Cần chấm lại'}</strong><span>{datetime(review.evaluatedAt)}</span></div>
      <p className="mt-1">GV 1: {review.grader1Total} · GV 2: {review.grader2Total} · Chênh lệch: {review.scoreGap} · Trung bình: {review.average??'Chưa duyệt'}</p>
    </div>)}
    {audit.assignments.length===0 && <p className="text-sm text-slate-500">Bài này chưa được phân chấm.</p>}
    {audit.assignments.map(a=><section className="rounded-2xl border border-slate-200 p-4 space-y-4" key={a.id}>
      <div className="flex flex-wrap justify-between gap-2 border-b border-slate-100 pb-3"><div><h3 className="font-bold">Lượt {a.round} · Giám khảo {a.slot}</h3><p className="text-sm">{a.graderName} {a.graderEmail?`· ${a.graderEmail}`:''}</p></div><div className="text-sm text-right"><p className="font-semibold">{a.status==='LOCKED'?'Đã chốt':a.status==='IN_PROGRESS'?'Đang chấm':'Đã phân'}</p><p className="text-slate-500">Chốt: {datetime(a.doneAt)}</p></div></div>
      {audit.questions.map(q=>{
        const grade=a.grades.find(g=>g.answerId===q.answerId);
        return <div className="rounded-xl bg-slate-50/70 p-3 space-y-2" key={q.order}>
          <div className="flex flex-wrap justify-between gap-3"><strong className="text-sm">Câu {q.order}</strong><span className="text-sm font-semibold text-blue-700">{grade?grade.score:'Chưa chấm'} / {q.maxScore} điểm</span></div>
          <div className="text-sm leading-relaxed"><MathText text={q.content}/></div>
          <div className="rounded-lg bg-white p-3 text-sm whitespace-pre-wrap"><strong>Bài làm:</strong> {q.response||'Không có câu trả lời'}</div>
          <div className="text-sm whitespace-pre-wrap"><strong>Nhận xét:</strong> {grade?.comment||'Chưa có nhận xét'}</div>
        </div>;
      })}
    </section>)}
  </div>;
}

export function GradingAuditModal({api,attemptId,onClose}:{api:ScreenModel['api'];attemptId:string;onClose:()=>void}) {
  const [data,setData]=useState<GradingAuditData|null>(null);
  const [error,setError]=useState('');
  useEffect(()=>{
    let active=true;
    void api(`/grading/attempts/${encodeURIComponent(attemptId)}/detail`).then(payload=>{if(active)setData(payload as GradingAuditData)}).catch(e=>{if(active)setError(e instanceof Error?e.message:String(e))});
    return ()=>{active=false};
  },[api,attemptId]);
  return <HistoryModal title="Chi tiết chấm tự luận" onClose={onClose} size="wide">
    {error && <p role="alert" className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}
    {!error && <GradingAuditView audit={data}/>}
  </HistoryModal>;
}
