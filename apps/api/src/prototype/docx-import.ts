import { BadRequestException } from '@nestjs/common';
import JSZip from 'jszip';
import { DOMParser, type Element as XmlElement, type Node as XmlNode } from '@xmldom/xmldom';

export type ParsedQuestion = {
  number: number;
  type: 'MCQ_SINGLE' | 'MCQ_MULTI' | 'ESSAY';
  content: string;
  options: { key: string; text: string; correct: boolean }[];
  difficulty: number;
  score: number;
};
export type ImportDiagnostic = { block: number; message: string };
export type ImportPreview = { items: ParsedQuestion[]; errors: ImportDiagnostic[]; totalBlocks: number };

const NS = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main';
function elements(parent: XmlNode, name: string): XmlElement[] {
  const out: XmlElement[] = [];
  for (let n = parent.firstChild; n; n = n.nextSibling) {
    if (n.nodeType === 1) { const el = n as XmlElement; if (el.localName === name && el.namespaceURI === NS) out.push(el); }
  }
  return out;
}
function descendants(parent: XmlElement, name: string): XmlElement[] {
  const out: XmlElement[] = [];
  const visit = (node: XmlNode) => {
    for (let n = node.firstChild; n; n = n.nextSibling) {
      if (n.nodeType === 1 && (n as XmlElement).namespaceURI === NS) {
        if ((n as XmlElement).localName === name) out.push(n as XmlElement);
        visit(n);
      }
    }
  };
  visit(parent);
  return out;
}
const M = 'http://schemas.openxmlformats.org/officeDocument/2006/math';
function mathChildren(n: XmlNode, name?: string): XmlElement[] {
  const result: XmlElement[] = [];
  for(let child=n.firstChild; child; child=child.nextSibling) {
    if(child.nodeType===1 && (child as XmlElement).namespaceURI===M && (!name || child.localName===name))
      result.push(child as XmlElement);
  }
  return result;
}
function mat(n: XmlNode, name: string): XmlElement | undefined { return mathChildren(n,name)[0]; }
function latexEscape(s: string): string {
  // OOXML math text already contains operator symbols; escape only TeX control delimiters.
  return s.replace(/\\/g,'\\backslash ').replace(/([#$%&_{}])/g,'\\$1');
}
function omml(n: XmlElement): string {
  const children=()=>mathChildren(n).filter(c => c.localName !== null && !c.localName.endsWith('Pr'));
  const part=(name:string)=>mat(n,name);
  const render=(name:string)=> {const child=part(name);return child?omml(child):'';};
  switch(n.localName) {
    case 't': return latexEscape(n.textContent||'');
    case 'r': return mathChildren(n).map(omml).join('');
    case 'oMath': case 'oMathPara': case 'e': case 'num': case 'den': case 'sub': case 'sup':
    case 'deg': case 'fName': case 'lim': case 'box': case 'borderBox': case 'phant':
      return children().map(omml).join('');
    case 'f': return `\\frac{${render('num')}}{${render('den')}}`;
    case 'sSup': return `{${render('e')}}^{${render('sup')}}`;
    case 'sSub': return `{${render('e')}}_{${render('sub')}}`;
    case 'sSubSup': return `{${render('e')}}_{${render('sub')}}^{${render('sup')}}`;
    case 'rad': return render('deg') ? `\\sqrt[${render('deg')}]{${render('e')}}` : `\\sqrt{${render('e')}}`;
    case 'func': return `${render('fName')}\\left(${render('e')}\\right)`;
    case 'limLow': return `{${render('e')}}_{${render('lim')}}`;
    case 'limUpp': return `{${render('e')}}^{${render('lim')}}`;
    case 'bar': return `\\overline{${render('e')}}`;
    case 'acc': {
      const sign=mat(part('accPr')||n,'chr')?.getAttributeNS(M,'val')||'^';
      return `${sign==='→'?'\\vec':sign==='¯'?'\\bar':'\\hat'}{${render('e')}}`;
    }
    case 'd': {
      const pr=part('dPr');const open=mat(pr||n,'begChr')?.getAttributeNS(M,'val')||'(';
      const close=mat(pr||n,'endChr')?.getAttributeNS(M,'val')||')';
      return `\\left${open}${mathChildren(n,'e').map(omml).join(',')}\\right${close}`;
    }
    case 'nary': {
      const v=mat(part('naryPr')||n,'chr')?.getAttributeNS(M,'val')||'∑';
      const op:Record<string,string>={'∑':'\\sum','∫':'\\int','∏':'\\prod','∮':'\\oint','⋃':'\\bigcup','⋂':'\\bigcap'};
      return `${op[v]||v}${render('sub')?'_{'+render('sub')+'}':''}${render('sup')?'^{'+render('sup')+'}':''}${render('e')}`;
    }
    case 'mr': return mathChildren(n,'e').map(omml).join('&');
    case 'm': return `\\begin{matrix}${mathChildren(n,'mr').map(omml).join('\\\\')}\\end{matrix}`;
    case 'eqArr': return `\\begin{aligned}${mathChildren(n,'e').map(omml).join('\\\\')}\\end{aligned}`;
    case 'mc': return mathChildren(n).map(omml).join('&');
    case 'mcs': return children().map(omml).join('');
    case 'mPr': case 'rPr': case 'ctrlPr': case 'fPr': case 'sSupPr': case 'sSubPr': case 'sSubSupPr':
    case 'radPr': case 'dPr': case 'naryPr': case 'accPr': case 'limLowPr': case 'limUppPr':
      return '';
    default:
      // Keep unknown OMML content visible where possible; never discard formulas silently.
      return children().map(omml).join('') || latexEscape(n.textContent||'');
  }
}
function paragraph(p: XmlElement): { text: string; underlined: string; markedOffsets: number[]; unsupported: boolean } {
  let text='',underlined='',unsupported=false;
  const markedOffsets:number[]=[];
  const append=(value:string,under:boolean)=>{
    const start=text.length;text+=value;
    if(under){underlined+=value;for(let i=0;i<value.length;i++)if(value[i].trim())markedOffsets.push(start+i);}
  };
  const visit=(root:XmlNode)=>{
    for(let n=root.firstChild;n;n=n.nextSibling){
      if(n.nodeType!==1)continue;
      const el=n as XmlElement;
      if(el.namespaceURI===M && (el.localName==='oMath'||el.localName==='oMathPara')) {
        const formula=omml(el).trim();
        if(formula)append(`\\(${formula}\\)`,el.getElementsByTagNameNS(NS,'u').length>0);
        continue;
      }
      if(el.namespaceURI===NS && el.localName==='r') {
        const rPr=elements(el,'rPr')[0];const under=rPr?elements(rPr,'u')[0]:undefined;
        const enabled=!!under && !['none','0','false'].includes((under.getAttributeNS(NS,'val')||'single').toLowerCase());
        const value=descendants(el,'t').map(t=>t.textContent||'').join('')+'\t'.repeat(descendants(el,'tab').length)+'\n'.repeat(descendants(el,'br').length);
        append(value,enabled);
        if(descendants(el,'object').length||descendants(el,'drawing').length){unsupported=true;append('[HÌNH/OBJECT CHƯA IMPORT]',false);}
        continue;
      }
      if(el.namespaceURI===NS && (el.localName==='drawing'||el.localName==='object'||el.localName==='pict')) {
        unsupported=true;append('[HÌNH/OBJECT CHƯA IMPORT]',false);continue;
      }
      visit(el);
    }
  };
  visit(p);
  return {text:text.trim(),underlined:underlined.trim(),markedOffsets,unsupported};
}

export async function parseQuestionDocx(fileBase64: string): Promise<ImportPreview> {
  if (!fileBase64 || fileBase64.length > 5_600_000) throw new BadRequestException('DOCX too large (max 4 MB)');
  const bytes = Buffer.from(fileBase64, 'base64');
  if (bytes.length > 4_000_000 || bytes.length < 100 || bytes.subarray(0, 2).toString() !== 'PK') throw new BadRequestException('Provide a valid .docx file (max 4 MB)');
  let xml: string | undefined;
  try { xml = await (await JSZip.loadAsync(bytes)).file('word/document.xml')?.async('string'); }
  catch { throw new BadRequestException('Invalid DOCX ZIP'); }
  if (!xml) throw new BadRequestException('Missing word/document.xml in DOCX');
  const doc = new DOMParser().parseFromString(xml, 'application/xml');
  const body = doc.getElementsByTagNameNS(NS, 'body').item(0);
  if (!body) throw new BadRequestException('Invalid Word document');
  const lines = descendants(body, 'p').map(paragraph);
  const blocks: typeof lines[] = [];
  let current: typeof lines = [];
  for (const line of lines) {
    const segments = line.text.split(/\n/).map(part => part.trim()).filter(Boolean);
    for (const text of segments) {
      const normalized = { ...line, text };
      if (/^<end>$/i.test(text)) {
        if (current.length) blocks.push(current);
        current = [];
      } else if (/^Câu\s+\d+\s*[.．:)\-]/iu.test(text) && current.length) {
        blocks.push(current);
        current = [normalized];
      } else if (text && !/^<br\s*\/?\s*>$/i.test(text)) current.push(normalized);
    }
  }
  // Format trường: Câu 1. ... <Độ khó: 1> <Điểm: 1>; không bắt buộc <end>.
  if (current.length) blocks.push(current);
  if (blocks.length > 100) throw new BadRequestException('Maximum 100 questions per file');
  const errors: ImportDiagnostic[] = [];
  const items: ParsedQuestion[] = [];
  const seen = new Set<number>();
  blocks.forEach((block, i) => {
    const header = /^Câu\s+(\d+)\s*[.．:)\-]\s*(.+)$/iu.exec(block[0]?.text || '');
    if (block.some(line => line.unsupported)) { errors.push({ block: i+1, message: 'DOCX có hình/đối tượng nhúng chưa được xử lý. Hãy chuyển sang Word Equation hoặc công thức LaTeX trước khi import.' }); return; }
    if (!header) { errors.push({ block: i + 1, message: 'First line must start with Câu N. Question text' }); return; }
    const number = Number(header[1]);
    if (seen.has(number)) { errors.push({ block: i + 1, message: `Duplicate question number ${number}` }); return; }
    seen.add(number);
    let content = header[2]?.trim();
    let difficulty = 1, score = 1, essay = false;
    const inlineDiff = /<\s*(?:Độ khó|Do kho|Difficulty)\s*:\s*(\d+)\s*>/iu.exec(content);
    const inlineScore = /<\s*(?:Điểm|Diem|Score)\s*:\s*(\d+(?:[.,]\d+)?)\s*>/iu.exec(content);
    if (inlineDiff) difficulty = Number(inlineDiff[1]);
    if (inlineScore) score = Number(inlineScore[1].replace(',', '.'));
    if (/<\s*(?:Loại|Loai|Type)\s*:\s*(?:Tự luận|Tu luan|ESSAY)\s*>/iu.test(content)) essay = true;
    content = content.replace(/<\s*(?:Độ khó|Do kho|Difficulty|Điểm|Diem|Score|Loại|Loai|Type)\s*:\s*[^>]*>/giu, '').replace(/<br\s*\/?>/giu, '').trim();

    const options: ParsedQuestion['options'] = [];
    for (const entry of block.slice(1)) {
      const diff = /^(?:Độ khó|Do kho|Difficulty)\s*[:=]\s*(\d+)$/iu.exec(entry.text);
      if (diff) { difficulty = Number(diff[1]); continue; }
      const point = /^(?:Điểm|Diem|Score)\s*[:=]\s*(\d+(?:[.,]\d+)?)$/iu.exec(entry.text);
      if (point) { score = Number(point[1].replace(',', '.')); continue; }
      if (/^(?:Loại|Loai|Type)\s*[:=]\s*(?:Tự luận|Tu luan|ESSAY)$/iu.test(entry.text)) { essay = true; continue; }
      const match = /^([A-Z])\s*[.．:)\-]\s*(.+)$/iu.exec(entry.text);
      if (!match) {
        if (!options.length) { content += '\n' + entry.text; continue; }
        errors.push({ block: i + 1, message: `Unexpected line: ${entry.text.slice(0, 80)}` }); return;
      }
      const [, key, value] = match;
      if (options.some(o => o.key === key)) { errors.push({ block: i + 1, message: `Duplicate option ${key}` }); return; }
      // At least one character from the option body (not just A. / B.) must be underlined.
      const optionBody = value.trim();
      const bodyStart = entry.text.indexOf(value);
      const correct = entry.markedOffsets.some(pos => pos >= bodyStart && pos < bodyStart + optionBody.length);
      options.push({ key, text: optionBody, correct });
    }
    if (!Number.isInteger(difficulty) || difficulty < 1 || difficulty > 5 || !Number.isFinite(score) || score <= 0) { errors.push({ block: i + 1, message: 'Difficulty must be 1–5 and score must be positive' }); return; }
    // No A./B./C./D. choices = essay. Optional standalone <br> only separates questions.
    if (options.length === 0) { items.push({ number, content, type: 'ESSAY', options: [], difficulty, score }); return; }
    if (essay) { errors.push({ block: i + 1, message: 'Câu tự luận không được có phương án A./B./C.' }); return; }
    if (options.length < 2) { errors.push({ block: i + 1, message: 'Câu trắc nghiệm phải có ít nhất hai phương án' }); return; }
    if (options.length > 10) { errors.push({ block: i + 1, message: 'Maximum 10 options' }); return; }
    const expected = Array.from({ length: options.length }, (_, n) => String.fromCharCode(65 + n));
    if (options.some((o, n) => o.key !== expected[n])) { errors.push({ block: i + 1, message: 'Options must be ordered A., B., C., ...' }); return; }
    const correctCount = options.filter(o => o.correct).length;
    if (!correctCount) { errors.push({ block: i + 1, message: 'Underline at least one correct answer in Word' }); return; }
    items.push({ number, content, type: correctCount === 1 ? 'MCQ_SINGLE' : 'MCQ_MULTI', options, difficulty, score });
  });
  if (!blocks.length && !errors.length) errors.push({ block: 1, message: 'Không tìm thấy Câu N. trong DOCX' });
  return { items, errors, totalBlocks: blocks.length };
}
