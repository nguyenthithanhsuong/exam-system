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
    p.on('dialog',d=>d.accept());await p.locator('#switch-role').click();await p.locator('#role-gate').waitFor({state:'visible'});assert.deepEqual(errors,[]);
   }finally{await p.close();}
  }
 }finally{await browser.close();}
}
