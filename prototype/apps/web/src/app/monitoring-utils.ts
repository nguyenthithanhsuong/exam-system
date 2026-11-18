// Pure functions for the Office monitoring page. Do not treat scheduled as live.
export type MonitoringPhase = 'UPCOMING' | 'LIVE' | 'ENDED' | 'NEEDS_ATTENTION';
export type MonitoringRoom = {
  id: string;
  status?: string;
  closed_at?: string | null;
  opened_at?: string | null;
  released_at?: string | null;
  room_id_relation?: { code?: string | null; name?: string | null } | null;
  room_proctors_session_room_id_rel?: Array<{ status?: string; lecturer_id_relation?: { user_id_relation?: { full_name?: string } } }>;
  exam_registrations_session_room_id_rel?: Array<unknown>;
  session_subject_id_relation?: {
    status?: string;
    end_time?: string | null;
    paper_id_relation?: { title?: string | null } | null;
    session_id_relation?: {
      status?: string;
      start_time?: string | null;
      campaign_id_relation?: { id?: string; name?: string; status?: string } | null;
    } | null;
  } | null;
};

function millis(value?: string | null) {
  if (!value) return NaN;
  return new Date(value).getTime();
}

export function phaseOfRoom(room: MonitoringRoom, now: number): MonitoringPhase {
  const subject = room.session_subject_id_relation;
  const session = subject?.session_id_relation;
  const campaign = session?.campaign_id_relation;
  const start = millis(session?.start_time);
  const end = millis(subject?.end_time);
  if (room.status === 'CLOSED' || room.closed_at || subject?.status === 'CLOSED' || session?.status === 'CLOSED' || campaign?.status === 'CLOSED' || (Number.isFinite(end) && end <= now)) return 'ENDED';
  if (Number.isFinite(start) && start > now) return 'UPCOMING';
  const opened = millis(room.opened_at);
  const released = millis(room.released_at);
  if (Number.isFinite(start) && Number.isFinite(end) && start <= now && now < end && Number.isFinite(opened) && opened <= now && Number.isFinite(released) && released <= now) return 'LIVE';
  // An invalid/missing schedule, or a room not made available during its time slot.
  return 'NEEDS_ATTENTION';
}

export function filterMonitoringRooms(rooms: MonitoringRoom[], options: { campaignId: string; phase: string; search: string }, now: number) {
  const search = options.search.trim().toLocaleLowerCase('vi-VN');
  return rooms.filter(room => {
    const subject = room.session_subject_id_relation;
    const campaign = subject?.session_id_relation?.campaign_id_relation;
    if (options.campaignId !== 'ALL' && campaign?.id !== options.campaignId) return false;
    if (options.phase !== 'ALL' && phaseOfRoom(room, now) !== options.phase) return false;
    const haystack = [campaign?.name, room.room_id_relation?.code, room.room_id_relation?.name, subject?.paper_id_relation?.title].filter(Boolean).join(' ').toLocaleLowerCase('vi-VN');
    return haystack.includes(search);
  }).sort((a, b) => millis(a.session_subject_id_relation?.session_id_relation?.start_time) - millis(b.session_subject_id_relation?.session_id_relation?.start_time));
}

export function monitoringSummary(rooms: MonitoringRoom[], now: number) {
  const summary = { total: rooms.length, live: 0, upcoming: 0, ended: 0, needsAttention: 0, withoutProctor: 0 };
  for (const room of rooms) {
    const phase = phaseOfRoom(room, now);
    if (phase === 'LIVE') summary.live++;
    else if (phase === 'UPCOMING') summary.upcoming++;
    else if (phase === 'ENDED') summary.ended++;
    else summary.needsAttention++;
    if (phase !== 'ENDED' && !room.room_proctors_session_room_id_rel?.some(p => p.status === 'ACTIVE')) summary.withoutProctor++;
  }
  return summary;
}
