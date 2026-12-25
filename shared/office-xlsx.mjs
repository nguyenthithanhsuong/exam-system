// Local-only XLSX reader/writer for the four-column UHS subject/CĐR interchange.
// No runtime packages, remote scripts, macros, or spreadsheet formula evaluation.
import {
  deflateRawSync,
  inflateRawSync,
  crc32 as nativeCrc32,
} from "node:zlib";
import { createHash } from "node:crypto";
import { closeSync, openSync, writeSync } from "node:fs";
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
// Native CRC avoids eight JS bit operations per byte. Preserve ZIP method 8.
export function zipOffice(files, { level = 6 } = {}) {
  const parts = [],
    center = [];
  let offset = 0;
  for (const [name, txt] of Object.entries(files)) {
    const data = Buffer.from(txt),
      packed = deflateRawSync(data, { level }),
      filename = Buffer.from(name),
      crc = nativeCrc32(data);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(8, 8);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(packed.length, 18);
    local.writeUInt32LE(data.length, 22);
    local.writeUInt16LE(filename.length, 26);
    parts.push(local, filename, packed);
    const cd = Buffer.alloc(46);
    cd.writeUInt32LE(0x02014b50);
    cd.writeUInt16LE(20, 4);
    cd.writeUInt16LE(20, 6);
    cd.writeUInt16LE(8, 10);
    cd.writeUInt32LE(crc, 16);
    cd.writeUInt32LE(packed.length, 20);
    cd.writeUInt32LE(data.length, 24);
    cd.writeUInt16LE(filename.length, 28);
    cd.writeUInt32LE(offset, 42);
    center.push(cd, filename);
    offset += local.length + filename.length + packed.length;
  }
  const cs = Buffer.concat(center);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50);
  end.writeUInt16LE(Object.keys(files).length, 8);
  end.writeUInt16LE(Object.keys(files).length, 10);
  end.writeUInt32LE(cs.length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...parts, cs, end]);
}

