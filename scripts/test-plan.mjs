// Explicit inventory: mixed/shared suites run for both scopes; all runs deduplicate.
// New *.test.mjs files must be classified; repository contract tests are kept separate.
const source='tests/',pg='postgres/tests/';
const catalog=[];
const add=(prefix,layer,scope,names)=>names.split(' ').forEach(name=>catalog.push({file:prefix+name+'.test.mjs',layer,scope}));
add(source,'frontend','shared','page-routes uhs-visual-identity live-gateway react-parity dev-tabs handoff-layout');
add(source,'frontend','thi','lan-role-ui proctor-credential-sort');
add(source,'backend','thi','lan-session-completion proctor-accounts');
add(source,'backend','khaothi','mcmix-pro-format official-word-header question-import-startup campaign-export room-pins');
add(source,'backend','thi','lan-role-policy campaign-handoff');
add(source,'backend','shared','exam-file request-limits question-media followup-workflow');
add(source,'database','khaothi','campaign-office-migration');
add(source,'database','shared','docker-build-ownership docker-isolation-contract');
add(pg,'frontend','shared','frontend-static next-static');
add(pg,'frontend','khaothi','paper-campaign-filter paper-editor-followup room-section-ui ui-qa-policy');
add(pg,'backend','khaothi','receipt-recovery report-subjects campaign-calendar');
add(pg,'backend','thi','attempt-detail');
add(pg,'backend','shared','auth-session persistent-auth cutover-contract server-ready student-exam-domain campaign-export-http');
add(pg,'backend','cross','compatibility');
add(pg,'database','shared','db-integrity docker-command evidence-storage isolated-load repository');
add(pg,'database','thi','revision-cache student-delta multi-room-normalized');
export const layers=['frontend','backend','database'];
export const apps=['khaothi','thi'];
export const testCatalog=catalog;
export function makePlan(layer='all',app='all',staticOnly=false){
 if(!['all',...layers].includes(layer)||!['all',...apps].includes(app))throw Error('Invalid test scope');
 const includes=l=>layer==='all'||layer===l;
 const files=catalog.filter(x=>includes(x.layer)&&(app==='all'||x.scope==='shared'||x.scope===app)).map(x=>x.file);
 const out=[{name:'Static and unit regression',kind:'node',args:['--test',...files]}];
 if(staticOnly)return out;
 if(includes('frontend'))out.push({name:'Frontend TypeScript',kind:'npm',args:['--prefix','frontend','run','typecheck']},{name:'Frontend Next build (shared)',kind:'npm',args:['--prefix','frontend','run','build']});
 if(includes('backend'))out.push({name:'Backend TypeScript',kind:'npm',args:['--prefix','postgres','run','typecheck:backend']},{name:'Jest authentication units (shared)',kind:'npm',args:['--prefix','postgres','run','test:jest']});
 if(includes('database'))for(const a of apps.filter(a=>app==='all'||app===a))out.push({name:`Prisma validate ${a}`,kind:'npm',args:['--prefix','postgres','run',`db:validate:${a}`]});
 for(const a of apps.filter(a=>app==='all'||app===a)){
  if(includes('database'))out.push({name:`Real PostgreSQL migration and constraints ${a}`,kind:'npm',args:['--prefix','postgres','run','test:real','--','--app='+a,'--database-only']});
  if(includes('backend')&&!includes('frontend'))out.push({name:`Real API ${a}`,kind:'npm',args:['--prefix','postgres','run','test:real','--','--app='+a,...(a==='thi'?['--roles']:['--scoped'])]});
  if(includes('frontend'))out.push({name:`Real API and browser ${a}`,kind:'npm',args:['--prefix','postgres','run','test:real','--','--app='+a,a==='thi'?'--roles':'--scoped','--browser']});
 }
 if(app==='all'&&includes('backend'))out.push({name:'Current four-role exchange / .exam receipt',kind:'npm',args:['--prefix','postgres','run','test:real','--','--exchange']});
 if(app==='all'&&(includes('backend')||includes('frontend')))out.push({name:'Cross-application package/result regression (Nest + Supertest'+(includes('frontend')?' + legacy/Next browser':'')+')',kind:'npm',args:['--prefix','postgres','run','test:real',...(includes('frontend')?['--','--browser','--next-browser']:[])]});
 return out;
}
