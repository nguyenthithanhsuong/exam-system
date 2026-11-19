import { spawnSync } from 'node:child_process';
const npm=process.platform==='win32'?'npm.cmd':'npm';
const run=(label,args,required)=>{console.log(`\n=== ${label} (${required?'REQUIRED':'ADVISORY'}) ===`);const r=spawnSync(npm,args,{stdio:'inherit',shell:process.platform==='win32'});if(r.error)console.error(r.error);return r.status===0;};
const system=run('Exam Platform',['run','check:system'],true);
const proto=run('Prototype',['run','check:prototype'],false);
console.log(`\nExam Platform: ${system?'PASS':'FAIL'} | Prototype: ${proto?'PASS':'WARN (non-blocking)'}`);
if(!system)process.exitCode=1;
