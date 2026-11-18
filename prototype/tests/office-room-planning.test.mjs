import { test } from 'node:test';
import assert from 'node:assert/strict';
import { suggestedPerRoomCount, proctorAvailable } from '../apps/web/src/app/office-room-planning.ts';

test('students per room rounds up from the imported student count', () => {
  assert.equal(suggestedPerRoomCount(24, 4), 6);
  assert.equal(suggestedPerRoomCount(50, 3), 17);
  assert.equal(suggestedPerRoomCount(0, 4), 0);
  assert.equal(suggestedPerRoomCount(24, 0), 0);
});

test('proctor assignments do not overlap and allow immediately adjacent shifts', () => {
  const slots = [{ lecturerId: 'GT1', start: 100, end: 200 }];
  assert.equal(proctorAvailable(slots, 'GT1', 199, 250), false);
  assert.equal(proctorAvailable(slots, 'GT1', 200, 250), true);
  assert.equal(proctorAvailable(slots, 'GT2', 150, 250), true);
  assert.equal(proctorAvailable(slots, 'GT1', 500, 400), false);
});
