import JSZip from 'jszip';
import { parseQuestionDocx } from './docx-import';

const w = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main';
const m = 'http://schemas.openxmlformats.org/officeDocument/2006/math';
const run = (text: string, underline = false) => `<w:r>${underline ? '<w:rPr><w:u w:val="single"/></w:rPr>' : ''}<w:t xml:space="preserve">${text}</w:t></w:r>`;
const para = (...parts: string[]) => `<w:p>${parts.join('')}</w:p>`;
async function docx(...p: string[]) {
  const zip = new JSZip();
  zip.file('word/document.xml', `<w:document xmlns:w="${w}" xmlns:m="${m}"><w:body>${p.join('')}</w:body></w:document>`);
  return (await zip.generateAsync({type:'nodebuffer'})).toString('base64');
}

describe('Word Equation (OMML) preview', () => {
  it('reads native Word fraction in the question and recognizes an underlined option', async () => {
    const formula = '<m:oMath><m:f><m:num><m:r><m:t>1</m:t></m:r></m:num><m:den><m:r><m:t>2</m:t></m:r></m:den></m:f></m:oMath>';
    const input = await docx(
      para(run('Câu 1. Giá trị của '),formula,run(' bằng bao nhiêu? <Độ khó: 2> <Điểm: 1>')),
      para(run('A. '),run('0,5',true)),para(run('B. '),run('2')),
    );
    const p = await parseQuestionDocx(input);
    expect(p.errors).toEqual([]);
    expect(p.items[0].content).toContain('\\frac{1}{2}');
    expect(p.items[0].type).toBe('MCQ_SINGLE');
    expect(p.items[0].options[0].correct).toBe(true);
  });
  it('preserves an essay square root on its own paragraph', async () => {
    const formula = '<m:oMath><m:rad><m:e><m:r><m:t>x+2</m:t></m:r></m:e></m:rad></m:oMath>';
    const p = await parseQuestionDocx(await docx(para(run('Câu 1. Tính biểu thức <Độ khó: 3> <Điểm: 2>')),para(formula)));
    expect(p.errors).toEqual([]);
    expect(p.items[0].type).toBe('ESSAY');
    expect(p.items[0].content).toContain('\\sqrt{x+2}');
  });
  it('blocks unsupported drawings rather than silently removing the formula', async () => {
    const p = await parseQuestionDocx(await docx(para(run('Câu 1. Phương trình <Độ khó: 1> <Điểm: 1>'),'<w:drawing/>')));
    expect(p.errors).toHaveLength(1);
  });
});
