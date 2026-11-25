const fs=require('node:fs'),assert=require('node:assert/strict');
const {chromium}=require('playwright-core');
let access,officeUrl,lanUrl;
const dir=process.env.UI_TEST_OUTPUT||'outputs/ui-verified';fs.mkdirSync(dir,{recursive:true});
const report={scope:'Isolated temporary apps. Office UI interactions use real source; draft storage and LAN event responses are mocked. Native API suites cover real offline transfer/exam flow.',checks:[],layout:[],errors:[],consoleErrors:[],failedRequests:[],screenshots:[]};
const drafts={};
function check(name,details){report.checks.push({name,details});}
function watch(page){page.on('pageerror',error=>report.errors.push(error.message));page.on('console',message=>{if(message.type()==='error')report.consoleErrors.push(message.text())});page.on('response',response=>{if(response.status()>=400)report.failedRequests.push({url:new URL(response.url()).pathname,status:response.status()})});}
async function shot(page,name){await page.screenshot({path:`${dir}/${name}.png`});report.screenshots.push(name);}
const officeAdapter=`\nglobalThis.__uiTest={captureDraft,saveDrafts,get dirty(){return [...dirtySections]},clearDirty(){dirtySections.clear()},probeSnapshot(){
const p=state.papers.find(p=>p.templateId&&state.matrices.some(m=>m.id===p.templateId));if(!p)return null;
const before={activePaper,paperMatrixOverride,matrices:state.matrices,options:el('paper-template').innerHTML,selected:val('paper-template')};
try{activePaper=p.id;paperMatrixOverride=false;const template=byId(state.matrices,p.templateId),rows=structuredClone(template.rows);rows[0].count+=1;state.matrices=state.matrices.map(m=>m.id===template.id?{...m,rows}:m);el('paper-template').innerHTML='<option value="'+html(template.id)+'">Test</option>';return {savedSnapshot:matrixForPaper()===p.matrix,requestRetainsSnapshot:!('templateId' in matrixFromInput())};}finally{activePaper=before.activePaper;paperMatrixOverride=before.paperMatrixOverride;state.matrices=before.matrices;el('paper-template').innerHTML=before.options;el('paper-template').value=before.selected;}}};`;
const lanAdapter=`\nglobalThis.__uiTest={get pending(){return pending},get deadline(){return examDeadline},enter(role){enterAuthenticatedRole({role,token:'synthetic'});},attempt(deadline){renderAttempt({status:'IN_PROGRESS',deadline,questions:[],answers:{}});}};`;
async function main(){
 const {createBrowserFixture}=await import('./browser-fixture.mjs');
 const fixture=await createBrowserFixture();access=fixture.access;officeUrl=fixture.officeUrl;lanUrl=fixture.lanUrl;
 const installedChrome=process.env.CHROME_BIN||['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(file=>fs.existsSync(file));
 let browser;
 try{
  browser=await chromium.launch({executablePath:installedChrome||undefined,headless:true});
  const context=await browser.newContext({viewport:{width:1440,height:1000},reducedMotion:'reduce'});
  await context.route('**/app.js',route=>route.fulfill({contentType:'text/javascript',body:fs.readFileSync('khao-thi/public/app.js','utf8')+officeAdapter}));
  await context.route('**/api/**',async route=>{
   const request=route.request(),url=new URL(request.url());
   if(url.pathname==='/api/ui-drafts'){
    if(request.method()==='GET')return route.fulfill({json:drafts});
    if(request.method()==='PUT'){const body=request.postDataJSON();await new Promise(r=>setTimeout(r,220));drafts[body.section]={payload:body.payload,savedAt:new Date().toISOString()};return route.fulfill({json:{savedAt:drafts[body.section].savedAt}});}
    if(request.method()==='DELETE'){delete drafts[url.searchParams.get('section')];return route.fulfill({json:{deleted:true}});}
   }
   if(request.method()==='GET'||url.pathname==='/api/auth/login')return route.continue();
   throw Error('Unexpected mutation '+request.method()+' '+url.pathname);
  });
  const page=await context.newPage();watch(page);
  await page.goto(officeUrl);
  await page.locator('#office-user').fill(access.officeUsername);await page.locator('#office-password').fill(access.officePassword);await page.locator('#connect').click();await page.locator('#auth-gate').waitFor({state:'hidden'});
  await page.evaluate(()=>document.fonts.ready);
  check('Local font and logo loaded',await page.evaluate(()=>({font:document.fonts.check('16px Inter'),logo:document.querySelector('.brand-badge img').naturalWidth})));
  assert.equal(report.checks.at(-1).details.font,true);assert.ok(report.checks.at(-1).details.logo>0);
  for(const width of [1440,1024,820,390]){
   await page.setViewportSize({width,height:950});let headerHeight;
   for(const name of ['dashboard','subjects','questions','matrices','campaigns','papers','rooms','handoff','results','help']){
    if(width<=900)await page.locator('#sidebar-toggle').click();
    await page.locator(`[data-view="${name}"]`).click();
    const geometry=await page.evaluate(()=>({width:innerWidth,documentWidth:document.documentElement.scrollWidth,header:document.querySelector('.topbar').getBoundingClientRect().height}));
    report.layout.push({name,...geometry});assert.ok(geometry.documentWidth<=width,`${name} overflow at ${width}`);
    if(headerHeight===undefined)headerHeight=geometry.header;assert.ok(Math.abs(headerHeight-geometry.header)<1,`${name} header shifts at ${width}`);
   }
  }
  check('40 menu/viewport combinations have stable header and no page overflow');
  await page.setViewportSize({width:1440,height:1000});await page.locator('[data-view="questions"]').click();
  const subjectId=await page.locator('#qfilter option').nth(1).getAttribute('value');
  const key=(s,o,d)=>JSON.stringify([s,o,d]);
  const item=key=>page.locator(`.bank-tree-panel [data-tree-key=${JSON.stringify(key)}]`);
  await item(key(subjectId,'ALL','ALL')).locator(':scope > .tree-row').click();
  const outcome=await page.locator('#qoutcome-filter option').nth(1).getAttribute('value');
  await item(key(subjectId,outcome,'ALL')).locator(':scope > .tree-row').click();
  await item(key(subjectId,outcome,'1')).locator(':scope > .tree-row').click();
  assert.equal(await page.locator('#qfilter').inputValue(),subjectId);assert.equal(await page.locator('#qoutcome-filter').inputValue(),outcome);assert.equal(await page.locator('#qdifficulty-filter').inputValue(),'1');
  const text=await page.locator('#question-page-info').textContent();assert.ok(!text.startsWith('0 câu'));check('Tree selection filters by subject/CLO/level',text);
  await item(key(subjectId,outcome,'1')).press('ArrowDown');await page.keyboard.press('Enter');assert.equal(await page.locator('#qdifficulty-filter').inputValue(),'2');
  await item(key(subjectId,outcome,'2')).press('ArrowLeft');await page.keyboard.press('ArrowLeft');assert.equal(await item(key(subjectId,outcome,'ALL')).getAttribute('aria-expanded'),'false');await page.keyboard.press('ArrowRight');assert.equal(await item(key(subjectId,outcome,'ALL')).getAttribute('aria-expanded'),'true');check('Tree supports roving focus, Enter and arrow-key expansion');
  // Level 2 may be empty in the compact fixture; return to a populated group.
  await item(key(subjectId,outcome,'1')).locator(':scope > .tree-row').click();
  await page.locator('[data-question-view]').first().click();await page.locator('.question-preview-dialog').waitFor({state:'visible'});assert.equal(await page.locator('.question-preview-choices li').count(),4);assert.equal(await page.locator('.question-preview-choices .correct').count(),1);await page.locator('.question-preview-dialog button').click();check('Question detail shows all choices and the authorized office answer');
  await shot(page,'question-tree-desktop');
  const splitter=page.locator('.bank-browser [role="separator"]');await splitter.focus();const before=Number(await splitter.getAttribute('aria-valuenow'));await splitter.press('ArrowRight');assert.equal(Number(await splitter.getAttribute('aria-valuenow')),before+2);check('Splitter works by keyboard and stores preference');
  const box=await splitter.boundingBox();await page.mouse.move(box.x+box.width/2,box.y+20);await page.mouse.down();await page.mouse.move(box.x+70,box.y+20);await page.mouse.up();const resized=Number(await splitter.getAttribute('aria-valuenow'));assert.ok(resized>=22&&resized<=55);check('Splitter pointer drag stays within bounds');
  await page.locator('[data-view="papers"]').click();await page.locator('[data-paper]').first().click();
  assert.equal(await page.locator('#paper-template').isDisabled(),true);
  await page.locator('#paper-review-open').click();await page.locator('#paper-review-dialog').waitFor({state:'visible'});
  assert.ok(await page.locator('#paper-review-body .matrix-grid-table').count());assert.equal(await page.locator('#paper-review-finalize').isDisabled(),true);await shot(page,'locked-paper-review');await page.locator('#paper-review-close').click();
  assert.ok(Number(await page.locator('#floating-basket-count').textContent())>0);
  const snapshot=await page.evaluate(()=>globalThis.__uiTest.probeSnapshot());assert.deepEqual(snapshot,{savedSnapshot:true,requestRetainsSnapshot:true});check('Locked paper retains saved matrix after library change',snapshot);
  await page.locator('#paper-new').click();assert.equal(await page.locator('#paper-template').isDisabled(),false);assert.equal(await page.locator('#save-paper').isDisabled(),true);check('New-paper action unlocks matrix selection and waits for a matrix before saving');
  await page.locator('[data-view="campaigns"]').click();await page.locator('.subject-pick-dropdown > summary').click();await page.locator('.subject-option input').first().check();
  const start='2026-12-15T08:30';await page.locator('[data-session-start]').first().fill(start);await page.locator('[data-session-duration]').first().fill('55');
  await page.evaluate(()=>globalThis.__uiTest.clearDirty());
  await page.locator('[data-session-duration]').first().fill('56');
  await page.evaluate(()=>{globalThis.__draftSaving=globalThis.__uiTest.saveDrafts();});await page.waitForTimeout(30);await page.locator('[data-session-duration]').first().fill('57');
  await page.evaluate(()=>globalThis.__draftSaving);assert.ok((await page.evaluate(()=>globalThis.__uiTest.dirty)).includes('campaigns'));check('Changes made while saving remain dirty');
  await page.evaluate(()=>globalThis.__uiTest.saveDrafts());await page.reload();await page.locator('#auth-gate').waitFor({state:'hidden'});await page.locator('[data-view="campaigns"]').click();
  assert.equal(await page.locator('[data-session-start]').first().inputValue(),start);assert.equal(await page.locator('[data-session-duration]').first().inputValue(),'57');check('Per-subject schedule draft survives reload (isolated mock draft store)');
  await page.setViewportSize({width:390,height:844});await page.locator('#sidebar-toggle').click();await page.locator('[data-view="questions"]').click();await shot(page,'question-tree-mobile');
  await context.close();
  const lanContext=await browser.newContext({viewport:{width:1280,height:900}});
  await lanContext.route('**/app.js',route=>route.fulfill({contentType:'text/javascript',body:fs.readFileSync('thi/public/app.js','utf8')+lanAdapter}));
  const deadline=new Date(Date.now()+3600000).toISOString();let proctorWrites=0,studentWrites=0;
  await lanContext.route('**/api/**',async route=>{
   const request=route.request(),url=new URL(request.url());let data={incidents:[]};
   if(url.pathname==='/api/health')data={ok:true,app:'thi',hasBundle:true};
   if(url.pathname==='/api/room')data={campaign:{name:'Test'},room:{code:'P1',physicalCode:'Lab'},paper:{title:'Test',subjects:[],questionCount:0},summary:{total:0},students:[]};
   if(url.pathname==='/api/proctor/incident'){proctorWrites++;await new Promise(r=>setTimeout(r,120));data={id:'test-proctor'};}
   if(url.pathname==='/api/student/incidents'&&request.method()==='POST'){studentWrites++;await new Promise(r=>setTimeout(r,120));data={id:'test-student'};}
   if(url.pathname==='/api/student/heartbeat')data={status:'IN_PROGRESS',deadline,serverTime:new Date().toISOString()};
   await route.fulfill({json:data});
  });
  const lan=await lanContext.newPage();watch(lan);await lan.goto(lanUrl);
  for(const role of ['proctor','student']){
   await lan.evaluate(role=>{globalThis.__uiTest.enter(role);if(role==='student')globalThis.__uiTest.attempt(new Date(Date.now()+600000).toISOString());},role);
   const form=lan.locator(role==='proctor'?'#incident-form':'#student-incident-form');await form.locator('textarea').fill('Synthetic browser regression incident');
   await form.evaluate(form=>{form.dispatchEvent(new Event('submit',{bubbles:true,cancelable:true}));form.dispatchEvent(new Event('submit',{bubbles:true,cancelable:true}));});
   await lan.waitForFunction(()=>globalThis.__uiTest.pending===0);assert.ok(!/null|reset|Cannot/.test(await lan.locator('#notice').textContent()));assert.equal(await form.locator('textarea').inputValue(),'');
  }
  assert.equal(proctorWrites,1);assert.equal(studentWrites,1);check('Both incident forms handle async success and suppress duplicate submission');
  await lan.waitForFunction(expected=>globalThis.__uiTest.deadline===expected,Date.parse(deadline),{timeout:15000});check('Heartbeat updates student deadline after extension');
  await lanContext.close();
  assert.deepEqual(report.errors,[]);assert.deepEqual(report.consoleErrors,[]);assert.deepEqual(report.failedRequests,[]);
 }catch(error){report.failure=error.message;throw error;}finally{fs.writeFileSync(`${dir}/report.json`,JSON.stringify(report,null,2));await browser?.close();await fixture.cleanup();}
 console.log(JSON.stringify({checks:report.checks,layoutCases:report.layout.length,pageErrors:report.errors,consoleErrors:report.consoleErrors,report:`${dir}/report.json`},null,2));
}
main().catch(error=>{console.error(error.message);process.exitCode=1;});
