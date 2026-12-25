// Local-only XLSX reader/writer for the four-column UHS subject/CĐR interchange.
// No runtime packages, remote scripts, macros, or spreadsheet formula evaluation.
import { zipOffice, unzipOffice } from "../shared/office-xlsx.mjs";
export { zipOffice, unzipOffice };
import { createHash } from "node:crypto";
const HEADERS = ["Mã", "Tên Môn", "CDR", "Tên CDR"];
const esc = (s) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
const unesc = (s) =>
  String(s ?? "").replace(
    /&#(x[\da-fA-F]+|\d+);|&(amp|lt|gt|quot|apos);/g,
    (all, num, named) =>
      num
        ? String.fromCodePoint(
            Math.min(
              0x10ffff,
              parseInt(
                num[0] === "x" ? num.slice(1) : num,
                num[0] === "x" ? 16 : 10,
              ),
            ),
          )
        : { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" }[named],
  );
const base = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>`;
export function writeOfficeWorkbook(
  headers,
  rows = [],
  sheetTitle = "Du lieu",
) {
  if (!Array.isArray(headers) || !headers.length || headers.length > 20)
    throw Error("Số cột Excel không hợp lệ");
  if (rows.length > 20000) throw Error("Vượt giới hạn 20.000 dòng Excel");
  const cells = (items, i) =>
    `<row r="${i + 1}">${items.map((value, j) => `<c r="${String.fromCharCode(65 + j)}${i + 1}" t="inlineStr" s="${i ? 1 : 0}"><is><t xml:space="preserve">${esc(value)}</t></is></c>`).join("")}</row>`;
  const sheet =
    base +
    `<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><dimension ref="A1:${String.fromCharCode(64 + headers.length)}${rows.length + 1}"/><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols><col min="1" max="1" width="19" customWidth="1"/><col min="2" max="2" width="38" customWidth="1"/><col min="3" max="3" width="21" customWidth="1"/><col min="4" max="4" width="48" customWidth="1"/></cols><sheetData>${[headers, ...rows].map(cells).join("")}</sheetData><autoFilter ref="A1:${String.fromCharCode(64 + headers.length)}${rows.length + 1}"/></worksheet>`;
  return zipOffice({
    "[Content_Types].xml":
      base +
      `<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>`,
    "_rels/.rels":
      base +
      `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`,
    "xl/workbook.xml":
      base +
      `<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="${esc(sheetTitle.slice(0, 31))}" sheetId="1" r:id="rId1"/></sheets></workbook>`,
    "xl/_rels/workbook.xml.rels":
      base +
      `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`,
    "xl/styles.xml":
      base +
      `<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Aptos"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Aptos"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF1D436F"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfApplyFill="1" xfApplyFont="1"/><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellXfs></styleSheet>`,
    "xl/worksheets/sheet1.xml": sheet,
  });
}
function xmlText(xml) {
  return unesc(
    (
      xml.match(/<(?:(?:\w+):)?t(?:\s[^>]*)?>([\s\S]*?)<\/(?:(?:\w+):)?t>/g) ||
      []
    )
      .map((t) => t.replace(/^<[^>]*>|<\/[^>]*>$/g, ""))
      .join(""),
  );
}
export function readOfficeWorkbook(
  bytes,
  expectedHeaders = HEADERS,
  options = {},
) {
  const parts = unzipOffice(bytes),
    workbook = parts.get("xl/workbook.xml"),
    rels = parts.get("xl/_rels/workbook.xml.rels");
  if (!workbook || !rels) throw Error("Thiếu cấu trúc workbook");
  const first = workbook.match(/<(?:\w+:)?sheet\b[^>]*\br:id="([^"]+)"/),
    rel =
      first &&
      [...rels.matchAll(/<Relationship\s+[^>]*\/?\s*>/g)]
        .map((x) => x[0])
        .find((x) => new RegExp(`\\bId="${first[1]}"`).test(x));
  if (!rel) throw Error("Không tìm thấy sheet đầu tiên");
  const target = rel.match(/\bTarget="([^"]+)"/)?.[1];
  if (!target || target.includes("..")) throw Error("Sheet XLSX không hợp lệ");
  const cleaned = target.replace(/^\//, "");
  const path = cleaned.startsWith("xl/") ? cleaned : "xl/" + cleaned;
  const sheet = parts.get(path);
  if (!sheet) throw Error("Không tìm thấy dữ liệu sheet");
  const strings = parts.get("xl/sharedStrings.xml");
  const shared = strings
    ? [
        ...strings.matchAll(/<(?:\w+:)?si\b[^>]*>([\s\S]*?)<\/(?:\w+:)?si>/g),
      ].map((m) => xmlText(m[1]))
    : [];
  const rows = [];
  for (const row of sheet.matchAll(
    /<(?:\w+:)?row\b[^>]*>([\s\S]*?)<\/(?:\w+:)?row>/g,
  )) {
    const values = Array.from({ length: expectedHeaders.length }, () => "");
    for (const cell of row[1].matchAll(
      /<(?:\w+:)?c\b([^>]*)>([\s\S]*?)<\/(?:\w+:)?c>/g,
    )) {
      const ref = cell[1].match(/\br="([A-Z]+)\d+"/)?.[1];
      const col = ref
        ? [...ref].reduce((n, c) => n * 26 + c.charCodeAt(0) - 64, 0) - 1
        : -1;
      if (col === undefined) continue;
      const type = cell[1].match(/\bt="([^"]+)"/)?.[1];
      if (/<(?:\w+:)?f(?:\s|>)/.test(cell[2]))
        throw Error("Không hỗ trợ công thức trong file nhập");
      let value =
        type === "inlineStr"
          ? xmlText(cell[2])
          : unesc(
              cell[2].match(/<(?:\w+:)?v>([\s\S]*?)<\/(?:\w+:)?v>/)?.[1] || "",
            );
      if (type === "s") value = shared[Number(value)] ?? "";
      values[col] = value.trim();
    }
    if (values.some((v) => v)) rows.push(values);
    if (rows.length > 20001) throw Error("File vượt quá 20.000 dòng");
  }
  const offset = options.introRows || 0;
  const introTitles = options.introTitles || ["Mã kỳ thi", "Môn thi", "Phòng thi"];
  if (
    offset &&
    introTitles.some(
      (title, i) => rows[i]?.[0] !== title,
    )
  )
    throw Error("Thiếu ba dòng thông tin đầu trong Excel PIN");
  if (
    !rows.length ||
    !rows[offset] ||
    rows[offset]
      .map((v) =>
        v
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .replace(/\s+/g, " ")
          .trim(),
      )
      .join("|") !==
      expectedHeaders
        .map((v) =>
          v
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/\s+/g, " ")
            .trim(),
        )
        .join("|")
  )
    throw Error("Cột Excel phải đúng thứ tự: " + expectedHeaders.join(" | "));
  return rows.slice(offset + 1);
}
export function planSubjectsImport(rows, subjects) {
  const errors = [],
    incoming = new Map(),
    seen = new Map();
  let unchanged = 0,
    addedSubjects = 0,
    addedOutcomes = 0;
  for (const [i, row] of rows.entries()) {
    const n = i + 2;
    const [code0, name0, cdr0, title0] = row;
    const code = code0.trim().toUpperCase(),
      name = name0.trim(),
      cdr = cdr0.trim().toUpperCase(),
      title = title0.trim();
    if (!code || !name || !cdr || !title) {
      errors.push(`Dòng ${n}: thiếu mã hoặc tên môn/CĐR`);
      continue;
    }
    if (
      [code, name, cdr, title].some((s) => s.length > 250) ||
      code.length > 80 ||
      cdr.length > 80
    ) {
      errors.push(`Dòng ${n}: độ dài mã/tên vượt giới hạn`);
      continue;
    }
    const key = code + "\u0000" + cdr,
      signature = name + "\u0000" + title;
    if (seen.has(key)) {
      if (seen.get(key) !== signature)
        errors.push(`Dòng ${n}: trùng ${code}/${cdr} nhưng nội dung khác`);
      else unchanged++;
      continue;
    }
    seen.set(key, signature);
    if (!incoming.has(code)) incoming.set(code, { code, name, outcomes: [] });
    const item = incoming.get(code);
    if (item.name !== name) {
      errors.push(`Dòng ${n}: tên môn ${code} không thống nhất`);
      continue;
    }
    item.outcomes.push({ code: cdr, title });
  }
  for (const item of incoming.values()) {
    const existing = subjects.find((s) => s.code === item.code);
    if (existing?.archivedAt) {
      errors.push(`Môn ${item.code} đã lưu trữ`);
      continue;
    }
    if (existing && existing.name !== item.name) {
      errors.push(`Môn ${item.code} đã có tên khác: ${existing.name}`);
      continue;
    }
    if (!existing) addedSubjects++;
    for (const o of item.outcomes) {
      const old = existing?.outcomes.find((x) => x.code === o.code);
      if (old && old.title !== o.title)
        errors.push(`Môn ${item.code}, CĐR ${o.code}: tên hiện có khác Excel`);
      else if (old) unchanged++;
      else addedOutcomes++;
    }
  }
  return {
    errors,
    summary: {
      rows: rows.length,
      newSubjects: addedSubjects,
      newOutcomes: addedOutcomes,
      unchanged,
    },
    subjects: [...incoming.values()],
  };
}
export const subjectsSha256 = (bytes) =>
  createHash("sha256").update(bytes).digest("hex");

