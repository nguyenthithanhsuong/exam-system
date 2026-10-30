import JSZip from 'jszip';
import { parseStudentXlsx } from './student-sheet';

const NS = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main';

async function makeWorkbook(prefixed: boolean): Promise<string> {
  const ns = prefixed ? `xmlns:x="${NS}"` : `xmlns="${NS}"`;
  const tag = (name: string) => prefixed ? `x:${name}` : name;
  const cell = (ref: string, value: string) => `<${tag('c')} r="${ref}" t="str"><${tag('v')}>${value}</${tag('v')}></${tag('c')}>`;
  const row = (num: number, cells: string[]) => `<${tag('row')} r="${num}">${cells.join('')}</${tag('row')}>`;
  const xml = `<?xml version="1.0" encoding="utf-8"?>` +
    `<${tag('worksheet')} ${ns}><${tag('sheetData')}>` +
    row(1, [cell('A1', 'Kỳ thi: Kiểm tra thử')]) +
    row(2, []) +
    row(3, [cell('A3', 'STT'), cell('B3', 'MSSV'), cell('C3', 'Họ và Tên'), cell('D3', 'Lớp'), cell('E3', 'Email'), cell('F3', 'SDT')]) +
    row(4, [cell('A4', '1'), cell('B4', 'SV001'), cell('C4', 'Nguyễn Văn A'), cell('D4', 'SE01'), cell('E4', 'sv001@example.test'), cell('F4', '0000000001')]) +
    `</${tag('sheetData')}></${tag('worksheet')}>`;
  const zip = new JSZip();
  zip.file('xl/worksheets/sheet1.xml', xml);
  return (await zip.generateAsync({ type: 'nodebuffer' })).toString('base64');
}

describe('parseStudentXlsx - XLSX namespace', () => {
  it.each([true, false])('đọc dòng dữ liệu với namespace prefix=%s', async prefixed => {
    const sheet = await parseStudentXlsx(await makeWorkbook(prefixed));
    expect(sheet.examName).toBe('Kiểm tra thử');
    expect(sheet.rows).toHaveLength(1);
    expect(sheet.rows[0]).toEqual({
      row: 4,
      studentCode: 'SV001',
      name: 'Nguyễn Văn A',
      email: 'sv001@example.test',
      className: 'SE01',
      phone: '0000000001',
    });
  });
});
