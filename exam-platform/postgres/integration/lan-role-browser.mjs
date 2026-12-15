import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
import {existsSync} from 'node:fs';
// Called by the real five-room fixture, never against normal credentials.
export async function lanRoleBrowser(base,accounts){
 const executable=process.env.CHROME_BIN||['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(existsSync);
 const browser=await chromium.launch({headless:true,...(executable?{executablePath:executable}:{})});
 try{
  const lobby=await browser.newPage();await lobby.goto(base+'/');await lobby.locator('.lan-room-card').first().waitFor();assert.equal(await lobby.locator('.lan-room-card').count(),5);await lobby.close();
  for(const account of accounts){const p=await browser.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
   try{
    assert.equal((await p.goto(base+account.path)).status(),200);
    await p.locator('#room-login').waitFor({state:'visible'});
    assert.equal(await p.locator('#room-login-role').inputValue(),account.role);
    await p.locator('#room-login-code').fill(account.code);await p.locator('#room-login-pin').fill(account.pin);
    const response=p.waitForResponse(r=>r.url().endsWith('/api/auth')&&r.request().method()==='POST');
    await p.locator('#room-login [type=submit]').click();const r=await response;assert.equal(r.status(),200);assert.equal((await r.json()).role,account.role);
    await p.locator('#role-gate').waitFor({state:'hidden'});await p.locator(`[data-page="${account.view}"]`).waitFor({state:'visible'});
    const labels={ADMIN:'Admin',CHAIR:'Chủ tịch',PROCTOR:'Giám thị',STUDENT:'Sinh viên'};
    assert.equal(await p.locator('#active-role-badge').textContent(),`Vai trò: ${labels[account.role]}`);
    if(account.role==='ADMIN'){
     assert.equal(await p.locator('#role-brand').textContent(),'Admin');
     assert.deepEqual(await p.locator('#role-nav button').allTextContents(),['Đăng ký key kỳ thi','Tổng quan thiết bị','Thông báo thiết bị']);
     assert.equal(await p.locator('#campaign-key-file').getAttribute('accept'),'.key');
     await p.locator('#campaign-key-file').setInputFiles({name:'wrong.json',mimeType:'application/json',buffer:Buffer.from('{}')});
     await p.locator('#register-campaign-key').click();
     await p.locator('#notice-text').filter({hasText:'(.key)'}).waitFor();
     await p.locator('#campaign-key-file').setInputFiles({name:'invalid.key',mimeType:'application/octet-stream',buffer:Buffer.from('{}')});
     const invalid=p.waitForResponse(r=>r.url().endsWith('/api/admin/register-campaign')&&r.request().method()==='POST');
     await p.locator('#register-campaign-key').click();assert.equal((await invalid).status(),400);

     assert.equal(await p.locator('#package-file,#import-package,#export-result,#close-package').count(),0);
     await p.locator('[data-view="admin-devices"]').click();await p.locator('#admin-devices-summary table').waitFor();
     await p.locator('[data-view="admin-notices"]').click();await p.locator('#admin-device-notices p').first().waitFor();
     await p.reload();await p.locator('[data-page="admin"]').waitFor({state:'visible'});
     assert.equal(await p.locator('#active-role-badge').textContent(),'Vai trò: Admin');
    }
    if(account.role==='CHAIR')await p.locator('#chair-package-file').waitFor({state:'visible'});
    p.on('dialog',d=>d.accept());await p.locator('#switch-role').click();await p.locator('#role-gate').waitFor({state:'visible'});assert.deepEqual(errors,[]);
   }finally{await p.close();}
  }
 }finally{await browser.close();}
}
