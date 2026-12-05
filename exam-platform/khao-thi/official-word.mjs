// Official-looking printable Word reports. No internet, no additional runtime dependencies.
// Not a digitally signed government document. Reports deliberately omit proctors and PINs.
import { zipOffice } from "./subject-xlsx.mjs";
const x = (s) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
const xml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
const W = "http://schemas.openxmlformats.org/wordprocessingml/2006/main";
function para(
  value,
  {
    bold = false,
    size = 20,
    align = "left",
    before = 0,
    after = 55,
    breakBefore = false,
  } = {},
) {
  const t = Array.isArray(value) ? value : [value];
  const ppr = `<w:pPr><w:jc w:val="${align}"/><w:spacing w:before="${before}" w:after="${after}"/>${breakBefore ? "<w:pageBreakBefore/>" : ""}</w:pPr>`;
  const runs = t
    .map((z) =>
      String(z)
        .split("\n")
        .map(
          (line, i) =>
            `<w:r><w:rPr>${bold ? "<w:b/>" : ""}<w:sz w:val="${size}"/><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:eastAsia="Times New Roman"/></w:rPr>${i ? "<w:br/>" : ""}<w:t xml:space="preserve">${x(line)}</w:t></w:r>`,
        )
        .join(""),
    )
    .join("");
  return `<w:p>${ppr}${runs}</w:p>`;
}
function tc(text, width, opts = {}) {
  const shade = opts.header ? '<w:shd w:fill="E8E8E8"/>' : "";
  const span = opts.span ? `<w:gridSpan w:val="${opts.span}"/>` : "";
  const merge = opts.vmerge
    ? `<w:vMerge${opts.vmerge === "restart" ? ' w:val="restart"' : ""}/>`
    : "";
  const p = para(text, {
    bold: !!opts.bold,
    size: opts.size || 18,
    align: opts.align || "center",
    after: 0,
  });
  return `<w:tc><w:tcPr><w:tcW w:w="${width}" w:type="dxa"/>${shade}${span}${merge}<w:vAlign w:val="center"/><w:tcMar><w:top w:w="25" w:type="dxa"/><w:bottom w:w="25" w:type="dxa"/><w:left w:w="65" w:type="dxa"/><w:right w:w="65" w:type="dxa"/></w:tcMar></w:tcPr>${p}</w:tc>`;
}
function tr(cells, header = false) {
  return `<w:tr>${header ? "<w:trPr><w:tblHeader/></w:trPr>" : ""}${cells.join("")}</w:tr>`;
}
function table(rows, widths, { borders = true } = {}) {
  const border = borders
    ? "<w:tblBorders>" +
      ["top", "left", "bottom", "right", "insideH", "insideV"]
        .map((n) => `<w:${n} w:val="single" w:sz="5" w:color="444444"/>`)
        .join("") +
      "</w:tblBorders>"
    : "";
  return `<w:tbl><w:tblPr><w:tblW w:w="${widths.reduce((s, n) => s + n, 0)}" w:type="dxa"/><w:jc w:val="center"/><w:tblLayout w:type="fixed"/>${border}</w:tblPr><w:tblGrid>${widths.map((n) => `<w:gridCol w:w="${n}"/>`).join("")}</w:tblGrid>${rows.join("")}</w:tbl>`;
}
function formatDate(value) {
  if (!value) return "Chưa xác định";
  const d = new Date(value);
  if (!Number.isFinite(+d)) return String(value);
  return new Intl.DateTimeFormat("vi-VN", {
    timeZone: "Asia/Ho_Chi_Minh",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(d);
}
function formatTime(value) {
  if (!value) return null;
  const d = new Date(value);
  if (!Number.isFinite(+d)) return null;
  return new Intl.DateTimeFormat("vi-VN", {
    timeZone: "Asia/Ho_Chi_Minh",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(d);
}
function timeDetails(group) {
  const start = group.plannedStart ? new Date(group.plannedStart) : null;
  const validStart = start && Number.isFinite(+start);
  const mins = Number(group.durationMinutes);
  const end =
    validStart && Number.isFinite(mins) && mins > 0
      ? new Date(+start + mins * 60000)
      : null;
  return `Ngày thi: ${formatDate(group.plannedStart)}\nGiờ bắt đầu: ${formatTime(group.plannedStart) || "Chưa xác định"}\nGiờ kết thúc: ${formatTime(end) || "Chưa xác định"}`;
}
function splitName(s) {
  const words = String(s || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  return { ho: words.slice(0, -1).join(" "), ten: words.at(-1) || "" };
}
function head(group, campaign, kind) {
  const total = 14500;
  const defaultOrg = "TRƯỜNG ĐẠI HỌC KHOA HỌC SỨC KHỎE";
  // Replace the obsolete sample university even if it survived in an older local .env.
  const org = /^\s*TRƯỜNG ĐẠI HỌC HOA SEN\s*$/i.test(
    process.env.OFFICE_ORG_NAME || "",
  )
    ? defaultOrg
    : process.env.OFFICE_ORG_NAME || defaultOrg;
  const parent =
    process.env.OFFICE_PARENT_ORG || "ĐẠI HỌC QUỐC GIA THÀNH PHỐ HỒ CHÍ MINH";
  const rows = [
    tr([
      tc(`${org}\n${parent}`, 7250, { bold: true, size: 18 }),
      tc(
        "CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM\nĐộc lập - Tự do - Hạnh phúc",
        7250,
        { bold: true, size: 18 },
      ),
    ]),
  ];
  const first = table(rows, [7250, 7250], { borders: false });
  const title = para(
    kind === "results" ? "DANH SÁCH KẾT QUẢ THI" : "DANH SÁCH SINH VIÊN DỰ THI",
    { bold: true, size: 27, align: "center", before: 250, after: 200 },
  );
  const meta = table(
    [
      tr([
        tc(`Kỳ thi: ${campaign.name || campaign.code || ""}`, total, {
          bold: true,
          size: 20,
          align: "left",
          span: 2,
        }),
      ]),
      tr([
        tc(`Môn thi: ${group.subjectName || "Chưa gán môn"}`, total, {
          bold: true,
          size: 20,
          align: "left",
          span: 2,
        }),
      ]),
      tr([
        tc(`Phòng thi: ${group.physicalCode || group.roomCode || "—"}`, 9000, {
          bold: true,
          size: 20,
          align: "left",
        }),
        tc(timeDetails(group), 5500, { bold: true, size: 20, align: "left" }),
      ]),
    ],
    [9000, 5500],
    { borders: true },
  );
  return first + title + meta + para("", { size: 10, after: 85 });
}
function studentTable(group, kind) {
  const isResult = kind === "results";
  const widths = isResult
    ? [550, 1180, 1620, 880, 1100, 1030, 1590, 2900, 1420, 1150, 1080]
    : [650, 1480, 2230, 1030, 1450, 1450, 2120, 4090];
  const hdr = isResult
    ? [
        "STT",
        "MSSV",
        "Họ",
        "Tên",
        "Ngày sinh",
        "Lớp",
        "SĐT",
        "Email",
        "Trạng thái",
        "Số câu đúng",
        "Tổng câu",
      ]
    : ["STT", "MSSV", "Họ", "Tên", "Ngày sinh", "Lớp", "SĐT", "Email"];
  // Word header has parent "Họ và tên" spanning the two child columns.
  const h1 = [];
  for (let i = 0; i < hdr.length; i++) {
    if (i === 2) {
      h1.push(
        tc("Họ và tên", widths[2] + widths[3], {
          span: 2,
          bold: true,
          header: true,
          size: 17,
        }),
      );
      i++;
      continue;
    }
    h1.push(
      tc(hdr[i], widths[i], {
        bold: true,
        header: true,
        size: 17,
        vmerge: "restart",
      }),
    );
  }
  const h2 = [];
  for (let i = 0; i < hdr.length; i++) {
    h2.push(
      tc(i === 2 || i === 3 ? hdr[i] : "", widths[i], {
        bold: true,
        header: true,
        size: 17,
        ...(i !== 2 && i !== 3 ? { vmerge: "continue" } : {}),
      }),
    );
  }
  const rows = [tr(h1, true), tr(h2, true)];
  for (const [i, s] of group.rows.entries()) {
    const { ho, ten } = splitName(s.name || `${s.ho || ""} ${s.ten || ""}`);
    const vals = [
      i + 1,
      s.code || "",
      s.ho || ho,
      s.ten || ten,
      s.birthDate || "",
      s.className || "",
      s.phone || "",
      s.email || "",
    ];
    if (isResult) vals.push(s.status || "", s.correct ?? "", s.total ?? "");
    rows.push(
      tr(
        vals.map((v, k) =>
          tc(v, widths[k], {
            size: 16,
            align: k === 2 || k === 7 ? "left" : "center",
          }),
        ),
      ),
    );
  }
  return table(rows, widths);
}
function produce(campaign, groups, kind) {
  const body = [];
  for (const [i, g] of groups.entries()) {
    if (i) body.push(para("", { breakBefore: true }));
    body.push(head(g, campaign, kind));
    body.push(studentTable(g, kind));
    body.push(
      para(
        "Ghi chú: Tài liệu được xuất từ hệ thống khảo thí; cần được kiểm tra trước khi phát hành.",
        { size: 16, before: 150 },
      ),
    );
  }
  if (!groups.length) body.push(para("Chưa có dữ liệu để xuất.", { size: 22 }));
  const doc =
    xml +
    `<w:document xmlns:w="${W}"><w:body>${body.join("")}<w:sectPr><w:pgSz w:w="16838" w:h="11906" w:orient="landscape"/><w:pgMar w:top="700" w:right="700" w:bottom="700" w:left="700"/></w:sectPr></w:body></w:document>`;
  return zipOffice({
    "[Content_Types].xml":
      xml +
      '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>',
    "_rels/.rels":
      xml +
      '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>',
    "word/document.xml": doc,
  });
}
export const writePublicRosterWord = (campaign, groups) =>
  produce(campaign, groups, "roster");
export const writePublicResultsWord = (campaign, groups) =>
  produce(campaign, groups, "results");
