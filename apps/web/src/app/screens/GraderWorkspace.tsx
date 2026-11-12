"use client";
import type { ScreenModel } from "../ExamApp";
import { GradingWorkspace } from "../ExtraPanels";
export function GraderWorkspace({ model }: { model: ScreenModel }) {
  const { api } = model;
  return <GradingWorkspace api={api}/>;
}
