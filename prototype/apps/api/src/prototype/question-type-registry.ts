/** Central declaration of supported question variants. Database enum, grading and UI still require a coordinated migration to add a type. */
export const QUESTION_TYPE_IDS = ['MCQ_SINGLE', 'MCQ_MULTI', 'ESSAY'] as const;
export type SupportedQuestionType = typeof QUESTION_TYPE_IDS[number];
export const QUESTION_TYPE_DEFINITIONS: Record<SupportedQuestionType, {
  label: string; section: 'MCQ'|'ESSAY'; requiresOptions: boolean; minCorrect: number; maxCorrect: number|null;
}> = {
  MCQ_SINGLE: { label:'Trắc nghiệm một đáp án', section:'MCQ', requiresOptions:true, minCorrect:1, maxCorrect:1 },
  MCQ_MULTI: { label:'Trắc nghiệm nhiều đáp án', section:'MCQ', requiresOptions:true, minCorrect:1, maxCorrect:null },
  ESSAY: { label:'Tự luận', section:'ESSAY', requiresOptions:false, minCorrect:0, maxCorrect:0 },
};
export function isSupportedQuestionType(type: unknown): type is SupportedQuestionType {
  return typeof type==='string' && Object.prototype.hasOwnProperty.call(QUESTION_TYPE_DEFINITIONS,type);
}
