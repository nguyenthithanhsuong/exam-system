const fs=require('node:fs'),assert=require('node:assert/strict');
const {chromium}=require('playwright-core');
const dir='outputs/ui-exam-flow';fs.mkdirSync(dir,{recursive:true});
async function main(){
 const {createBrowserFixture}=await import('./browser-fixture.mjs');
 const fixture=await createBrowserFixture({prepareRoom:true}),{access,officeUrl,lanUrl}=fixture;
 const report={scope:'Real temporary HTTP servers, SQLite and browser actions. No mocked API responses; no production/local preview database.',checks:[],errors:[],consoleErrors:[],externalRequests:[]};
 let browser;
 const check=name=>report.checks.push(name);
 try{
  const executablePath=process.env.CHROME_BIN||['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(file=>fs.existsSync(file));
  browser=await chromium.launch({executablePath,headless:true});
  const context=await browser.newContext({viewport:{width:1366,height:950},reducedMotion:'reduce',acceptDownloads:true});
  await context.route('**/*',route=>{const url=new URL(route.request().url());if(['http:','https:'].includes(url.protocol)&&!['127.0.0.1','localhost'].includes(url.hostname)){report.externalRequests.push(route.request().url());return route.abort();}return route.continue();});
  function watch(page){page.on('pageerror',e=>report.errors.push(e.message));page.on('console',message=>{if(message.type()==='error')report.consoleErrors.push(message.text());});}
  async function lanLogin(role){const page=await context.newPage();watch(page);await page.goto(lanUrl);const [code,pin]=role==='admin'?[access.lanAdminCode,access.lanAdminPin]:role==='operator'?[access.operatorCode,access.operatorPin]:role==='proctor'?[access.proctorCode,access.proctorPin]:[access.studentCode,access.studentPin];await page.locator('#room-login-code').fill(code);await page.locator('#room-login-pin').fill(pin);await page.locator('#room-login [type=submit]').click();await page.locator('#role-gate').waitFor({state:'hidden'});return page;}
  const proctor=await lanLogin('proctor');proctor.once('dialog',dialog=>dialog.accept());await proctor.locator('#room-start').click();await proctor.waitForFunction(()=>document.getElementById('room-start').disabled);check('Giám thị bắt đầu ca thi thật trên fixture');
  const student=await lanLogin('student');await student.locator('#student-exam').waitFor({state:'visible'});
  const question=student.locator('#questions .list-item').first(),radio=question.locator('input[type=radio]').first();await radio.check();await question.locator('.notice').filter({hasText:'Đã lưu'}).waitFor();
  assert.equal(await student.locator('#questions .correct').count(),0);await student.screenshot({path:`${dir}/student-answer.png`});check('Sinh viên làm bài, lưu đáp án và không thấy đáp án đúng');
  await student.reload();await student.locator('#room-login-code').fill(access.studentCode);await student.locator('#room-login-pin').fill(access.studentPin);await student.locator('#room-login [type=submit]').click();await student.locator('#student-exam').waitFor({state:'visible'});assert.equal(await student.locator('#questions .list-item').first().locator('input[type=radio]').first().isChecked(),true);check('Tải lại/đăng nhập lại giữ đáp án đã lưu trong SQLite');
  await proctor.locator('#refresh').click();await proctor.locator('.lan-monitor-table tbody tr').first().waitFor();assert.match(await proctor.locator('.lan-monitor-table tbody tr').first().textContent(),/1\/6/);await proctor.screenshot({path:`${dir}/proctor-monitor.png`});check('Giám thị thấy tiến độ đúng từ API thực');
  const before=await student.locator('#exam-deadline').textContent(),operator=await lanLogin('operator');
  await operator.locator('#extend-form [name=studentCode]').fill(access.studentCode);await operator.locator('#extend-form [name=minutes]').fill('1');await operator.locator('#extend-form [name=reason]').fill('Gia hạn cho phép thử trình duyệt');await operator.locator('#extend-form button').click();await operator.locator('#notice').filter({hasText:'Đã cộng giờ'}).waitFor();
  await student.waitForFunction(previous=>document.getElementById('exam-deadline').textContent!==previous,before,{timeout:20000});check('Gia hạn thực được phản ánh qua heartbeat mà không tải lại bài');
  await student.locator('#student-incident-message').fill('Sự cố giả lập để kiểm thử giao diện');await student.locator('#student-report-submit').click();await student.locator('#notice').filter({hasText:'Đã gửi sự cố'}).waitFor();assert.equal(await student.locator('#student-incident-message').inputValue(),'');check('Báo sự cố thực thành công và reset form đúng');
  student.once('dialog',dialog=>dialog.accept());await student.locator('#submit-exam').click();await student.locator('#student-exam').waitFor({state:'hidden'});check('Nộp bài khóa màn hình làm bài');
  const admin=await lanLogin('admin');await admin.waitForFunction(()=>!document.getElementById('export-result').disabled);const resultDownload=admin.waitForEvent('download');await admin.locator('#export-result').click();const result=await resultDownload;
  const office=await context.newPage();watch(office);await office.goto(officeUrl);await office.locator('#office-user').fill(access.officeUsername);await office.locator('#office-password').fill(access.officePassword);await office.locator('#connect').click();await office.locator('#auth-gate').waitFor({state:'hidden'});await office.locator('[data-view=handoff]').click();
  await office.locator('#result-file').setInputFiles({name:result.suggestedFilename(),mimeType:'application/json',buffer:fs.readFileSync(await result.path())});await office.locator('#import-results').click();await office.locator('#handoff-confirm-dialog').waitFor({state:'visible'});
  const receiptDownload=office.waitForEvent('download');await office.locator('#handoff-accept').click();const receipt=await receiptDownload;await office.locator('#notice').filter({hasText:'Đã nhận 1 bài'}).waitFor();check('Xuất kết quả LAN và nhập Khảo thí qua file mã hóa bằng UI');
  await office.locator('[data-view=results]').click();await office.locator('#show-results').click();await office.locator('.result-stats strong').first().waitFor();assert.equal(await office.locator('.result-stats strong').first().textContent(),'1');await office.screenshot({path:`${dir}/office-results.png`});check('Kết quả Khảo thí hiển thị bài đã nhận');
  await admin.locator('#receipt-file').setInputFiles({name:receipt.suggestedFilename(),mimeType:'application/json',buffer:fs.readFileSync(await receipt.path())});await admin.locator('#import-receipt').click();await admin.waitForFunction(()=>!document.getElementById('purge').disabled);check('LAN xác thực biên nhận từ Khảo thí');
  await admin.locator('#purge-confirm').fill('PURGE_'+access.roomCode);admin.once('dialog',dialog=>dialog.accept());await admin.locator('#purge').click();
  await admin.locator('#notice').filter({hasText:'Đã dọn sạch'}).waitFor();
  await admin.waitForFunction(()=>document.getElementById('admin-package-details').textContent.startsWith('Chưa nhập gói thi'));
  const health=await context.request.get(lanUrl+'/api/health');assert.equal((await health.json()).hasBundle,false);check('Dọn dữ liệu fixture chỉ sau khi có biên nhận hợp lệ');
  assert.deepEqual(report.errors,[]);assert.deepEqual(report.consoleErrors,[]);assert.deepEqual(report.externalRequests,[]);await context.close();
 }catch(error){report.failure=error.message;throw error;}finally{fs.writeFileSync(`${dir}/report.json`,JSON.stringify(report,null,2));await browser?.close();await fixture.cleanup();}
 console.log(JSON.stringify(report,null,2));
}
main().catch(error=>{console.error(error.message);process.exitCode=1;});
