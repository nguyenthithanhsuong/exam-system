// Offline DOCX: McMIX-style MCQ exchange (A-D, underlined correct answer, [] separator),
// plus backwards-compatible parsing of the previous ten-label template.
import { zipOffice, unzipOffice } from "./subject-xlsx.mjs";
import { normalizeExamMedia, imageDimensions } from "../shared/exam-media.mjs";
const escape = (s) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
const unescape = (s) =>
  String(s ?? "").replace(
    /&#(x[\da-f]+|\d+);|&(amp|lt|gt|quot|apos);/gi,
    (_, num, named) =>
      num
        ? String.fromCodePoint(
            parseInt(
              num[0] === "x" ? num.slice(1) : num,
              num[0] === "x" ? 16 : 10,
            ),
          )
        : { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" }[named],
  );
const xml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
function docx(paragraphs) {
  const files = {}, relations = [], extensions = new Map();
  const drawing = (media) => normalizeExamMedia(media).map(a => {
    const ext = {"image/png":"png","image/jpeg":"jpeg","image/gif":"gif","image/webp":"webp"}[a.mime];
    if (!ext) throw Error("Word chỉ xuất ảnh PNG/JPEG/GIF/WebP; PDF cần xuất riêng");
    const n = relations.length + 1, target = "media/question-" + n + "." + ext;
    relations.push('<Relationship Id="rIdImage'+n+'" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="'+target+'"/>');
    extensions.set(ext,a.mime); files["word/"+target] = Buffer.from(a.data,"base64");
    const {width,height} = imageDimensions(a.mime, files["word/"+target]);
    const scale = Math.min(4572000/width, 5486400/height, 9525);
    const cx = Math.round(width*scale), cy = Math.round(height*scale);
    return '<w:p><w:r><w:drawing><wp:inline><wp:extent cx="'+cx+'" cy="'+cy+'"/><wp:docPr id="'+n+'" name="Question image '+n+'"/><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="'+n+'" name="'+escape(a.name)+'"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="rIdImage'+n+'"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="'+cx+'" cy="'+cy+'"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r></w:p>';
  }).join("");
  const ps = paragraphs
    .map(
      ({ text, media, bold = false, underline = false, breakBefore = false }) => media ? drawing(media) :
        `<w:p>${breakBefore ? "<w:pPr><w:pageBreakBefore/></w:pPr>" : ""}<w:r>${bold || underline ? `<w:rPr>${bold ? '<w:b/><w:sz w:val="26"/>' : ""}${underline ? '<w:u w:val="single"/>' : ""}</w:rPr>` : ""}<w:t xml:space="preserve">${escape(text)}</w:t></w:r></w:p>`,
    )
    .join("");
  const document =
    xml +
    `<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><w:body>${ps}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134"/></w:sectPr></w:body></w:document>`;
  const archive = zipOffice({
    "[Content_Types].xml":
      xml +
      `<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>${[...extensions].map(([ext,mime])=>'<Default Extension="'+ext+'" ContentType="'+mime+'"/>').join("")}<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>`,
    "_rels/.rels":
      xml +
      `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>`,
    "word/document.xml": document,
    ...(relations.length ? {"word/_rels/document.xml.rels": xml + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+relations.join("")+'</Relationships>', ...files} : {}),
  });
  if (archive.length > 8_000_000) throw Object.assign(Error("Word vượt 8 MB; chia nhỏ phạm vi hoặc giảm dung lượng ảnh"), {status:413});
  return archive;
}
// McMIX-Pro single-choice exchange. The document-level subject is required because
// McMIX C= identifies a knowledge unit, not a subject. Each question owns its C/D.
// The application currently supports six difficulty levels (McMIX-Pro 2018 uses five).
function mcMixKnowledgeCode(code) {
  const raw = String(code ?? "").trim();
  return /^CH0*\d+$/i.test(raw) ? String(Number(raw.match(/\d+$/)[0])) : raw;
}
function appKnowledgeCode(code) {
  const raw = String(code ?? "").trim();
  return /^\d+$/.test(raw) ? `CH${raw.padStart(2, "0")}` : raw.toUpperCase();
}
export function writeQuestionsWord(rows = [], metadata = {}) {
  const first = rows[0] || [];
  const info = {
    subject: metadata.subject || first[0] || "LTP101",
    outcome: metadata.outcome || first[1] || "CH01",
    difficulty: metadata.difficulty || first[2] || 1,
  };
  const ps = [
    { text: "NGÂN HÀNG CÂU HỎI TRẮC NGHIỆM — McMIX-Pro", bold: true },
    { text: `Mã môn: ${info.subject}` },
    {
      text: "Mỗi câu có 4 phương án A–D; gạch chân đáp án đúng trong Word. Thẻ C là mã đơn vị kiến thức/CĐR; D là mức độ khó (1–6 trong Khảo thí).",
    },
    {
      text: "Mỗi câu phải kết thúc bằng [<br>]. Có thể ghi thêm thẻ A để chỉ đáp án, ví dụ [<O A=`B` C=`1` D=`3`>].",
    },
  ];
  const list = rows.length
    ? rows
    : [
        [
          info.subject,
          info.outcome,
          info.difficulty,
          "Chọn phát biểu đúng về biến trong lập trình.",
          "Biến có thể lưu giá trị.",
          "Biến luôn bất biến.",
          "Biến luôn là một số nguyên.",
          "Biến không có phạm vi.",
          "A",
        ],
      ];
  for (const [i, r] of list.entries()) {
    if (String(r[0]) !== String(info.subject))
      throw Error("Một file McMIX-Pro chỉ chứa một môn học");
    const outcome = mcMixKnowledgeCode(r[1]),
      difficulty = Number(r[2]);
    if (
      !outcome ||
      !Number.isInteger(difficulty) ||
      difficulty < 1 ||
      difficulty > 6
    )
      throw Error(`Câu ${i + 1}: thiếu CĐR hoặc mức độ khó 1–6`);
    ps.push({ text: `Câu ${i + 1}. ${r[3]}`, bold: true });
    if (Array.isArray(r[9]) && r[9].length) ps.push({ media: r[9] });
    for (let j = 0; j < 4; j++)
      ps.push({
        text: `${"ABCD"[j]}. ${r[4 + j]}`,
        underline: String(r[8]).trim().toUpperCase() === "ABCD"[j],
      });
    ps.push({ text: `[<O C=\`${outcome}\` D=\`${difficulty}\`>]` });
    ps.push({ text: "[<br>]" });
  }
  return docx(ps);
}
function extractParagraphs(buffer) {
  const entries = unzipOffice(buffer, {binary:true,maxEntries:600,maxTotalBytes:24_000_000}),
    content = entries.get("word/document.xml")?.toString("utf8");
  const rels = entries.get("word/_rels/document.xml.rels")?.toString("utf8") || "";
  const relationships = new Map();
  for (const m of rels.matchAll(/<(?:\w+:)?Relationship\b([^>]*?)\/?\s*>/g)) {
    const attrs = Object.fromEntries([...m[1].matchAll(/([\w:]+)\s*=\s*(["'])(.*?)\2/g)].map(x=>[x[1],unescape(x[3])]));
    if (attrs.Id && relationships.has(attrs.Id)) throw Error("Word có mã relationship trùng");
    if (attrs.Id) relationships.set(attrs.Id,attrs);
  }
  function paragraphImages(markup) {
    if (/<(?:\w+:)?(?:imagedata|object)\b/i.test(markup)) throw Error("Ảnh VML/OLE không hỗ trợ; lưu lại dưới dạng ảnh PNG/JPEG chèn trực tiếp");
    const result = [];
    for (const m of markup.matchAll(/<(?:\w+:)?blip\b([^>]*)>/g)) {
      const id = m[1].match(/\br:embed\s*=\s*["']([^"']+)["']/)?.[1];
      const rel = relationships.get(id);
      if (!rel || rel.TargetMode || !/\/image$/.test(rel.Type || "") || !/^media\/[A-Za-z0-9_.-]+$/.test(rel.Target || ""))
        throw Error("Ảnh Word phải nhúng nội bộ, không dùng ảnh liên kết ngoài hoặc đường dẫn bất hợp lệ");
      const target = "word/" + rel.Target, bytes = entries.get(target);
      const ext = rel.Target.split(".").pop().toLowerCase();
      const mime = {png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",gif:"image/gif",webp:"image/webp"}[ext];
      if (!bytes || !mime) throw Error("Không đọc được ảnh Word hoặc định dạng ảnh không hỗ trợ");
      result.push({name:rel.Target.split("/").pop(), mime, data:bytes.toString("base64")});
    }
    if (/<(?:\w+:)?drawing\b/i.test(markup) && !result.length) throw Error("Word chứa đối tượng vẽ không phải ảnh nhúng hỗ trợ");
    return normalizeExamMedia(result);
  }
  if (!content) throw Error("File Word không có nội dung văn bản");
  return [...content.matchAll(/<w:p(?:\s[^>]*)?>([\s\S]*?)<\/w:p>/g)].map(
    (m) => {
      const runs = [...m[1].matchAll(/<w:r(?:\s[^>]*)?>([\s\S]*?)<\/w:r>/g)];
      const pieces = [];
      let raw = "";
      for (const r of runs) {
        const val = [...r[1].matchAll(/<w:t(?:\s[^>]*)?>([\s\S]*?)<\/w:t>/g)]
          .map((t) => unescape(t[1]))
          .join("");
        if (!val) continue;
        const props =
          (r[1].match(/<w:rPr(?:\s[^>]*)?>([\s\S]*?)<\/w:rPr>/) || [])[1] || "";
        const underlined =
          /<w:u(?:\s|\/?>)/.test(props) &&
          !/<w:u\b[^>]*w:val="(?:none|0)"/.test(props);
        const color = (props.match(/<w:color\b[^>]*w:val="([0-9a-f]{6})"/i) ||
          [])[1]?.toUpperCase();
        pieces.push({
          start: raw.length,
          end: raw.length + val.length,
          underlined,
          colored: color === "0000FF" || color === "FF0000",
        });
        raw += val;
      }
      const leading = raw.length - raw.trimStart().length;
      return {
        text: raw.trim(),
        attachments: paragraphImages(m[1]),
        pieces: pieces.map((r) => ({
          ...r,
          start: r.start - leading,
          end: r.end - leading,
        })),
      };
    },
  );
}
function readOldLabeledWord(paragraphs) {
  // Older ten-label Word files can still be read; the author label is ignored.
  const rows = [],
    labels = [
      "Mã môn",
      "CĐR",
      "Độ khó",
      "Nội dung",
      "A",
      "B",
      "C",
      "D",
      "Đáp án",
      "Giảng viên",
    ];
  let current = null,
    at = -1;
  let media = [];
  for (const p of paragraphs) {
    const line = p.text;
    if (p.attachments.length) {
      if (!current || at !== 3 || line) throw Error("Ảnh Word mẫu cũ phải ở đoạn riêng sau Nội dung và trước A");
      media.push(...p.attachments); continue;
    }
    if (/^CÂU\s+\d+\s*$/i.test(line)) {
      if (current) {
        if (at !== 8 && at !== 9)
          throw Error(`Câu ${rows.length + 1} bị thiếu trường`);
        rows.push(media.length ? [...current.slice(0,9),normalizeExamMedia(media)] : current.slice(0,9));
      }
      current = [];
      media = [];
      at = -1;
      continue;
    }
    if (!current || !line) continue;
    const next = at + 1;
    if (next >= labels.length) throw Error("Thừa nội dung");
    const m = line.match(/^([^:]+):\s*([\s\S]*)$/);
    if (
      !m ||
      m[1].trim().toLocaleLowerCase("vi") !==
        labels[next].toLocaleLowerCase("vi")
    )
      throw Error(`Câu ${rows.length + 1}: cần dòng ${labels[next]}:`);
    current.push(m[2]);
    at = next;
  }
  if (current) {
    if (at !== 8 && at !== 9)
      throw Error(`Câu ${rows.length + 1} bị thiếu trường`);
    rows.push(media.length ? [...current.slice(0,9),normalizeExamMedia(media)] : current.slice(0,9));
  }
  if (!rows.length) throw Error("Không tìm thấy câu hỏi");
  return rows;
}
const annotationRe = /\[\s*<\s*O\b([^>]*)>\s*\]/gi;
const boundaryRe = /\[\s*<\s*br\s*\/?\s*>\s*\]|\[\s*\]/gi;
function annotationAttrs(annotation) {
  const attrs = {};
  const re = /\b([ACD])\s*=\s*(?:[`'"“”‘’]([^`'"“”‘’]*)[`'"“”‘’]|([^\s>]+))/gi;
  for (const match of annotation.matchAll(re))
    attrs[match[1].toUpperCase()] = (match[2] ?? match[3]).trim();
  return attrs;
}
function marked(p, start, end, key) {
  return p.pieces.some(
    (piece) =>
      piece[key] && Math.max(piece.start, start) < Math.min(piece.end, end),
  );
}
export function readQuestionsWord(buffer, options = {}) {
  const paragraphs = extractParagraphs(buffer),
    lines = paragraphs.map((p) => p.text);
  if (lines.some((line) => /^CÂU\s+\d+\s*$/i.test(line)))
    return readOldLabeledWord(paragraphs);
  const meta = {};
  for (const line of lines) {
    for (const [key, re] of [
      ["subject", /^Mã môn:\s*(.+)$/i],
      ["outcome", /^CĐR:\s*(.+)$/i],
      ["difficulty", /^Độ khó:\s*(.+)$/i],
    ]) {
      const m = line.match(re);
      if (m && !meta[key]) meta[key] = m[1].trim();
    }
  }
  const selected = String(options.subjectCode || "")
    .trim()
    .toUpperCase();
  if (meta.subject && selected && meta.subject.toUpperCase() !== selected)
    throw Error(
      `Mã môn trong Word (${meta.subject}) không khớp môn đã chọn (${selected})`,
    );
  if (!meta.subject) meta.subject = selected;
  if (!meta.subject)
    throw Error(
      "McMIX-Pro: chưa xác định môn học. Hãy chọn môn trước khi nhập hoặc ghi Mã môn ở đầu Word",
    );
  const rows = [];
  let current = null;
  function commit() {
    if (!current) return;
    const order = rows.length + 1;
    if (current.choices.length !== 4 || !current.stem.trim())
      throw Error(`Câu ${order}: cần nội dung và đúng 4 lựa chọn A–D`);
    const c = appKnowledgeCode(current.attrs.C || meta.outcome),
      d = Number(current.attrs.D || meta.difficulty);
    if (!c || !Number.isInteger(d) || d < 1 || d > 6)
      throw Error(`Câu ${order}: thiếu C, D hoặc độ khó không thuộc 1–6`);
    const formatted = current.markedUnderlined;
    if (formatted.length > 1)
      throw Error(`Câu ${order}: không được gạch chân nhiều hơn một đáp án`);
    const colored = current.markedColored;
    let correct;
    if (formatted.length === 1) correct = formatted[0];
    else if (current.attrs.A) {
      const marker = current.attrs.A.trim().toUpperCase();
      correct = /^[1-4]$/.test(marker)
        ? Number(marker) - 1
        : "ABCD".indexOf(marker);
      if (correct < 0 || correct > 3)
        throw Error(`Câu ${order}: đáp án thẻ A không hợp lệ`);
    } else if (colored.length === 1) correct = colored[0];
    else if (colored.length > 1)
      throw Error(`Câu ${order}: có nhiều lựa chọn tô màu làm đáp án`);
    else correct = 0; // McMIX-Pro default: unmarked answers use option A.
    rows.push([
      meta.subject,
      c,
      String(d),
      current.stem.trim(),
      ...current.choices,
      "ABCD"[correct],
      ...(current.attachments?.length ? [normalizeExamMedia(current.attachments)] : []),
    ]);
    current = null;
  }
  for (const p of paragraphs) {
    const line = p.text;
    if (!line && !p.attachments.length) continue;
    if (
      /^(?:Mã môn|CĐR|Độ khó|Giảng viên)\s*:/i.test(line) ||
      /^(?:MẪU |NGÂN HÀNG CÂU HỎI|Dùng một file|Mỗi câu |Không gạch chân|Chỉ dùng)/i.test(
        line,
      )
    )
      { if (p.attachments.length) throw Error("Ảnh ngoài câu hỏi"); continue; }
    const annotations = [...line.matchAll(annotationRe)];
    if (annotations.length > 1)
      throw Error(
        `Câu ${rows.length + 1}: chỉ hỗ trợ một thẻ <O ...> cho mỗi dòng`,
      );
    const boundaries = [...line.matchAll(boundaryRe)];
    const lineContent = line
      .replace(annotationRe, "")
      .replace(boundaryRe, "")
      .trim();
    if (lineContent) {
      const q = lineContent.match(/^Câu\s+\d+\s*[.:)]\s*(.*)$/i);
      if (q) {
        if (current) commit();
        current = {
          stem: q[1],
          choices: [],
          markedUnderlined: [],
          markedColored: [],
          attrs: {},
          attachments: [],
        };
      } else {
        // Accept one choice per line and McMIX-Pro samples with all A-D in one paragraph.
        const pattern = /(^|\s)([A-D])\s*[.．)]\s*/gi;
        const matches = [...lineContent.matchAll(pattern)].map((m) => ({
          start: m.index,
          label: m[2].toUpperCase(),
          contentStart: m.index + m[0].length,
        }));
        if (matches.length && matches[0].start === 0) {
          if (!current)
            throw Error(
              `Câu ${rows.length + 1}: thiếu phần nội dung trước phương án A`,
            );
          for (let i = 0; i < matches.length; i++) {
            const part = matches[i],
              end =
                i + 1 < matches.length
                  ? matches[i + 1].start
                  : lineContent.length;
            const text = lineContent.slice(part.contentStart, end).trim();
            const choiceIndex = current.choices.length;
            if (!text || "ABCD"[choiceIndex] !== part.label)
              throw Error(
                `Câu ${rows.length + 1}: các phương án phải đủ A, B, C, D theo thứ tự`,
              );
            current.choices.push(text);
            if (marked(p, part.contentStart, end, "underlined"))
              current.markedUnderlined.push(choiceIndex);
            if (marked(p, part.contentStart, end, "colored"))
              current.markedColored.push(choiceIndex);
          }
        } else if (current) {
          if (current.choices.length) {
            const i = current.choices.length - 1;
            current.choices[i] += " " + lineContent;
            if (
              marked(p, 0, lineContent.length, "underlined") &&
              !current.markedUnderlined.includes(i)
            )
              current.markedUnderlined.push(i);
            if (
              marked(p, 0, lineContent.length, "colored") &&
              !current.markedColored.includes(i)
            )
              current.markedColored.push(i);
          } else current.stem += " " + lineContent;
        } else
          current = {
            stem: lineContent,
            choices: [],
            markedUnderlined: [],
            markedColored: [],
            attrs: {},
          attachments: [],
          };
      }
    }
    if (p.attachments.length) {
      if (!current || current.choices.length || annotations.length || boundaries.length) throw Error(`Câu ${rows.length + 1}: đặt ảnh sau nội dung, trước phương án A`);
      current.attachments.push(...p.attachments);
      normalizeExamMedia(current.attachments);
    }
    if (annotations.length) {
      if (!current) throw Error(`Thẻ <O ...> xuất hiện ngoài câu hỏi`);
      Object.assign(current.attrs, annotationAttrs(annotations[0][1]));
    }
    if (boundaries.length) commit();
  }
  commit();
  if (!rows.length) throw Error("Không tìm thấy câu hỏi McMIX-Pro");
  return rows;
}
export function writePaperWord(campaign, paper, subject, questions) {
  const ps = [
    { text: `${campaign.name}`, bold: true },
    { text: `Môn: ${subject?.name || "—"} (${subject?.code || "—"})` },
    { text: `Đề: ${paper.title} · ${questions.length} câu` },
    {
      text: "Họ tên sinh viên: .......................................   MSSV: ...............................",
    },
    { text: "Chọn một đáp án đúng cho mỗi câu." },
  ];
  for (const [i, q] of questions.entries()) {
    ps.push({ text: `Câu ${i + 1}. ${q.stem}`, bold: true });
    if (q.attachments?.length) ps.push({media:q.attachments});
    q.choices.forEach((a, j) => ps.push({ text: `${"ABCD"[j]}. ${a}` }));
  }
  ps.push({ text: "ĐÁP ÁN – TÀI LIỆU NỘI BỘ", bold: true, breakBefore: true });
  questions.forEach((q, i) =>
    ps.push({ text: `${i + 1}. ${"ABCD"[q.correctIndex]}` }),
  );
  return docx(ps);
}
