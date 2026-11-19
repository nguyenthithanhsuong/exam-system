#!/usr/bin/env node
// Independent office application; no imports from Prototype or the LAN exam application.
import http from 'node:http';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createId, makePin, pinHash, isToken, seal, unseal, digestEnvelope } from './secure.mjs';
import { readJson, respond, fail } from './io.mjs';
import { openOfficeStore, officePublicState } from './store.mjs';
import { verifyOfficePassword, createOfficeSession, verifyOfficeSession } from './office-auth.mjs';
const here = dirname(fileURLToPath(import.meta.url));
const storage = resolve(process.env.KHAO_THI_DATA_DIR || join(here, 'data'));
const port = Number(process.env.KHAO_THI_PORT || 3000);
const host = process.env.KHAO_THI_HOST || '127.0.0.1';
if (!process.env.OFFICE_ADMIN_TOKEN || process.env.OFFICE_ADMIN_TOKEN.length < 24) throw Error('Cần OFFICE_ADMIN_TOKEN bí mật ít nhất 24 ký tự');
if (!process.env.EXAM_TRANSFER_KEY || process.env.EXAM_TRANSFER_KEY.length < 32) throw Error('Cần EXAM_TRANSFER_KEY ít nhất 32 ký tự');
const { data, save: persist } = openOfficeStore(storage);
// In-memory login throttling: no persistent account or email database.
const loginAttempts=new Map();
const text = (s, max = 250) => String(s ?? '').trim().slice(0, max);
const required = (v, label) => { const x = text(v); if (!x) fail(`Thiếu ${label}`); return x; };
const find = (arr, id, label) => arr.find(x => x.id === id) || fail(`${label} không tồn tại`, 404);
const mustBeDraft = c => { if (c.exportedAt) fail('Kỳ thi đã xuất gói; không được sửa dữ liệu nguồn'); };
const jsonRoute = (res, fn) => { const result = fn(); persist(); respond(res, 200, result); };
// Permanent bank is separate from editable exam workspace and retained results.
const questionIsReferenced = id => data.papers.some(p => p.selectedIds.includes(id));
function normalizeQuestion(body) {
  const subject = find(data.subjects, body.subjectId, 'Môn học');
  const difficulty = Number(body.difficulty), correctIndex = Number(body.correctIndex);
  if (body.type && body.type !== 'MCQ_SINGLE') fail('Chỉ hỗ trợ trắc nghiệm một đáp án');
  if (!subject.outcomes.some(o => o.code === body.outcomeCode)) fail('Chuẩn đầu ra không hợp lệ');
  if (!Number.isInteger(difficulty) || difficulty < 1 || difficulty > 6) fail('Độ khó 1–6');
  if (!Array.isArray(body.choices) || body.choices.length !== 4 || body.choices.some(x => !text(x))) fail('Cần đúng bốn phương án');
  if (!Number.isInteger(correctIndex) || correctIndex < 0 || correctIndex > 3) fail('Đáp án đúng không hợp lệ');
  return { subjectId: subject.id, outcomeCode: body.outcomeCode, difficulty, type: 'MCQ_SINGLE',
    stem: required(body.stem, 'nội dung câu hỏi'), choices: body.choices.map(x => text(x, 500)),
    correctIndex, author: text(body.author, 120) };
}

