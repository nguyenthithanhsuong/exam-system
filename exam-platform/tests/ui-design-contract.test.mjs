import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const root = new URL('../', import.meta.url);
const read = path => readFileSync(new URL(path, root), 'utf8');
const pageIds = source => [...source.matchAll(/\bid="([^" ]+)"/g)].map(match => match[1]);
const jsDomIds = source => [...source.matchAll(/\bel\(['"]([\w-]+)['"]\)/g)].map(match => match[1]);
const spriteIds = source => new Set([...source.matchAll(/<symbol id="([\w-]+)"/g)].map(match => match[1]));
const spriteRefs = source => [...source.matchAll(/href="\/icons\.svg#([\w-]+)"/g)].map(match => match[1]);

test('office UI: login, no verbose transfer captions, help screen, charts and accessible icons', () => {
  const html = read('khao-thi/public/index.html');
  const script = read('khao-thi/public/app.js');
  const ids = pageIds(html);
  assert.equal(new Set(ids).size, ids.length, 'Duplicate HTML ids');
  const dynamicIds=new Set(['room-edit-form','room-roster-count','room-roster-search','room-edit-error','room-lock']);
  assert.deepEqual(jsDomIds(script).filter(id => !ids.includes(id)&&!dynamicIds.has(id)), [], 'Missing static elements');
  const symbols = spriteIds(read('khao-thi/public/icons.svg'));
  assert.ok(spriteRefs(html).length >= 8);
  assert.ok(spriteRefs(html).every(id => symbols.has(id)));
  for (const id of ['auth-gate','office-login','office-user','office-password','auth-error','difficulty-chart','paper-chart']) assert.match(html, new RegExp(`id="${id}"`));
  assert.match(html,/data-view="help"/);
  assert.match(html,/data-page="help"/);
  assert.doesNotMatch(html,/Tải file JSON mã hóa để chuyển bằng USB hoặc dùng lệnh/);
  assert.doesNotMatch(html,/Chuyển file biên nhận trở lại máy chủ Thi để xác nhận/);
  assert.match(script, /state\.questions\.filter/);
  assert.match(script, /state\.papers\.filter/);
  assert.match(script, /authenticated\(true\)/);
});

test('LAN UI: one login, no role picker or role-specific login form, navigation appears after authentication', () => {
  const html=read('thi/public/index.html'), script=read('thi/public/app.js'), server=read('thi/server.mjs');
  const ids=pageIds(html);
  assert.equal(new Set(ids).size,ids.length);
  const dynamicIds=new Set(['incident-nav-badge','incident-evidence','incident-acknowledge','incident-resolve-form','incident-resolution']);
  assert.deepEqual(jsDomIds(script).filter(id=>!ids.includes(id)&&!dynamicIds.has(id)),[]);
  const symbols=spriteIds(read('thi/public/icons.svg'));
  assert.ok(spriteRefs(html).every(id=>symbols.has(id)));
  for (const id of ['room-login','room-login-code','room-login-pin','role-nav','room-auth-error']) assert.match(html,new RegExp(`id="${id}"`));
  for (const name of ['login-student','login-proctor','login-operator','admin-token'])assert.doesNotMatch(html,new RegExp(`id="${name}"`));
  assert.doesNotMatch(html,/data-enter-role=/);
  assert.doesNotMatch(html,/Chọn không gian làm việc/);
  assert.match(script,/enterAuthenticatedRole\(r\)/);
  assert.match(script,/roleNav|role-nav/);
  assert.match(script,/roleMeta\[activeRole\]/);
  assert.match(server,/code==='ADMIN'/);
  assert.match(server,/path==='\/api\/auth\/logout'/);
  assert.match(script,/r\.students\|\|\[\]/);
  assert.match(script,/r\.summary/);
  assert.doesNotMatch(html,/data-page="help"/);
  for(const view of ['exam','incidents','timeline','incident-actions','results'])assert.match(html,new RegExp(`data-page="${view}"`));
  for(const id of ['student-question-grid','close-package','package-detail-dialog','urgent-incident-toast'])assert.match(html,new RegExp(`id="${id}"`));
});

test('shared UI is responsive, motion-aware, local-first and server-served as SVG', () => {
  for (const app of ['khao-thi', 'thi']) {
    const css = read('ui/components.css') + read(`${app}/public/styles.css`);
    const server = read(`${app}/server.mjs`);
    assert.match(css, /prefers-reduced-motion/);
    assert.match(css, /@media\(max-width:600px\)/);
    assert.match(css, /focus-visible/);
    assert.match(server, /'icons\.svg','favicon\.svg'/);
    assert.match(server, /image\/svg\+xml/);
  }
  const icons = read('khao-thi/public/icons.svg');
  assert.equal(icons, read('thi/public/icons.svg'));
  assert.equal(read('khao-thi/public/favicon.svg'), read('thi/public/favicon.svg'));
});
