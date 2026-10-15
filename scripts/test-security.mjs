/** Repeatable, read-only negative security matrix; no database writes. */
import { api, assert, login, forbidden } from '../tests/helpers.mjs';
const [kt,gt,sv]=await Promise.all(['khaothi','giamthi','sv001'].map(login));
let passes=0, failures=0;
const test=async(name,fn)=>{try{await fn();console.log('PASS',name);passes++;}catch(e){console.error('FAIL',name,e.message);failures++;}};
for(const route of ['/overview','/subjects','/questions','/students','/proctors','/campaigns','/results']) {
  await test(`GT cannot GET ${route}`,()=>forbidden(gt,route));
  await test(`SV cannot GET ${route}`,()=>forbidden(sv,route));
}
for(const route of ['/student/exams']){await test(`KT cannot GET ${route}`,()=>forbidden(kt,route));await test(`GT cannot GET ${route}`,()=>forbidden(gt,route));}
await test('Anonymous /me rejected',()=>api(null,'/me',{allowed:[401]}));
await test('Malformed Bearer rejected',()=>api('Bearer malformed','/me',{allowed:[401]}));
await test('Proctor cannot create a question',()=>forbidden(gt,'/questions','POST',{subjectId:'fake',type:'MCQ_SINGLE',content:'x',options:[]}));
await test('Student cannot create a campaign',()=>forbidden(sv,'/campaigns','POST',{subjectId:'fake',name:'x'}));
console.log(`SECURITY ${passes} passed, ${failures} failed`);if(failures)process.exitCode=1;
