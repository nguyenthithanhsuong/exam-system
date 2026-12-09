import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {lanRouteForPath,pathForLanRole} from '../ui/page-routes.js';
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