function validateMatrix(c, matrix) {
  if (!Array.isArray(matrix) || matrix.length < 1 || matrix.length > 100) fail('Ma trận cần 1–100 dòng');
  const keys = new Set();
  return matrix.map(row => {
    const subject = find(data.subjects, row.subjectId, 'Môn học');
    if (!c.subjectIds.includes(subject.id)) fail('Môn không thuộc kỳ thi');
    if (!subject.outcomes.some(x => x.code === row.outcomeCode)) fail(`Chuẩn đầu ra ${row.outcomeCode} không thuộc ${subject.name}`);
    const difficulty = Number(row.difficulty), count = Number(row.count);
    if (!Number.isInteger(difficulty) || difficulty < 1 || difficulty > 6) fail('Độ khó dự kiến từ 1–6 (có thể cấu hình sau khi xác nhận)');
    if (!Number.isInteger(count) || count < 1 || count > 200) fail('Số câu mỗi ô ma trận phải là số nguyên dương');
    const k = `${subject.id}:${row.outcomeCode}:${difficulty}`;
    if (keys.has(k)) fail(`Trùng ô ma trận ${k}`);
    keys.add(k);
    return { subjectId: subject.id, outcomeCode: row.outcomeCode, difficulty, count };
  });
}
function matrixStats(matrix, selectedIds) {
  const selected = selectedIds.map(id => find(data.questions, id, 'Câu hỏi'));
  return matrix.map(row => {
    const actual = selected.filter(q => q.subjectId === row.subjectId && q.outcomeCode === row.outcomeCode && q.difficulty === row.difficulty).length;
    return { ...row, actual, meets: actual === row.count };
  });
}
function pickMatrix(matrix) {
  const taken = new Set(), selectedIds = [], shortages = [];
  for (const row of matrix) {
    const items = data.questions.filter(q => q.subjectId === row.subjectId && q.outcomeCode === row.outcomeCode && q.difficulty === row.difficulty && !taken.has(q.id)).slice(0, row.count);
    for (const q of items) { taken.add(q.id); selectedIds.push(q.id); }
    if (items.length !== row.count) shortages.push({ ...row, available: items.length, short: row.count - items.length });
  }
  return { selectedIds, shortages, stats: matrixStats(matrix, selectedIds) };
}
function validateSelected(c, matrix, selectedIds, strict) {
  if (!Array.isArray(selectedIds) || selectedIds.length > 500 || new Set(selectedIds).size !== selectedIds.length) fail('Giỏ câu hỏi bị trùng hoặc quá lớn');
  for (const id of selectedIds) { const q = find(data.questions, id, 'Câu hỏi'); if (!c.subjectIds.includes(q.subjectId)) fail('Câu hỏi không thuộc môn của kỳ thi'); }
  const stats = matrixStats(matrix, selectedIds);
  if (strict && (!stats.every(s => s.meets) || selectedIds.length !== matrix.reduce((v, r) => v + r.count, 0))) fail('Đề chưa khớp ma trận CĐR × độ khó');
  return stats;
}
function getCampaign(id) { return find(data.campaigns, id, 'Kỳ thi'); }
function getPaper(c) { return data.papers.find(p => p.campaignId === c.id); }
function roomBundle(c, room) {
  const paper = getPaper(c);
  if (!paper || paper.status !== 'LOCKED') fail('Cần khóa đề trước khi xuất gói thi');
  if (!room.students.length || !room.proctorCodes.length) fail('Phòng chưa có sinh viên hoặc giám thị');
  const proctors = room.proctorCodes.map(code => c.proctors.find(p => p.code === code) || fail('Giám thị không thuộc kỳ thi'));
  const operator = c.operator;
  if (!operator) fail('Kỳ thi chưa có cán bộ vận hành');
  const bundleId = createId();
  const content = {
    version: 1, bundleId, exportedAt: new Date().toISOString(),
    campaign: { id: c.id, code: c.code, name: c.name, instructorName: c.instructorName, plannedStart: c.plannedStart, durationMinutes: c.durationMinutes },
    room: { id: room.id, code: room.code, physicalCode: room.physicalCode },
    paper: { id: paper.id, title: paper.title, matrix: paper.matrix, questions: paper.selectedIds.map(id => {
      const q = find(data.questions, id, 'Câu hỏi');
      return { id: q.id, subjectId: q.subjectId, subjectName: find(data.subjects, q.subjectId, 'Môn').name, outcomeCode: q.outcomeCode, difficulty: q.difficulty, stem: q.stem, choices: q.choices, correctIndex: q.correctIndex, author: q.author };
    }) },
    students: room.students.map(code => {
      const s = c.students.find(x => x.code === code) || fail('Sinh viên không thuộc kỳ thi');
      return { code: s.code, name: s.name, className: s.className, pinHash: s.pinHash };
    }),
    proctors: proctors.map(p => ({ code: p.code, name: p.name, pinHash: p.pinHash })),
    operator: { code: operator.code, name: operator.name, pinHash: operator.pinHash },
  };
  return { bundleId, envelope: seal('exam-package', content) };
}
function validateResult(p) {
  if (!p || p.version !== 1 || typeof p.bundleId !== 'string' || !Array.isArray(p.attempts)) fail('Gói kết quả thiếu dữ liệu');
  const c = getCampaign(p.campaignId);
  const room = c.rooms.find(x => x.id === p.roomId) || fail('Không tìm thấy phòng trong kỳ thi');
  const matching = (room.exports || []).find(e => e.bundleId === p.bundleId);
  if (!matching) fail('Gói kết quả không thuộc gói thi đã xuất của phòng');
  const paper = getPaper(c);
  const qset = new Map(paper.selectedIds.map(id => [id, find(data.questions, id, 'Câu hỏi')]));
  const roster = new Set(room.students);
  if (p.attempts.length !== roster.size) fail('Kết quả chưa khớp số sinh viên của phòng');
  const seen = new Set();
  const results = p.attempts.map(a => {
    if (!roster.has(a.studentCode) || seen.has(a.studentCode)) fail('Mã sinh viên không đúng hoặc bị lặp');
    seen.add(a.studentCode);
    if (!['ABSENT', 'SUBMITTED', 'AUTO_SUBMITTED'].includes(a.status)) fail('Trạng thái bài thi không hợp lệ');
    if (!a.answers || typeof a.answers !== 'object' || Array.isArray(a.answers)) fail('Đáp án không hợp lệ');
    let correct = 0, answered = 0;
    for (const [qid, choice] of Object.entries(a.answers)) {
      if (!qset.has(qid) || !Number.isInteger(choice) || choice < 0 || choice > 3) fail('Có đáp án ngoài đề thi');
      answered++;
      if (qset.get(qid).correctIndex === choice) correct++;
    }
    if (a.status === 'ABSENT' && answered) fail('Sinh viên vắng thi không được có đáp án');
    return { studentCode: a.studentCode, status: a.status, answers: a.answers, answered, correct, wrong: answered - correct, total: qset.size, extensions: a.extensions || 0 };
  });
  return { c, room, matching, results };
}

