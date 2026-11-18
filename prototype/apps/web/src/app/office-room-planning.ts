export function suggestedPerRoomCount(students: number, rooms: number): number {
  if (!Number.isInteger(students) || students < 0 || !Number.isInteger(rooms) || rooms < 1) return 0;
  return Math.ceil(students / rooms);
}

export type ProctorSlot = { lecturerId: string; start: number; end: number };
export function proctorAvailable(slots: readonly ProctorSlot[], lecturerId: string, start: number, end: number): boolean {
  if (!lecturerId || !Number.isFinite(start) || !Number.isFinite(end) || start >= end) return false;
  return !slots.some(slot => slot.lecturerId === lecturerId && slot.start < end && slot.end > start);
}
