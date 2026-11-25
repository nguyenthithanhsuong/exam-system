import test from 'node:test';
import assert from 'node:assert/strict';
import {createBrowserFixture} from './browser-fixture.mjs';

test('both HTTP apps protect public assets/API data and enforce file/auth rate limits', {timeout:45000}, async()=>{
 const fixture=await createBrowserFixture({fileLimit:2});
 const {officeUrl,lanUrl,access}=fixture;
 const json=async(url,path,body,token,headers={})=>{
  const res=await fetch(url+path,{method:'POST',headers:{'Content-Type':'application/json',...(token?{Authorization:`Bearer ${token}`} :{}),...headers},body:JSON.stringify(body)});return {status:res.status,body:await res.json(),headers:res.headers};
 };
 try{
  for(const url of [officeUrl,lanUrl]){
   const page=await fetch(url);assert.equal(page.status,200);assert.doesNotMatch(page.headers.get('content-security-policy'),/unsafe-inline|unsafe-eval/);
   for(const path of ['/.env','/data/khao-thi.sqlite','/ui/../server.mjs','/ui/assets/%2e%2e/.env','/outputs/local-access.json']){
    const res=await fetch(url+path);assert.equal(res.status,404,`${path} must stay private`);assert.ok(!(await res.text()).includes(access.officePassword));
   }
   const font=await fetch(url+'/ui/assets/InterVariable.woff2');assert.equal(font.status,200);assert.equal(font.headers.get('content-type'),'font/woff2');
  }
  assert.equal((await fetch(officeUrl+'/api/state')).status,401);assert.equal((await fetch(lanUrl+'/api/admin/status')).status,401);
  const office=await json(officeUrl,'/api/auth/login',{username:access.officeUsername,password:access.officePassword});assert.equal(office.status,200);
  const admin=await json(lanUrl,'/api/auth',{code:access.lanAdminCode,pin:access.lanAdminPin});assert.equal(admin.status,200);
  const room=await fetch(lanUrl+'/api/admin/status',{headers:{Authorization:`Bearer ${admin.body.token}`}});assert.equal(room.status,200);assert.ok(!(await room.text()).includes(access.lanAdminPin));
  const malformed=await fetch(officeUrl+'/api/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:'{bad'});assert.equal(malformed.status,400);
  const large=await json(officeUrl,'/api/auth/login',{password:'x'.repeat(9000)});assert.equal(large.status,413);
  for(const [url,path,token] of [[officeUrl,'/api/secure/exchange/decode',office.body.token],[lanUrl,'/api/admin/import',admin.body.token]]){
   for(let i=0;i<2;i++){const result=await json(url,path,{},token,{'X-Forwarded-For':`fake-${i}`});assert.ok(result.status>=400&&result.status<429);}
   const limited=await json(url,path,{},token,{'X-Forwarded-For':'bypass'});assert.equal(limited.status,429);assert.ok(Number(limited.headers.get('retry-after'))>=1);
   assert.equal((await fetch(url+'/api/health')).status,200,'file limits must not break health/polling');
  }
  for(let i=0;i<7;i++)assert.equal((await json(officeUrl,'/api/auth/login',{username:access.officeUsername,password:'wrong'},undefined,{'X-Forwarded-For':`office-${i}`})).status,401);
  assert.equal((await json(officeUrl,'/api/auth/login',{username:access.officeUsername,password:access.officePassword})).status,429);
  for(let i=0;i<5;i++)assert.equal((await json(lanUrl,'/api/auth',{code:'ADMIN',pin:'wrong'},undefined,{'X-Forwarded-For':`lan-${i}`})).status,401);
  assert.equal((await json(lanUrl,'/api/auth',{code:'ADMIN',pin:access.lanAdminPin})).status,429);
 }finally{await fixture.cleanup();}
});