function seedDemo() {
  if (data.campaigns.some(c => c.code.startsWith('DEMO-OFFLINE-'))) fail('Đã có kỳ thi demo, tránh seed lặp');
  const a = { id: createId(), code: 'LTP', name: 'Kỹ thuật lập trình', outcomes: [{ code: 'CLO1', title: 'Đọc hiểu cấu trúc lệnh' }, { code: 'CLO2', title: 'Phân tích thuật toán' }] };
  const b = { id: createId(), code: 'CSDL', name: 'Cơ sở dữ liệu', outcomes: [{ code: 'CLO1', title: 'Mô hình dữ liệu' }, { code: 'CLO2', title: 'Truy vấn dữ liệu' }] };
  data.subjects.push(a, b);
  const matrix = [];
  for (const sub of [a, b]) for (const o of sub.outcomes) for (const difficulty of [1, 3, 5]) {
    matrix.push({ subjectId: sub.id, outcomeCode: o.code, difficulty, count: 1 });
    for (let j = 0; j < 3; j++) {
      data.questions.push({ id: createId(), subjectId: sub.id, outcomeCode: o.code, difficulty, type: 'MCQ_SINGLE', stem: `${sub.name} · ${o.title} · mức ${difficulty} · câu ${j+1}?`, choices: ['Phương án A', 'Phương án B', 'Phương án C', 'Phương án D'], correctIndex: j % 4, author: 'Giảng viên demo' });
    }
  }
  const c = { id: createId(), demoOwned: true, code: `DEMO-OFFLINE-${Date.now().toString(36).toUpperCase()}`, name: 'Kỳ thi offline mẫu', instructorName: 'Giảng viên demo', plannedStart: new Date(Date.now()+5*60_000).toISOString(), durationMinutes: 15, subjectIds: [a.id, b.id], students: [], proctors: [], rooms: [], operator: null, createdAt: new Date().toISOString(), exportedAt: null };
  for (const subject of [a,b]) subject.demoOwner=c.id;
  for (const question of data.questions) if ([a.id,b.id].includes(question.subjectId)) question.demoOwner=c.id;
  const studentCredentials = [], proctorCredentials = [];
  for (let i = 1; i <= 18; i++) { const pin = makePin(), code = `SV${String(i).padStart(3,'0')}`; c.students.push({ code, name: `Sinh viên thử ${i}`, className:'SE-TEST', pinHash: pinHash(pin) }); studentCredentials.push({ code, pin }); }
  for (let i = 1; i <= 6; i++) { const pin = makePin(), code = `GT${i}`; c.proctors.push({ code, name: `Giám thị ${i}`, pinHash: pinHash(pin) }); proctorCredentials.push({ code, pin }); }
  const operatorPin = makePin(); c.operator = { code:'KT01', name:'Cán bộ vận hành', pinHash: pinHash(operatorPin) };
  for (let i = 0; i < 3; i++) c.rooms.push({ id:createId(), code:`P${i+1}`, physicalCode:`LAB${101+i}`, students:c.students.slice(i*6,i*6+6).map(s=>s.code), proctorCodes:c.proctors.slice(i*2,i*2+2).map(p=>p.code), exports:[] });
  data.campaigns.push(c);
  data.papers.push({ id:createId(), campaignId:c.id, title:'Đề tổng hợp mẫu', status:'LOCKED', matrix, selectedIds:pickMatrix(matrix).selectedIds, createdAt:new Date().toISOString() });
  data.audits.push({ at:new Date().toISOString(), action:'DEMO_SEEDED', campaignId:c.id });
  return { campaignId:c.id, code:c.code, students:studentCredentials, proctors:proctorCredentials, operator: {code:c.operator.code,pin:operatorPin} };
}