export const writeSubjectsWorkbook = (rows = []) =>
  writeOfficeWorkbook(HEADERS, rows, "Mon hoc va CDR");
export const readSubjectsWorkbook = (bytes) =>
  readOfficeWorkbook(bytes, HEADERS);

// Room-scoped PIN exports have exactly three metadata rows and a six-column table.
// Keep subject/question imports strict: their reader remains header-first.
export const ROOM_PIN_TABLE_HEADERS = [
  "STT",
  "MSSV",
  "Họ",
  "Tên",
  "Lớp",
  "PIN đăng nhập",
];
export const readRoomPinsWorkbook = (bytes) =>
  readOfficeWorkbook(bytes, ROOM_PIN_TABLE_HEADERS, { introRows: 3 });

export const CAMPAIGN_PIN_TABLE_HEADERS = [
  "STT",
  "MSSV",
  "Họ",
  "Tên",
  "Lớp",
  "Các môn & phòng thi",
  "PIN đăng nhập",
];
export const readCampaignPinsWorkbook = (bytes) =>
  readOfficeWorkbook(bytes, CAMPAIGN_PIN_TABLE_HEADERS, {
    introRows: 3,
    introTitles: ["Mã kỳ thi", "Tên kỳ thi", "Phạm vi PIN"],
  });
