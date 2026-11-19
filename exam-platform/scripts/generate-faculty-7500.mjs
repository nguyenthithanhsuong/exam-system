#!/usr/bin/env node
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { demoSubjects, difficultyLevels, makeChapterQuestions, makeSubjectMatrices } from './faculty-7500-fixtures.mjs';
const root = resolve(fileURLToPath(new URL('../examples/faculty-7500/', import.meta.url)));
const questionDir = join(root, 'questions');
const matrixDir = join(root, 'matrices');
mkdirSync(questionDir, { recursive:true });
mkdirSync(matrixDir, { recursive:true });
const dump = (file, value) => writeFileSync(file, JSON.stringify(value, null, 2) + '\n', {encoding:'utf8'});
const manifest = {
  kind:'faculty-7500-demo', version:1, questionType:'MCQ_SINGLE', difficultyLevels,
  disclaimer:'DỮ LIỆU GIẢ LẬP phục vụ test import, filter, ma trận, hiệu năng; 6 mức khó chưa qua hiệu chuẩn. Không dùng làm đề thi chính thức.',
  subjects:[],
};
for (const subject of demoSubjects) {
  const item={code:subject.code, name:subject.name, outcomes:[], questionFiles:[], matricesFile:`matrices/${subject.code}.json`};
  for (const chapter of subject.chapters) {
    const [code,title]=chapter;
    const file=`questions/${subject.code}-${code}.json`;
    const questions=makeChapterQuestions(subject,chapter);
    if (questions.length!==300) throw Error(`${file}: cần 300 câu`);
    dump(join(root,file),{kind:'question-import',formatVersion:1,subjectCode:subject.code,outcomeCode:code,questions});
    item.outcomes.push({code,title});
    item.questionFiles.push(file);
  }
  const matrices=makeSubjectMatrices(subject);
  if (matrices.length!==10) throw Error(`${subject.code}: cần 10 ma trận`);
  dump(join(root,item.matricesFile),{kind:'faculty-matrices',formatVersion:1,subjectCode:subject.code,matrices});
  manifest.subjects.push(item);
}
dump(join(root,'manifest.json'),manifest);
const count=manifest.subjects.reduce((n,s)=>n+s.questionFiles.length*300,0);
const matrixCount=manifest.subjects.length*10;
console.log(`Generated ${manifest.subjects.length} subjects, 25 chapter JSON files, ${count} questions, ${matrixCount} matrices in ${root}`);
