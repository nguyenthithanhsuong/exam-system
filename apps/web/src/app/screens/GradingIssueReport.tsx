"use client";
import { useState } from 'react';
import type { ScreenModel } from '../ExamApp';
export function GradingIssueReport({ api, assignmentId, afterSent }: { api: ScreenModel['api']; assignmentId: string; afterSent?: () => void }) {
  const [expanded, setExpanded] = useState(false);
  const [note, setNote] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const send = async () => {
    if (!note.trim() || busy) return;
    setBusy(true);
    try {
      await api(`/grading/${assignmentId}/incidents`, 'POST', { note });
      setMessage('Đã gửi báo cáo sự cố đến Khảo thí. Nội dung chấm thi không bị thay đổi.');
      setNote(''); setExpanded(false); afterSent?.();
    } catch (e: unknown) { setMessage(e instanceof Error ? e.message : 'Không gửi được sự cố'); }
    finally { setBusy(false); }
  };
  return <div className="rounded-xl border border-slate-200 p-3 space-y-3">
    <button type="button" className="font-semibold text-sm text-blue-700" onClick={() => setExpanded(v => !v)} aria-expanded={expanded}>{expanded ? 'Đóng báo cáo' : 'Báo vấn đề bài thi cho Khảo thí'}</button>
    {expanded && <><label className="block text-sm font-medium">Nội dung vấn đề<textarea className="mt-1 w-full border border-slate-200 rounded-lg p-3 text-sm" rows={3} maxLength={2000} value={note} onChange={e => setNote(e.target.value)} placeholder="Ví dụ: nội dung đề không rõ, bài làm không hiển thị đúng..."/></label><button type="button" className="rounded-lg bg-blue-700 text-white px-4 py-2 text-sm disabled:opacity-40" disabled={!note.trim() || busy} onClick={() => void send()}>{busy ? 'Đang gửi...' : 'Gửi Khảo thí'}</button></>}
    {message && <p role="status" className="text-sm text-slate-700">{message}</p>}
  </div>;
}
