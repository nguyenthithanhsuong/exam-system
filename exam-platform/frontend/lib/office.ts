export interface Outcome {
  code: string;
  title: string;
}
export interface Subject {
  id: string;
  code: string;
  name: string;
  outcomes: Outcome[];
}
export interface Question {
  id: string;
  subjectId: string;
  outcomeCode: string;
  difficulty: number;
  stem: string;
  choices: string[];
  correctIndex: number;
}
export interface MatrixRow {
  subjectId: string;
  outcomeCode: string;
  difficulty: number;
  count: number;
}
export interface Matrix {
  id: string;
  code: string;
  name: string;
  archivedAt?: string | null;
  rows: MatrixRow[];
}
export interface Schedule {
  subjectId: string;
  plannedStart: string;
  durationMinutes: number;
}
export interface Person {
  code: string;
  name: string;
  className?: string;
}
export interface Room {
  id: string;
  code: string;
  physicalCode: string;
  subjectId: string;
  paperId?: string;
  lockedAt?: string;
  students: string[];
  proctorCodes: string[];
  exports: unknown[];
}
export interface Campaign {
  id: string;
  code: string;
  name: string;
  subjectIds: string[];
  subjectExams: Schedule[];
  plannedStartDate?: string;
  plannedEndDate?: string;
  students: Person[];
  proctors: Person[];
  rooms: Room[];
}
export interface Paper {
  id: string;
  campaignId: string;
  subjectId: string;
  title: string;
  status: string;
  templateId: string;
  matrix: MatrixRow[];
  selectedIds: string[];
}
export interface OfficeState {
  subjects: Subject[];
  questions: Question[];
  matrices: Matrix[];
  campaigns: Campaign[];
  papers: Paper[];
  imports: unknown[];
  archivedCampaigns: Pick<Campaign, "id" | "code" | "name">[];
}
export interface ScoreVersion {
  version: number;
  score: number;
  maxScore: number;
  reason: string;
  createdAt: string;
  actor: string;
}
export interface Result {
  studentCode: string;
  status: string;
  correct: number;
  answered: number;
  total: number;
  recordedScore?: { score: number; maxScore: number; version: number };
}
export interface Report {
  rooms: {
    id: string;
    code: string;
    subjectId: string;
    imported: boolean;
    results: Result[];
    incidents: {
      id: string;
      category: string;
      message: string;
      studentCode: string;
    }[];
  }[];
}
export interface StudentDetail extends Result {
  scoreVersions: ScoreVersion[];
  questions: {
    id: string;
    stem: string;
    options: {
      text?: string;
      label?: string;
      selected: boolean;
      correct: boolean;
    }[];
  }[];
  events: { at: string; action: string }[];
}
