import JSZip from 'jszip';
import { parseQuestionDocx } from './docx-import';

function documentBase64(paragraphs: string[]): Promise<string> {
  const zip = new JSZip();
  const encode = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const body = paragraphs.map(line => `<w:p><w:r><w:t xml:space="preserve">${encode(line)}</w:t></w:r></w:p>`).join('');
  zip.file('word/document.xml', `<?xml version="1.0" encoding="UTF-8"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${body}</w:body></w:document>`);
  return zip.generateAsync({ type: 'base64' });
}

describe('DOCX essay format', () => {
  it('imports questions with difficulty/score metadata and no A/B/C choices as ESSAY', async () => {
    const base64 = await documentBase64([
      'Câu 1. Đây là câu tự luận <Độ khó: 1> <Điểm: 1>',
      '<br>',
      'Câu 2. Trình bày ngắn gọn lý thuyết. <Độ khó: 2> <Điểm: 2.5>',
    ]);
    const parsed = await parseQuestionDocx(base64);
    expect(parsed.errors).toEqual([]);
    expect(parsed.items).toHaveLength(2);
    expect(parsed.items[0]).toMatchObject({ number: 1, type: 'ESSAY', content: 'Đây là câu tự luận', difficulty: 1, score: 1, options: [] });
    expect(parsed.items[1]).toMatchObject({ number: 2, type: 'ESSAY', difficulty: 2, score: 2.5, options: [] });
  });
  it('rejects MCQ with a single choice rather than silently treating it as essay', async () => {
    const parsed = await parseQuestionDocx(await documentBase64(['Câu 1. Ví dụ <Độ khó: 1> <Điểm: 1>', 'A. Đáp án']));
    expect(parsed.items).toEqual([]);
    expect(parsed.errors[0].message).toMatch(/ít nhất hai/);
  });
});
