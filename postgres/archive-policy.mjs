// Unknown or incomplete schedules must never count as finished.
export function campaignSchedule(c) {
  const ids = c.subjectIds || [];
  const raw =
    c.subjectExams ??
    ids.map((subjectId) => ({
      subjectId,
      plannedStart: c.plannedStart,
      durationMinutes: c.durationMinutes,
    }));
  if (
    !ids.length ||
    new Set(ids).size !== ids.length ||
    !Array.isArray(raw) ||
    raw.length !== ids.length ||
    new Set(raw.map((s) => s.subjectId)).size !== ids.length ||
    raw.some((s) => !ids.includes(s.subjectId))
  )
    return null;
  const windows = raw.map((s) => {
    const start = Date.parse(s.plannedStart || ""),
      minutes = Number(s.durationMinutes);
    return { start, end: start + minutes * 60000, minutes };
  });
  return windows.every(
    (w) =>
      Number.isFinite(w.start) &&
      Number.isInteger(w.minutes) &&
      w.minutes >= 1 &&
      w.minutes <= 240,
  )
    ? windows
    : null;
}
export function archiveBlockReason(c, imports, roomSubject, now = Date.now()) {
  const windows = campaignSchedule(c);
  // Preserve the existing missing-result message before the schedule check.
  const roster = new Set((c.students || []).map((s) => s.code));
  const subjects = c.subjectIds || [],
    rooms = c.rooms || [];
  const incomplete =
    "Cần phân phòng và nhận đủ kết quả tất cả môn/phòng trước khi lưu trữ kỳ thi";
  if (
    !roster.size ||
    roster.size !== c.students.length ||
    !subjects.length ||
    !rooms.length ||
    rooms.some((r) => !subjects.includes(roomSubject(c, r)))
  )
    return incomplete;
  for (const subject of subjects) {
    const assigned = new Set();
    const group = rooms.filter((r) => roomSubject(c, r) === subject);
    if (!group.length) return incomplete;
    for (const room of group) {
      const codes = room.students || [],
        exports = room.exports || [];
      if (!room.lockedAt || !codes.length || !exports.length) return incomplete;
      for (const code of codes) {
        if (!roster.has(code) || assigned.has(code)) return incomplete;
        assigned.add(code);
      }
      for (const e of exports) {
        if (!e.importedAt || !e.bundleId) return incomplete;
        const matches = imports.filter(
          (i) =>
            i.campaignId === c.id &&
            i.roomId === room.id &&
            i.bundleId === e.bundleId,
        );
        if (matches.length !== 1) return incomplete;
        const result = matches[0],
          rows = result.results || [],
          seen = new Set(rows.map((r) => r.studentCode));
        if (
          result.paperSnapshot?.subjectId !== subject ||
          rows.length !== codes.length ||
          seen.size !== codes.length ||
          codes.some((code) => !seen.has(code)) ||
          rows.some(
            (r) =>
              ![
                "ABSENT",
                "SUBMITTED",
                "AUTO_SUBMITTED",
                "DISQUALIFIED",
              ].includes(r.status),
          )
        )
          return incomplete;
      }
    }
    if (assigned.size !== roster.size) return incomplete;
  }
  if (!windows || windows.some((w) => w.end > now))
    return "Chỉ lưu trữ khi tất cả môn đã có lịch hợp lệ và qua thời gian kết thúc";
  return null;
}
