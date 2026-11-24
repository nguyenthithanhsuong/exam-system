// Limited, offline .docx interchange for plain-text question templates and printable papers.
// Word files are *documents*, never the encrypted room handoff protocol.
import { zipOffice, unzipOffice } from './subject-xlsx.mjs';
const escape=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const unescape=s=>String(s??'').replace(/&#(x[\da-f]+|\d+);|&(amp|lt|gt|quot|apos);/gi,(_,num,named)=>num?String.fromCodePoint(parseInt(num[0]==='x'?num.slice(1):num,num[0]==='x'?16:10)):({amp:'&',lt:'<',gt:'>',quot:'"',apos:"'"}[named]));
const xml='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
function docx(paragraphs){
 const ps=paragraphs.map(({text,bold=false,breakBefore=false})=>`<w:p>${breakBefore?'<w:pPr><w:pageBreakBefore/></w:pPr>':''}<w:r>${bold?'<w:rPr><w:b/><w:sz w:val="26"/></w:rPr>':''}<w:t xml:space="preserve">${escape(text)}</w:t></w:r></w:p>`).join('');
 const document=xml+`<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${ps}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134"/></w:sectPr></w:body></w:document>`;
 return zipOffice({'[Content_Types].xml':xml+`<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>`,
  '_rels/.rels':xml+`<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>`,
  'word/document.xml':document});
}
export function writeQuestionsWord(rows){
 const ps=[{text:'NGÂN HÀNG CÂU HỎI TRẮC NGHIỆM',bold:true},{text:'Mỗi câu gồm 10 dòng có nhãn. Không đổi các nhãn để hệ thống nhập Word chính xác.'}];
 const list=rows.length?rows:[['Mã môn học','CH01',1,'Nhập nội dung câu hỏi tại đây','Phương án A','Phương án B','Phương án C','Phương án D','A','Họ tên giảng viên']];
 for(const [i,r] of list.entries()){
  ps.push({text:`CÂU ${i+1}`,bold:true});
  const labels=['Mã môn','CĐR','Độ khó','Nội dung','A','B','C','D','Đáp án','Giảng viên'];
  labels.forEach((name,j)=>ps.push({text:`${name}: ${r[j]}`}));ps.push({text:''});
 }
 return docx(ps);
}
export function readQuestionsWord(buffer){
 const entries=unzipOffice(buffer),content=entries.get('word/document.xml');if(!content)throw Error('File Word không có nội dung văn bản');
 const paragraphs=[...content.matchAll(/<w:p(?:\s[^>]*)?>([\s\S]*?)<\/w:p>/g)].map(m=>[...m[1].matchAll(/<w:t(?:\s[^>]*)?>([\s\S]*?)<\/w:t>/g)].map(x=>unescape(x[1])).join('').trim());
 const rows=[],labels=['Mã môn','CĐR','Độ khó','Nội dung','A','B','C','D','Đáp án','Giảng viên'];let current=null,at=-1;
 for(const line of paragraphs){
  if(/^CÂU\s+\d+\s*$/i.test(line)){if(current){if(at!==9)throw Error(`Câu ${rows.length+1} bị thiếu trường`);rows.push(current);}current=[];at=-1;continue;}
  if(!current||!line)continue;
  const next=at+1;if(next>=labels.length)throw Error(`Câu ${rows.length+1}: thừa nội dung`);
  const match=line.match(/^([^:]+):\s*([\s\S]*)$/);
  if(!match||match[1].trim().toLocaleLowerCase('vi')!==labels[next].toLocaleLowerCase('vi'))throw Error(`Câu ${rows.length+1}: cần dòng ${labels[next]}:`);
  current.push(match[2]);at=next;
 }
 if(current){if(at!==9)throw Error(`Câu ${rows.length+1} bị thiếu trường`);rows.push(current);}
 if(!rows.length)throw Error('Không tìm thấy câu hỏi theo mẫu Word');return rows;
}
export function writePaperWord(campaign,paper,subject,questions){
 const ps=[{text:`${campaign.name}`,bold:true},{text:`Môn: ${subject?.name||'—'} (${subject?.code||'—'})`},{text:`Đề: ${paper.title} · ${questions.length} câu`},{text:'Họ tên sinh viên: .......................................   MSSV: ...............................'},{text:'Chọn một đáp án đúng cho mỗi câu.'}];
 for(const [i,q] of questions.entries()){
  ps.push({text:`Câu ${i+1}. ${q.stem}`,bold:true});q.choices.forEach((a,j)=>ps.push({text:`${'ABCD'[j]}. ${a}`}));
 }
 ps.push({text:'ĐÁP ÁN – CHỈ DÀNH CHO GIẢNG VIÊN',bold:true,breakBefore:true});
 questions.forEach((q,i)=>ps.push({text:`${i+1}. ${'ABCD'[q.correctIndex]}`}));
 return docx(ps);
}
