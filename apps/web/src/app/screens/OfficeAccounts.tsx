"use client";
import type { ScreenModel } from "../ExamApp";
import { AccountsPanel } from "../ExtraPanels";
export function OfficeAccounts({ model }: { model: ScreenModel }) {
  const { api } = model;
  return <AccountsPanel api={api}/>;
}
