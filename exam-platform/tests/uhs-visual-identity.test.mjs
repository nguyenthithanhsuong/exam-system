import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';

const root=join(dirname(fileURLToPath(import.meta.url)),'..');
const read=(app,file)=>readFileSync(join(root,app,'public',file),'utf8');

for(const app of ['khao-thi','thi']){
  test(`UHS visual identity stays local and keeps the ${app} authentication contract`,()=>{
    const html=read(app,'index.html');
    const css=read(app,'styles.css');
    const favicon=read(app,'favicon.svg');
    assert.match(html, /ĐẠI HỌC KHOA HỌC SỨC KHỎE · ĐHQG-HCM/);
    assert.match(html, /UHS · ĐHQG-HCM/);
    assert.match(html, /src="\/favicon\.svg"/);
    assert.match(css, /--uhs-navy:#242e6d/);
    assert.match(css, /--uhs-green:#008c57/);
    assert.match(css, /prefers-reduced-motion:reduce/);
    assert.doesNotMatch(css.slice(-9500), /@import|https?:\/\//);
    assert.match(favicon, /<svg[^>]+xmlns=/);
    assert.match(favicon,/UHS/);
    assert.match(html,/class="brand-copy"/);
    assert.match(html,/class="topbar"/);
    if(app==='thi'){
      assert.match(html,/id="role-gate"/);
      assert.match(html,/id="room-login"/);
      assert.match(html,/id="room-login-code"/);
      assert.match(html,/id="room-login-pin"/);
      assert.match(html,/class="lan-mobile-brand"/);
      assert.doesNotMatch(html,/Sẵn sàng cho/);
    }else{
      assert.match(html,/id="office-login"/);
      assert.match(html,/id="office-user"/);
      assert.match(html,/id="office-password"/);
      assert.match(html,/class="uhs-mobile-brand"/);
      assert.doesNotMatch(html,/Hệ thống<br\s*\/?><span>Khảo thí/);
    }
  });
}
