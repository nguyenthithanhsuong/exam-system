import test from "node:test";
import assert from "node:assert/strict";
import { matrixOutsideQuestions } from "../ui/paper-matrix.js";
import { readFileSync } from "node:fs";
import { questionMediaMarkup, questionMediaToolbarMarkup, installQuestionMedia } from "../ui/question-media.js";
import { readResultZip } from "../frontend/runtime/result-zip.js";
import { zipOffice } from "../shared/office-xlsx.mjs";
import { sortProctorCredentialEntries } from "../frontend/runtime/proctor-credential-sort.js";
import { lanRouteAllowed } from "../thi/role-policy.mjs";

test("outside matrix questions are identified even when total equals target",()=>{
  const q=(s,o,d)=>({subjectId:s,outcomeCode:o,difficulty:d});
  const rows=[{...q("S","O1",1),count:2},{...q("S","O2",2),count:0}];
  assert.deepEqual(matrixOutsideQuestions(rows,[q("S","O1",1),q("S","O2",2),q("XXX","O1",1)]),[q("S","O2",2),q("XXX","O1",1)]);
  assert.deepEqual(matrixOutsideQuestions(rows,[q("S","O1",1)]),[]);
});
test("question image markup references shared setting rather than per-question selector",()=>{
  const markup=questionMediaMarkup([{mime:"image/png",name:"test",data:"AAAA"}],{scope:"paper"});
  assert.match(markup,/data-question-media-scope="paper"/);
  assert.doesNotMatch(markup,/<select/);
});
test("primary proctors appear first in each room regardless of name",()=>{
  const entries=[{label:"M4 · A",role:"SECONDARY"},{label:"M4 · Z",role:"PRIMARY"},{label:"M1 · B",role:"PRIMARY"}];
  assert.deepEqual(sortProctorCredentialEntries(entries).map(x=>x.label),["M1 · B","M4 · Z","M4 · A"]);
});
test("reads the ZIP format produced by LAN and extracts file bytes individually",async()=>{
  const input=new File([zipOffice({"manifest.json":"{}","results/a.exam":"first","results/b.exam":"second"})],"result.zip");
  const files=await readResultZip(input);
  assert.equal(files.length,2);
  assert.equal(await (await files[0].extract()).text(),"first");
  assert.equal(await (await files[1].extract()).text(),"second");
});
test("reject unsafe paths and tampered result data",async()=>{
  await assert.rejects(readResultZip(new File([zipOffice({"../a.exam":"a"})],"bad.zip")));
  const bytes=zipOffice({"a.exam":"valid result"});
  const offset=30+Buffer.byteLength("a.exam");
  bytes[offset]^=0xff;
  const [member]=await readResultZip(new File([bytes],"bad.zip"));
  await assert.rejects(member.extract());
});
test("only campaign chair may use campaign close route",()=>{
  const req={method:"POST",path:"/api/chair/close-campaign",campaignId:"C1"};
  assert.equal(lanRouteAllowed({...req,role:"CHAIR"}),true);
  for(const role of ["ADMIN","STUDENT","PROCTOR"]) assert.equal(lanRouteAllowed({...req,role}),false);
  assert.equal(lanRouteAllowed({...req,role:"CHAIR",campaignId:null}),false);
});

test("external image toolbar has three actual buttons and no mode dropdown inside a question",()=>{
  const toolbar=questionMediaToolbarMarkup("half");
  assert.equal((toolbar.match(/data-question-media-mode=/g)||[]).length,3);
  assert.match(toolbar,/data-question-media-mode="half" aria-pressed="true"/);
  assert.match(toolbar,/data-question-media-mode="full" aria-pressed="false"/);
  assert.doesNotMatch(toolbar,/<select/);
  const image=questionMediaMarkup([{mime:"image/png",name:"test",data:"AAAA"}]);
  assert.doesNotMatch(image,/data-question-media-mode=/);
  assert.match(image,/data-question-media-open hidden/);
  const editor=questionMediaMarkup([{mime:"image/png",name:"test",data:"AAAA"}],{editor:true});
  assert.doesNotMatch(editor,/data-question-media-open hidden/);
});

test("Office image toolbar is outside bank and paper workspaces; preview shares paper scope",()=>{
  const source=readFileSync(new URL("../frontend/components/parity/OfficePortal.tsx",import.meta.url),"utf8");
  const bank=source.slice(source.indexOf("function OfficePageQuestions()"),source.indexOf("function OfficePagePapers()"));
  assert.equal((bank.match(/data-question-media-settings="bank"/g)||[]).length,1);
  assert(bank.indexOf('data-question-media-settings="bank"')<bank.indexOf('id={"list-questions"}'));
  const paper=source.slice(source.indexOf("function OfficePagePapers()"),source.indexOf("function OfficePaperReviewDialog()"));
  assert.equal((paper.match(/data-question-media-settings="paper"/g)||[]).length,1);
  assert(paper.indexOf('data-question-media-settings="paper"')<paper.indexOf('className={"paper-workspace"}'));
  const preview=source.slice(source.indexOf("function OfficePaperReviewDialog()"));
  assert(preview.indexOf('data-question-media-settings="paper"')<preview.indexOf('id={"paper-review-body"}'));
});

