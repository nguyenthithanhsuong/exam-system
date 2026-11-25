// Public Word exports for the existing roster/results API contracts.
// Explicitly select public columns: never serialize PINs, proctors or answers.
import { zipOffice } from './subject-xlsx.mjs';

const xml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
const escape = value => String(value ?? '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const paragraph = (value, bold = false, centered = false) => `<w:p><w:pPr>${centered ? '<w:jc w:val="center"/>' : ''}<w:spacing w:after="100"/></w:pPr><w:r>${bold ? '<w:rPr><w:b/></w:rPr>' : ''}<w:t xml:space="preserve">${escape(value)}</w:t></w:r></w:p>`;
const cell = (value, { bold = false, span = 1 } = {}) => `<w:tc><w:tcPr>${span > 1 ? `<w:gridSpan w:val="${span}"/>` : ''}<w:vAlign w:val="center"/></w:tcPr>${paragraph(value, bold)}</w:tc>`;
const row = cells => `<w:tr>${cells.join('')}</w:tr>`;
const table = (rows, columns) => `<w:tbl><w:tblPr><w:tblW w:w="0" w:type="auto"/><w:tblBorders>${['top', 'left', 'bottom', 'right', 'insideH', 'insideV'].map(edge => `<w:${edge} w:val="single" w:sz="4" w:color="999999"/>`).join('')}</w:tblBorders></w:tblPr><w:tblGrid>${Array.from({ length: columns }, () => '<w:gridCol w:w="1200"/>').join('')}</w:tblGrid>${rows.join('')}</w:tbl>`;

function schedule(group) {
  const start = new Date(group.plannedStart);
  if (!group.plannedStart || !Number.isFinite(start.getTime())) return 'Ngày thi / giờ thi: Chưa xác định';
  const end = new Date(start.getTime() + Number(group.durationMinutes || 0) * 60_000);
  const date = start.toLocaleDateString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' });
  const time = value => value.toLocaleTimeString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', hour: '2-digit', minute: '2-digit', hour12: false });
  return `Ngày thi: ${date} · Bắt đầu: ${time(start)} · Kết thúc: ${time(end)}`;
}

function publicName(person) {
  const names = String(person.name || '').trim().split(/\s+/).filter(Boolean);
  return [person.ho ?? names.slice(0, -1).join(' '), person.ten ?? names.at(-1) ?? ''];
}

function writePublicWord(campaign, groups, results) {
  const headers = ['STT', 'MSSV', 'Họ', 'Tên', 'Ngày sinh', 'Lớp', 'SĐT', 'Email'];
  if (results) headers.push('Trạng thái', 'Số câu đúng', 'Tổng câu');
  const title = results ? 'DANH SÁCH KẾT QUẢ THI' : 'DANH SÁCH DỰ THI';
  const parent = process.env.OFFICE_PARENT_ORG || 'Đại học Quốc gia Thành phố Hồ Chí Minh';
  const organization = process.env.OFFICE_ORG_NAME || 'Trường Đại học Khoa học Sức khỏe';
  const status = value => ({ SUBMITTED: 'Đã nộp', AUTO_SUBMITTED: 'Tự động nộp', ABSENT: 'Vắng thi' })[value] || value || '';
  const content = [paragraph(parent, true, true), paragraph(organization, true, true),
    paragraph('CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM', true, true),
    paragraph('Độc lập - Tự do - Hạnh phúc', true, true), paragraph(title, true, true)];
  for (const [index, group] of groups.entries()) {
    if (index) content.push('<w:p><w:r><w:br w:type="page"/></w:r></w:p>');
    const columns = headers.length;
    const leftSpan = Math.floor(columns / 2);
    content.push(table([
      row([cell(`Kỳ thi: ${campaign.name || campaign.code || ''}`, { bold: true, span: columns })]),
      row([cell(`Môn thi: ${group.subjectName || ''}`, { bold: true, span: columns })]),
      row([cell(`Phòng thi: ${group.roomCode || ''} · ${group.physicalCode || ''}`, { span: leftSpan }), cell(schedule(group), { span: columns - leftSpan })]),
      `<w:tr><w:trPr><w:tblHeader/></w:trPr>${headers.map(header => cell(header, { bold: true })).join('')}</w:tr>`,
      ...(group.rows || []).map((person, i) => {
        const values = [i + 1, person.code, ...publicName(person), person.birthDate, person.className, person.phone, person.email];
        if (results) values.push(status(person.status), person.correct, person.total);
        return row(values.map(value => cell(value)));
      }),
    ], columns));
    content.push(paragraph(''));
  }
  if (!groups.length) content.push(paragraph('Chưa có dữ liệu phòng thi.'));
  if (results) content.push(paragraph('Số câu đúng chưa được quy đổi thành điểm thang 10.'));
  const document = xml + `<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${content.join('')}<w:sectPr><w:pgSz w:w="16838" w:h="11906" w:orient="landscape"/><w:pgMar w:top="850" w:right="850" w:bottom="850" w:left="850"/></w:sectPr></w:body></w:document>`;
  return zipOffice({
    '[Content_Types].xml': xml + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>',
    '_rels/.rels': xml + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>',
    'word/document.xml': document,
  });
}

export const writePublicRosterWord = (campaign, groups) => writePublicWord(campaign, groups, false);
export const writePublicResultsWord = (campaign, groups) => writePublicWord(campaign, groups, true);
