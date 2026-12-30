import { encodeExamFile } from "../shared/exam-file.mjs";
import { performance } from "node:perf_hooks";
import { fail } from './io.mjs';
import { zipOffice, zipOfficeToFile } from '../shared/office-xlsx.mjs';

// A published package must be redownloaded through the normal integrity checks.
// For new packages, resolve the same paper as the single-room export (never
// silently choose a locked paper instead of an explicitly assigned draft).
export function eligibleCampaignRooms(campaign, papers, resolvePaper) {
  return campaign.rooms.filter(room => {
    if (room.exports?.length) return true;
    if (!room.students?.length || room.proctorCodes?.length !== 2) return false;
    let paper;
    try { paper = resolvePaper(campaign, room); }
    catch (error) {
      if (error.status === 400 || error.status === 409) return false;
      throw error;
    }
    return Boolean(paper && paper.status === 'LOCKED' && !paper.legacyMultiSubject &&
      papers.some(p => p.id === paper.id && p.campaignId === campaign.id) &&
      new Set(paper.matrix.map(row => row.subjectId)).size === 1 &&
      campaign.subjectExams?.some(s => s.subjectId === paper.subjectId &&
        (campaign.subjectIds.length === 1 || s.plannedStart)));
  });
}
const safe = value => String(value || '').replace(/[^A-Za-z0-9_-]/g, '_').slice(0, 60);

// API requests are serialized by ExamDispatchService. Stage mutations on a
// campaign clone, build the archive, then save once. Failed batches never
// publish a partially updated campaign or audit log in memory.
export async function buildCampaignExport({ campaign, papers, resolvePaper, exportRoom, audits, persist, maxRooms = 100, maxBytes = 45_000_000, timings = null, format = "json" }) {
  const begin = performance.now();
  const draft = structuredClone(campaign);
  const eligible = eligibleCampaignRooms(draft, papers, resolvePaper);
  if (!eligible.length) fail('Kỳ thi chưa có phòng đủ điều kiện xuất gói', 409);
  if (eligible.length > maxRooms) fail(`Một lần chỉ xuất tối đa ${maxRooms} gói thi`, 413);
  const files = Object.create(null), pendingAudits = [];
  let totalBytes = 0;
  const pinCache = new Map();
  for (const room of eligible) {
    const result = await exportRoom(draft, room, pendingAudits, pinCache);
    const name = `goi-thi-${safe(draft.code)}-${safe(room.code)}-${result.bundleId}.${format === "exam" ? "exam" : "json"}`;
    if (Object.hasOwn(files, name)) fail('Trùng mã gói thi trong ZIP', 409);
    const content = format === "exam" ? encodeExamFile("exam-package", result.envelope) : JSON.stringify(result.envelope, null, 2);
    const entryBytes = Buffer.byteLength(content);
    if (entryBytes > 9_000_000) fail('Gói vượt giới hạn 9 MB của Thi LAN', 413);
    totalBytes += entryBytes;
    if (totalBytes > maxBytes) fail('Tổng dung lượng ZIP vượt giới hạn', 413);
    files[name] = content;
  }
  const prepared = performance.now();
  const zip = zipOffice(files, { level: 1 });
  const compressed = performance.now();
  if (zip.length > 40_000_000) fail('ZIP vượt giới hạn 40 MB của Thi LAN', 413);
  const previous = { ...campaign }, auditLength = audits.length;
  Object.assign(campaign, draft);
  audits.push(...pendingAudits);
  try { await persist(); }
  catch (error) {
    for (const key of Object.keys(campaign))
      if (!Object.hasOwn(previous, key)) delete campaign[key];
    Object.assign(campaign, previous);
    audits.length = auditLength;
    throw error;
  }
  if (timings) Object.assign(timings, { prepare: prepared - begin, zip: compressed - prepared, persist: performance.now() - compressed, entries: eligible.length });
  return zip;
}