test("external mode clicks update all images, mirror preview, preserve separate scopes and handle new questions",()=>{
  const stored=new Map([["exam-question-media-mode:bank","half"]]);
  const listeners={};
  let redraw;
  const host=scope=>{
    const h={dataset:{questionMediaSettings:scope},buttons:[],querySelector(){return this.buttons[0]},querySelectorAll(){return this.buttons}};
    Object.defineProperty(h,"innerHTML",{set(markup){
      h.buttons=[...markup.matchAll(/data-question-media-mode="([^"]+)"/g)].map(([,mode])=>({
        dataset:{questionMediaMode:mode},
        closest(selector){return selector.startsWith("button")?this:h},
        setAttribute(key,value){this[key]=value},
        classList:{toggle(){}}
      }));
    }});
    return h;
  };
  const group=(scope,editor=false)=>{
    const open={hidden:true,closest(){return editor?{}:null}};
    return {dataset:{questionMediaScope:scope},open,querySelectorAll(){return [open]}};
  };
  const bank=host("bank"),paper=host("paper"),preview=host("paper");
  const bankImage=group("bank"),paperImage=group("paper"),basket=group("paper"),review=group("paper"),editor=group("paper",true);
  const hosts=[bank,paper,preview],groups=[bankImage,paperImage,basket,review,editor];
  const globals={
    document:{body:{},querySelectorAll(selector){return selector.includes("settings")?hosts:groups},addEventListener(event,callback){listeners[event]=callback}},
    MutationObserver:class {constructor(callback){redraw=callback} observe(){}},
    localStorage:{getItem(key){return stored.get(key)},setItem(key,value){stored.set(key,value)}},
  };
  const previous=Object.fromEntries(Object.keys(globals).map(k=>[k,Object.getOwnPropertyDescriptor(globalThis,k)]));
  for(const [key,value] of Object.entries(globals)) Object.defineProperty(globalThis,key,{value,configurable:true,writable:true});
  try{
    installQuestionMedia();
    assert.equal(bankImage.dataset.mediaMode,"half");
    assert.equal(paperImage.dataset.mediaMode,"full");
    assert.equal(bankImage.open.hidden,true);
    const click=(h,mode)=>listeners.click({target:h.buttons.find(b=>b.dataset.questionMediaMode===mode),preventDefault(){}});
    click(paper,"popup");
    for(const g of [paperImage,basket,review]) {
      assert.equal(g.dataset.mediaMode,"popup");
      assert.equal(g.open.hidden,false);
    }
    assert.equal(bankImage.dataset.mediaMode,"half");
    assert.equal(preview.buttons.find(b=>b.dataset.questionMediaMode==="popup")["aria-pressed"],"true");
    assert.equal(stored.get("exam-question-media-mode:paper"),"popup");
    const newQuestion=group("paper");groups.push(newQuestion);redraw();
    assert.equal(newQuestion.open.hidden,false);
    click(preview,"half");
    for(const g of [paperImage,basket,review,newQuestion]) {
      assert.equal(g.dataset.mediaMode,"half");
      assert.equal(g.open.hidden,true);
    }
    assert.equal(editor.open.hidden,false);
    assert.equal(paper.buttons.find(b=>b.dataset.questionMediaMode==="half")["aria-pressed"],"true");
  } finally {
    for(const [key,descriptor] of Object.entries(previous)) {
      if(descriptor) Object.defineProperty(globalThis,key,descriptor);
      else delete globalThis[key];
    }
  }
});

test("result receipt progress is an independent, initially open collapsible section",()=>{
  const source=readFileSync(new URL("../frontend/components/parity/OfficePortal.tsx",import.meta.url),"utf8");
  const results=source.slice(source.indexOf("function OfficePageResults()"));
  const fold=results.match(/<details className=\{"editor-fold"\} id=\{"result-progress-fold"\} open=\{true\}>([\s\S]*?)<\/details>/);
  assert(fold,"progress panel must be a native collapsible section");
  assert.match(fold[1],/^\s*<summary className=\{"editor-summary"\}>[\s\S]*Tiến độ nhận kết quả theo kỳ thi và môn[\s\S]*<\/summary>/);
  for(const id of ["result-progress-search","result-progress-filter","result-progress-sort","result-progress-direction","result-progress-table"]){
    assert(fold[1].includes('id={"'+id+'"}'),id+" must remain inside the collapsible panel");
  }
  assert(!fold[1].includes('id={"result-campaign"}'));
  assert(results.indexOf('id={"result-campaign"}')>fold.index+fold[0].length);
});
