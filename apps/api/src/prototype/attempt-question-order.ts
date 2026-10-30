import { createHash } from 'node:crypto';

export type StudentQuestionType = 'MCQ_SINGLE' | 'MCQ_MULTI' | 'ESSAY';

export type PaperQuestionForOrdering = {
  original_sort_no: number;
  question_version_id_relation: {
    question_id_relation: { type: StudentQuestionType };
  };
};

/**
 * Deterministic Fisher-Yates shuffle using unbiased SHA-256-derived draws.
 * The random seed is created once per attempt with crypto.randomUUID().
 * Replaying the same seed yields the same permutation (including on reload).
 */
export function shuffleForAttempt<T>(items: readonly T[], seed: string): T[] {
  const shuffled = [...items];
  let counter = 0;
  for (let i = shuffled.length - 1; i > 0; i--) {
    const choices = i + 1;
    const sampleLimit = Math.floor(0x1_0000_0000 / choices) * choices;
    let sample: number;
    do {
      sample = createHash('sha256')
        .update(seed)
        .update(':')
        .update(String(counter++))
        .digest()
        .readUInt32BE(0);
    } while (sample >= sampleLimit);
    const j = sample % choices;
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * Always show MCQ_SINGLE first, MCQ_MULTI next, ESSAY last.
 * When shuffling is enabled, ONLY shuffle inside each group.
 * Otherwise, preserve the original paper order within each group.
 */
export function orderQuestionsForAttempt<T extends PaperQuestionForOrdering>(
  questions: readonly T[],
  shouldShuffle: boolean,
  attemptSeed: string,
): T[] {
  const groupOrder: StudentQuestionType[] = ['MCQ_SINGLE', 'MCQ_MULTI', 'ESSAY'];
  const ordered = [...questions].sort((a, b) => a.original_sort_no - b.original_sort_no);
  if (ordered.some((q) => !groupOrder.includes(q.question_version_id_relation.question_id_relation.type))) {
    throw new Error('Unsupported question type in locked paper; refuse to omit questions from an attempt');
  }
  return groupOrder.flatMap((type) => {
    const group = ordered.filter((q) => q.question_version_id_relation.question_id_relation.type === type);
    return shouldShuffle ? shuffleForAttempt(group, `${attemptSeed}:type:${type}`) : group;
  });
}