// Production HTTP route variant: build to a temporary file so a large campaign
// never needs all member buffers plus a second concatenated ZIP in RAM.
export async function buildCampaignExportToFile({
  campaign, papers, resolvePaper, exportRoom, audits, persist,
  outputPath, maxRooms = 100, maxBytes = 45_000_000, timings = null, format = "json",
}) {
  if (!outputPath) throw Error('Thiếu đường dẫn lưu ZIP tạm');
  const begin = performance.now();
  const draft = structuredClone(campaign);
  const eligible = eligibleCampaignRooms(draft, papers, resolvePaper);
  if (!eligible.length) fail('Kỳ thi chưa có phòng đủ điều kiện xuất gói', 409);
  if (eligible.length > maxRooms) fail(`Một lần chỉ xuất tối đa ${maxRooms} gói thi`, 413);
  const pendingAudits = [];
  let totalBytes = 0;
  const pinCache = new Map();
  async function* entries() {
    const names = new Set();
    for (const room of eligible) {
      const result = await exportRoom(draft, room, pendingAudits, pinCache);
      const name = `goi-thi-${safe(draft.code)}-${safe(room.code)}-${result.bundleId}.${format === "exam" ? "exam" : "json"}`;
      if (names.has(name)) fail('Trùng mã gói thi trong ZIP', 409);
      names.add(name);
      const content = format === "exam" ? encodeExamFile("exam-package", result.envelope) : JSON.stringify(result.envelope, null, 2);
      const entryBytes = Buffer.byteLength(content);
      if (entryBytes > 9_000_000) fail('Gói vượt giới hạn 9 MB của Thi LAN', 413);
      totalBytes += entryBytes;
      if (totalBytes > maxBytes) fail('Tổng dung lượng ZIP vượt giới hạn', 413);
      yield [name, content];
    }
  }
  const archive = await zipOfficeToFile(entries(), outputPath, {
    level: 1,
    maxBytes: 40_000_000,
  });
  const compressed = performance.now();
  const previous = { ...campaign }, auditLength = audits.length;
  Object.assign(campaign, draft);
  audits.push(...pendingAudits);
  try { await persist(); }
  catch (error) {
    for (const key of Object.keys(campaign))
      if (!Object.hasOwn(previous, key)) delete campaign[key];
    Object.assign(campaign, previous);
    audits.length = auditLength;
    throw error;
  }
  if (timings) Object.assign(timings, {
    prepare: 0,
    zip: compressed - begin,
    persist: performance.now() - compressed,
    entries: eligible.length,
  });
  return archive;
}

export const CAMPAIGN_PIN_HEADERS = [
  "STT",
  "MSSV",
  "Họ",
  "Tên",
  "Lớp",
  "Các môn & phòng thi",
  "PIN đăng nhập",
];
const viNatural = new Intl.Collator("vi", { numeric: true, sensitivity: "base" });
const splitFullName = (value) => {
  const parts = String(value || "").trim().split(/\s+/).filter(Boolean);
  return { ho: parts.slice(0, -1).join(" "), ten: parts.at(-1) || "" };
};

