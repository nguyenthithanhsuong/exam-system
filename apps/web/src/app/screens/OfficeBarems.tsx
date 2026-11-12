"use client";
import { useState } from 'react';
import type { ScreenModel } from '../ExamApp';
import type { D } from '../ExamUI';
import { Heading, I, B, C } from '../ExamUI';

type Percentages = Record<string, number>;
const levels = ['1', '2', '3', '4', '5'];
const types = [
  { id: 'MCQ_SINGLE', label: 'Single — một đáp án' },
  { id: 'MCQ_MULTI', label: 'Multiple — nhiều đáp án' },
  { id: 'ESSAY', label: 'Tự luận' },
];
const initialLevel: Percentages = { '1': 20, '2': 20, '3': 20, '4': 20, '5': 20 };
const initialType: Percentages = { MCQ_SINGLE: 70, MCQ_MULTI: 20, ESSAY: 10 };
const total = (obj: Percentages, keys: string[]) => keys.reduce((sum, id) => sum + Number(obj[id] ?? 0), 0);
const valid = (obj: Percentages, keys: string[]) => keys.every(id => Number.isFinite(obj[id]) && obj[id] >= 0 && obj[id] <= 100)
  && Math.abs(total(obj, keys) - 100) < 0.000001;
const num = (n: number) => n.toLocaleString('vi-VN', { maximumFractionDigits: 2 });

