import test from "node:test";
import assert from "node:assert/strict";
import { normalizeExamMedia, imageDimensions } from "../shared/exam-media.mjs";
import { questionMediaRow } from "../shared/question-media-storage.mjs";
import { mediaRows } from "../postgres/tables.mjs";
import { writeQuestionsWord, readQuestionsWord, writePaperWord } from "../khao-thi/office-word.mjs";
import { zipOffice, unzipOffice } from "../shared/office-xlsx.mjs";
import { encodeExamFile, decodeExamFile } from "../shared/exam-file.mjs";
import { buildCampaignExport } from "../khao-thi/campaign-export.mjs";
import { seal } from "../khao-thi/secure.mjs";
import { unseal } from "../thi/secure.mjs";
import { wordingSignature } from "../ui/question-policy.js";
import { safeMediaUri, questionMediaMarkup } from "../ui/question-media.js";

const png = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jWtcAAAAASUVORK5CYII=";
const gif = "R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
const a = {name:"first.png", mime:"image/png", data:png};
const b = {name:"second.gif", mime:"image/gif", data:gif};
const q = {id:"q1", stem:"Hình này là gì?", choices:["A","B","C","D"],correctIndex:1, attachments:[a]};
process.env.EXAM_TRANSFER_KEY = "test-transfer-key-only-for-question-media-123456789";
process.env.EXAM_MEDIA_KEY = "test-media-key-only-for-question-media-987654321";

test("Word attaches each embedded image to its own question; empty old rows stay compatible",()=>{
  const rows=[
    ["LTP101","CH01",2,"Câu ảnh một","A","B","C","D","B",[a]],
    ["LTP101","CH01",2,"Câu không ảnh","A","B","C","D","A"],
    ["LTP101","CH01",2,"Câu ảnh hai","A","B","C","D","D",[b,a]],
  ];
  const doc = writeQuestionsWord(rows), parsed = readQuestionsWord(doc);
  assert.deepEqual(parsed.map(r=>r[9]?.map(i=>i.data)||[]),[[png],[],[gif,png]]);
  assert.deepEqual(parsed.map(r=>r[8]),["B","A","D"]);
  const parts = unzipOffice(doc,{binary:true});
  const docXml = parts.get("word/document.xml").toString();
  assert.ok(docXml.indexOf("Câu ảnh một") < docXml.indexOf("rIdImage1"));
  assert.ok(docXml.indexOf("rIdImage1") < docXml.indexOf("A. A"));
  const paper = unzipOffice(writePaperWord({name:"Kỳ thi"},{title:"Đề"},{name:"Môn"},[q]),{binary:true});
  assert.ok([...paper.keys()].some(k=>k.startsWith("word/media/")));
  const rels = "word/_rels/document.xml.rels";
  parts.set(rels,Buffer.from(parts.get(rels).toString().replace('Target="media/question-1.png"','Target="https://example.invalid/remote.png" TargetMode="External"')));
  assert.throws(()=>readQuestionsWord(zipOffice(Object.fromEntries(parts))),/nhúng nội bộ/);
});

test("storage encrypts question attachments for bank, result, LAN pending and archive, and authenticates row binding",()=>{
  const plain = {Question:[{id:"q1",data:JSON.stringify(q)}],AppMeta:[{key:"question-import-stage",value:JSON.stringify({items:[{question:q}]})}],
    LanRoom:[{code:"M1",data:JSON.stringify({bundle:{paper:{questions:[q]}}})}],
    LanPendingPackage:[{bundleId:"p1",bundle:JSON.stringify({paper:{questions:[q]}})}],
    LanArchive:[{id:"a1",data:JSON.stringify({paper:{questions:[q]}})}],
    ResultImport:[{id:"r1",data:JSON.stringify({paperSnapshot:{questions:[q]}})}]};
  const encrypted = mediaRows(plain,true);
  assert.ok(!JSON.stringify(encrypted).includes(png));
  assert.equal(JSON.stringify(mediaRows(encrypted,true)),JSON.stringify(encrypted));
  assert.deepEqual(mediaRows(encrypted,false),plain);
  assert.notEqual(mediaRows(plain,true).Question[0].data,encrypted.Question[0].data);
  const row = encrypted.Question[0];
  assert.throws(()=>questionMediaRow("Question","other",row,false),/Cannot decrypt/);
  const wrong = process.env.EXAM_MEDIA_KEY; process.env.EXAM_MEDIA_KEY = "wrong-secret-for-test-only-1234567890";
  try { assert.throws(()=>mediaRows(encrypted,false),/Cannot decrypt/); }
  finally {process.env.EXAM_MEDIA_KEY=wrong;}
  const old = {id:"incident",data:JSON.stringify({attachments:[a]})};
  assert.deepEqual(questionMediaRow("RoomIncident","incident",old,true),old);
});
test("exam package binary round trip preserves signed inner package and image; tamper and wrong kind rejected",async()=>{
  const original = seal("exam-package",{paper:{questions:[q]}});
  const file = encodeExamFile("exam-package",original);
  assert.ok(!file.includes(Buffer.from(png)));
  assert.deepEqual(decodeExamFile("exam-package",file),original);
  assert.deepEqual(unseal("exam-package",decodeExamFile("exam-package",file)).paper.questions,[q]);
  const zip = await buildCampaignExport({campaign:{code:"C1",rooms:[{code:"R1",exports:[{}]}]},papers:[],resolvePaper:()=>null,
    exportRoom:async()=>({bundleId:"bundle",envelope:original}),audits:[],persist:async()=>{},format:"exam"});
  const members=unzipOffice(zip,{binary:true});
  assert.equal(members.size,1);
  const [name,bytes]=[...members][0];
  assert.match(name,/\.exam$/);
  assert.deepEqual(decodeExamFile("exam-package",bytes),original);
  const tampered = Buffer.from(file); tampered[tampered.length-1]^=1;
  assert.throws(()=>decodeExamFile("exam-package",tampered));
  assert.throws(()=>decodeExamFile("exam-result",file));
  assert.throws(()=>seal("exam-package",{data:"x".repeat(6_500_001)}),/quá lớn/);
});
test("reject forged image, invalid size, and injection; distinguish different image questions",()=>{
  assert.deepEqual(imageDimensions("image/png",Buffer.from(png,"base64")),{width:1,height:1});
  assert.throws(()=>normalizeExamMedia([{...a,data:Buffer.from("<svg onload=alert(1)>").toString("base64")}]),/does not match/);
  const huge=Buffer.from(png,"base64");huge.writeUInt32BE(9000,16);
  assert.throws(()=>normalizeExamMedia([{...a,data:huge.toString("base64")}]),/Kích thước/);
  assert.throws(()=>normalizeExamMedia(Array(6).fill(a)),/five/);
  assert.equal(safeMediaUri({...a,data:'AAAA" onerror="alert(1)'}),"");
  assert.equal(safeMediaUri({...a,mime:"image/svg+xml"}),"");
  assert.match(questionMediaMarkup([{...a,name:'"><script>'}]),/&lt;script&gt;/);
  assert.notEqual(wordingSignature(q),wordingSignature({...q,attachments:[b]}));
});
