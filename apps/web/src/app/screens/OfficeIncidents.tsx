"use client";
import type { ScreenModel } from "../ExamApp";
import { IncidentDashboard } from "../ExtraPanels";
export function OfficeIncidents({ model }: { model: ScreenModel }) {
  const { api } = model;
  return <IncidentDashboard api={api}/>;
}