// Write ZIP entries incrementally to disk. This avoids retaining every raw JSON
// export, every compressed member and the final concatenated archive at once.
export async function zipOfficeToFile(files, outputPath, { level = 6, maxBytes = Infinity } = {}) {
  const fd = openSync(outputPath, "w");
  const central = [];
  let offset = 0, count = 0;
  const writePart = (buffer) => {
    if (offset + buffer.length > maxBytes)
      throw Object.assign(Error("ZIP vượt giới hạn dung lượng"), { status: 413 });
    let at = 0;
    while (at < buffer.length) {
      const written = writeSync(fd, buffer, at, buffer.length - at, offset);
      if (written <= 0) throw Error("Không thể ghi ZIP ra đĩa");
      at += written;
      offset += written;
    }
    if (offset > maxBytes) throw Object.assign(Error("ZIP vượt giới hạn dung lượng"), { status: 413 });
  };
  try {
    const names = new Set();
    for await (const [nameValue, text] of files) {
      if (count >= 0xffff) throw Error("ZIP có quá nhiều mục");
      const name = String(nameValue);
      if (!name || names.has(name)) throw Error("Tên mục ZIP bị trùng hoặc không hợp lệ");
      names.add(name);
      const filename = Buffer.from(name), data = Buffer.isBuffer(text) ? text : Buffer.from(text), packed = deflateRawSync(data, { level });
      if (filename.length > 0xffff || data.length > 0xffffffff || packed.length > 0xffffffff)
        throw Error("Mục ZIP vượt giới hạn định dạng ZIP32");
      const crc = nativeCrc32(data), local = Buffer.alloc(30);
      local.writeUInt32LE(0x04034b50);
      local.writeUInt16LE(20, 4);
      local.writeUInt16LE(8, 8);
      local.writeUInt32LE(crc, 14);
      local.writeUInt32LE(packed.length, 18);
      local.writeUInt32LE(data.length, 22);
      local.writeUInt16LE(filename.length, 26);
      writePart(local);
      writePart(filename);
      writePart(packed);
      const cd = Buffer.alloc(46);
      cd.writeUInt32LE(0x02014b50);
      cd.writeUInt16LE(20, 4);
      cd.writeUInt16LE(20, 6);
      cd.writeUInt16LE(8, 10);
      cd.writeUInt32LE(crc, 16);
      cd.writeUInt32LE(packed.length, 20);
      cd.writeUInt32LE(data.length, 24);
      cd.writeUInt16LE(filename.length, 28);
      cd.writeUInt32LE(offset - local.length - filename.length - packed.length, 42);
      central.push(cd, filename);
      count++;
    }
    const centralOffset = offset, directory = Buffer.concat(central);
    writePart(directory);
    const end = Buffer.alloc(22);
    end.writeUInt32LE(0x06054b50);
    end.writeUInt16LE(count, 8);
    end.writeUInt16LE(count, 10);
    end.writeUInt32LE(directory.length, 12);
    end.writeUInt32LE(centralOffset, 16);
    writePart(end);
    return { size: offset, entries: count };
  } finally {
    closeSync(fd);
  }
}
const base = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>`;
export function writeOfficeWorkbook(
  headers,
  rows = [],
  sheetTitle = "Du lieu",
  options = {},
) {
  if (!Array.isArray(headers) || !headers.length || headers.length > 20)
    throw Error("Số cột Excel không hợp lệ");
  if (rows.length > 20000) throw Error("Vượt giới hạn 20.000 dòng Excel");
  const intro = options.introRows || [];
  if (
    intro.length > 20 ||
    intro.some((r) => !Array.isArray(r) || r.length > 20)
  )
    throw Error("Dòng thông tin đầu Excel không hợp lệ");
  const headerRow = intro.length + 1,
    allRows = [...intro, headers, ...rows];
  const width = Math.max(headers.length, ...intro.map((r) => r.length));
  const cells = (items, i) =>
    `<row r="${i + 1}">${items.map((value, j) => `<c r="${String.fromCharCode(65 + j)}${i + 1}" t="inlineStr" s="${i === intro.length ? 0 : 1}"><is><t xml:space="preserve">${esc(value)}</t></is></c>`).join("")}</row>`;
  const sheet =
    base +
    `<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><dimension ref="A1:${String.fromCharCode(64 + width)}${allRows.length}"/><sheetViews><sheetView workbookViewId="0"><pane ySplit="${headerRow}" topLeftCell="A${headerRow + 1}" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols><col min="1" max="1" width="19" customWidth="1"/><col min="2" max="2" width="38" customWidth="1"/><col min="3" max="3" width="21" customWidth="1"/><col min="4" max="4" width="48" customWidth="1"/></cols><sheetData>${allRows.map(cells).join("")}</sheetData><autoFilter ref="A${headerRow}:${String.fromCharCode(64 + width)}${allRows.length}"/></worksheet>`;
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
export function unzipOffice(buffer, limits = {}) {
  const b = Buffer.isBuffer(buffer) ? buffer : Buffer.from(buffer);
  const maxInputBytes = limits.maxInputBytes ?? 8_000_000,
    maxEntries = limits.maxEntries ?? 80,
    maxTotalBytes = limits.maxTotalBytes ?? 20_000_000,
    maxEntryBytes = limits.maxEntryBytes ?? 12_000_000,
    maxPackedBytes = limits.maxPackedBytes ?? 8_000_000;
  if (b.length > maxInputBytes)
    throw Error(
      limits.maxInputBytes
        ? "File ZIP vượt giới hạn dung lượng"
        : "File XLSX vượt giới hạn 8 MB",
    );
  let e = -1;
  for (let i = b.length - 22; i >= Math.max(0, b.length - 65557); i--) {
    if (
      b.readUInt32LE(i) === 0x06054b50 &&
      i + 22 + b.readUInt16LE(i + 20) === b.length
    ) {
      e = i;
      break;
    }
  }
  if (e < 0) throw Error("File không phải XLSX hợp lệ");
  const count = b.readUInt16LE(e + 10),
    size = b.readUInt32LE(e + 12),
    start = b.readUInt32LE(e + 16);
  if (
    b.readUInt16LE(e + 4) !== 0 ||
    b.readUInt16LE(e + 6) !== 0 ||
    b.readUInt16LE(e + 8) !== count ||
    count > maxEntries ||
    start + size !== e
  )
    throw Error("XLSX có cấu trúc không hợp lệ");
  const parts = new Map();
  let p = start,
    total = 0;
  for (let i = 0; i < count; i++) {
    if (p + 46 > start + size || b.readUInt32LE(p) !== 0x02014b50)
      throw Error("Danh mục XLSX hỏng");
    const flags = b.readUInt16LE(p + 8),
      method = b.readUInt16LE(p + 10),
      crc = b.readUInt32LE(p + 16),
      packed = b.readUInt32LE(p + 20),
      rawSize = b.readUInt32LE(p + 24),
      nameLen = b.readUInt16LE(p + 28),
      extra = b.readUInt16LE(p + 30),
      comment = b.readUInt16LE(p + 32),
      local = b.readUInt32LE(p + 42);
    const name = b.toString("utf8", p + 46, p + 46 + nameLen);
    p += 46 + nameLen + extra + comment;
    if (p > start + size) throw Error("Danh mục ZIP vượt kích thước khai báo");
    total += rawSize;
    if (
      total > maxTotalBytes ||
      rawSize > maxEntryBytes ||
      packed > maxPackedBytes
    )
      throw Error("Nội dung ZIP vượt giới hạn giải nén");
    if (flags & 1 || local + 30 > start || b.readUInt32LE(local) !== 0x04034b50)
      throw Error("XLSX có mục hỏng");
    const n = b.readUInt16LE(local + 26),
      x = b.readUInt16LE(local + 28),
      at = local + 30 + n + x;
    if (
      at + packed > start ||
      b.readUInt16LE(local + 6) !== flags ||
      b.readUInt16LE(local + 8) !== method ||
      b.toString("utf8", local + 30, local + 30 + n) !== name ||
      (!(flags & 8) &&
        (b.readUInt32LE(local + 14) !== crc ||
          b.readUInt32LE(local + 18) !== packed ||
          b.readUInt32LE(local + 22) !== rawSize))
    )
      throw Error("ZIP header không khớp hoặc thiếu dữ liệu");
    if (method !== 0 && method !== 8)
      throw Error("Phương thức nén XLSX không hỗ trợ");
    const data =
      method === 8
        ? inflateRawSync(b.subarray(at, at + packed), {
            maxOutputLength: Math.max(1, rawSize + 1),
          })
        : b.subarray(at, at + packed);
    if (data.length !== rawSize) throw Error("Kích thước XLSX không khớp");
    if (nativeCrc32(data) !== crc) throw Error("CRC32 ZIP không khớp");
    if (
      !name ||
      name.includes("\0") ||
      parts.has(name) ||
      name.split(/[\\/]/).includes("..") ||
      /^[/\\]|^[A-Za-z]:/.test(name)
    )
      throw Error("ZIP có tên mục trùng hoặc không hợp lệ");
    parts.set(name, limits.binary ? Buffer.from(data) : data.toString("utf8"));
  }
  if (p !== start + size) throw Error("Danh mục ZIP không khớp kích thước");
  return parts;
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
export function readOfficeWorkbook(bytes, expectedHeaders = HEADERS) {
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
  if (
    !rows.length ||
    rows[0]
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
  return rows.slice(1);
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
