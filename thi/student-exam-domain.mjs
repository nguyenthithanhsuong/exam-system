const bad = (message, status = 400) =>
  Object.assign(Error(message), { status });
export function versionedAnswer(attempt, questionId, choice, expectedVersion) {
  if (!Number.isInteger(choice) || choice < 0 || choice > 3)
    throw bad("Đáp án không hợp lệ");
  const versions = (attempt.answerVersions ??= {});
  const version = Object.hasOwn(versions, questionId)
    ? versions[questionId]
    : 0;
  const previous = Object.hasOwn(attempt.answers, questionId)
    ? attempt.answers[questionId]
    : null;
  if (!Number.isSafeInteger(expectedVersion) || expectedVersion < 0)
    throw bad("Thiếu hoặc sai phiên bản đáp án; vui lòng tải lại trang");
  if (expectedVersion !== version) {
    if (expectedVersion === version - 1 && previous === choice)
      return { saved: true, version, duplicate: true, previous };
    throw bad("Đáp án đã thay đổi. Tải lại bài thi trước khi thử lại.", 409);
  }
  if (version >= 2147483647) throw bad("Phiên bản đáp án vượt giới hạn", 409);
  Object.defineProperty(attempt.answers, questionId, {
    value: choice,
    enumerable: true,
    writable: true,
    configurable: true,
  });
  Object.defineProperty(versions, questionId, {
    value: version + 1,
    enumerable: true,
    writable: true,
    configurable: true,
  });
  return { saved: true, version: version + 1, duplicate: false, previous };
}
export function canReadSubmission(session, bundleId, attempt) {
  return (
    !!session &&
    session.role === "STUDENT" &&
    typeof bundleId === "string" &&
    session.bundleId === bundleId &&
    ["SUBMITTED", "AUTO_SUBMITTED"].includes(attempt?.status)
  );
}
export function submittedResult(attempt, questions) {
  if (!attempt || !["SUBMITTED", "AUTO_SUBMITTED"].includes(attempt.status))
    return null;
  let correct = 0,
    answered = 0;
  for (const q of questions) {
    if (!Object.hasOwn(attempt.answers || {}, q.id)) continue;
    answered++;
    if (attempt.answers[q.id] === q.correctIndex) correct++;
  }
  return {
    status: attempt.status,
    submittedAt: attempt.submittedAt,
    result: { correct, answered, total: questions.length },
  };
}
