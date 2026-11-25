// Offline DOCX: McMIX-style MCQ exchange (A-D, underlined correct answer, [] separator),
// plus backwards-compatible parsing of the previous ten-label template.
import { zipOffice, unzipOffice } from './subject-xlsx.mjs';
const escape=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const unescape=s=>String(s??'').replace(/&#(x[\da-f]+|\d+);|&(amp|lt|gt|quot|apos);/gi,(_,num,named)=>num?String.fromCodePoint(parseInt(num[0]==='x'?num.slice(1):num,num[0]==='x'?16:10)):({amp:'&',lt:'<',gt:'>',quot:'"',apos:"'"}[named]));
const xml='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
function docx(paragraphs){
 const ps=paragraphs.map(({text,bold=false,underline=false,breakBefore=false})=>`<w:p>${breakBefore?'<w:pPr><w:pageBreakBefore/></w:pPr>':''}<w:r>${bold||underline?`<w:rPr>${bold?'<w:b/><w:sz w:val="26"/>':''}${underline?'<w:u w:val="single"/>':''}</w:rPr>`:''}<w:t xml:space="preserve">${escape(text)}</w:t></w:r></w:p>`).join('');
 const document=xml+`<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${ps}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134"/></w:sectPr></w:body></w:document>`;
 return zipOffice({'[Content_Types].xml':xml+`<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>`,
  '_rels/.rels':xml+`<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>`,
  'word/document.xml':document});
}
// The McMIX editor uses underlined correct choices, A.-D., and [] to separate questions.
// Each uploaded batch belongs to ONE subject, ONE CDR and ONE difficulty. This prevents
// silently inventing a difficulty/CLO, which McMIX itself does not encode.
export function writeQuestionsWord(rows=[],metadata={}){
 const first=rows[0]||[];
 const info={subject:metadata.subject||first[0]||'LTP101',outcome:metadata.outcome||first[1]||'CH01',difficulty:metadata.difficulty||first[2]||1,author:metadata.author||first[9]||'Nguyễn Văn An'};
 const ps=[{text:'MẪU NGÂN HÀNG CÂU HỎI — TRÌNH BÀY THEO McMIX',bold:true},
  {text:`Mã môn: ${info.subject}`},{text:`CĐR: ${info.outcome}`},{text:`Độ khó: ${info.difficulty}`},{text:`Giảng viên: ${info.author}`},
  {text:'Dùng một file cho một môn / CĐR / độ khó. Đáp án đúng phải được gạch chân trong Word; kết thúc câu bằng [].'}];
 const list=rows.length?rows:[[info.subject,info.outcome,info.difficulty,'Chọn phát biểu đúng về biến trong lập trình.','Biến có thể lưu giá trị.','Biến luôn bất biến.','Biến luôn là một số nguyên.','Biến không có phạm vi.','A',info.author]];
 for(const [i,r] of list.entries()){
  if(String(r[0])!==String(info.subject)||String(r[1])!==String(info.outcome)||Number(r[2])!==Number(info.difficulty))throw Error('Mỗi Word McMIX chỉ chứa một môn, một CĐR và một mức khó');
  ps.push({text:`Câu ${i+1}. ${r[3]}`,bold:true});
  for(let j=0;j<4;j++)ps.push({text:`${'ABCD'[j]}. ${r[4+j]}`,underline:String(r[8]).trim().toUpperCase()==='ABCD'[j]});
  ps.push({text:'[]'});
 }
 return docx(ps);
}
function extractParagraphs(buffer){
 const entries=unzipOffice(buffer),content=entries.get('word/document.xml');if(!content)throw Error('File Word không có nội dung văn bản');
 return [...content.matchAll(/<w:p(?:\s[^>]*)?>([\s\S]*?)<\/w:p>/g)].map(m=>{
  const runs=[...m[1].matchAll(/<w:r(?:\s[^>]*)?>([\s\S]*?)<\/w:r>/g)];
  const text=runs.map(r=>[...r[1].matchAll(/<w:t(?:\s[^>]*)?>([\s\S]*?)<\/w:t>/g)].map(t=>unescape(t[1])).join('')).join('');
  const underlined=runs.some(r=>/<w:u(?:\s|\/>)/.test(r[1])&&!/w:val="(?:none|0)"/.test(r[1]));
  return {text:text.trim(),underlined};
 });
}
export function readQuestionsWord(buffer){
 const paragraphs=extractParagraphs(buffer),lines=paragraphs.map(p=>p.text);
 if(lines.some(line=>/^CÂU\s+\d+\s*$/i.test(line))){
  const rows=[],labels=['Mã môn','CĐR','Độ khó','Nội dung','A','B','C','D','Đáp án','Giảng viên'];let current=null,at=-1;
  for(const line of lines){if(/^CÂU\s+\d+\s*$/i.test(line)){if(current){if(at!==9)throw Error(`Câu ${rows.length+1} bị thiếu trường`);rows.push(current);}current=[];at=-1;continue;}
   if(!current||!line)continue;const next=at+1;if(next>=labels.length)throw Error('Thừa nội dung');const m=line.match(/^([^:]+):\s*([\s\S]*)$/);
   if(!m||m[1].trim().toLocaleLowerCase('vi')!==labels[next].toLocaleLowerCase('vi'))throw Error(`Câu ${rows.length+1}: cần dòng ${labels[next]}:`);current.push(m[2]);at=next;
  }
  if(current){if(at!==9)throw Error(`Câu ${rows.length+1} bị thiếu trường`);rows.push(current);}if(!rows.length)throw Error('Không tìm thấy câu hỏi');return rows;
 }
 const meta={};for(const line of lines){for(const [key,re] of [['subject',/^Mã môn:\s*(.+)$/i],['outcome',/^CĐR:\s*(.+)$/i],['difficulty',/^Độ khó:\s*(.+)$/i],['author',/^Giảng viên:\s*(.+)$/i]]){const m=line.match(re);if(m&&!meta[key])meta[key]=m[1].trim();}}
 if(!meta.subject||!meta.outcome||!meta.difficulty||!meta.author)throw Error('McMIX: thiếu tiêu đề Mã môn, CĐR, Độ khó hoặc Giảng viên');
 const rows=[];let current=null;
 function commit(){if(!current)return;if(current.choices.length!==4||current.correct.length!==1)throw Error(`Câu ${rows.length+1}: cần đúng 4 lựa chọn A-D và gạch chân đúng 1 đáp án`);
  rows.push([meta.subject,meta.outcome,meta.difficulty,current.stem,...current.choices,'ABCD'[current.correct[0]],meta.author]);current=null;}
 for(const p of paragraphs){const line=p.text;if(!line)continue;
  const q=line.match(/^Câu\s+\d+\s*[.:)]\s*(.+)$/i);if(q){if(current)commit();current={stem:q[1],choices:[],correct:[]};continue;}
  if(!current)continue;
  if(/^\[\s*\]$/.test(line)||/^\[\s*<br\s*\/?\s*>\s*\]$/i.test(line)){commit();continue;}
  const choice=line.match(/^([A-D])\.\s*(.+)$/i);if(!choice)throw Error(`Câu ${rows.length+1}: dòng không hợp lệ, cần A. B. C. D. hoặc []`);
  const index=current.choices.length;if('ABCD'[index]!==choice[1].toUpperCase())throw Error(`Câu ${rows.length+1}: các lựa chọn phải theo thứ tự A, B, C, D`);
  current.choices.push(choice[2]);if(p.underlined)current.correct.push(index);
 }
 commit();if(!rows.length)throw Error('Không tìm thấy câu hỏi McMIX');return rows;
}
export function writePaperWord(campaign,paper,subject,questions){
 const ps=[{text:`${campaign.name}`,bold:true},{text:`Môn: ${subject?.name||'—'} (${subject?.code||'—'})`},{text:`Đề: ${paper.title} · ${questions.length} câu`},{text:'Họ tên sinh viên: .......................................   MSSV: ...............................'},{text:'Chọn một đáp án đúng cho mỗi câu.'}];
 for(const [i,q] of questions.entries()){ps.push({text:`Câu ${i+1}. ${q.stem}`,bold:true});q.choices.forEach((a,j)=>ps.push({text:`${'ABCD'[j]}. ${a}`}));}
 ps.push({text:'ĐÁP ÁN – CHỈ DÀNH CHO GIẢNG VIÊN',bold:true,breakBefore:true});questions.forEach((q,i)=>ps.push({text:`${i+1}. ${'ABCD'[q.correctIndex]}`}));return docx(ps);
}
