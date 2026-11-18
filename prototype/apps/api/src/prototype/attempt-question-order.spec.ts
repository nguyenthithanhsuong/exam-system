import { orderQuestionsForAttempt, shuffleForAttempt, type StudentQuestionType } from './attempt-question-order';

function make(type: StudentQuestionType, number: number) {
  return {
    id: `${type}-${number}`,
    original_sort_no: number,
    question_version_id_relation: { question_id_relation: { type } },
  };
}

const mixed = [
  make('ESSAY', 1), make('MCQ_MULTI', 2), make('MCQ_SINGLE', 3),
  make('ESSAY', 4), make('MCQ_SINGLE', 5), make('MCQ_MULTI', 6),
  make('MCQ_SINGLE', 7), make('ESSAY', 8), make('MCQ_MULTI', 9),
];
const types = (questions: typeof mixed) => questions.map(q => q.question_version_id_relation.question_id_relation.type);

describe('Thứ tự câu riêng theo sinh viên', () => {
  it('luôn Single trước, Multiple ở giữa, Tự luận ở cuối', () => {
    for (let i = 0; i < 100; i++) {
      const result = orderQuestionsForAttempt(mixed, true, `student-${i}`);
      expect(types(result)).toEqual([
        'MCQ_SINGLE', 'MCQ_SINGLE', 'MCQ_SINGLE',
        'MCQ_MULTI', 'MCQ_MULTI', 'MCQ_MULTI',
        'ESSAY', 'ESSAY', 'ESSAY',
      ]);
      expect(result).toHaveLength(mixed.length);
      expect(result.map(q => q.id).sort()).toEqual(mixed.map(q => q.id).sort());
    }
  });

  it('cùng seed cho thứ tự ổn định khi tiếp tục bài', () => {
    const first = orderQuestionsForAttempt(mixed, true, 'attempt-fixed-seed').map(q => q.id);
    const second = orderQuestionsForAttempt([...mixed].reverse(), true, 'attempt-fixed-seed').map(q => q.id);
    expect(second).toEqual(first);
  });

  it('khác seed tạo nhiều thứ tự khác nhau trong từng nhóm', () => {
    const ids = Array.from({ length: 100 }, (_, i) =>
      orderQuestionsForAttempt(mixed, true, `random-attempt-${i}`).map(q => q.id));
    for (const offset of [0, 3, 6]) {
      expect(new Set(ids.map(row => row.slice(offset, offset + 3).join(','))).size).toBeGreaterThan(1);
    }
  });

  it('tắt hoán vị vẫn xếp theo 3 nhóm và giữ thứ tự gốc trong nhóm', () => {
    const result = orderQuestionsForAttempt(mixed, false, 'irrelevant-seed');
    expect(result.map(q => q.original_sort_no)).toEqual([3, 5, 7, 2, 6, 9, 1, 4, 8]);
  });

  it('không thay đổi mảng đầu vào và không tạo câu hỏi mới', () => {
    const snapshot = JSON.stringify(mixed);
    const sorted = orderQuestionsForAttempt(mixed, true, 'some-seed');
    expect(JSON.stringify(mixed)).toBe(snapshot);
    expect(sorted).toHaveLength(mixed.length);
    expect(new Set(sorted.map(q => q.id)).size).toBe(mixed.length);
  });

  it('không âm thầm bỏ qua loại câu hỏi không được nhận diện', () => {
    const invalid = [make('MCQ_SINGLE', 1), make('UNSUPPORTED' as StudentQuestionType, 2)];
    expect(() => orderQuestionsForAttempt(invalid, true, 'seed')).toThrow(/Unsupported question type/);
  });

  it('thứ tự phương án trả lời cũng cố định theo seed và có thể đảo', () => {
    const answers = ['A', 'B', 'C', 'D'];
    expect(shuffleForAttempt(answers, 'same-seed')).toEqual(shuffleForAttempt(answers, 'same-seed'));
    expect(new Set(Array.from({ length: 30 }, (_, i) => shuffleForAttempt(answers, `seed-${i}`).join(','))).size).toBeGreaterThan(1);
    expect(answers).toEqual(['A', 'B', 'C', 'D']);
  });
});