export function OfficeBarems({ model }: { model: ScreenModel }) {
  const { api, data, busy, run, refresh, setInfo } = model;
  const [editingId, setEditingId] = useState('');
  const [name, setName] = useState('');
  const [difficulty, setDifficulty] = useState<Percentages>({ ...initialLevel });
  const [questionType, setQuestionType] = useState<Percentages>({ ...initialType });
  const barems: D[] = data.barems || [];
  const reset = () => { setEditingId(''); setName(''); setDifficulty({ ...initialLevel }); setQuestionType({ ...initialType }); };
  const edit = (row: D) => {
    setEditingId(row.id); setName(row.name);
    setDifficulty({ ...row.difficulty_percentages }); setQuestionType({ ...row.type_percentages });
  };
  const save = () => void run(async () => {
    const payload = { name: name.trim(), difficultyPercentages: difficulty, typePercentages: questionType };
    await api(editingId ? `/barems/${editingId}` : '/barems', editingId ? 'PATCH' : 'POST', payload);
    setInfo(editingId ? 'Đã lưu Barem nháp.' : 'Đã tạo Barem nháp. Kiểm tra trước khi ban hành.');
    reset(); await refresh();
  });
  const publish = (row: D) => {
    if (!window.confirm(`Ban hành Barem “${row.name}”? Sau khi ban hành sẽ không thể sửa hoặc xóa, nhưng có thể dùng lại ở nhiều đợt thi.`)) return;
    void run(async () => { await api(`/barems/${row.id}/publish`, 'POST'); await refresh(); setInfo(`Đã ban hành Barem “${row.name}”.`); });
  };
  const remove = (row: D) => {
    if (!window.confirm(`Xóa Barem chưa ban hành “${row.name}”?`)) return;
    void run(async () => { await api(`/barems/${row.id}`, 'DELETE'); if (editingId === row.id) reset(); await refresh(); setInfo('Đã xóa Barem nháp.'); });
  };
  const difficultyValid = valid(difficulty, levels);
  const typeValid = valid(questionType, types.map(t => t.id));
  return <>
    <Heading title="Thư viện cấu trúc ra đề (Barem)" />
    <div className="grid gap-5 xl:grid-cols-[minmax(320px,470px)_minmax(0,1fr)] items-start">
      <section className={`${C} space-y-4`}>
        <h3 className="font-semibold text-lg">{editingId ? 'Sửa Barem chưa ban hành' : 'Tạo Barem mới'}</h3>
        <label className="block space-y-1 text-sm font-semibold">Tên cấu trúc
          <input className={I} value={name} maxLength={160} onChange={e => setName(e.target.value)} placeholder="Ví dụ: Kiểm tra tổng hợp — chuẩn 2026" />
        </label>
        <div className="space-y-2">
          <h4 className="font-semibold text-sm">Tỷ lệ theo độ khó (mức 1–5)</h4>
          <div className="grid gap-2 sm:grid-cols-2">
            {levels.map(level => <label key={level} className="flex items-center gap-2 text-sm">
              <span className="w-20 shrink-0">Mức {level}</span>
              <input type="number" step="0.1" min="0" max="100" className={I} value={Number.isFinite(difficulty[level]) ? difficulty[level] : ''}
                aria-label={`Độ khó mức ${level} (%)`} onChange={e => setDifficulty(prev => ({ ...prev, [level]: e.target.value === '' ? NaN : Number(e.target.value) }))} />%
            </label>)}
          </div>
          <p role="status" className={`text-xs ${difficultyValid ? 'text-emerald-700' : 'text-rose-700'}`}>Tổng: {num(total(difficulty, levels))}% — phải bằng 100%.</p>
        </div>
        <div className="space-y-2 border-t pt-4">
          <h4 className="font-semibold text-sm">Tỷ lệ theo loại câu hỏi</h4>
          {types.map(({ id, label }) => <label key={id} className="grid grid-cols-[minmax(0,1fr)_100px_auto] gap-2 items-center text-sm">
            <span>{label}</span>
            <input type="number" step="0.1" min="0" max="100" className={I} value={Number.isFinite(questionType[id]) ? questionType[id] : ''}
              aria-label={`${label} (%)`} onChange={e => setQuestionType(prev => ({ ...prev, [id]: e.target.value === '' ? NaN : Number(e.target.value) }))} />%
          </label>)}
          <p role="status" className={`text-xs ${typeValid ? 'text-emerald-700' : 'text-rose-700'}`}>Tổng: {num(total(questionType, types.map(t => t.id)))}% — phải bằng 100%.</p>
        </div>
        <p className="text-xs text-slate-600">Barem không lưu tổng số câu, môn học, đợt thi hay điểm mỗi câu. Các tỷ lệ được quy đổi thành số câu bằng phương pháp phần dư lớn nhất tại bước soạn đề.</p>
        <div className="flex flex-wrap gap-2">
          <button type="button" className={B} disabled={busy || !name.trim() || !difficultyValid || !typeValid} onClick={save}>{editingId ? 'Lưu thay đổi' : 'Tạo bản nháp'}</button>
          {editingId && <button type="button" className="border rounded-xl px-4 py-2 text-sm" onClick={reset} disabled={busy}>Hủy sửa</button>}
        </div>
      </section>
      <section className={`${C} space-y-3`}>
        <div className="flex justify-between gap-3 items-center"><h3 className="font-semibold text-lg">Kho Barem</h3><span className="text-sm text-slate-500">{barems.length} cấu trúc</span></div>
        {!barems.length && <p className="text-sm text-slate-500">Chưa có Barem. Hãy tạo một cấu trúc phần trăm ở bên trái.</p>}
        {barems.map(row => <article key={row.id} className="space-y-2 border-t pt-3">
          <div className="flex flex-wrap justify-between items-start gap-2">
            <div><h4 className="font-semibold">{row.name}</h4><span className={`text-xs ${row.status === 'PUBLISHED' ? 'text-emerald-700' : 'text-amber-700'}`}>{row.status === 'PUBLISHED' ? 'Đã ban hành · dùng được khi soạn đề' : 'Chưa ban hành'}</span></div>
            {row.status === 'DRAFT' && <div className="flex flex-wrap gap-2 text-sm">
              <button className="text-blue-700 font-semibold" disabled={busy} onClick={() => edit(row)}>Sửa</button>
              <button className="text-emerald-700 font-semibold" disabled={busy} onClick={() => publish(row)}>Ban hành</button>
              <button className="text-rose-700 font-semibold" disabled={busy} onClick={() => remove(row)}>Xóa</button>
            </div>}
          </div>
          <p className="text-xs text-slate-600">Độ khó: {levels.map(k => `${k}: ${num(Number(row.difficulty_percentages?.[k] ?? 0))}%`).join(' · ')}</p>
          <p className="text-xs text-slate-600">Loại câu: {types.map(t => `${t.label}: ${num(Number(row.type_percentages?.[t.id] ?? 0))}%`).join(' · ')}</p>
        </article>)}
      </section>
    </div>
  </>;
}
