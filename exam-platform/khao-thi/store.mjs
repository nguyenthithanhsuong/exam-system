// Separation by lifecycle: durable question bank, editable exam workspace,
// and retained received results. No user account registry or SSO database.
import { existsSync, readFileSync, renameSync } from 'node:fs';
import { join } from 'node:path';
import { loadState, saveState } from './io.mjs';

const bankDefault = { version: 2, subjects: [], questions: [] };
const draftDefault = { version: 2, papers: [], campaigns: [], audits: [] };
const resultDefault = { version: 2, imports: [] };
const matrixDefault = { version: 1, templates: [] };
const read = (path, fallback) => loadState(path, fallback);

export const stripPrivateFields = (person) => {
  if (!person || typeof person !== 'object') return person;
  const { pin, email, ssoId, ssoAccount, accessToken, refreshToken, ...rest } = person;
  return rest;
};
export const cleanCampaign = campaign => ({
  ...campaign,
  students: (campaign.students || []).map(stripPrivateFields),
  proctors: (campaign.proctors || []).map(stripPrivateFields),
  operator: campaign.operator ? stripPrivateFields(campaign.operator) : null,
});

export function openOfficeStore(directory) {
  const bankPath = join(directory, 'question-bank.json');
  const workPath = join(directory, 'exam-workspace.json');
  const resultsPath = join(directory, 'exam-results.json');
  const matrixPath = join(directory, 'exam-matrices.json');
  const legacyPath = join(directory, 'office.json');
  const splitExists = [bankPath, workPath, resultsPath].some(existsSync);
  // Old format is imported once. The legacy file is preserved for explicit
  // manual retirement; never silently delete an operator's historical data.
  const legacy = !splitExists && existsSync(legacyPath) ? read(legacyPath, {}) : null;
  if (legacy) console.warn('Khảo thí: phát hiện office.json cũ; sẽ tạo 3 kho dữ liệu mới khi ghi. Hãy bảo quản/xử lý file cũ riêng (có thể chứa email/PIN).');
  const bank = legacy || read(bankPath, bankDefault);
  const work = legacy || read(workPath, draftDefault);
  const results = legacy || read(resultsPath, resultDefault);
  const matrixLibrary = read(matrixPath, matrixDefault);
  const data = {
    version: 2,
    subjects: bank.subjects || [], questions: (bank.questions || []).map(q => ({ ...q, type: 'MCQ_SINGLE', version:Number(q.version)||1 })),
    papers: work.papers || [], campaigns: (work.campaigns || []).map(cleanCampaign),
    audits: work.audits || [], imports: results.imports || [],
    matrices: matrixLibrary.templates || [],
  };
  let migrated = false;
  const save = () => {
    // Mutations are intentionally persisted in different files by lifecycle.
    saveState(bankPath, { version: 2, subjects: data.subjects, questions: data.questions });
    saveState(workPath, { version: 2, papers: data.papers, campaigns: data.campaigns.map(cleanCampaign), audits: data.audits.slice(-1000) });
    saveState(resultsPath, { version: 2, imports: data.imports });
    saveState(matrixPath, { version: 1, templates: data.matrices });
    if (legacy && !migrated) {
      const renamed = `${legacyPath}.legacy-backup`;
      if (!existsSync(renamed)) {
        renameSync(legacyPath, renamed);
        console.warn('Khảo thí: bản gốc đã chuyển sang office.json.legacy-backup (có thể chứa thông tin nhạy cảm).');
      }
      migrated = true;
    }
  };
  return { data, save, paths: { bankPath, workPath, resultsPath, matrixPath } };
}

// Admin UI gets no PIN hashes, raw PINs, or emails. Exam runtime obtains
// only the hashed PIN in encrypted room packages.
// Encrypted exam snapshots are returned only by the explicit export endpoint.
export const publicRoom=room=>({...room,exports:(room.exports||[]).map(({packageEnvelope,...metadata})=>metadata)});
export function officePublicState(data) {
  return {
    subjects: data.subjects,
    questions: data.questions,
    papers: data.papers,
    matrices: data.matrices,
    campaigns: data.campaigns.map(c => ({
      ...c,
      rooms:c.rooms.map(publicRoom),
      students: c.students.map(({ code, name, className }) => ({ code, name, className })),
      proctors: c.proctors.map(({ code, name }) => ({ code, name })),
      operator: c.operator ? { code: c.operator.code, name: c.operator.name } : null,
    })),
    imports: data.imports.map(({ id, exportId, campaignId, roomId, receivedAt }) => ({ id, exportId, campaignId, roomId, receivedAt })),
  };
}