function previewDemoCleanup(campaignId) {
  const c = getCampaign(campaignId);
  if (!c.demoOwned || !c.code.startsWith('DEMO-OFFLINE-')) fail('Chỉ được dọn kỳ thi demo tạo bởi script này');
  const subjects = data.subjects.filter(s => s.demoOwner === c.id);
  const subjectIds = new Set(subjects.map(s => s.id));
  const questions = data.questions.filter(q => q.demoOwner === c.id);
  const papers = data.papers.filter(p => p.campaignId === c.id);
  const imported = data.imports.filter(i => i.campaignId === c.id);
  const exported = !!c.exportedAt || c.rooms.some(r => r.exports?.length);
  const subjectUsedElsewhere = data.campaigns.some(other => other.id !== c.id && other.subjectIds.some(id => subjectIds.has(id)));
  const questionsUsedElsewhere = data.papers.some(p => p.campaignId !== c.id && p.selectedIds.some(id => questions.some(q => q.id === id)));
  return { campaignId:c.id, code:c.code, subjects:subjects.length, questions:questions.length, papers:papers.length, rooms:c.rooms.length,
    students:c.students.length, imported:imported.length, exported, subjectUsedElsewhere, questionsUsedElsewhere,
    canDelete:!exported && !imported.length && !subjectUsedElsewhere && !questionsUsedElsewhere };
}
function cleanupDemo(campaignId, confirmation) {
  const p=previewDemoCleanup(campaignId);
  if(confirmation!=='DELETE_OFFICE_DEMO') fail('Cần xác nhận DELETE_OFFICE_DEMO');
  if(!p.canDelete) fail('Đã xuất gói/nhận kết quả hoặc tài nguyên được sử dụng nơi khác; từ chối xóa để bảo vệ dữ liệu');
  data.campaigns=data.campaigns.filter(c=>c.id!==campaignId);
  data.papers=data.papers.filter(p=>p.campaignId!==campaignId);
  data.questions=data.questions.filter(q=>q.demoOwner!==campaignId);
  data.subjects=data.subjects.filter(s=>s.demoOwner!==campaignId);
  data.audits.push({at:new Date().toISOString(),action:'DEMO_CLEANED',campaignId});
  return {deleted:true,...p};
}

