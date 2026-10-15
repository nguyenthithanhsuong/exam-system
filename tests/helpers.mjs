import assert from 'node:assert/strict';
import { performance } from 'node:perf_hooks';
export { assert };
export const BASE = (process.env.API_URL || 'http://localhost:4000/api/prototype').replace(/\/$/, '');
export const PASSWORD = process.env.DEMO_PASSWORD || 'Demo12345!';
export const pause = ms => new Promise(r => setTimeout(r, ms));
export const uid = () => `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
export async function api(token, path, { method = 'GET', body, allowed = [200, 201], timeout = 15000 } = {}) {
  const ctrl = new AbortController(); const timer = setTimeout(() => ctrl.abort(), timeout);
  let response, payload; const t = performance.now();
  try {
    response = await fetch(BASE + path, { method, headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}), ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}) }, body: body === undefined ? undefined : JSON.stringify(body), signal: ctrl.signal });
    const raw = await response.text(); try { payload = JSON.parse(raw); } catch { payload = raw; }
  } finally { clearTimeout(timer); }
  if (!allowed.includes(response.status)) throw new Error(`${method} ${path}: HTTP ${response.status}, expected ${allowed.join('/')} | ${JSON.stringify(payload).slice(0, 650)}`);
  return { status: response.status, data: payload, ms: performance.now() - t };
}
export async function login(name) { return (await api(null, '/login', { method: 'POST', body: { username: name, password: PASSWORD } })).data.token; }
export const errorStatus = status => [status];
export async function forbidden(token, path, method='GET', body) { const r=await api(token,path,{method,body,allowed:[401,403]}); return r; }
export const options1 = [ {key:'A',text:'Một',correct:false}, {key:'B',text:'Hai',correct:true}, {key:'C',text:'Ba',correct:false} ];
export const options2 = [ {key:'A',text:'Hai',correct:true}, {key:'B',text:'Ba',correct:true}, {key:'C',text:'Bốn',correct:false} ];
export async function makeQuestion(token,subjectId,type='MCQ_SINGLE',content=`Kiểm thử ${uid()}`,options=type==='MCQ_SINGLE'?options1:options2) { return (await api(token,'/questions',{method:'POST',body:{subjectId,type,content,options,score:1,difficulty:1}})).data; }
export function expectNoSecrets(value, context='response') { const serialized=JSON.stringify(value); for(const field of ['"correct"','"password_hash"','"token_hash"','"options_snapshot"','"answer_version"','"mcq_score"','"final_score"']) assert.ok(!serialized.includes(field),`${context} leaked ${field}`); }
