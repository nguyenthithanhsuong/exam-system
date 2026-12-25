import { terminalStatus } from "../shared/attempt-detail.mjs";

/** A session is complete only when it has a roster and every student is terminal. */
export function sessionCompletion(bundle, statusForStudent) {
  const students = Array.isArray(bundle?.students) ? bundle.students : [];
  const total = students.length;
  const completed = students.filter((student) =>
    terminalStatus(statusForStudent(student.code)),
  ).length;
  return {
    total,
    completed,
    remaining: Math.max(0, total - completed),
    complete: total > 0 && completed === total,
  };
}
