import { BAREM_LEVELS, BAREM_TYPES, validateBaremDraft, validateBaremPercentages, apportionBarem } from './barem-library';

describe('Thư viện Barem độc lập', () => {
  const difficulty = { '1': 20, '2': 20, '3': 20, '4': 20, '5': 20 };
  const types = { MCQ_SINGLE: 70, MCQ_MULTI: 20, ESSAY: 10 };
  it('không gắn số câu, môn hoặc đợt vào cấu trúc tỷ lệ', () => {
    const rule = validateBaremDraft({ name: 'Cơ bản', difficultyPercentages: difficulty, typePercentages: types });
    expect(Object.keys(rule).sort()).toEqual(['difficultyPercentages', 'name', 'typePercentages']);
  });
  it('chặn tỷ lệ thiếu, âm, NaN hoặc không đủ 100%', () => {
    expect(() => validateBaremPercentages({ ...difficulty, '1': -10 }, BAREM_LEVELS, 'Độ khó')).toThrow();
    expect(() => validateBaremPercentages({ ...difficulty, '1': NaN }, BAREM_LEVELS, 'Độ khó')).toThrow();
    expect(() => validateBaremPercentages({ ...difficulty, '1': 10 }, BAREM_LEVELS, 'Độ khó')).toThrow();
    expect(() => validateBaremPercentages({ MCQ_SINGLE: 100 }, BAREM_TYPES, 'Loại câu')).toThrow();
    expect(() => validateBaremPercentages({ ...types, OTHER: 0 }, BAREM_TYPES, 'Loại câu')).toThrow();
  });
  it('quy đổi phần trăm theo tổng câu của từng môn, dùng phần dư lớn nhất', () => {
    expect(apportionBarem(difficulty, BAREM_LEVELS, 7)).toEqual({ '1': 2, '2': 2, '3': 1, '4': 1, '5': 1 });
    expect(apportionBarem(types, BAREM_TYPES, 3)).toEqual({ MCQ_SINGLE: 2, MCQ_MULTI: 1, ESSAY: 0 });
    expect(apportionBarem(types, BAREM_TYPES, 30)).toEqual({ MCQ_SINGLE: 21, MCQ_MULTI: 6, ESSAY: 3 });
  });
  it('một Barem có thể tính cho N khác nhau mà không biến đổi dữ liệu gốc', () => {
    const first = apportionBarem(difficulty, BAREM_LEVELS, 10);
    const second = apportionBarem(difficulty, BAREM_LEVELS, 50);
    expect(Object.values(first).reduce((a,b) => a+b, 0)).toBe(10);
    expect(Object.values(second).reduce((a,b) => a+b, 0)).toBe(50);
    expect(difficulty['1']).toBe(20);
  });
  it('từ chối số câu bằng 0, âm, thập phân hoặc vượt 200', () => {
    for (const n of [0, -1, 1.5, 201, NaN]) expect(() => apportionBarem(types, BAREM_TYPES, n)).toThrow();
  });
});
