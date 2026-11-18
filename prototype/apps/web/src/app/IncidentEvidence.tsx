"use client";
/* eslint-disable @next/next/no-img-element -- Private Blob URL previews are not optimizable by the Next.js image loader. */
import { useEffect, useRef, useState } from 'react';
import type { ScreenModel } from './ExamApp';
import { HistoryModal } from './HistoryModal';
import { B, I } from './ExamUI';

type IncidentKind = 'grading' | 'proctor';
export type EvidencePayload = { filename: string; mimeType: string; base64: string };
function decodeEvidenceText(base64: string) {
  const raw = atob(base64);
  const bytes = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}
export function incidentEvidencePath(eventId: string, kind: IncidentKind) {
  return kind === 'grading' ? `/grading/incidents/${encodeURIComponent(eventId)}/attachment` :
    `/room-events/${encodeURIComponent(eventId)}/attachment`;
}
export function IncidentEvidence({ api, eventId, kind, filename }: {
  api: ScreenModel['api']; eventId: string; kind: IncidentKind; filename: string;
}) {
  const [open, setOpen] = useState(false);
  const [file, setFile] = useState<EvidencePayload | null>(null);
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const request = useRef(0);
  useEffect(() => () => { if (url) URL.revokeObjectURL(url); }, [url]);
  const view = async () => {
    const current = ++request.current;
    setOpen(true); setBusy(true); setError(''); setFile(null); setUrl('');
    try {
      const result: EvidencePayload = await api(incidentEvidencePath(eventId, kind));
      const binary = atob(String(result.base64 || ''));
      const buffer = new ArrayBuffer(binary.length);
      const bytes = new Uint8Array(buffer);
      for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
      const blob = new Blob([buffer], { type: result.mimeType || 'application/octet-stream' });
      if (current === request.current) { setUrl(URL.createObjectURL(blob)); setFile(result); }
    } catch (e) { if (current === request.current) setError(e instanceof Error ? e.message : 'Không tải được minh chứng.'); }
    finally { if (current === request.current) setBusy(false); }
  };
  const close = () => { request.current++; setOpen(false); setFile(null); setUrl(''); };
  const download = () => {
    if (!url || !file) return;
    const link = document.createElement('a');
    link.href = url;
    link.download = file.filename.replace(/[\\/]/g, '_');
    document.body.appendChild(link); link.click(); link.remove();
  };
  return <>
    <button type="button" className="text-sm font-semibold text-blue-700 hover:underline" onClick={() => void view()}>
      Xem minh chứng · {filename}
    </button>
    {open && <HistoryModal title="Minh chứng sự cố" size="normal" onClose={close}>
      {busy && <p className="text-sm text-slate-600">Đang tải file…</p>}
      {error && <p className="text-sm text-rose-700" role="alert">{error}</p>}
      {file && url && <>
        <div className="flex flex-wrap items-center justify-between gap-3"><span className="truncate text-sm font-medium">{file.filename}</span>
          <button type="button" className={B} onClick={download}>Tải xuống</button>
        </div>
        {file.mimeType.startsWith('image/') ? <img className="mx-auto max-h-[65vh] max-w-full rounded-xl object-contain" src={url} alt="Ảnh minh chứng sự cố" /> :
          file.mimeType === 'application/pdf' ? <iframe src={url} sandbox="" title="Xem tài liệu PDF" className={`${I} h-[60vh] min-h-64`} /> :
          file.mimeType === 'text/plain' ? <pre className="max-h-[60vh] overflow-auto whitespace-pre-wrap break-words rounded-xl bg-slate-50 p-4 text-sm">{decodeEvidenceText(file.base64)}</pre> :
          <p>Không hỗ trợ xem trước. Bạn có thể tải file về.</p>}
      </>}
    </HistoryModal>}
  </>;
}
