const fs=require('node:fs'),assert=require('node:assert/strict');
const {chromium}=require('playwright-core');
const dir=process.env.FEEDBACK_TEST_OUTPUT||'outputs/ui-feedback';fs.mkdirSync(dir,{recursive:true});
const report={scope:'Temporary real apps. Long headings and draft-status text are DOM stress fixtures; draft restoration and downloads use real APIs.',checks:[],errors:[],consoleErrors:[]};
const check=(name,details)=>report.checks.push({name,details});
async function shot(page,name){await page.screenshot({path:`${dir}/${name}.png`});}
async function main(){
 const {createBrowserFixture}=await import('./browser-fixture.mjs'),fixture=await createBrowserFixture();let browser;
 try{
  const executablePath=process.env.CHROME_BIN||['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(fs.existsSync);
  browser=await chromium.launch({executablePath,headless:true});
  const context=await browser.newContext({viewport:{width:1440,height:1000},reducedMotion:'reduce',acceptDownloads:true}),page=await context.newPage();
  page.on('pageerror',error=>report.errors.push(error.message));page.on('console',message=>{if(message.type()==='error')report.consoleErrors.push(message.text());});
  await page.goto(fixture.officeUrl);await page.locator('#office-user').fill(fixture.access.officeUsername);await page.locator('#office-password').fill(fixture.access.officePassword);await page.locator('#connect').click();await page.locator('#auth-gate').waitFor({state:'hidden'});await page.evaluate(()=>document.fonts.ready);
  async function navigate(view,width=1440){if(width<=900)await page.locator('#sidebar-toggle').click();await page.locator(`[data-view="${view}"]`).click();}
  const token=await page.evaluate(()=>sessionStorage.getItem('office_token'));
  const request=async(path,method='GET',body)=>{const res=await context.request.fetch(fixture.officeUrl+'/api'+path,{method,headers:{Authorization:`Bearer ${token}`},...(body?{data:body}:{})});assert.ok(res.ok(),path+' '+res.status());return res.json();};
  const state=await request('/state');
  for(const width of [1440,1280,1152,1024,820,390]){
   await page.setViewportSize({width,height:1000});
   await page.locator('#draft-indicator').evaluate(node=>{node.textContent='Đã lưu nháp 02:43:01';});
   const geometry=await page.locator('#draft-indicator').evaluate(node=>{
    const box=node.getBoundingClientRect(),head=node.closest('header').getBoundingClientRect(),next=node.nextElementSibling;
    const nextBox=next.getClientRects().length?next.getBoundingClientRect():node.parentElement.querySelector('button').getBoundingClientRect();
    return {overflow:node.scrollWidth>node.clientWidth+1,withinHeader:box.top>=head.top&&box.bottom<=head.bottom,left:box.left,right:box.right,nextLeft:nextBox.left};
   });
   assert.equal(geometry.overflow,false,'draft text clips at '+width);assert.equal(geometry.withinHeader,true);assert.ok(geometry.right<=geometry.nextLeft+1);
   if(width===390)await shot(page,'header-draft-mobile');
  }
  check('Full saved-draft timestamp fits without overlap at six widths');
  await page.setViewportSize({width:1440,height:1000});await navigate('matrices');await page.locator('[data-page=matrices] details.editor-fold > summary').click();await page.locator('[data-page=matrices] details.inline-subfold > summary').click();
  assert.equal(await page.locator('#form-matrix .actions #matrix-new').count(),1);
  const save=await page.locator('#form-matrix [type=submit]').boundingBox(),reset=await page.locator('#matrix-new').boundingBox();assert.ok(Math.abs(save.y-reset.y)<1);
  assert.equal(await page.locator('.file-import-row #matrix-template-excel').count(),1);
  assert.equal(await page.locator('#matrix-export-excel').evaluate(node=>node.closest('.panel').querySelector('h2').textContent.includes('Thư viện')),true);
  check('Save/new actions share one row; import template and library export belong to their own tasks');
  const {readOfficeWorkbook}=await import('../khao-thi/subject-xlsx.mjs'),headers=['Mã ma trận','Tên ma trận','Mã môn','CĐR','Độ khó','Số câu'];
  const rows=[];
  for(const id of ['matrix-template-excel','matrix-export-excel']){
   const waiting=page.waitForEvent('download');await page.locator('#'+id).click();const download=await waiting;
   rows.push(readOfficeWorkbook(fs.readFileSync(await download.path()),headers).length);
  }
  assert.equal(rows[0],0);assert.ok(rows[1]>0);check('Template downloads an empty workbook; export downloads saved allocations',rows);
  const first=page.locator('.matrix-cell').first();await first.fill('5');
  let hint=await first.locator('..').locator('.matrix-availability').textContent();assert.match(hint,/0\s*\/\s*3/);assert.match(hint,/Thiếu 2/);
  await first.fill('0');hint=await first.locator('..').locator('.matrix-availability').textContent();assert.match(hint,/3\s*\/\s*3/);
  assert.match(await page.locator('.matrix-cell').nth(1).locator('..').locator('.matrix-availability').textContent(),/Kho trống/);
  assert.equal((await request('/state')).questions.length,state.questions.length);check('Allocation remainder updates live, flags shortage and preserves the bank');
  const longTitle='MT-CTDL201-10 · Cấu trúc dữ liệu và giải thuật – Tổng hợp đầy đủ sáu mức độ và các chuẩn đầu ra của học phần';
  await page.locator('.matrix-card-header strong').first().evaluate((node,text)=>{node.textContent=text;},longTitle);
  const card=page.locator('.matrix-card-header').first();await card.scrollIntoViewIfNeeded();
  const geometry=await card.evaluate(node=>{
   const text=node.firstElementChild.getBoundingClientRect(),actions=node.querySelector('.actions').getBoundingClientRect(),buttons=[...node.querySelectorAll('.actions button')].map(button=>button.getBoundingClientRect());
   return {textWraps:text.height>44,sharesRow:text.top<actions.bottom&&text.bottom>actions.top,noOverlap:text.right<=actions.left,buttonRows:new Set(buttons.map(box=>Math.round(box.top))).size};
  });assert.equal(geometry.textWraps,true);assert.equal(geometry.sharesRow,true);assert.equal(geometry.noOverlap,true);assert.equal(geometry.buttonRows,1);
  await shot(page,'long-matrix-title');check('Long matrix title wraps while desktop actions stay in one row',geometry);
  await navigate('questions');await page.locator('#question-create-fold > summary').click();await page.locator('#question-import-fold > summary').click();await page.locator('.file-tool-groups').scrollIntoViewIfNeeded();
  const alignment=await page.locator('.file-tool-group .actions').evaluateAll(nodes=>nodes.map(node=>({left:node.getBoundingClientRect().left,button:node.querySelector('button').getBoundingClientRect().left})));
  assert.ok(alignment.every(item=>Math.abs(item.left-item.button)<1));await shot(page,'question-file-tools');check('Question import/export tools align to their group labels');
  // Recreate an older draft: templateId was present but paperMatrixOverride did not exist.
  const saved=state.papers[0],matrix=state.matrices.find(m=>m.id===saved.templateId);
  const draft={form:{title:'Đề nháp cũ để kiểm thử',subjectId:saved.subjectId},paperCampaign:saved.campaignId,templateId:matrix.id,selectedIds:saved.selectedIds,activePaper:null};
  await request('/ui-drafts','PUT',{section:'papers',payload:draft});await page.reload();await page.locator('#auth-gate').waitFor({state:'hidden'});await navigate('papers');
  assert.equal(await page.locator('#paper-template').inputValue(),matrix.id);assert.match(await page.locator('#paper-commit-count').textContent(),/6\s*\/\s*6/);assert.equal(await page.locator('#finalize-paper').isDisabled(),false);
  check('Older new-paper draft recovers its selected matrix and correct 6/6 target');
  // Missing-template drafts keep the basket but never imply a target of zero or allow locking.
  await request('/ui-drafts','PUT',{section:'papers',payload:{...draft,templateId:''}});await page.reload();await page.locator('#auth-gate').waitFor({state:'hidden'});await navigate('papers');
  assert.equal(await page.locator('#paper-commit-count').textContent(),'6 câu trong giỏ');assert.equal(await page.locator('#finalize-paper').isDisabled(),false);assert.equal(await page.locator('#save-paper').isDisabled(),true);
  assert.match(await page.locator('#paper-commit-help').textContent(),/Chọn ma trận/);await page.locator('#paper-review-open').click();await page.locator('#paper-review-dialog').waitFor({state:'visible'});assert.match(await page.locator('#paper-review-body').textContent(),/6 câu trong giỏ · Chưa chọn ma trận/);await page.locator('#paper-review-close').click();
  check('Missing matrix shows a clear instruction, preserves six chosen questions and prevents invalid saves');
  for(const width of [1440,1024,820,390]){
   await page.setViewportSize({width,height:1000});
   for(const scroll of [0,900,100000]){
    await page.evaluate(y=>window.scrollTo(0,y),scroll);await page.waitForTimeout(50);
    const box=await page.locator('.paper-commit-bar').boundingBox();assert.ok(box.y>=0&&box.y+box.height<=1000);assert.ok(box.x>=0&&box.x+box.width<=width);
   }
   const height=await page.locator('.paper-commit-bar').evaluate(node=>node.getBoundingClientRect().height);
   const reserved=await page.locator('[data-page=papers]').evaluate(node=>parseFloat(getComputedStyle(node).paddingBottom));assert.ok(reserved>=height);
   await shot(page,`fixed-actions-${width}`);
  }
  check('Combined basket/save bar stays at the viewport bottom throughout scrolling, with reserved page space');
  await navigate('campaigns',390);assert.equal(await page.locator('.paper-commit-bar').isVisible(),false);check('Action bar hides when leaving the paper screen');
  assert.deepEqual(report.errors,[]);assert.deepEqual(report.consoleErrors,[]);await context.close();
 }catch(error){report.failure=error.message;throw error;}finally{fs.writeFileSync(`${dir}/report.json`,JSON.stringify(report,null,2));await browser?.close();await fixture.cleanup();}
 console.log(JSON.stringify({checks:report.checks.length,errors:report.errors,report:`${dir}/report.json`},null,2));
}
main().catch(error=>{console.error(error.message);process.exitCode=1;});
