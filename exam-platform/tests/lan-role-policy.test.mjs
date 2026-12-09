import test from 'node:test';
import assert from 'node:assert/strict';
import { lanRouteAllowed } from '../thi/role-policy.mjs';
import { routes } from '../postgres/routes.mjs';
const check = (role, method, path, scope = 'A') => lanRouteAllowed({role,method,path,campaignId:'A',roomCampaignId:scope});
const matrix = [
 ['GET','/api/admin/devices',['ADMIN']], ['POST','/api/admin/import-batch',['ADMIN']],
 ['GET','/api/chair/overview',['CHAIR']], ['POST','/api/chair/assign-package',['CHAIR']],
 ['GET','/api/room',['CHAIR','PROCTOR']], ['POST','/api/room/start',['CHAIR']],
 ['POST','/api/admin/incident',['ADMIN','CHAIR','PROCTOR']], ['POST','/api/incidents/status',['CHAIR']],
 ['GET','/api/incidents/id',['CHAIR','PROCTOR']], ['POST','/api/admin/release-student-login',['CHAIR']],
 ['POST','/api/admin/export-results',['CHAIR']], ['POST','/api/student/answer',['STUDENT']],
 ['GET','/api/student/attempt',['STUDENT']], ['POST','/api/admin/assign-package',['ADMIN']],
 ['GET','/api/admin/pending-packages',['ADMIN']], ['POST','/api/admin/purge',['ADMIN']],
];
for(const [method,path,allowed] of matrix) for(const role of ['ADMIN','CHAIR','PROCTOR','STUDENT',null])
 test(`${role}: ${method} ${path}`,()=>assert.equal(check(role,method,path),allowed.includes(role)));
test('chair cannot access other campaign or missing campaign',()=>{
 for(const [m,p,a] of matrix) if(a.includes('CHAIR')&&!p.startsWith('/api/chair/')) assert.equal(check('CHAIR',m,p,'B'),false);
 assert.equal(lanRouteAllowed({role:'CHAIR',method:'GET',path:'/api/room'}),false);
});
test('unknown routes/methods denied for every role',()=>{
 for(const role of ['ADMIN','CHAIR','PROCTOR','STUDENT']) {assert.equal(check(role,'GET','/api/unknown'),false);assert.equal(check(role,'DELETE','/api/room'),false);}
});
test('all registered LAN operations covered by policy or explicitly retired/public',()=>{
 const exceptions = new Set(['GET /api/health','GET /api/public/rooms','POST /api/admin/activate-queued','POST /api/admin/remove-queued']);
 for(const {method,path} of routes.thi){const p=path.replace(/:[^/]+/g,'test');assert(exceptions.has(`${method} ${path}`)||['ADMIN','CHAIR','PROCTOR','STUDENT'].some(r=>check(r,method,p)),`${method} ${path}`);}
});
