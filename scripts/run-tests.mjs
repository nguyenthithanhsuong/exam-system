import { spawn } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { makePlan,testCatalog } from './test-plan.mjs';
const root=fileURLToPath(new URL('../',import.meta.url));
const args=process.argv.slice(2),pos=args.filter(a=>!a.startsWith('--'));
if(pos.length>2||args.some(a=>a.startsWith('--')&&!['--plan','--static'].includes(a)))throw Error('Usage: run-tests.mjs [all|frontend|backend|database] [all|khaothi|thi] [--plan|--static]');
const files=['tests','postgres/tests'].flatMap(dir=>readdirSync(new URL('../'+dir+'/',import.meta.url)).filter(f=>f.endsWith('.test.mjs')).map(f=>`${dir}/${f}`));
const listed=testCatalog.map(x=>x.file);
if(new Set(listed).size!==listed.length||files.some(f=>!listed.includes(f))||listed.some(f=>!files.includes(f)))throw Error('Test inventory mismatch: update scripts/test-plan.mjs');
const plan=makePlan(pos[0],pos[1],args.includes('--static'));
if(args.includes('--plan')){console.log(JSON.stringify(plan,null,2));process.exit(0);}
if(!args.includes('--static')&&(Number(process.versions.node.split('.')[0])!==24||Number(process.versions.node.split('.')[1])<15))throw Error('Full test requires Node.js 24.15+ (major 24). For dependency-free checks only, use --static.');
const failures=[];let interrupted=false,active;
for(const signal of ['SIGINT','SIGTERM'])process.on(signal,()=>{interrupted=true;active?.kill(signal);});
for(const step of plan){if(interrupted)break;console.log(`\n=== ${step.name} ===`);
 const cmd=step.kind==='npm'? [process.env.npm_execpath,...step.args]:step.args;
 if(!cmd[0])throw Error('Invoke through npm run test');
 const result=await new Promise(resolve=>{active=spawn(process.execPath,cmd,{cwd:root,stdio:'inherit',env:process.env});active.once('error',e=>{console.error(e);resolve(1)});active.once('close',(code,signal)=>resolve(code??(signal?1:0)));});
 if(result!==0)failures.push(step.name);console.log(`${result===0?'PASS':'FAIL'}: ${step.name}`);
}
console.log(`\n${interrupted?'INTERRUPTED':failures.length?'FAIL':'PASS'}: ${failures.length} failed steps / ${plan.length} planned${args.includes('--static')?' (STATIC ONLY; no real DB/browser verification)':''}`);
for(const f of failures)console.error('- '+f);
process.exitCode=interrupted?130:failures.length?1:0;
