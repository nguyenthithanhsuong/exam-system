import { performance } from "node:perf_hooks";
import { fail } from './io.mjs';
import { zipOffice } from '../shared/office-xlsx.mjs';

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
export async function buildCampaignExport({ campaign, papers, resolvePaper, exportRoom, audits, persist, maxRooms = 100, maxBytes = 45_000_000, timings = null }) {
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
    const name = `goi-thi-${safe(draft.code)}-${safe(room.code)}-${result.bundleId}.json`;
    if (Object.hasOwn(files, name)) fail('Trùng mã gói thi trong ZIP', 409);
    const content = JSON.stringify(result.envelope, null, 2);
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
