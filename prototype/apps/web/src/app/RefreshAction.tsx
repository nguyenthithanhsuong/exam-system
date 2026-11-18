"use client";

/** Uniform, secondary data-refresh action across all roles and screens. */
export function RefreshAction({ onClick, disabled = false, loading = false }: {
  onClick: () => void; disabled?: boolean; loading?: boolean;
}) {
  return <button
    type="button"
    className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 disabled:cursor-not-allowed disabled:opacity-50"
    disabled={disabled || loading}
    onClick={onClick}
    aria-label="Làm mới dữ liệu"
    aria-busy={loading}
  >
    <svg aria-hidden="true" className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 7v5h-5"/><path d="M4 17v-5h5"/><path d="M5.8 9a7 7 0 0 1 12.4-2L20 12"/><path d="M4 12l1.8 5a7 7 0 0 0 12.4-2"/>
    </svg>
    {loading ? 'Đang tải…' : 'Làm mới'}
  </button>;
}