async function handle(req, res) {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`), path = url.pathname;
  if (req.method === 'GET' && path === '/api/health') return respond(res, 200, { ok: true, app: 'khao-thi', independent: true });
  if (req.method === 'POST' && path === '/api/auth/login') {
    if (!process.env.OFFICE_ADMIN_USERNAME || !process.env.OFFICE_ADMIN_PASSWORD_HASH)
      fail('Chưa tạo tài khoản quản trị. Chạy npm run seed:admin trong exam-platform, sau đó khởi động lại app.', 503);
    const ip=req.socket.remoteAddress || 'local';
    const tracker=loginAttempts.get(ip) || {count:0,until:0};
    if (tracker.until > Date.now()) fail('Đăng nhập quá nhiều lần. Vui lòng thử lại sau.', 429);
    const body=await readJson(req, 8_192);
    const validUser=typeof body.username==='string' && body.username===process.env.OFFICE_ADMIN_USERNAME;
    const validPassword=verifyOfficePassword(body.password,process.env.OFFICE_ADMIN_PASSWORD_HASH);
    if (!validUser || !validPassword) {
      tracker.count++;
      tracker.until=tracker.count>=7?Date.now()+15*60_000:0;
      loginAttempts.set(ip,tracker);
      fail('Tên đăng nhập hoặc mật khẩu không đúng',401);
    }
    loginAttempts.delete(ip);
    const session=createOfficeSession(process.env.OFFICE_ADMIN_USERNAME,process.env.OFFICE_ADMIN_TOKEN);
    return respond(res,200,{username:process.env.OFFICE_ADMIN_USERNAME,...session});
  }
  if (path.startsWith('/api/')) {
    const bearer=(req.headers.authorization || '').replace(/^Bearer\s+/i, '');
    if (!isToken(bearer, process.env.OFFICE_ADMIN_TOKEN) &&
        !verifyOfficeSession(bearer,process.env.OFFICE_ADMIN_USERNAME,process.env.OFFICE_ADMIN_TOKEN))
      fail('Bạn chưa xác thực tài khoản Khảo thí', 401);
    if (req.method === 'GET' && path === '/api/state') return respond(res, 200, { ...officePublicState(data), archivedCampaigns: [...new Map(data.imports.filter(i=>i.campaignSnapshot).map(i=>[i.campaignId, i.campaignSnapshot])).values()] });
    if (req.method === 'GET' && path === '/api/demo/cleanup/preview') return respond(res,200,previewDemoCleanup(url.searchParams.get('campaignId')));
    if (req.method === 'GET' && path === '/api/summary') return respond(res, 200, { subjects:data.subjects.length, questions:data.questions.length, papers:data.papers.length, campaigns:data.campaigns.length, rooms:data.campaigns.reduce((n,c)=>n+c.rooms.length,0), importedResults:data.imports.length });
    if (req.method === 'POST') {
      const body = await readJson(req);
      if (path === '/api/demo/seed') return jsonRoute(res, seedDemo);
      if (path === '/api/demo/cleanup') return jsonRoute(res, () => cleanupDemo(body.campaignId,body.confirm));
      if (path === '/api/subjects') return jsonRoute(res, () => {
        const code = required(body.code, 'mã môn').toUpperCase();
        if (data.subjects.some(s=>s.code===code)) fail('Mã môn đã tồn tại');
        const outcomes = (body.outcomes || []).map(x => ({code:required(x.code,'mã CĐR').toUpperCase(),title:required(x.title,'tên CĐR')}));
        if (!outcomes.length || new Set(outcomes.map(o=>o.code)).size !== outcomes.length) fail('Cần chuẩn đầu ra không trùng nhau');
        const subject={id:createId(),code,name:required(body.name,'tên môn'),outcomes};data.subjects.push(subject);return subject;
      });
      if (path === '/api/questions') return jsonRoute(res, () => {
        const q = { id: createId(), ...normalizeQuestion(body) };
        data.questions.push(q); return q;
      });
      if (path === '/api/questions/import') return jsonRoute(res, () => {
        if (!Array.isArray(body.questions) || !body.questions.length || body.questions.length > 300) fail('Chọn 1–300 câu hỏi JSON');
        // Validate the entire batch before writing anything.
        const questions = body.questions.map(item => {
          const subjectId = item.subjectId || data.subjects.find(s => s.code === item.subjectCode)?.id;
          return { id: createId(), ...normalizeQuestion({ ...item, subjectId }) };
        });
        data.questions.push(...questions);
        return { imported: questions.length };
      });
      if (path === '/api/campaigns') return jsonRoute(res,()=>{
        const subjectIds=body.subjectIds||[];
        if(!Array.isArray(subjectIds)||!subjectIds.length) fail('Chọn ít nhất một môn');
        for(const id of subjectIds) find(data.subjects,id,'Môn');
        const durationMinutes=Number(body.durationMinutes||45);
        if(!Number.isInteger(durationMinutes)||durationMinutes<1||durationMinutes>240) fail('Thời lượng không hợp lệ');
        const code=required(body.code,'mã kỳ thi').toUpperCase();
        if(data.campaigns.some(c=>c.code===code)) fail('Mã kỳ thi bị trùng');
        const c={id:createId(),code,name:required(body.name,'tên kỳ thi'),instructorName:text(body.instructorName),plannedStart:body.plannedStart||null,durationMinutes,subjectIds,students:[],proctors:[],rooms:[],operator:null,createdAt:new Date().toISOString(),exportedAt:null};data.campaigns.push(c);return c;
      });
      const resetRooms = path.match(/^\/api\/campaigns\/([^/]+)\/rooms\/reset$/);
      if (resetRooms) return jsonRoute(res, () => {
        const c = getCampaign(resetRooms[1]); mustBeDraft(c);
        const removed = c.rooms.length; c.rooms = [];
        return { reset: true, removed };
      });
      const archive = path.match(/^\/api\/campaigns\/([^/]+)\/archive$/);
      if (archive) return jsonRoute(res, () => {
        const c = getCampaign(archive[1]);
        if (body.confirm !== `ARCHIVE_${c.code}`) fail(`Cần xác nhận ARCHIVE_${c.code}`);
        if (!c.rooms.length || c.rooms.some(r => !r.exports?.length || r.exports.some(e => !e.importedAt))) fail('Cần nhận đầy đủ kết quả mọi phòng trước khi lưu trữ kỳ thi');
        // Results already include a minimal immutable campaign and room snapshot.
        data.campaigns = data.campaigns.filter(x => x.id !== c.id);
        data.papers = data.papers.filter(p => p.campaignId !== c.id);
        data.audits.push({at: new Date().toISOString(), action: 'EXAM_ARCHIVED', campaignId: c.id});
        return { archived: true, campaignId: c.id, resultCount: data.imports.filter(i=>i.campaignId===c.id).length };
      });
      if(path==='/api/papers/preview') {
        const c=getCampaign(body.campaignId);const matrix=validateMatrix(c,body.matrix);
        return respond(res,200,pickMatrix(matrix));
      }
      if(path==='/api/papers') return jsonRoute(res,()=>{
        const c=getCampaign(body.campaignId);mustBeDraft(c);
        if(getPaper(c)) fail('Kỳ thi đã có đề; sửa nháp hiện tại thay vì tạo thêm');
        const matrix=validateMatrix(c,body.matrix);
        const selectedIds=body.selectedIds||pickMatrix(matrix).selectedIds;
        validateSelected(c,matrix,selectedIds,false);
        const p={id:createId(),campaignId:c.id,title:required(body.title,'tên đề'),status:'DRAFT',matrix,selectedIds,createdAt:new Date().toISOString()}; data.papers.push(p);return p;
      });
      const pLock=path.match(/^\/api\/papers\/([^/]+)\/lock$/);
      if(pLock) return jsonRoute(res,()=>{
        const p=find(data.papers,pLock[1],'Đề');const c=getCampaign(p.campaignId);mustBeDraft(c);
        if(p.status!=='DRAFT') fail('Chỉ khóa đề đang soạn');
        validateSelected(c,p.matrix,p.selectedIds,true);p.status='LOCKED';p.lockedAt=new Date().toISOString();return p;
      });
      const add=path.match(/^\/api\/campaigns\/([^/]+)\/(students|proctors|operator|rooms\/auto)$/);
      if(add) return jsonRoute(res,()=>{
        const c=getCampaign(add[1]);mustBeDraft(c);const action=add[2];
        if(action==='students') {
          if(!Array.isArray(body.students)||body.students.length>1000) fail('Danh sách sinh viên không hợp lệ');
          if(c.rooms.length) fail('Đã phân phòng; không được thay danh sách sinh viên');
          const codes=new Set(), issuedPins=[];c.students=body.students.map(x=>{
            const code=required(x.code,'mã sinh viên').toUpperCase();if(codes.has(code)||c.proctors.some(p=>p.code===code)||c.operator?.code===code) fail('Trùng mã người dùng giữa các vai trò');codes.add(code);
            const pin=makePin();issuedPins.push(pin);return {code,name:required(x.name,'họ tên'),className:text(x.className),pinHash:pinHash(pin)};
          });return {count:c.students.length,students:c.students.map((s,i)=>({code:s.code,name:s.name,pin:issuedPins[i]}))};
        }
        if(action==='proctors') {
          if(!Array.isArray(body.proctors)||body.proctors.length>100) fail('Danh sách giám thị không hợp lệ');
          if(c.rooms.length) fail('Đã phân phòng; không được thay giám thị');
          const codes=new Set(), issuedPins=[];c.proctors=body.proctors.map(x=>{
            const code=required(x.code,'mã giám thị').toUpperCase();if(codes.has(code)||c.students.some(s=>s.code===code)||c.operator?.code===code) fail('Trùng mã người dùng giữa các vai trò');codes.add(code);
            const pin=makePin();issuedPins.push(pin);return {code,name:required(x.name,'họ tên'),pinHash:pinHash(pin)};
          });return {count:c.proctors.length,proctors:c.proctors.map((p,i)=>({code:p.code,name:p.name,pin:issuedPins[i]}))};
        }
        if(action==='operator') {
          const code=required(body.code,'mã cán bộ').toUpperCase();if(c.students.some(s=>s.code===code)||c.proctors.some(p=>p.code===code)) fail('Mã cán bộ trùng với sinh viên/giám thị');
          const pin=makePin();c.operator={code,name:required(body.name,'họ tên cán bộ'),pinHash:pinHash(pin)};
          return {code:c.operator.code,pin};
        }
        if(c.rooms.length) fail('Đã phân phòng; không được tạo lại');
        const count=Number(body.count),proctorsPerRoom=Number(body.proctorsPerRoom||2);
        if(!Number.isInteger(count)||count<1||count>50||!Number.isInteger(proctorsPerRoom)||proctorsPerRoom<1||proctorsPerRoom>3) fail('Số phòng/giám thị không hợp lệ');
        if(!c.students.length||c.proctors.length<count*proctorsPerRoom) fail('Thiếu sinh viên hoặc giám thị cho các phòng');
        const names=Array.isArray(body.physicalCodes)?body.physicalCodes:[];
        for(let i=0;i<count;i++) {
          const begin=Math.floor(i*c.students.length/count),end=Math.floor((i+1)*c.students.length/count);
          c.rooms.push({id:createId(),code:`P${i+1}`,physicalCode:text(names[i]||`LAB${i+1}`),students:c.students.slice(begin,end).map(s=>s.code),proctorCodes:c.proctors.slice(i*proctorsPerRoom,(i+1)*proctorsPerRoom).map(p=>p.code),exports:[]});
        }
        return {rooms:c.rooms};
      });
      const exp=path.match(/^\/api\/export\/([^/]+)\/([^/]+)$/);
      if(exp) return jsonRoute(res,()=>{
        const c=getCampaign(exp[1]),room=c.rooms.find(r=>r.id===exp[2])||fail('Phòng thi không tồn tại');
        if(room.exports?.length) fail('Phòng đã xuất gói; không phát hành lần hai');
        const {bundleId,envelope}=roomBundle(c,room);
        room.exports.push({bundleId,at:new Date().toISOString(),importedAt:null});c.exportedAt ||= new Date().toISOString();
        data.audits.push({at:new Date().toISOString(),action:'PACKAGE_EXPORTED',bundleId,roomId:room.id});
        return {bundleId,campaignCode:c.code,roomCode:room.code,envelope};
      });
      const importResult=path==='/api/results/import';
      if(importResult) return jsonRoute(res,()=>{
        const p=unseal('exam-result',body), {c,room,matching,results}=validateResult(p);
        if(data.imports.some(x=>x.exportId===p.exportId)) fail('Gói kết quả đã được nhập trước đó');
        if(matching.importedAt) fail('Phòng này đã nhập kết quả của gói thi khác');
        const checksum=digestEnvelope(body);
        const record={id:createId(),exportId:p.exportId,bundleId:p.bundleId,campaignId:c.id,roomId:room.id,
          campaignSnapshot:{id:c.id,code:c.code,name:c.name},roomSnapshot:{id:room.id,code:room.code,physicalCode:room.physicalCode},
          paperSnapshot:{id:getPaper(c).id,title:getPaper(c).title,questions:getPaper(c).selectedIds.map(id=>({ ...find(data.questions,id,'Câu hỏi') }))},
          receivedAt:new Date().toISOString(),results,incidents:p.incidents||[],audit:p.audit||[]};
        data.imports.push(record);matching.importedAt=record.receivedAt;
        data.audits.push({at:record.receivedAt,action:'RESULT_IMPORTED',bundleId:p.bundleId,exportId:p.exportId});
        return {summary:{exportId:p.exportId,room:room.code,received:results.length,correctCountAvailable:true,score:'NOT_CONVERTED'},receipt:seal('exam-receipt',{version:1,exportId:p.exportId,bundleId:p.bundleId,campaignId:c.id,roomId:room.id,receivedAt:record.receivedAt,checksum})};
      });
      fail('API không tồn tại',404);
    }
    if(req.method==='PATCH') {
      const body=await readJson(req);
      const questionEdit=path.match(/^\/api\/questions\/([^/]+)$/);
      if(questionEdit) return jsonRoute(res,()=>{
        const q=find(data.questions,questionEdit[1],'Câu hỏi');
        if(questionIsReferenced(q.id)) fail('Câu hỏi đã nằm trong đề; không sửa để bảo toàn đáp án');
        Object.assign(q,normalizeQuestion({...q,...body}));return q;
      });
      const campaignEdit=path.match(/^\/api\/campaigns\/([^/]+)$/);
      if(campaignEdit) return jsonRoute(res,()=>{
        const c=getCampaign(campaignEdit[1]);mustBeDraft(c);
        if(body.name!==undefined)c.name=required(body.name,'tên kỳ thi');
        if(body.instructorName!==undefined)c.instructorName=text(body.instructorName);
        if(body.plannedStart!==undefined)c.plannedStart=body.plannedStart||null;
        if(body.durationMinutes!==undefined){const minutes=Number(body.durationMinutes);if(!Number.isInteger(minutes)||minutes<1||minutes>240)fail('Thời lượng 1–240 phút');c.durationMinutes=minutes;}
        return c;
      });
      const edit=path.match(/^\/api\/papers\/([^/]+)$/); if(!edit) fail('API không tồn tại',404);
      return jsonRoute(res,()=>{
        const p=find(data.papers,edit[1],'Đề');const c=getCampaign(p.campaignId);mustBeDraft(c);
        if(p.status!=='DRAFT') fail('Đề đã khóa không thể chỉnh sửa');
        const matrix=validateMatrix(c,body.matrix||p.matrix),selectedIds=body.selectedIds||p.selectedIds;
        validateSelected(c,matrix,selectedIds,false);p.matrix=matrix;p.selectedIds=selectedIds;p.title=text(body.title||p.title);return p;
      });
    }
    if(req.method==='DELETE') {
      const questionDelete=path.match(/^\/api\/questions\/([^/]+)$/);
      if(questionDelete) return jsonRoute(res,()=>{
        const q=find(data.questions,questionDelete[1],'Câu hỏi');
        if(questionIsReferenced(q.id))fail('Câu hỏi đang được sử dụng trong đề');
        data.questions=data.questions.filter(x=>x.id!==q.id);return {deleted:true};
      });
    }
    if(req.method==='GET') {
      const roster=path.match(/^\/api\/campaigns\/([^/]+)\/roster$/);
      if(roster) {
        const c=getCampaign(roster[1]);
        const rows=c.rooms.flatMap(room=>room.students.map(code=>{
          const student=c.students.find(s=>s.code===code);
          if(!student)fail('Danh sách phòng có mã sinh viên không tồn tại');
          return {campaignCode:c.code,roomCode:room.code,physicalCode:room.physicalCode,
            studentCode:student.code,studentName:student.name,className:student.className,
            proctors:room.proctorCodes.join(' / ')};
        }));
        return respond(res,200,{columns:['Mã kỳ thi','Phòng logic','Phòng máy','Mã sinh viên','Họ tên','Lớp','Giám thị'],rows});
      }
      const report=path.match(/^\/api\/reports\/([^/]+)$/);
      if(report) {
        const c=data.campaigns.find(x=>x.id===report[1]);
        const imported=data.imports.filter(i=>i.campaignId===report[1]);
        if(!c&&!imported.length)fail('Không tìm thấy kỳ thi',404);
        const rooms=c?.rooms || [...new Map(imported.map(i=>[i.roomId,i.roomSnapshot])).values()];
        return respond(res,200,{campaign:c?{id:c.id,code:c.code,name:c.name}:imported[0].campaignSnapshot,rooms:rooms.map(room=>({code:room.code,physicalCode:room.physicalCode,imported:imported.some(i=>i.roomId===room.id),results:imported.filter(i=>i.roomId===room.id).flatMap(i=>i.results),incidents:imported.filter(i=>i.roomId===room.id).flatMap(i=>i.incidents||[]).map(({id,at,category,message,studentCode,reportedBy,attachment})=>({id,at,category,message,studentCode,reportedBy,attachment:attachment?{name:attachment.name,mime:attachment.mime}:null}))})),note:'Lưu kết quả đúng/sai; chưa tự quy đổi điểm.'});
      }
      const evidence=path.match(/^\/api\/incidents\/([^/]+)\/attachment$/);
      if(evidence) {
        const incident=data.imports.flatMap(i=>i.incidents||[]).find(x=>x.id===evidence[1]);
        if(!incident?.attachment) fail('Không tìm thấy minh chứng',404);
        return respond(res,200,incident.attachment);
      }
    }
    fail('API không tồn tại',404);
  }
  const asset = path === '/' ? 'index.html' : path.slice(1);
  if(!['index.html','app.js','styles.css','icons.svg','favicon.svg'].includes(asset)) return respond(res,404,{error:'Not found'});
  const content=readFileSync(join(here,'public',asset));
  res.writeHead(200,{'Content-Type':asset.endsWith('.js')?'text/javascript; charset=utf-8':asset.endsWith('.css')?'text/css; charset=utf-8':asset.endsWith('.svg')?'image/svg+xml':'text/html; charset=utf-8','Cache-Control':'no-store','Content-Security-Policy':"default-src 'self'; script-src 'self'; style-src 'self'; connect-src 'self'; img-src 'self' data: blob:; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; frame-src 'self' blob:",'X-Content-Type-Options':'nosniff'});res.end(content);
}
const server=http.createServer((req,res)=>{Promise.resolve(handle(req,res)).catch(e=>{const status=Number(e.status)||400;respond(res,status>=400&&status<600?status:500,{error:status===500?'Lỗi nội bộ':e.message});if(status===500) console.error(e);});});
server.listen(port,host,()=>console.log(`Khảo thí: http://${host}:${port} (storage ${storage})`));