// Export a single ZIP containing:
// 1. One master sheet listing each student once with their single shared campaign PIN.
// 2. Per-room sheets under theo-phong/ using the exact same shared PIN.
export async function buildCampaignPinsExport({
  campaign,
  subjects = [],
  resolveSubjectId,
  preparePins,
  writeWorkbook,
  roomPinHeaders,
  audits,
  persist,
  maxRooms = 100,
  maxBytes = 45_000_000,
  timings = null,
}) {
  const begin = performance.now();
  const draft = structuredClone(campaign);
  const rooms = (draft.rooms || []).filter((r) => Array.isArray(r.students) && r.students.length > 0);
  if (!rooms.length) fail('Kỳ thi chưa có phòng thi nào được phân sinh viên để xuất PIN', 409);
  if (rooms.length > maxRooms) fail(`Một lần chỉ xuất tối đa ${maxRooms} phòng thi`, 413);
  for (const room of rooms) {
    if (new Set(room.students).size !== room.students.length)
      fail('Trùng sinh viên trong phòng', 409);
  }
  const allCodes = [...new Set(rooms.flatMap((r) => r.students))];
  const pinCache = new Map();
  const prepared = await preparePins(draft, allCodes, false, pinCache);
  const byCode = new Map(prepared.map((entry) => [entry.student.code, entry]));

  const roomMeta = rooms.map((room) => {
    const subjectId = resolveSubjectId ? resolveSubjectId(draft, room) : room.subjectId;
    const subject = subjects.find((s) => s.id === subjectId) || null;
    const plannedStart = draft.subjectExams?.find((s) => s.subjectId === subjectId)?.plannedStart || null;
    const parsedStart = plannedStart ? Date.parse(plannedStart) : NaN;
    return {
      room,
      subject,
      startMs: Number.isFinite(parsedStart) ? parsedStart : Infinity,
    };
  });
  roomMeta.sort(
    (a, b) =>
      a.startMs - b.startMs ||
      viNatural.compare(a.subject?.name || a.subject?.code || "", b.subject?.name || b.subject?.code || "") ||
      viNatural.compare(a.room.physicalCode || a.room.code || "", b.room.physicalCode || b.room.code || "") ||
      viNatural.compare(a.room.code || "", b.room.code || ""),
  );

  const sittingsByCode = new Map();
  for (const { room, subject } of roomMeta) {
    const label = `${subject?.name || subject?.code || "Chưa gán môn"} (${room.physicalCode || room.code})`;
    for (const code of room.students) {
      if (!sittingsByCode.has(code)) sittingsByCode.set(code, []);
      sittingsByCode.get(code).push(label);
    }
  }

  const sortedEntries = [...byCode.values()].sort((a, b) =>
    viNatural.compare(a.student.code, b.student.code),
  );
  const masterRows = sortedEntries.map(({ student, pin }, index) => {
    const parts = splitFullName(student.name);
    return [
      index + 1,
      student.code,
      student.ho || parts.ho,
      student.ten || parts.ten,
      student.className || "",
      (sittingsByCode.get(student.code) || []).join("; "),
      pin,
    ];
  });

  const files = Object.create(null);
  let totalBytes = 0;
  const addFile = (name, bytes) => {
    if (Object.hasOwn(files, name)) fail('Trùng tên file PIN phòng trong ZIP', 409);
    totalBytes += bytes.length;
    if (totalBytes > maxBytes) fail('Tổng dung lượng ZIP PIN vượt giới hạn', 413);
    files[name] = bytes;
  };

  addFile(
    `PIN-ky-thi-${safe(draft.code)}-tong-hop.xlsx`,
    writeWorkbook(CAMPAIGN_PIN_HEADERS, masterRows, "PIN chung toan ky thi", {
      introRows: [
        ["Mã kỳ thi", draft.code],
        ["Tên kỳ thi", draft.name || draft.code],
        ["Phạm vi PIN", "Mỗi sinh viên dùng duy nhất 01 mã PIN chung cho toàn bộ các môn/ca thi trong kỳ thi"],
      ],
    }),
  );

  for (const { room, subject } of roomMeta) {
    const rows = room.students.map((code, i) => {
      const { student, pin } = byCode.get(code);
      const parts = splitFullName(student.name);
      return [
        i + 1,
        student.code,
        student.ho || parts.ho,
        student.ten || parts.ten,
        student.className || "",
        pin,
      ];
    });
    const bytes = writeWorkbook(roomPinHeaders, rows, "PIN sinh vien theo phong", {
      introRows: [
        ["Mã kỳ thi", draft.code],
        ["Môn thi", subject?.name || "—"],
        ["Phòng thi", room.physicalCode || room.code],
      ],
    });
    let name = `theo-phong/PIN-${safe(draft.code)}-${safe(subject?.code || "MON")}-${safe(room.physicalCode || room.code)}.xlsx`;
    if (Object.hasOwn(files, name)) {
      name = `theo-phong/PIN-${safe(draft.code)}-${safe(subject?.code || "MON")}-${safe(room.physicalCode || "PHONG")}-${safe(room.code)}.xlsx`;
    }
    addFile(name, bytes);
  }

  const preparedAt = performance.now();
  const zip = zipOffice(files, { level: 1 });
  const compressedAt = performance.now();
  if (zip.length > 40_000_000) fail('ZIP vượt giới hạn 40 MB', 413);
  const previous = { ...campaign }, auditLength = audits.length;
  Object.assign(campaign, draft);
  audits.push({
    at: new Date().toISOString(),
    action: "CAMPAIGN_STUDENT_PINS_EXPORTED",
    campaignId: draft.id,
    roomCount: roomMeta.length,
    count: masterRows.length,
  });
  try { await persist(); }
  catch (error) {
    for (const key of Object.keys(campaign))
      if (!Object.hasOwn(previous, key)) delete campaign[key];
    Object.assign(campaign, previous);
    audits.length = auditLength;
    throw error;
  }
  if (timings) {
    Object.assign(timings, {
      prepare: preparedAt - begin,
      zip: compressedAt - preparedAt,
      persist: performance.now() - compressedAt,
      entries: roomMeta.length + 1,
      students: masterRows.length,
    });
  }
  return zip;
}


