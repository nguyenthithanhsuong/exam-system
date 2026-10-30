import { BadRequestException } from '@nestjs/common';
import JSZip from 'jszip';
import { DOMParser, type Element as XmlElement } from '@xmldom/xmldom';

// Read-only parser for the first worksheet. Rejects formulas, external links and unsupported formats.
export async function parseStudentXlsx(base64: string): Promise<{ examName: string; rows: { row: number; studentCode: string; name: string; email: string; className: string; phone: string }[] }> {
  if (!base64 || base64.length > 7_000_000) throw new BadRequestException('File .xlsx tối đa 5 MB');
  const bytes = Buffer.from(base64, 'base64');
  if (bytes.length > 5_000_000 || bytes.length < 100 || bytes.subarray(0, 2).toString() !== 'PK') throw new BadRequestException('File .xlsx không hợp lệ');
  let zip: JSZip;
  try { zip = await JSZip.loadAsync(bytes); } catch { throw new BadRequestException('Không đọc được cấu trúc XLSX'); }
  if (zip.file('xl/externalLinks/externalLink1.xml')) throw new BadRequestException('Không nhận file chứa external links');
  const xml = await zip.file('xl/worksheets/sheet1.xml')?.async('string');
  if (!xml) throw new BadRequestException('Không có sheet1 trong file Excel');
  const sharedXml = await zip.file('xl/sharedStrings.xml')?.async('string');
  const parser = new DOMParser();
  // XLSX permits either a default namespace or explicit prefixes such as <x:row>.
  // getElementsByTagName('row') does NOT match <x:row>.
  const spreadsheetNs = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main';
  const textOf = (node: XmlElement | null | undefined): string => node?.textContent?.trim() || '';
  const shared = sharedXml ? Array.from(parser.parseFromString(sharedXml,'text/xml').getElementsByTagNameNS(spreadsheetNs, 'si')).map(si => textOf(si)) : [];
  const doc = parser.parseFromString(xml,'text/xml');
  const rows = Array.from(doc.getElementsByTagNameNS(spreadsheetNs, 'row'));
  if (rows.length > 2005) throw new BadRequestException('File tối đa 2000 sinh viên');
  const parseCells = (r: XmlElement) => {
    const cols: Record<number,string> = {};
    for (const c of Array.from(r.getElementsByTagNameNS(spreadsheetNs, 'c'))) {
      const ref = c.getAttribute('r') || '';
      const letters = /^([A-Z]+)/.exec(ref)?.[1] || '';
      let col = 0; for (const ch of letters) col = col * 26 + ch.charCodeAt(0) - 64;
      const formula = c.getElementsByTagNameNS(spreadsheetNs, 'f');
      if (formula.length) throw new BadRequestException('File chứa công thức; vui lòng copy thành giá trị trước khi import');
      const raw = textOf(c.getElementsByTagNameNS(spreadsheetNs, 'v').item(0));
      const value = c.getAttribute('t') === 's' ? shared[Number(raw)] || '' : c.getAttribute('t') === 'inlineStr' ? textOf(c.getElementsByTagNameNS(spreadsheetNs, 'is').item(0)) : raw;
      if (col) cols[col] = value;
    }
    return cols;
  };
  if (!rows.length) throw new BadRequestException('Sheet không có dữ liệu');
  const normalize = (v: string) => v.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/đ/gi,'d').toLowerCase().replace(/[^a-z0-9]/g,'');
  const first = parseCells(rows[0]);
  const firstText = Object.values(first)[0]?.trim() || '';
  const examName = /^kỳ\s*thi\s*:/i.test(firstText) ? firstText.split(':').slice(1).join(':').trim() : '';
  if (!examName) throw new BadRequestException('Ô A1 phải có dạng: Kỳ thi: Tên đợt thi');
  const headerIndex = rows.slice(0, 10).findIndex(r => Object.values(parseCells(r)).some(x => ['mssv','masinhvien','studentcode','masv'].includes(normalize(x))));
  if (headerIndex < 0) throw new BadRequestException('Thiếu hàng tiêu đề STT - MSSV - Họ và Tên - Lớp - Email - SDT');
  const header = parseCells(rows[headerIndex]);
  const map = Object.entries(header).reduce<Record<string,number>>((out,[col,value]) => { out[normalize(value)] = Number(col); return out; },{});
  const findCol = (names: string[]) => names.map(x => map[x]).find(Boolean);
  const codeColumn = findCol(['mssv','masinhvien','studentcode','masv']);
  const nameColumn = findCol(['hovaten','hoten','fullname','name']);
  const classColumn = findCol(['lop','lophoc','class']);
  const emailColumn = findCol(['email','mail']);
  if (!codeColumn || !nameColumn || !classColumn || !emailColumn) throw new BadRequestException('Thiếu một trong các cột bắt buộc: MSSV, Họ và Tên, Lớp, Email');
  const pick = (cols: Record<number,string>, fields: string[]) => { const found=findCol(fields);return found ? (cols[found]||'').trim():''; };
  const results: { row: number; studentCode: string; name: string; email: string; className: string; phone: string }[]=[];
  for (let i=headerIndex+1; i<rows.length; i++) {
    const cols=parseCells(rows[i]);
    const studentCode=(cols[codeColumn]||'').trim().toUpperCase();
    const name=pick(cols,['hovaten','hoten','fullname','name']);
    const className=pick(cols,['lop','lophoc','class']);
    const email=pick(cols,['email','mail']).toLowerCase();
    const phone=pick(cols,['sdt','sodienthoai','phone','dienthoai']);
    if (!studentCode && !name && !email && !className) continue;
    if (!studentCode) throw new BadRequestException(`Dòng ${i+1}: thiếu MSSV`);
    results.push({ row: i+1, studentCode, name, email, className, phone });
  }
  if (!results.length) throw new BadRequestException('File không có sinh viên');
  if (results.length > 2000) throw new BadRequestException('File tối đa 2000 sinh viên');
  return { examName, rows: results };
}
