// One request-local verification per student/hash/vault; bounded KDF work.
// No plaintext PIN or verification cache survives the request.
// Every student shares a single canonical PIN (pinHash + pinVault) across the entire campaign.
export async function prepareCampaignPins(campaign, studentCodes, preserveLegacy, {
  unseal, seal, makePin, pinHash, verifyPin, fail, cache = new Map(), concurrency = 4,
}) {
  if (!Array.isArray(studentCodes) || !studentCodes.length)
    fail('Kỳ thi chưa phân phòng cho sinh viên; hãy phân phòng trước khi xuất PIN', 409);
  const byCode = new Map(campaign.students.map(s => [s.code, s]));
  const published = new Set(campaign.rooms.filter(r => r.exports?.length).flatMap(r => r.students));
  const requestedStudents = studentCodes.map(code => byCode.get(code) || fail('Sinh viên chưa có trong kỳ thi', 409));
  const uniqueStudents = [...new Set(requestedStudents)];
  const tasks = uniqueStudents.map(student => {
    const previous = cache.get(student);
    if (previous && previous.hash === student.pinHash && previous.vault === student.pinVault && (preserveLegacy || previous.pin !== null)) return {student, cached: previous};
    if (student.pinVault) {
      let record;
      try { record = unseal('student-pin-vault', student.pinVault); }
      catch { fail('Không mở được dữ liệu PIN mã hóa. Hãy kiểm tra EXAM_TRANSFER_KEY cũ; không tự cấp lại PIN.', 409); }
      if (record.campaignId !== campaign.id || record.studentCode !== student.code || !record.pin || !student.pinHash)
        fail('Dữ liệu PIN lưu trữ không hợp lệ', 409);
      return {student, record};
    }
    if (preserveLegacy && student.pinHash) return {student, legacy: true};
    if (published.has(student.code)) fail(`MSSV ${student.code} đã nằm trong gói cũ; không thể tải lại PIN từ dữ liệu một chiều.`,409);
    return {student};
  });
  // Stage all output before touching student state. Wait for all in-flight KDFs
  // on failure so the next request cannot overlap an abandoned batch.
  const output = [];
  const width = Math.max(1, Math.min(4, Math.trunc(concurrency) || 1));
  for (let i=0; i<tasks.length; i+=width) {
    const group = await Promise.allSettled(tasks.slice(i,i+width).map(async ({student,cached,record,legacy}) => {
      if (cached) return {student,...cached};
      if (record) {
        if (!(await verifyPin(record.pin,student.pinHash))) fail('PIN mã hóa không khớp mã xác thực; cần kiểm tra database trước khi xuất.',409);
        return {student,pin:record.pin,hash:student.pinHash,vault:student.pinVault};
      }
      if (legacy) return {student,pin:null,hash:student.pinHash,vault:student.pinVault};
      const pin = makePin(), hash = await pinHash(pin);
      const vault = seal('student-pin-vault',{campaignId:campaign.id,studentCode:student.code,pin});
      return {student,pin,hash,vault};
    }));
    const failure = group.find(r=>r.status==='rejected');
    if (failure) throw failure.reason;
    output.push(...group.map(r=>r.value));
  }
  for (const {student,pin,hash,vault} of output) {
    student.pinHash=hash;
    if (vault) student.pinVault=vault;
    cache.set(student,{pin,hash,vault});
  }
  return requestedStudents.map(student => ({student, pin: cache.get(student).pin}));
}

export async function prepareRoomPins(campaign, room, preserveLegacy, deps) {
  if (!room.students?.length) deps.fail('Phòng chưa có sinh viên; hãy phân phòng trước khi xuất PIN', 409);
  if (new Set(room.students).size !== room.students.length) deps.fail('Trùng sinh viên trong phòng', 409);
  return prepareCampaignPins(campaign, room.students, preserveLegacy, deps);
}
