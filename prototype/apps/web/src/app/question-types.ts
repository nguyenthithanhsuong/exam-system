/** Presentation registry; extend alongside the API, answer renderer, marking rules and Prisma enum. */
export const questionTypes = [
  {id:'MCQ_SINGLE',label:'Trắc nghiệm một đáp án', section:'MCQ', usesOptions:true},
  {id:'MCQ_MULTI',label:'Trắc nghiệm nhiều đáp án', section:'MCQ', usesOptions:true},
  {id:'ESSAY',label:'Tự luận',section:'ESSAY',usesOptions:false},
] as const;
export type ExamQuestionType = typeof questionTypes[number]['id'];
export const questionTypeLabel = (id:string) => questionTypes.find(type=>type.id===id)?.label || id;
