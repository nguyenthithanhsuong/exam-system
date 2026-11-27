const assert=require('node:assert/strict'),fs=require('node:fs');
const {chromium}=require('playwright-core');
async function main(){
 const {createBrowserFixture}=await import('./browser-fixture.mjs'),fixture=await createBrowserFixture();let browser;
 try{
 const executablePath=process.env.CHROME_BIN||['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(fs.existsSync);
 browser=await chromium.launch({executablePath,headless:true});
 const page=await browser.newPage({viewport:{width:1366,height:768},reducedMotion:'reduce'}),errors=[];page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(6000);
 await page.goto(fixture.officeUrl);await page.locator('#office-user').fill(fixture.access.officeUsername);await page.locator('#office-password').fill(fixture.access.officePassword);await page.locator('#connect').click();await page.locator('#auth-gate').waitFor({state:'hidden'});
 await page.locator('[data-view=subjects]').click();await page.locator('[data-subject-detail]').first().click();
 const drawer=page.locator('#subject-detail-dialog');let box=await drawer.boundingBox();assert.equal(box.y,0);assert.equal(Math.round(box.height),768);await page.locator('#subject-detail-close').click();
 await page.locator('#subject-open-create').click();await page.locator('#form-subject [name=code]').fill('UI-FOLLOWUP');await page.locator('#form-subject [name=name]').fill('Môn kiểm thử');await page.locator('.outcome-code').first().fill('CLO1');await page.locator('.outcome-title').first().fill('Kiểm thử');
 await page.locator('#form-subject button.btn').filter({hasText:'Lưu môn học'}).click();await page.locator('#handoff-confirm-dialog').waitFor({state:'visible'});await page.locator('#handoff-cancel').click();assert.equal(await page.locator('#form-subject [name=code]').inputValue(),'UI-FOLLOWUP');
 await page.locator('#form-subject button.btn').filter({hasText:'Lưu môn học'}).click();await page.locator('#handoff-accept').click();await page.locator('#notice').filter({hasText:'Đã tạo môn học'}).waitFor();await page.waitForFunction(()=>!document.querySelector('[data-page=subjects] details.editor-fold').open);
 assert.equal(await page.locator('#notice-dismiss').evaluate(e=>e.parentElement.id),'notice');assert.equal(await page.locator('#notice-dismiss').evaluate(e=>getComputedStyle(e).position),'static');await page.locator('#notice-dismiss').click();assert.equal(await page.locator('#notice').isVisible(),false);
 await page.locator('[data-view=rooms]').click();await page.locator('[data-room-detail]').first().click();box=await page.locator('#room-detail-dialog').boundingBox();assert.equal(Math.round(box.x+box.width),1366);assert.equal(Math.round(box.y),0);assert.equal(Math.round(box.height),768);assert.equal(await page.locator('.room-student-choice:checked').count(),6);await page.locator('#room-roster-search').fill('khong-ton-tai');assert.equal(await page.locator('.room-student-choice:checked').count(),6);await page.locator('#room-detail-close').click();
 await page.locator('[data-view=handoff]').click();assert.equal(await page.locator('#result-file').evaluate(e=>e.multiple),true);
 assert.deepEqual(errors,[]);console.log('PASS: subject create/cancel/confirm/collapse; banner X; full-height subject and room drawers; roster table; multi-file input');
 }finally{await browser?.close();await fixture.cleanup();}
}
main().catch(e=>{console.error(e);process.exitCode=1;});
