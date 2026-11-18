"use client";

import { B } from "./ExamUI";

export function RefreshAction({ onClick, disabled = false, loading = false }: {
  onClick: () => void; disabled?: boolean; loading?: boolean;
}) {
  return <button type="button" className={`${B} !bg-slate-700 !px-4 !py-2`}
    disabled={disabled || loading} onClick={onClick} aria-label="Làm mới dữ liệu">
    {loading ? 'Đang tải...' : 'Làm mới'}
  </button>;
}
