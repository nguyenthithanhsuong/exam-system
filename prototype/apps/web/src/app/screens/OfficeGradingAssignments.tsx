"use client";
import type { ScreenModel } from "../ExamApp";
import { GradingAdminPanel } from "../ExtraPanels";
export function OfficeGradingAssignments({ model }: { model: ScreenModel }) {
  const { api } = model;
  return <GradingAdminPanel api={api}/>;
}
