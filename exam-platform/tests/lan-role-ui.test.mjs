import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {lanRouteForPath,pathForLanRole,lanViewForRole,verifiedLanActor,lanRoleBadge} from '../ui/page-routes.js';
const html=readFileSync(new URL('../thi/public/index.html',import.meta.url),'utf8');
const source=readFileSync(new URL('../thi/public/app.js',import.meta.url),'utf8');
for(const [role,path,view] of [['ADMIN','/admin','system-admin'],['CHAIR','/chutich','chair'],['PROCTOR','/m1/giamthi','proctor-login'],['STUDENT','/m1/sinhvien','student-login']]){
 test(`LAN UI has ${role} entry and canonical route`,()=>{
  assert.equal(pathForLanRole(role,'M1'),path);
  assert.equal(lanRouteForPath(path).view,view);
  assert.equal(lanRouteForPath(path).roomCode,['PROCTOR','STUDENT'].includes(role)?'M1':null);
  assert(html.includes(`value="${role}"`));
  assert(source.includes(`"${role}"`));
 });
}
test('LAN lobby exposes room cards and role entry; invalid nested paths are not login routes',()=>{
 assert.equal(lanRouteForPath('/').view,'lobby');assert.equal(lanRouteForPath('/login').view,'global-login');
 assert.equal(lanRouteForPath('/m5').roomCode,'M5');assert.equal(lanRouteForPath('/unknown-route/invalid'),null);
 for(const id of ['public-room-list','entry-room-roles','entry-global-roles','room-login','room-login-code','room-login-pin','switch-role'])assert(html.includes(`id="${id}"`));
 assert(source.includes('fetch("/api/public/rooms")'));
});

test('Admin workspace is technical only; no legacy import or result controls',()=>{
 const admin=html.match(/<section class="hidden" data-page="admin">[\s\S]*?<\/section>/)[0];
 assert.match(admin,/accept="\.key"/);
 assert.match(admin,/id="register-campaign-key"/);
 for(const id of ['package-file','import-package','export-result','close-package','legacy-import-controls']) assert(!html.includes(`id="${id}"`));
 for(const v of ['admin','admin-devices','admin-notices']) assert.equal(lanViewForRole(v,'admin'),v);
 for(const v of ['monitor','results','incidents','timeline','incident-actions']) assert.equal(lanViewForRole(v,'admin'),'admin');
 assert.equal(lanViewForRole('admin-devices','chair'),'monitor');
 const nav=source.slice(source.indexOf('function renderNavigation()'),source.indexOf('function refreshLanView()'));
 const adminNav=nav.slice(nav.indexOf('activeRole === "admin"'),nav.indexOf(': activeRole === "proctor"'));
 assert.match(adminNav,/admin-devices/);assert.match(adminNav,/admin-notices/);assert.doesNotMatch(adminNav,/"monitor"|"results"|"incidents"|"timeline"/);
});
test('Khảo thí downloads .key ciphertext envelope; LAN accepts .key and server still authenticates envelope',()=>{
 const office=readFileSync(new URL('../khao-thi/public/app.js',import.meta.url),'utf8');
 assert.match(office,/\.key`,r\.envelope,"application\/octet-stream"/);
 assert.doesNotMatch(office,/\.examkey\.json/);
 assert.match(source,/endsWith\("\.key"\)/);
 const runtime=readFileSync(new URL('../thi/postgres-runtime.mjs',import.meta.url),'utf8');
 assert.match(runtime,/validateCampaignKey\(unseal\("exam-campaign-key"/);
});
test('Prisma Studio commands keep ports and disable browser auto-open',()=>{
 const p=JSON.parse(readFileSync(new URL('../postgres/package.json',import.meta.url),'utf8'));
 assert.match(p.scripts['studio:khao-thi'],/--port 5555 --browser none$/);
 assert.match(p.scripts['studio:thi'],/--port 5556 --browser none$/);
});

test('role badge uses verified server identity; mismatched cached role or code cannot restore',()=>{
 const prior={role:'ADMIN',code:'ADMIN',token:'fixture'};
 assert.equal(verifiedLanActor(prior,{role:'ADMIN',code:'ADMIN'}).role,'ADMIN');
 assert.throws(()=>verifiedLanActor(prior,{role:'CHAIR',code:'ADMIN'}),/không khớp/);
 assert.throws(()=>verifiedLanActor(prior,{role:'ADMIN',code:'OTHER'}),/không khớp/);
 for(const [role,label] of Object.entries({ADMIN:'Admin',CHAIR:'Chủ tịch',PROCTOR:'Giám thị',STUDENT:'Sinh viên'})) assert.equal(lanRoleBadge(role),label);
 assert.equal(lanRoleBadge('UNKNOWN'),'');
 assert.match(html,/id="active-role-badge"/);
 const restore=source.slice(source.indexOf('async function restoreLanSession()'),source.indexOf('function configureLanEntry()'));
 assert(restore.indexOf('await api("/me"')<restore.indexOf('enterAuthenticatedRole(verified)'));
 assert.doesNotMatch(restore,/enterAuthenticatedRole\(prior\)/);
 assert.match(source,/lanRoleBadge\(result.role\)/);
 assert.match(source,/active-role-badge"\)\.classList\.add\("hidden"\)/);
});
test('runtime health exposes revision and UI assets use matching cache-busting version',()=>{
 const dispatch=readFileSync(new URL('../postgres/dispatch-service.ts',import.meta.url),'utf8');
 assert.match(dispatch,/sourceRevision: "FINAL-QA-08"/);
 assert.match(html,/app\.js\?v=perf-role-07/);
 assert.match(source,/page-routes\.js\?v=perf-role-07/);
});