// Production PIN ZIP variant: each XLSX is generated and written as a single
// ZIP entry. This bounds peak memory for campaigns with many students/rooms.
export async function buildCampaignPinsExportToFile({
  campaign,
  subjects = [],
  resolveSubjectId,
  preparePins,
  writeWorkbook,
  roomPinHeaders,
  audits,
  persist,
  outputPath,
  maxRooms = 100,
  maxBytes = 45_000_000,
  maxZipBytes = 40_000_000,
  timings = null,
}) {
  if (!outputPath) throw Error("Thiếu đường dẫn lưu ZIP PIN tạm");
  const begin = performance.now();
  const draft = structuredClone(campaign);
  const rooms = (draft.rooms || []).filter(
    (room) => Array.isArray(room.students) && room.students.length > 0,
  );
  if (!rooms.length)
    fail("Kỳ thi chưa có phòng thi nào được phân sinh viên để xuất PIN", 409);
  if (rooms.length > maxRooms)
    fail(`Một lần chỉ xuất tối đa ${maxRooms} phòng thi`, 413);
  for (const room of rooms) {
    if (new Set(room.students).size !== room.students.length)
      fail("Trùng sinh viên trong phòng", 409);
  }

  const allCodes = [...new Set(rooms.flatMap((room) => room.students))];
  const pinCache = new Map();
  const prepared = await preparePins(draft, allCodes, false, pinCache);
  const byCode = new Map(
    prepared.map((entry) => [entry.student.code, entry]),
  );

  const roomMeta = rooms.map((room) => {
    const subjectId = resolveSubjectId
      ? resolveSubjectId(draft, room)
      : room.subjectId;
    const subject = subjects.find((item) => item.id === subjectId) || null;
    const plannedStart =
      draft.subjectExams?.find((item) => item.subjectId === subjectId)
        ?.plannedStart || null;
    const parsedStart = plannedStart ? Date.parse(plannedStart) : NaN;
    return {
      room,
      subject,
      startMs: Number.isFinite(parsedStart) ? parsedStart : Infinity,
    };
  });
  roomMeta.sort(
    (a, b) =>
      a.startMs - b.startMs ||
      viNatural.compare(
        a.subject?.name || a.subject?.code || "",
        b.subject?.name || b.subject?.code || "",
      ) ||
      viNatural.compare(
        a.room.physicalCode || a.room.code || "",
        b.room.physicalCode || b.room.code || "",
      ) ||
      viNatural.compare(a.room.code || "", b.room.code || ""),
  );

  const sittingsByCode = new Map();
  for (const { room, subject } of roomMeta) {
    const label = `${subject?.name || subject?.code || "Chưa gán môn"} (${room.physicalCode || room.code})`;
    for (const code of room.students) {
      if (!sittingsByCode.has(code)) sittingsByCode.set(code, []);
      sittingsByCode.get(code).push(label);
    }
  }

  const sortedEntries = [...byCode.values()].sort((a, b) =>
    viNatural.compare(a.student.code, b.student.code),
  );
  const masterRows = sortedEntries.map(({ student, pin }, index) => {
    const parts = splitFullName(student.name);
    return [
      index + 1,
      student.code,
      student.ho || parts.ho,
      student.ten || parts.ten,
      student.className || "",
      (sittingsByCode.get(student.code) || []).join("; "),
      pin,
    ];
  });

  const names = new Set();
  let totalBytes = 0;
  const entry = (nameValue, bytesValue) => {
    const name = String(nameValue);
    const bytes = Buffer.isBuffer(bytesValue)
      ? bytesValue
      : Buffer.from(bytesValue);
    if (!name || names.has(name))
      fail("Trùng tên file PIN phòng trong ZIP", 409);
    names.add(name);
    totalBytes += bytes.length;
    if (totalBytes > maxBytes)
      fail("Tổng dung lượng ZIP PIN vượt giới hạn", 413);
    return [name, bytes];
  };

  async function* entries() {
    yield entry(
      `PIN-ky-thi-${safe(draft.code)}-tong-hop.xlsx`,
      writeWorkbook(
        CAMPAIGN_PIN_HEADERS,
        masterRows,
        "PIN chung toan ky thi",
        {
          introRows: [
            ["Mã kỳ thi", draft.code],
            ["Tên kỳ thi", draft.name || draft.code],
            [
              "Phạm vi PIN",
              "Mỗi sinh viên dùng duy nhất 01 mã PIN chung cho toàn bộ các môn/ca thi trong kỳ thi",
            ],
          ],
        },
      ),
    );

    for (const { room, subject } of roomMeta) {
      const rows = room.students.map((code, index) => {
        const { student, pin } = byCode.get(code);
        const parts = splitFullName(student.name);
        return [
          index + 1,
          student.code,
          student.ho || parts.ho,
          student.ten || parts.ten,
          student.className || "",
          pin,
        ];
      });
      const bytes = writeWorkbook(
        roomPinHeaders,
        rows,
        "PIN sinh vien theo phong",
        {
          introRows: [
            ["Mã kỳ thi", draft.code],
            ["Môn thi", subject?.name || "—"],
            ["Phòng thi", room.physicalCode || room.code],
          ],
        },
      );
      let name = `theo-phong/PIN-${safe(draft.code)}-${safe(subject?.code || "MON")}-${safe(room.physicalCode || room.code)}.xlsx`;
      if (names.has(name)) {
        name = `theo-phong/PIN-${safe(draft.code)}-${safe(subject?.code || "MON")}-${safe(room.physicalCode || "PHONG")}-${safe(room.code)}.xlsx`;
      }
      yield entry(name, bytes);
    }
  }

  const preparedAt = performance.now();
  const archive = await zipOfficeToFile(entries(), outputPath, {
    // XLSX members are ZIP files already; level 0 avoids wasting CPU/RAM
    // recompressing them while keeping the outer archive standards-compliant.
    level: 0,
    maxBytes: maxZipBytes,
  });
  const compressedAt = performance.now();
  const previous = { ...campaign };
  const auditLength = audits.length;
  Object.assign(campaign, draft);
  audits.push({
    at: new Date().toISOString(),
    action: "CAMPAIGN_STUDENT_PINS_EXPORTED",
    campaignId: draft.id,
    roomCount: roomMeta.length,
    count: masterRows.length,
  });
  try {
    await persist();
  } catch (error) {
    for (const key of Object.keys(campaign))
      if (!Object.hasOwn(previous, key)) delete campaign[key];
    Object.assign(campaign, previous);
    audits.length = auditLength;
    throw error;
  }

  const result = {
    ...archive,
    students: masterRows.length,
    roomCount: roomMeta.length,
  };
  if (timings) {
    Object.assign(timings, {
      prepare: preparedAt - begin,
      zip: compressedAt - preparedAt,
      persist: performance.now() - compressedAt,
      entries: roomMeta.length + 1,
      students: masterRows.length,
    });
  }
  return result;
}
