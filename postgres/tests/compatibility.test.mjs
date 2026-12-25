import test from "node:test";
import assert from "node:assert/strict";
import {
  mkdtempSync,
  cpSync,
  readFileSync,
  writeFileSync,
  rmSync,
  mkdirSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { spawn } from "node:child_process";
const root = resolve(import.meta.dirname, "../..");
// Exercise unchanged public API contract using an isolated, file-backed fake Prisma adapter.
// This is NOT a real PostgreSQL or NestJS test. The fake is created only in a temp directory.
// Updated ExamRoom rows move to the end, exercising legal unordered SQL reads.
test(
  "Existing LAN integration workflow on async compatibility handlers (mock Prisma)",
  { timeout: 90000 },
  async () => {
    const dir = mkdtempSync(join(tmpdir(), "pg-compat-"));
    try {
      for (const name of ["khao-thi", "thi", "shared", "ui", "postgres"])
        cpSync(join(root, name), join(dir, name), {
          recursive: true,
          filter: (src) =>
            !/(?:^|[\\/])(?:node_modules|generated|data|outputs|\.next[^\/]*|\.env(?:\..*)?)(?:$|[\\/])/.test(
              src.slice(root.length),
            ),
        });
      mkdirSync(join(dir, "tests"));
      cpSync(
        join(root, "tests", "process-cleanup.mjs"),
        join(dir, "tests", "process-cleanup.mjs"),
      );
      cpSync(
        join(root, "postgres", "tests", "fixtures", "lan-contract.fixture.mjs"),
        join(dir, "tests", "lan-contract.test.mjs"),
      );
      writeFileSync(
        join(dir, "postgres", "client.mjs"),
        `import {officeTables,lanTables,lanMultiRoomTables,keyFor} from './tables.mjs';
import {existsSync,readFileSync,writeFileSync,mkdirSync,renameSync} from 'node:fs';
import {join} from 'node:path';
export async function connect(app){const tables=app==='khao-thi'?officeTables:[...lanTables,...lanMultiRoomTables],dir=process.env[app==='khao-thi'?'KHAO_THI_DATA_DIR':'THI_DATA_DIR'];mkdirSync(dir,{recursive:true});const file=join(dir,'mock.json');const read=()=>existsSync(file)?JSON.parse(readFileSync(file,'utf8')):Object.fromEntries(tables.map(t=>[t,[]]));const client=rows=>Object.fromEntries(tables.map(t=>[t[0].toLowerCase()+t.slice(1),{findMany:async()=>structuredClone(rows[t]),createMany:async({data})=>rows[t].push(...structuredClone(data)),deleteMany:async({where})=>{let k=keyFor(t);rows[t]=rows[t].filter(x=>!where[k].in.includes(x[k]));},update:async({where,data})=>{let k=keyFor(t);const index=rows[t].findIndex(x=>x[k]===where[k]);const row=rows[t][index];Object.assign(row,structuredClone(data));if(t==='ExamRoom'){rows[t].splice(index,1);rows[t].push(row);}}}]));return {$transaction:async fn=>{const rows=read(),result=await fn(client(rows));const tmp=file+'.'+process.pid;writeFileSync(tmp,JSON.stringify(rows));renameSync(tmp,file);return result;},$disconnect:async()=>{}};}
`,
      );
      writeFileSync(
        join(dir, "postgres", "persistent-auth.mjs"),
        `import {createSessionRegistry} from './auth-session.mjs';export function createPersistentRegistry(model,app,secret){const r=createSessionRegistry(app,secret);return {...r,revokeWhere:async w=>{for(const [id,s] of r.sessions)if((!w.role||(typeof w.role==='object'?(w.role.in?w.role.in.includes(s.role):s.role!==w.role.not):s.role===w.role))&&(!w.bundleId||w.bundleId===s.bundleId)&&(!w.code||s.code===w.code))r.sessions.delete(id);}};}`,
      );
      writeFileSync(
        join(dir, "postgres", "passwords.mjs"),
        `export {verifyOfficePassword} from '../khao-thi/office-auth.mjs';export {pinHash as hashPin,verifyPin} from '../thi/secure.mjs';`,
      );
      for (const app of ["khao-thi", "thi"])
        writeFileSync(
          join(dir, app, "compat-http-test.mjs"),
          `import http from 'node:http';import {dispatch} from './postgres-runtime.mjs';let tail=Promise.resolve();http.createServer((req,res)=>{tail=tail.then(()=>dispatch(req,res));}).listen(Number(process.env.${app === "khao-thi" ? "KHAO_THI_PORT" : "THI_PORT"}),'127.0.0.1');`,
        );
      const testFile = join(dir, "tests", "lan-contract.test.mjs");
      const result = await new Promise((resolve, reject) => {
        let output = "";
        const env = { ...process.env, FORCE_COLOR: "0", EXAM_PG_COMPAT: "YES" };
        delete env.NODE_TEST_CONTEXT;
        const p = spawn(
          process.execPath,
          ["--test", "--test-reporter=tap", testFile],
          { cwd: dir, env, stdio: ["ignore", "pipe", "pipe"] },
        );
        p.stdout.on("data", (x) => (output += x));
        p.stderr.on("data", (x) => (output += x));
        p.on("error", reject);
        p.on("close", (code) => resolve({ code, output }));
      });
      assert.equal(result.code, 0, result.output);
      assert.match(result.output, /^# pass 1\s*$/m);
      assert.match(result.output, /^# fail 0\s*$/m);
      assert.match(result.output, /^# skipped 0\s*$/m);
      assert.match(result.output, /^# todo 0\s*$/m);
      assert.match(result.output, /^ok 1 - One LAN package/m);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  },
);
