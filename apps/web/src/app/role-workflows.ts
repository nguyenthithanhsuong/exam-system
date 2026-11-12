// The institution's operational day is Vietnam local time, not the browser timezone.
// A session remains on the proctor's Today screen until that local day ends,
// even if it was closed earlier. Never classify future sessions as history.
const vietnamDayFormat = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Ho_Chi_Minh', year: 'numeric', month: '2-digit', day: '2-digit',
});

export function vietnamDay(value: string | number | Date | null | undefined): string {
  if (value == null || value === '') return '';
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return '';
  const parts = vietnamDayFormat.formatToParts(date);
  const get = (part: string) => parts.find(item => item.type === part)?.value || '';
  return `${get('year')}-${get('month')}-${get('day')}`;
}
export type SessionBucket = 'TODAY' | 'HISTORY' | 'FUTURE' | 'UNKNOWN';
export function sessionBucket(startAt: string | undefined, endAt: string | undefined, now = Date.now()): SessionBucket {
  const startDay = vietnamDay(startAt);
  const today = vietnamDay(now);
  const end = Date.parse(endAt || '');
  if (!startDay || !Number.isFinite(end)) return 'UNKNOWN';
  if (startDay === today || (startDay < today && end > now)) return 'TODAY';
  if (startDay > today) return 'FUTURE';
  return end <= now ? 'HISTORY' : 'FUTURE';
}
export function minutesSince(startAt: string | null | undefined, now = Date.now()): number | null {
  const start = Date.parse(startAt || '');
  if (!Number.isFinite(start)) return null;
  return Math.max(0, Math.floor((now - start) / 60_000));
}
export function isStudentHistory(registration: { session_room_id_relation?: {
  closed_at?: string | null; status?: string;
  session_subject_id_relation?: { end_time?: string; status?: string };
}; status?: string; exam_attempts_registration_id_rel?: { status?: string } | null }, now = Date.now()) {
  const room = registration.session_room_id_relation;
  const ss = room?.session_subject_id_relation;
  return Boolean((ss?.end_time && Date.parse(ss.end_time) <= now) ||
    room?.closed_at || room?.status === 'CLOSED' || ss?.status === 'CLOSED' ||
    registration.status === 'ABSENT' ||
    ['SUBMITTED', 'AUTO_SUBMITTED', 'EXPELLED'].includes(registration.exam_attempts_registration_id_rel?.status || ''));
}
