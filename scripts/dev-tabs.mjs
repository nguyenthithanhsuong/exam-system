#!/usr/bin/env node
/** Independent processes, one keyboard-driven terminal. No external dependencies. */
import { spawn, execFile } from 'node:child_process';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { emitKeypressEvents } from 'node:readline';
import http from 'node:http';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const mode = process.argv[2] || 'all';
if (!['all','system','faculty','testing','prototype'].includes(mode)) {
  console.error('Usage: node scripts/dev-tabs.mjs all|system|faculty|testing|prototype'); process.exit(2);
}
if (!process.stdin.isTTY || !process.stdout.isTTY) {
  console.error('Tabbed UI requires an interactive terminal (PowerShell, Windows Terminal, or VS Code terminal).');
  console.error(`For non-interactive output use: npm run dev:${mode}`);
  process.exit(2);
}
const platform = join(root, 'exam-platform');
const prototype = join(root, 'prototype');
const specs = [
  { id:'office', title:'KHAO THI', port:3000, endpoint:'/api/health', expected:'khao-thi', cmd:process.execPath, args:['--env-file=khao-thi/.env','khao-thi/server.mjs'], cwd:platform, env:join(platform,'khao-thi','.env') },
  { id:'exam', title:'THI LAN', port:3001, endpoint:'/api/health', expected:'thi', cmd:process.execPath, args:['--env-file=thi/.env','thi/server.mjs'], cwd:platform, env:join(platform,'thi','.env') },
  { id:'proto', title:'PROTOTYPE (WEB + API)', port:4000, endpoint:'/', cmd:process.execPath, args:['scripts/dev-prototype.mjs'], cwd:prototype, env:join(prototype,'.env') },
];
const selectedSpecs=specs.filter(s=>mode==='all'||(mode==='system'&&s.id!=='proto')||(mode==='prototype'&&s.id==='proto')||(mode==='faculty'&&s.id==='office')||(mode==='testing'&&s.id==='exam'));
const tabs=[...selectedSpecs.map(s=>s.title),'STATUS'];
let active=0, stopping=false, statusBusy=false, lastStatus='not checked';
const services=selectedSpecs.map(s=>({...s, process:null, state:'waiting', exit:null, logs:[], partial:['',''], checks:{}}));
const strip=s=>s.replace(/\x1b\[[0-?]*[ -/]*[@-~]/g,'').replace(/\r/g,'');
export function trimLine(s,n){const chars=[...strip(String(s))];return chars.length>n?chars.slice(0,Math.max(0,n-1)).join('')+'…':chars.join('');}
function append(s, raw){for (const line of String(raw).split('\n')) { s.logs.push(strip(line)); if(s.logs.length>500) s.logs.shift(); } scheduleRender();}
function connectOutput(s,stream,index){
  stream?.on('data',b=>{
    s.partial[index]+=b.toString('utf8').replace(/\r/g,'\n');
    const lines=s.partial[index].split('\n');s.partial[index]=lines.pop();
    for(const line of lines) { if(line.trim()) append(s,line); }
  });
  stream?.on('end',()=>{if(s.partial[index].trim())append(s,s.partial[index]);s.partial[index]='';});
}
function launch(s){
  if(s.process && s.exit===null) return;
  if(!existsSync(s.env)){s.state='NO .env';append(s,`Missing ${s.env}. Run: npm run setup:system / npm run ports:sync`);return;}
  if(s.id==='proto'&&!existsSync(join(prototype,'node_modules'))){s.state='NOT INSTALLED';append(s,'Prototype dependencies missing. Run: npm --prefix prototype ci');return;}
  s.exit=null;s.state='STARTING';
  try {
    const child=spawn(s.cmd,s.args,{cwd:s.cwd,env:process.env,stdio:['ignore','pipe','pipe'],windowsHide:true});
    s.process=child;
    connectOutput(s,child.stdout,0);connectOutput(s,child.stderr,1);
    child.on('error',e=>{s.state='ERROR';s.exit=1;append(s,`Launch failed: ${e.message}`);});
    child.on('exit',(code,signal)=>{s.exit=code??1;s.state=stopping?'STOPPED':`EXIT ${code??signal}`;append(s,`Process exited (${code??signal}). Other apps continue running.`);});
    append(s,`Starting ${s.title} on port ${s.port} (PID ${child.pid||'pending'})`);
  }catch(e){s.state='ERROR';s.exit=1;append(s,e.message);}
}
function killTree(child){
  if(!child?.pid)return;
  if(process.platform==='win32'){
    execFile('taskkill',['/PID',String(child.pid),'/T','/F'],{windowsHide:true},()=>{});
  }else{try{child.kill('SIGTERM');}catch{}}
}
function stopService(s){if(s.process&&s.exit===null){s.state='STOPPING';killTree(s.process);append(s,'Stop requested.');}}
function formatAge(){return new Date().toLocaleTimeString('vi-VN',{hour12:false});}
let dirty=false,renderTimer=null;
function scheduleRender(){if(stopping)return; dirty=true;if(renderTimer)return;renderTimer=setTimeout(()=>{renderTimer=null;if(dirty){dirty=false;render();}},100);renderTimer.unref();}
function colorState(s){return s.state==='RUNNING'?'\x1b[32m':s.state==='STARTING'?'\x1b[33m':'\x1b[31m';}
function render(){
  if(stopping)return;
  const w=Math.max(40,process.stdout.columns||100),h=Math.max(16,process.stdout.rows||30);
  const now=formatAge();const seq=[];
  seq.push('\x1b[H\x1b[2J\x1b[1;36m EXAM SYSTEM / MULTI-APP TERMINAL \x1b[0m'+`   ${now}`);
  seq.push(' '+tabs.map((t,i)=>i===active?`\x1b[7m ${i+1} ${t} \x1b[0m`:` ${i+1} ${t} `).join('  '));
  seq.push('─'.repeat(Math.min(w-1,120)));
  if(active<services.length){
    const s=services[active];
    seq.push(` ${colorState(s)}● ${s.state}\x1b[0m    http://localhost:${s.port}    ${s.process?.pid?`PID ${s.process.pid}`:''}`);
    seq.push(' '+trimLine(`Last lines: ${s.logs.length} / 500 (per-app buffer, no mixed output)`,w-3));
    seq.push('─'.repeat(Math.min(w-1,120)));
    const n=Math.max(2,h-9);for(const l of s.logs.slice(-n))seq.push(' '+trimLine(l,w-3));
  }else{
    seq.push(` STATUS SNAPSHOT: ${lastStatus}    (auto refresh every 8s)`);
    seq.push('─'.repeat(Math.min(w-1,120)));
    for(const s of services){
      seq.push(` ${s.title}: ${s.state}`);
      seq.push(`   Port ${s.port}: ${s.checks.port||'checking'}${s.id==='proto'?'  | API 4001: '+(s.checks.api||'checking'):''}`);
    }
    seq.push('');seq.push(` Docker: ${dockerStatus}`);
    for(const line of dockerDetails.slice(0,Math.max(1,h-14)))seq.push(' '+trimLine(line,w-3));
    seq.push('');seq.push('Note: reachable HTTP != full business/API readiness.');
  }
  while(seq.length<h-2)seq.push('');
  seq.push('─'.repeat(Math.min(w-1,120)));
  seq.push(` 1-${tabs.length} / Tab / ← →: switch   R: restart tab   X: stop tab   S: refresh status   Q / Ctrl+C: quit`);
  process.stdout.write(seq.slice(0,h).join('\n')+'\x1b[J');
}
function httpCheck(port,path,expected){return new Promise(resolve=>{
  const req=http.get({hostname:'127.0.0.1',port,path,timeout:1700},res=>{
    const parts=[];res.on('data',c=>{if(parts.reduce((n,b)=>n+b.length,0)<4096)parts.push(c);});res.on('end',()=>{
      if(expected){try{const obj=JSON.parse(Buffer.concat(parts).toString('utf8'));resolve(res.statusCode===200&&obj.app===expected?'OK (matched app)':`HTTP ${res.statusCode} (unexpected app)`);}catch{resolve(`HTTP ${res.statusCode} (not JSON)`);}}
      else resolve(`HTTP ${res.statusCode}`);
    });
  });req.on('timeout',()=>req.destroy(new Error('timeout')));req.on('error',()=>resolve('offline'));
});}
let dockerStatus='not checked',dockerDetails=[];
function queryDocker(){
  const projects=[
    {label:'PROTOTYPE (Postgres/pgAdmin)',cwd:prototype,args:['compose','ps','-a','--format','json']},
    {label:'SYSTEM (Khao Thi/Thi LAN)',cwd:platform,args:['compose','-f','compose.yaml','ps','-a','--format','json']},
  ];
  return Promise.all(projects.map(project=>new Promise(resolve=>{
    const child=execFile('docker',project.args,{cwd:project.cwd,windowsHide:true,timeout:5000,maxBuffer:1024*1024},(err,out)=>{
      if(err){resolve({ok:false,lines:[`${project.label}: unavailable (${trimLine(err.message,100)})`]});return;}
      const rows=out.trim().split('\n').filter(Boolean).map(line=>{
        try{const x=JSON.parse(line);return `${project.label} | ${x.Name||x.Service||'container'}: ${x.State||x.Status||'unknown'} ${x.Health||''}`;}
        catch{return `${project.label} | ${line}`;}
      });
      resolve({ok:true,lines:rows.length?rows:[`${project.label}: no running containers`]});
    });
    child.on('error',e=>resolve({ok:false,lines:[`${project.label}: ${e.message}`]}));
  }))).then(items=>{
    dockerStatus=items.every(x=>x.ok)?'Two isolated Compose projects reachable':'Some Docker projects unavailable';
    dockerDetails=items.flatMap(x=>x.lines);
  });
}
async function refreshStatus(){if(statusBusy)return;statusBusy=true;
  try{await Promise.all(services.map(async s=>{
    s.checks.port=await httpCheck(s.port,s.endpoint,s.expected);
    if(s.id==='proto')s.checks.api=await httpCheck(4001,'/api/prototype/health','');
    if(s.state==='STARTING' && (s.checks.port.startsWith('HTTP 2') || s.checks.port.startsWith('OK'))) s.state='RUNNING';
  }));await queryDocker();lastStatus=formatAge();}finally{statusBusy=false;scheduleRender();}
}
function shutdown(code=0){if(stopping)return;stopping=true;clearTimeout(renderTimer);clearInterval(checkTimer);process.stdin.removeAllListeners('keypress');
  if(process.stdin.isTTY)process.stdin.setRawMode(false);
  process.stdout.write('\x1b[?25h\x1b[0m\x1b[2J\x1b[H');
  for(const s of services)stopService(s);
  setTimeout(()=>process.exit(code),process.platform==='win32'?500:250).unref();
}
emitKeypressEvents(process.stdin);
process.stdin.setRawMode(true);process.stdin.resume();
process.stdout.write('\x1b[?25l');
process.stdin.on('keypress',(str,key)=>{
  if(key?.ctrl&&key?.name==='c'||str?.toLowerCase()==='q'){shutdown();return;}
  if(key?.name==='tab'||key?.name==='right'){active=(active+1)%tabs.length;render();return;}
  if(key?.name==='left'){active=(active+tabs.length-1)%tabs.length;render();return;}
  const i=Number(str)-1;if(i>=0&&i<tabs.length){active=i;render();return;}
  if(str?.toLowerCase()==='s'){void refreshStatus();return;}
  if(active>=services.length)return;
  if(str?.toLowerCase()==='x')stopService(services[active]);
  if(str?.toLowerCase()==='r'){const s=services[active];if(s.exit===null&&s.process){stopService(s);s.process.once('exit',()=>launch(s));}else launch(s);}
});
process.stdout.on('resize',scheduleRender);
process.on('SIGINT',()=>shutdown());process.on('SIGTERM',()=>shutdown());
for(const s of services)launch(s);
render();const checkTimer=setInterval(()=>{void refreshStatus();},8000);checkTimer.unref();void refreshStatus();
