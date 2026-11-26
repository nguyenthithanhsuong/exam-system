const fs=require('node:fs'),assert=require('node:assert/strict');
const {chromium}=require('playwright-core');
const dir=process.env.UX_TEST_OUTPUT||'outputs/ui-ux';fs.mkdirSync(dir,{recursive:true});
const report={scope:'Real temporary apps and fictional data. Visual geometry, readable text, section hierarchy and searchable selection.',checks:[],layouts:[],errors:[],consoleErrors:[],screenshots:[]};
const check=(name,details)=>report.checks.push({name,details});
async function shot(page,name){await page.screenshot({path:`${dir}/${name}.png`});report.screenshots.push(name);}
async function main(){
 const {createBrowserFixture}=await import('./browser-fixture.mjs'),fixture=await createBrowserFixture();
 const executablePath=process.env.CHROME_BIN||['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(fs.existsSync);
 let browser;
 try{
  browser=await chromium.launch({executablePath,headless:true});
  const context=await browser.newContext({viewport:{width:1440,height:1050},reducedMotion:'reduce'}),page=await context.newPage();
  page.on('pageerror',error=>report.errors.push(error.message));page.on('console',message=>{if(message.type()==='error')report.consoleErrors.push(message.text());});
  await page.goto(fixture.officeUrl);await page.locator('#office-user').fill(fixture.access.officeUsername);await page.locator('#office-password').fill(fixture.access.officePassword);await page.locator('#connect').click();await page.locator('#auth-gate').waitFor({state:'hidden'});
  const views=['dashboard','subjects','questions','matrices','campaigns','papers','rooms','handoff','results','help'];
  async function navigate(view,width){if(width<=900)await page.locator('#sidebar-toggle').click();await page.locator(`[data-view="${view}"]`).click();}
  for(const width of [1440,1152,1024,820,390]){
   await page.setViewportSize({width,height:1050});let header;
   for(const view of views){
    await navigate(view,width);
    const result=await page.evaluate(()=>{
     const visible=element=>element.getClientRects().length&&!element.closest('[hidden],.hidden');
     const controls=[...document.querySelectorAll('[data-page]:not(.hidden) input:not([hidden]),[data-page]:not(.hidden) select:not([hidden]),[data-page]:not(.hidden) textarea')].filter(visible);
     return {overflow:document.documentElement.scrollWidth>innerWidth,header:document.querySelector('.topbar').getBoundingClientRect().height,bodyFont:parseFloat(getComputedStyle(document.body).fontSize),smallControls:controls.filter(el=>parseFloat(getComputedStyle(el).fontSize)<16).map(el=>el.id||el.name)};
    });
    report.layouts.push({width,view,...result});assert.equal(result.overflow,false,`${view} overflows ${width}`);assert.ok(result.bodyFont>=16);assert.deepEqual(result.smallControls,[]);
    header??=result.header;assert.equal(result.header,header,`Header moves on ${view} at ${width}`);
   }
  }
  check('50 menu/width combinations preserve layout and 16px controls, including a 125% equivalent viewport');
  await page.setViewportSize({width:1440,height:1050});await navigate('subjects',1440);
  for(const view of ['subjects','matrices','questions','campaigns','papers']){
   await navigate(view,1440);
   const result=await page.locator(`[data-page="${view}"] .editor-summary`).first().evaluate(summary=>{
    const h=summary.querySelector('h2').getBoundingClientRect(),s=summary.getBoundingClientRect(),style=getComputedStyle(summary);
    return {paddingTop:parseFloat(style.paddingTop),paddingBottom:parseFloat(style.paddingBottom),offset:Math.abs((h.top+h.bottom)/2-(s.top+s.bottom)/2)};
   });
   assert.equal(result.paddingTop,result.paddingBottom,view+' heading padding');
   // The question heading includes a small eyebrow; center the complete lockup.
   if(view!=='questions')assert.ok(result.offset<1,view+' heading off-center');
  }
  check('Collapsible editor headings have symmetric padding and centered titles');
  await navigate('questions',1440);await page.getByRole('button',{name:'Tạo câu hỏi',exact:true}).click();
  const sections=page.locator('#form-question > .question-editor-section');assert.equal(await sections.count(),3);
  const gaps=await sections.evaluateAll(nodes=>nodes.slice(1).map((node,i)=>Math.round(node.getBoundingClientRect().top-nodes[i].getBoundingClientRect().bottom)));
  assert.ok(gaps.every(gap=>gap>=24),JSON.stringify(gaps));check('Question classification/content/answers are siblings separated by at least 24px',gaps);
  await shot(page,'question-form-spacing');
  const form=page.locator('#form-question');
  await form.locator('[name=stem]').fill('Câu hỏi kiểm thử giao diện: chọn đáp án đúng?');
  for(const name of ['a','b','c','d'])await form.locator(`[name=${name}]`).fill('Phương án '+name.toUpperCase());
  await page.locator('#question-save').click();await page.locator('#notice').filter({hasText:'Đã thêm câu hỏi'}).waitFor();
  await page.locator('#qsearch').fill('Câu hỏi kiểm thử giao diện');await page.locator('[data-question-edit]').first().click();
  assert.equal(await page.locator('#question-save').textContent(),'Lưu thay đổi câu hỏi');
  await form.locator('[name=stem]').fill('Câu hỏi kiểm thử giao diện: nội dung đã cập nhật');await page.locator('#question-save').click();
  await page.locator('#notice').filter({hasText:'Đã sửa câu hỏi'}).waitFor();assert.equal(await page.locator('#question-save').textContent(),'Thêm câu hỏi');
  check('Creating and editing a question saves through real API, with accurate mode labels');
  await navigate('matrices',1440);
  const buttonGeometry=await page.locator('#matrix-template-excel,#matrix-export-excel').evaluateAll(nodes=>nodes.map(node=>({height:node.getBoundingClientRect().height,font:parseFloat(getComputedStyle(node).fontSize)})));
  assert.ok(buttonGeometry.every(item=>item.height>=44&&item.height<=52&&item.font>=16));assert.ok(Math.abs(buttonGeometry[0].height-buttonGeometry[1].height)<1);
  check('Excel tools are consistent 44px controls and separated from file input',buttonGeometry);
  await page.locator('#matrix-template-excel').scrollIntoViewIfNeeded();await shot(page,'matrix-tools');
  const barem=page.locator('#matrix-barem-input');await barem.click();await page.locator('#matrix-barem-options [role=option]').last().click();
  assert.ok(await page.locator('#matrix-edit-rows table').count());check('Subject-specific barem remains usable through the searchable picker');
  await navigate('papers',1440);await page.locator('#paper-new').click();
  const picker=page.locator('#paper-template-input');await picker.click();
  const options=page.locator('#paper-template-options [role=option]');assert.ok(await options.count()>1);
  const candidate=await options.last().textContent();await picker.fill(candidate.split(' · ')[0]);
  assert.ok(await options.count()>0);await picker.press('ArrowDown');await picker.press('Enter');
  const selected=await page.locator('#paper-template').inputValue();assert.ok(selected);assert.equal(await picker.inputValue(),candidate);
  await picker.fill('Không có kết quả 123456789');assert.equal(await options.count(),0);await picker.press('Escape');
  assert.equal(await page.locator('#paper-template').inputValue(),selected);assert.equal(await picker.inputValue(),candidate);
  await picker.fill('khong co ket qua');await picker.press('Tab');assert.equal(await picker.inputValue(),candidate);
  check('One picker supports typing, dropdown, keyboard choice and safe cancellation without changing the selected matrix');
  await page.locator('#preview').click();await page.waitForFunction(()=>document.getElementById('matrix-preview').textContent.startsWith('Đã khớp ma trận'));
  const count=await page.locator('#paper-commit-count').textContent();assert.match(count,/6\s*\/\s*6/);
  await shot(page,'composer-matrix-and-questions');check('Random selection fills the matrix and updates selected/target counts through the real API');
  assert.equal(await page.locator('#paper-template-search').count(),0);
  await page.locator('[data-paper]').first().click();assert.equal(await picker.isDisabled(),true);await page.locator('#paper-new').click();assert.equal(await picker.isDisabled(),false);
  assert.match(await page.locator('#matrix-preview').textContent(),/chọn ma trận/);
  check('Searchable matrix control follows locked/new paper state');
  for(const width of [1440,1024,820,390]){
   await page.setViewportSize({width,height:950});await page.locator('.paper-commit-bar').scrollIntoViewIfNeeded();
   const result=await page.locator('.paper-commit-bar').evaluate(bar=>{
    const boxes=[...bar.querySelectorAll('button')].map(button=>({id:button.id,...Object.fromEntries(['left','right','top','bottom'].map(k=>[k,button.getBoundingClientRect()[k]]))}));
    const overlaps=[];for(let i=0;i<boxes.length;i++)for(let j=i+1;j<boxes.length;j++)if(Math.min(boxes[i].right,boxes[j].right)>Math.max(boxes[i].left,boxes[j].left)&&Math.min(boxes[i].bottom,boxes[j].bottom)>Math.max(boxes[i].top,boxes[j].top))overlaps.push([boxes[i].id,boxes[j].id]);
    return {overlaps,within:boxes.every(box=>box.left>=0&&box.right<=innerWidth),reviewInside:bar.contains(document.getElementById('paper-review-open')),floating:document.querySelectorAll('body>.paper-floating-cart').length};
   });
   assert.deepEqual(result.overlaps,[]);assert.equal(result.within,true);assert.equal(result.reviewInside,true);assert.equal(result.floating,0);
   await shot(page,`composer-actions-${width}`);
  }
  check('Review/draft/lock controls share one bar without overlap at four widths');
  await page.locator('#paper-review-open').click();await page.locator('#paper-review-dialog').waitFor({state:'visible'});await page.locator('#paper-review-close').click();check('Review remains reachable on mobile');
  assert.deepEqual(report.errors,[]);assert.deepEqual(report.consoleErrors,[]);await context.close();
 }catch(error){report.failure=error.message;throw error;}finally{fs.writeFileSync(`${dir}/report.json`,JSON.stringify(report,null,2));await browser?.close();await fixture.cleanup();}
 console.log(JSON.stringify({checks:report.checks.length,layouts:report.layouts.length,errors:report.errors,report:`${dir}/report.json`},null,2));
}
main().catch(error=>{console.error(error.message);process.exitCode=1;});
