import assert from 'node:assert/strict';
import test from 'node:test';
import { vietnamDay, sessionBucket, isStudentHistory, minutesSince } from '../apps/web/src/app/role-workflows.ts';

test('Ngày Việt Nam độc lập timezone trình duyệt', () => {
  assert.equal(vietnamDay('2026-11-11T17:10:00.000Z'), '2026-11-12');
  assert.equal(vietnamDay('2026-11-12T16:59:00.000Z'), '2026-11-12');
  assert.equal(vietnamDay('bad'), '');
});
test('Phiên kết thúc trong ngày vẫn thuộc Phòng thi, không vào lịch sử', () => {
  const now = Date.parse('2026-11-12T10:00:00Z');
  assert.equal(sessionBucket('2026-11-12T01:00:00Z','2026-11-12T01:30:00Z',now), 'TODAY');
  assert.equal(sessionBucket('2026-11-11T01:00:00Z','2026-11-11T02:00:00Z',now), 'HISTORY');
  assert.equal(sessionBucket('2026-11-13T01:00:00Z','2026-11-13T02:00:00Z',now), 'FUTURE');
  assert.equal(sessionBucket('2026-11-11T16:30:00Z','2026-11-12T11:30:00Z',now), 'TODAY');
  assert.equal(sessionBucket(undefined, undefined, now), 'UNKNOWN');
});
test('Lịch sử thi sinh viên không lộ thông tin câu hỏi', () => {
  const now = Date.parse('2026-11-12T10:00:00Z');
  assert.equal(isStudentHistory({ session_room_id_relation: { session_subject_id_relation: { end_time:'2026-11-12T01:00:00Z' } } },now), true);
  assert.equal(isStudentHistory({ session_room_id_relation: { session_subject_id_relation: { end_time:'2026-11-12T11:00:00Z' } } },now), false);
  assert.equal(isStudentHistory({ exam_attempts_registration_id_rel: {status:'SUBMITTED'} },now), true);
  assert.equal(minutesSince('2026-11-12T09:45:00Z',now), 15);
});
