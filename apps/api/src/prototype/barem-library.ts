/** Reusable Barem contracts. A template contains percentages only, never a question count. */
import { QUESTION_TYPE_IDS } from './question-type-registry.js';
export const BAREM_TYPES = QUESTION_TYPE_IDS;
export const BAREM_LEVELS = [1, 2, 3, 4, 5] as const;
export type BaremType = typeof BAREM_TYPES[number];
export type BaremPercentages = Record<string, number>;

export function validateBaremPercentages(input: unknown, keys: readonly (string | number)[], label: string): BaremPercentages {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw Error(`${label}: phải nhập đủ các tỷ lệ %`);
  const values = input as Record<string, unknown>;
  if (Object.keys(values).length !== keys.length || keys.some(key => !Object.prototype.hasOwnProperty.call(values, String(key))))
    throw Error(`${label}: phải khai báo đúng ${keys.length} nhóm, kể cả nhóm 0%`);
  const result: BaremPercentages = {};
  for (const key of keys) {
    const value = values[String(key)];
    if (typeof value !== 'number' || !Number.isFinite(value) || value < 0 || value > 100)
      throw Error(`${label}: tỷ lệ của ${key} phải từ 0 đến 100%`);
    result[String(key)] = value;
  }
  const sum = Object.values(result).reduce((a, b) => a + b, 0);
  if (Math.abs(sum - 100) > 0.000001) throw Error(`${label}: tổng tỷ lệ phải bằng 100% (hiện ${sum}%)`);
  return result;
}

/** Largest-remainder apportionment; ties follow the supplied key order. */
export function apportionBarem(percentages: BaremPercentages, keys: readonly (string | number)[], total: number): Record<string, number> {
  if (!Number.isInteger(total) || total < 1 || total > 200) throw Error('Số câu từng môn phải là số nguyên 1–200');
  const normalized = validateBaremPercentages(percentages, keys, 'Barem');
  const raw = keys.map(key => normalized[String(key)] * total / 100);
  const counts = raw.map(Math.floor);
  const missing = total - counts.reduce((a, b) => a + b, 0);
  const order = keys.map((_, i) => i).sort((a, b) => (raw[b] - counts[b]) - (raw[a] - counts[a]) || a - b);
  for (let i = 0; i < missing; i++) counts[order[i]]++;
  return Object.fromEntries(keys.map((key, i) => [String(key), counts[i]]));
}

export function validateBaremDraft(body: unknown) {
  const b = body && typeof body === 'object' && !Array.isArray(body) ? body as Record<string, unknown> : {};
  const name = typeof b.name === 'string' ? b.name.trim() : '';
  if (!name || name.length > 160) throw Error('Tên Barem phải có từ 1 đến 160 ký tự');
  return {
    name,
    difficultyPercentages: validateBaremPercentages(b.difficultyPercentages, BAREM_LEVELS, 'Độ khó 1–5'),
    typePercentages: validateBaremPercentages(b.typePercentages, BAREM_TYPES, 'Loại câu'),
  };
}
