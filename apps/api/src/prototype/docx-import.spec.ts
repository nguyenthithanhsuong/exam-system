import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parseQuestionDocx } from './docx-import';

describe('parseQuestionDocx sample', () => {
  it('reads the repository example into question items', async () => {
    const file = readFileSync(resolve(process.cwd(), '../../examples/mau-import-gach-chan.docx'));
    const preview = await parseQuestionDocx(file.toString('base64'));

    expect(preview.items.length).toBeGreaterThan(0);
    expect(preview.errors).toEqual([]);
    expect(preview.items.every(item => item.content && item.options.length >= 2)).toBe(true);
  });
});