"use client";
import type { ScreenModel } from "../ExamApp";
import { AccountsPanel } from "../ExtraPanels";
export function AdminAccounts({ model }: { model: ScreenModel }) {
  const { api } = model;
  return <AccountsPanel api={api} isAdmin />;
}
