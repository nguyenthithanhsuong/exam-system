const fs=require('node:fs'),assert=require('node:assert/strict');
const {chromium}=require('playwright-core');
const dir=process.env.LAN_LAYOUT_OUTPUT||'outputs/ui-lan-layout';fs.mkdirSync(dir,{recursive:true});
const report={scope:'Real temporary LAN package and role logins; fictional students. No local preview data.',layouts:[],errors:[],consoleErrors:[]};
async function main(){
 const {createBrowserFixture}=await import('./browser-fixture.mjs'),fixture=await createBrowserFixture({prepareRoom:true});let browser;
 try{
  const executablePath=process.env.CHROME_BIN||['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(fs.existsSync);
  browser=await chromium.launch({executablePath,headless:true});
  for(const role of ['proctor','admin','operator','student']){
   const context=await browser.newContext({viewport:{width:1440,height:1000},reducedMotion:'reduce'}),page=await context.newPage();
   page.on('pageerror',error=>report.errors.push(error.message));page.on('console',message=>{if(message.type()==='error')report.consoleErrors.push(message.text());});
   const access=fixture.access,code=role==='admin'?access.lanAdminCode:access[role+'Code'],pin=role==='admin'?access.lanAdminPin:access[role+'Pin'];
   await page.goto(fixture.lanUrl);await page.locator('#room-login-code').fill(code);await page.locator('#room-login-pin').fill(pin);await page.locator('#room-login [type=submit]').click();await page.locator('#role-gate').waitFor({state:'hidden'});
   if(role==='proctor'){page.once('dialog',dialog=>dialog.accept());await page.locator('#room-start').click();await page.waitForFunction(()=>document.getElementById('room-start').disabled);}
   if(role==='student')await page.locator('#student-exam').waitFor({state:'visible'});
   if(role==='admin'){
    await page.locator('.lan-status-number').first().waitFor();
    const values=await page.locator('.lan-status-number').evaluateAll(nodes=>nodes.map(node=>parseFloat(getComputedStyle(node).fontSize)));
    assert.equal(values.length,3);assert.ok(values.every(size=>size>=32));
    const gap=await page.evaluate(()=>document.getElementById('admin-info').getBoundingClientRect().top-document.getElementById('admin-status').getBoundingClientRect().bottom);
    assert.ok(gap>=24);report.adminStats={fontSizes:values,gap};
   }
   const views=await page.locator('#role-nav [data-view]').evaluateAll(nodes=>nodes.map(node=>node.dataset.view));
   for(const width of [1440,1024,390]){
    await page.setViewportSize({width,height:1000});
    for(const view of views){
     if(width<=900)await page.locator('#sidebar-toggle').click();await page.locator(`#role-nav [data-view="${view}"]`).click();
     const geometry=await page.evaluate(()=>{
      const overlaps=[];
      for(const actions of document.querySelectorAll('.actions')){
       if(!actions.getClientRects().length)continue;
       const buttons=[...actions.querySelectorAll('button')].filter(node=>node.getClientRects().length).map(node=>({id:node.id,box:node.getBoundingClientRect()}));
       for(let i=0;i<buttons.length;i++)for(let j=i+1;j<buttons.length;j++){const a=buttons[i].box,b=buttons[j].box;if(Math.min(a.right,b.right)>Math.max(a.left,b.left)+1&&Math.min(a.bottom,b.bottom)>Math.max(a.top,b.top)+1)overlaps.push([buttons[i].id,buttons[j].id]);}
      }
      return {overflow:document.documentElement.scrollWidth>innerWidth,header:document.querySelector('.topbar').getBoundingClientRect().height,bodyFont:parseFloat(getComputedStyle(document.body).fontSize),overlaps};
     });
     report.layouts.push({role,view,width,...geometry});assert.equal(geometry.overflow,false,`${role}/${view} overflow at ${width}`);assert.deepEqual(geometry.overlaps,[]);assert.ok(geometry.bodyFont>=16);
     if(view===role&&width!==1024)await page.screenshot({path:`${dir}/${role}-${width}.png`});
    }
   }
   await context.close();
  }
  assert.deepEqual(report.errors,[]);assert.deepEqual(report.consoleErrors,[]);
 }catch(error){report.failure=error.message;throw error;}finally{fs.writeFileSync(`${dir}/report.json`,JSON.stringify(report,null,2));await browser?.close();await fixture.cleanup();}
 console.log(JSON.stringify({layouts:report.layouts.length,errors:report.errors,report:`${dir}/report.json`},null,2));
}
main().catch(error=>{console.error(error.message);process.exitCode=1;});
