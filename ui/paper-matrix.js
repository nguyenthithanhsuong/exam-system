// Matrix membership is a distinct invariant from matching total counts.
export const matrixCellKey = q => JSON.stringify([q.subjectId, q.outcomeCode, Number(q.difficulty)]);
export function matrixOutsideQuestions(rows = [], chosen = []) {
  const cells = new Set(rows.filter(r=>Number(r.count)>0).map(matrixCellKey));
  return chosen.filter(q=>!cells.has(matrixCellKey(q)));
}
