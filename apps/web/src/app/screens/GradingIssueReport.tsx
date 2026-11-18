"use client";
import { useState } from 'react';
import type { ScreenModel } from '../ExamApp';
import { HistoryModal } from '../HistoryModal';
import { prepareIncidentFile, type IncidentFile } from '../incident-files';

export function GradingIssueReport({ api, assignmentId, afterSent, floating = false }: {
  api: ScreenModel['api']; assignmentId: string; afterSent?: () => void; floating?: boolean;
}) {
  const [expanded, setExpanded] = useState(false);
  const [note, setNote] = useState('');
  const [attachment, setAttachment] = useState<IncidentFile | null>(null);
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const pickFile = async (file?: File) => {
    setMessage(''); setAttachment(null);
    if (!file) return;
    try { setAttachment(await prepareIncidentFile(file)); }
    catch (error) { setMessage(error instanceof Error ? error.message : 'Không đọc được file'); }
  };
  const send = async () => {
    if (!note.trim() || busy) return;
    setBusy(true); setMessage('');
    try {
      await api(`/grading/${assignmentId}/incidents`, 'POST', { note, ...(attachment ? { attachment } : {}) });
      setMessage('Đã gửi báo cáo đến Khảo thí. Điểm và trạng thái chấm không thay đổi.');
      setNote(''); setAttachment(null); setExpanded(false); afterSent?.();
    } catch (error) { setMessage(error instanceof Error ? error.message : 'Không gửi được sự cố'); }
    finally { setBusy(false); }
  };
  return <>
    <div className={floating ? 'fixed bottom-5 right-5 z-[80] flex flex-col items-end gap-2' : 'space-y-2'}>
      {message && <p role="status" className="max-w-sm rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-700 shadow-lg">{message}</p>}
      <button type="button" disabled={!assignmentId} onClick={() => setExpanded(true)}
        className={floating ? 'rounded-full bg-blue-700 px-5 py-3 font-semibold text-sm text-white shadow-xl hover:bg-blue-800 disabled:opacity-50' : 'rounded-lg border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700'}>
        Báo vấn đề cho Khảo thí
      </button>
    </div>
    {expanded && <HistoryModal title="Báo vấn đề bài thi" size="normal" onClose={() => { if (!busy) setExpanded(false); }}>
      <label className="block text-sm font-semibold">Mô tả vấn đề
        <textarea className="mt-2 w-full rounded-xl border border-slate-200 p-3" rows={5} maxLength={2000}
          value={note} onChange={e => setNote(e.target.value)} placeholder="Nêu cụ thể câu hỏi, nội dung bài làm hoặc sự cố cần Khảo thí hỗ trợ" />
      </label>
      <label className="block text-sm font-semibold">File minh chứng (không bắt buộc, tối đa 2 MB)
        <input className="mt-2 block w-full text-sm" type="file" accept=".pdf,.png,.jpg,.jpeg,.txt" onChange={e => { void pickFile(e.target.files?.[0]); }} />
      </label>
      {attachment && <p className="text-sm text-slate-600">Đã chọn: {attachment.filename}</p>}
      {message && <p role="alert" className="text-sm text-rose-700">{message}</p>}
      <div className="flex justify-end gap-2"><button type="button" disabled={busy} onClick={() => setExpanded(false)} className="rounded-lg border border-slate-200 px-4 py-2 text-sm">Hủy</button>
        <button type="button" className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
          disabled={!note.trim() || busy} onClick={() => void send()}>{busy ? 'Đang gửi...' : 'Gửi Khảo thí'}</button></div>
    </HistoryModal>}
  </>;
}
