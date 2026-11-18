"use client";

import { useEffect, useRef, useState } from "react";
import type { ScreenModel } from "./ExamApp";
import type { D } from "./ExamUI";
import { displayVietnamDateTime } from "./ExamUI";

function chime() {
  const ctx = new AudioContext();
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  oscillator.frequency.setValueAtTime(780, ctx.currentTime);
  oscillator.frequency.setValueAtTime(620, ctx.currentTime + 0.17);
  gain.gain.setValueAtTime(0.04, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.28);
  oscillator.connect(gain);
  gain.connect(ctx.destination);
  oscillator.start();
  oscillator.stop(ctx.currentTime + 0.3);
  oscillator.onended = () => { void ctx.close(); };
}

/** Always mounted for the Office role, including when Dashboard is not selected. */
export function OfficeNotifications({ model }: { model: ScreenModel }) {
  const { api, data, setData, goTo } = model;
  const [open, setOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [error, setError] = useState('');
  const seen = useRef<Set<string> | null>(null);
  const soundRef = useRef(false);
  useEffect(() => { soundRef.current = soundEnabled; }, [soundEnabled]);

  useEffect(() => {
    let active = true;
    const poll = async () => {
      if (document.hidden) return;
      try {
        const overview = await api('/overview');
        if (!active) return;
        const ids = new Set<string>((overview.urgentIncidents || []).map((item: D) => String(item.id)));
        if (seen.current && [...ids].some(id => !seen.current!.has(id)) && soundRef.current) {
          try { chime(); } catch { /* Browser can block autoplay. */ }
        }
        seen.current = ids;
        setData(previous => ({ ...previous, overview }));
        setError('');
      } catch {
        if (active) setError('Không cập nhật được cảnh báo.');
      }
    };
    void poll();
    const timer = window.setInterval(() => { void poll(); }, 15_000);
    return () => { active = false; window.clearInterval(timer); };
  }, [api, setData]);

  const urgent: D[] = data.overview?.urgentIncidents || [];
  return <div className="relative">
    <button type="button" className="relative inline-flex min-h-10 min-w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
      aria-label={`Thông báo${urgent.length ? `, ${urgent.length} sự cố cần xử lý` : ''}`} title="Thông báo" aria-expanded={open} aria-haspopup="dialog" onClick={() => setOpen(value => !value)}>
      <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9Z"/><path d="M10 21h4"/></svg>
      {urgent.length > 0 && <span className="absolute -right-1 -top-1 min-w-5 rounded-full bg-rose-600 px-1 text-center text-[10px] font-bold leading-5 text-white">{urgent.length > 99 ? '99+' : urgent.length}</span>}
    </button>
    {open && <div role="dialog" aria-label="Thông báo khảo thí" className="absolute right-0 top-full z-50 mt-2 w-[min(360px,calc(100vw-32px))] rounded-2xl border border-slate-200 bg-white p-3 shadow-xl">
      <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
        <h2 className="font-semibold text-slate-900">Thông báo</h2>
        <button type="button" className="text-xs font-semibold text-slate-600 hover:text-blue-700" aria-pressed={soundEnabled} onClick={() => {
          if (!soundEnabled) { try { chime(); } catch { /* Browser may block audio. */ } }
          setSoundEnabled(value => !value);
        }}>{soundEnabled ? 'Âm thanh: Bật' : 'Âm thanh: Tắt'}</button>
      </div>
      {error && <p role="status" className="py-2 text-xs text-amber-700">{error}</p>}
      {!urgent.length ? <p className="py-4 text-sm text-slate-500">Không có sự cố cần xử lý.</p> :
        <div className="max-h-72 space-y-1 overflow-y-auto py-2">{urgent.slice(0, 15).map(item => <button key={item.id} type="button" className="w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-blue-50" onClick={() => { setOpen(false); goTo('incidents'); }}>
          <span className="block font-semibold text-slate-800">{item.type || 'Sự cố'} · {item.roomCode || 'Phòng thi'}</span>
          <span className="block text-xs text-slate-500">{item.status === 'NEW' ? 'Mới' : 'Đang xử lý'} · {displayVietnamDateTime(item.createdAt)}</span>
        </button>)}</div>}
      <div className="border-t border-slate-100 pt-2"><button type="button" className="w-full rounded-lg px-3 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-50" onClick={() => { setOpen(false); goTo('incidents'); }}>Xem sự cố</button></div>
    </div>}
  </div>;
}
