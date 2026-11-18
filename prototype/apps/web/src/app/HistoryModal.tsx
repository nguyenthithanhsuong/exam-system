"use client";
import { useEffect, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

/** Shared, keyboard-accessible detail modal for read-only history screens. */
export function HistoryModal({ title, onClose, children, size = 'wide' }: {
  title: string; onClose: () => void; children: ReactNode; size?: 'wide' | 'normal';
}) {
  const dialog = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  useEffect(() => { closeRef.current = onClose; }, [onClose]);
  useEffect(() => {
    const before = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.preventDefault(); closeRef.current(); }
      if (event.key !== 'Tab' || !dialog.current) return;
      const focusable = Array.from(dialog.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])',
      ));
      if (!focusable.length) { event.preventDefault(); return; }
      if (event.shiftKey && (document.activeElement === focusable[0] || document.activeElement === dialog.current)) { event.preventDefault(); focusable.at(-1)?.focus(); }
      else if (!event.shiftKey && document.activeElement === focusable.at(-1)) { event.preventDefault(); focusable[0].focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = oldOverflow; before?.focus(); };
  }, []);
  if (typeof document === 'undefined') return null;
  return createPortal(
    <div className="fixed inset-0 z-[150] flex items-center justify-center bg-slate-950/60 p-3 sm:p-6" onMouseDown={event => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <div ref={dialog} tabIndex={-1} role="dialog" aria-modal="true" aria-label={title}
        className={`flex w-full flex-col overflow-hidden rounded-2xl bg-white shadow-2xl outline-none max-h-[92dvh] ${size === 'wide' ? 'max-w-6xl' : 'max-w-3xl'}`}>
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-200 px-4 py-3 sm:px-6">
          <h2 className="text-lg font-bold text-slate-900">{title}</h2>
          <button type="button" aria-label="Đóng cửa sổ" onClick={onClose}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">Đóng</button>
        </div>
        <div className="min-h-0 overflow-y-auto overscroll-contain p-4 sm:p-6 space-y-4">{children}</div>
      </div>
    </div>, document.body,
  );
}
