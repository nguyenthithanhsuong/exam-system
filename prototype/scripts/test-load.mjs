/** Safe, bounded concurrent READ load against the current NestJS API.
 * TEST_USERS=10 TEST_DURATION=30 TEST_RPS=25 node scripts/test-load.mjs
 * Requires existing demo seed, API online; test only on local instance.
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { api, login, pause, BASE } from '../tests/helpers.mjs';

const vu = Number(process.env.TEST_USERS || 10);
const duration = Number(process.env.TEST_DURATION || 30);
const rate = Number(process.env.TEST_RPS || 20);
const maxP95 = Number(process.env.TEST_P95_MS || 1500);
if (![vu,duration,rate,maxP95].every(Number.isFinite) || vu<1 || vu>100 || duration<3 || duration>300 || rate<1 || rate>200) throw Error('Bounds: TEST_USERS 1..100, TEST_DURATION 3..300 seconds, TEST_RPS 1..200.');
if (!/localhost|127\.0\.0\.1/.test(new URL(BASE).hostname) && process.env.ALLOW_REMOTE_LOAD !== 'I_ACKNOWLEDGE_RISK') throw Error('Remote load disabled. Use local API or explicitly opt in.');
const [kt,gt,sv]=await Promise.all(['khaothi','giamthi','sv001'].map(login));
const tokens=[kt,gt,sv];
const routes=[['/health',null],['/overview',kt],['/subjects',kt],['/questions',kt],['/campaigns',kt],['/students',kt],['/proctors',kt],['/rooms',gt],['/student/exams',sv],['/results',kt]];
const latencies=[]; const failures=[];const endpoints={};
let issued=0, completed=0, active=0, peak=0;
const stop=Date.now()+duration*1000;
const inFlight=new Set();
const send=(route,token)=>{active++;peak=Math.max(peak,active);const promise=(async()=>{const start=performance.now();try{const x=await api(token,route,{timeout:20000});latencies.push(x.ms);const item=endpoints[route]??={passed:0,failed:0};item.passed++;}catch(e){const item=endpoints[route]??={passed:0,failed:0};item.failed++;if(failures.length<50)failures.push({route,message:e.message});}finally{completed++;active--;}})();inFlight.add(promise);promise.finally(()=>inFlight.delete(promise));};
console.log(`Starting READ load: ${vu} concurrent requests max, ${rate} RPS cap, ${duration}s. ${BASE}`);
let next=performance.now(), step=1000/rate;
while(Date.now()<stop){
  const current=performance.now();
  if(current>=next){if(active<vu){const [route,token]=routes[issued%routes.length];send(route,token);issued++;}next=current+step;}
  await pause(Math.max(2,Math.min(20,next-performance.now())));
}
await Promise.allSettled([...inFlight]);
latencies.sort((a,b)=>a-b);const pct=p=>latencies.length?Math.round(latencies[Math.min(latencies.length-1,Math.ceil(p*latencies.length)-1)]):null;
const totalFailed=Object.values(endpoints).reduce((n,x)=>n+x.failed,0);
const report={at:new Date().toISOString(),url:BASE,config:{vu,duration,rate,maxP95},issued,completed,peakConcurrency:peak,success:latencies.length,errors:totalFailed,errorRate:completed?totalFailed/completed:1,latencyMs:{p50:pct(.5),p95:pct(.95),p99:pct(.99),max:pct(1)},endpoints,failures,passed:totalFailed===0&&latencies.length>0&&pct(.95)<=maxP95};
await mkdir(resolve('reports'),{recursive:true});const outfile=resolve('reports',`load-${new Date().toISOString().replace(/[:.]/g,'-')}.json`);await writeFile(outfile,JSON.stringify(report,null,2));
console.log(JSON.stringify({...report,failures:failures.slice(0,3)},null,2));console.log('Report:',outfile);
if(!report.passed)process.exitCode=1;
