#!/usr/bin/env node
// Test-only simulator. Uses existing student endpoints, NEVER connects to the database.
// Requires Node >= 20 with native fetch. Tested against exam-system-prototype API contract.
import { readFile, mkdir, appendFile, writeFile } from 'node:fs/promises';
import { requestJson } from './demo-exam/http-client.mjs';
import { resolve, dirname } from 'node:path';
import { parseRoster, createPlan, selectedRegistration, validatePreflight, answerForQuestion, ensureLocalApi, shuffleRolesSummary, campaignFromRegistration } from './demo-exam/core.mjs';

const args = process.argv.slice(2);
const getArg = (key, def = undefined) => {
  const pair = args.find(x => x.startsWith(`--${key}=`));
  return pair ? pair.slice(key.length + 3) : def;
};
const has = key => args.includes(`--${key}`);
async function main() {
const opts = {
  api: ensureLocalApi(getArg('api', 'http://localhost:4001/api/prototype')),
  roster: resolve(getArg('roster', 'scripts/demo-exam/students-50.demo.txt')),
  campaign: getArg('campaign-id'), password: process.env.DEMO_STUDENT_PASSWORD || 'password',
  minMinutes: Number(getArg('min-minutes-left', '10')),
  concurrency: Number(getArg('concurrency', '3')),
  seed: getArg('seed', 'mixed-2026'), output: resolve(getArg('output', 'demo-exam-run.jsonl')),
};
if (!Number.isInteger(opts.concurrency) || opts.concurrency < 1 || opts.concurrency > 5) throw Error('Concurrency must be 1..5');
if (!Number.isFinite(opts.minMinutes) || opts.minMinutes < 1) throw Error('min-minutes-left must be >= 1');
if (has('help')) {
  console.log(`Demo exam simulator — default is READ-ONLY preflight.
  node scripts/demo-exam-autopilot.mjs --list-campaigns
  node scripts/demo-exam-autopilot.mjs --campaign-id=UUID
  node scripts/demo-exam-autopilot.mjs --campaign-id=UUID --apply --confirm=RUN_DEMO_50
  Options: --api=http://localhost:4001/api/prototype --roster=... --concurrency=1..5
           --min-minutes-left=10 --seed=mixed-2026 --output=demo-exam-run.jsonl
  DEMO_STUDENT_PASSWORD is read from the environment. Only localhost is allowed.`);
  return;
}
const roster = parseRoster(await readFile(opts.roster, 'utf8'));
const plan = createPlan(roster);
console.log('Simulation:', JSON.stringify(shuffleRolesSummary(plan)), '| API:', opts.api);

// Avoid Node 24/Windows native-fetch (Undici) teardown races by using
// one-shot HTTP requests without keep-alive sockets. No database access.
const request = (path, method = 'GET', token = '', body) =>
  requestJson(opts.api, path, method, token, body);

async function login(email) {
  const auth = await request('/login', 'POST', '', { email, password: opts.password });
  if (!auth?.token || !auth?.user?.roles?.includes('SV') || auth.user.email?.toLowerCase() !== email) {
    throw new Error(`Wrong login identity or not an SV account: ${email}`);
  }
  return auth.token;
}

if (has('list-campaigns')) {
  const token = await login(plan[0].email);
  const list = await request('/student/exams', 'GET', token);
  const campaigns = new Map();
  for (const r of list ?? []) {
    const c = campaignFromRegistration(r);
    if (c.campaignId) campaigns.set(c.campaignId, { campaignId: c.campaignId, campaignName: c.campaignName,
      start: c.start, end: c.end, roomStatus: c.room?.status, existingAttempt: !!c.existingAttempt });
  }
  console.table([...campaigns.values()]);
  if (!campaigns.size) console.log('No assigned campaigns for the first student; check roster or assignments.');
  return;
}
if (!opts.campaign) throw Error('Specify --campaign-id=<UUID>. Use --list-campaigns first.');
if (!/^[0-9a-f]{8}-[0-9a-f-]{27,}$/i.test(opts.campaign)) throw Error('Invalid campaign UUID');
const applying = has('apply');
if (applying && getArg('confirm') !== 'RUN_DEMO_50') throw Error('Write operations require --apply --confirm=RUN_DEMO_50');

// Controlled fan-out preflight. Read-only, including the students deliberately absent.
const enriched = new Array(plan.length);
async function pool(items, worker, count) {
  let cursor = 0;
  await Promise.all(Array.from({ length: Math.min(count, items.length) }, async () => {
    while (cursor < items.length) { const i = cursor++; await worker(items[i], i); }
  }));
}
const problems = [];
await pool(plan, async (item, i) => {
  try {
    const token = await login(item.email);
    const registrations = await request('/student/exams', 'GET', token);
    const assignment = selectedRegistration(registrations, opts.campaign);
    const entry = { ...item, token, assignment };
    validatePreflight(entry, Date.now(), opts.minMinutes, applying);
    enriched[i] = entry;
  } catch (e) { problems.push({ email: item.email, error: e.message }); }
}, opts.concurrency);
if (problems.length) {
  console.error(`\nPreflight FAILED for ${problems.length}/50 students. No answers were written.`);
  for (const x of problems.slice(0, 20)) console.error(`- ${x.email}: ${x.error}`);
  if (problems.length > 20) console.error(`... and ${problems.length - 20} more`);
  process.exitCode = 2;
  return;
}
const campaignName = enriched[0].assignment.campaignName;
console.log(`\nCampaign: ${campaignName || '(unnamed)'} [${opts.campaign}]`);
console.log(`Start: ${enriched[0].assignment.start}\nEnd:   ${enriched[0].assignment.end}`);
console.log(`Unique assigned rooms: ${new Set(enriched.map(x => x.assignment.room.id)).size}`);
console.table(enriched.reduce((counts, x) => (counts[x.mode] = (counts[x.mode] || 0) + 1, counts), {}));
if (!applying) { console.log('DRY-RUN COMPLETE. No exam entry, answers or submissions were created.'); return; }

// One final check avoids starting with a near-expired session after the preflight.
for (const entry of enriched) validatePreflight(entry, Date.now(), opts.minMinutes, true);
await mkdir(dirname(opts.output), { recursive: true });
const started = new Date().toISOString();
await writeFile(opts.output, JSON.stringify({ event: 'RUN_START', started, campaignId: opts.campaign, counts: shuffleRolesSummary(plan) }) + '\n', { flag: 'wx' })
  .catch(error => { throw new Error(`Refusing to overwrite an existing run log (${opts.output}); use a new --output name. ${error.message}`); });
async function log(event) { await appendFile(opts.output, JSON.stringify({ time: new Date().toISOString(), ...event }) + '\n'); }
let completed = 0, failed = 0;
await pool(enriched, async item => {
  if (item.mode === 'ABSENT') {
    console.log(`[ABSENT] ${item.email} — no /enter or /submit call`);
    await log({ email: item.email, mode: item.mode, status: 'SKIPPED_FOR_ABSENCE' });
    return;
  }
  let attemptId = null;
  try {
    const res = await request(`/student/enter/${encodeURIComponent(item.assignment.registrationId)}`, 'POST', item.token);
    attemptId = res?.attemptId;
    if (!attemptId) throw Error('Enter response has no attemptId');
    await log({ email: item.email, mode: item.mode, attemptId, status: 'ENTERED' });
    const attempt = await request(`/student/attempt/${attemptId}`, 'GET', item.token);
    if (!attempt?.active || !Array.isArray(attempt.questions) || !attempt.questions.length) throw Error('Attempt not active or has no questions');
    const essayCount = attempt.questions.filter(q => q.type === 'ESSAY').length;
    if (!essayCount) throw Error('This paper has NO ESSAY questions; cannot seed grading candidates');
    if (item.mode === 'ANSWERED') {
      for (const [ordinal, q] of attempt.questions.entries()) {
        const answer = answerForQuestion(q, item.email, ordinal, opts.seed);
        if (!answer.selected.length && !answer.essay) continue;
        const seq = Math.max(1, Number(q.version || 0) + 1);
        const saved = await request(`/student/attempt/${attemptId}/answers/${q.id}`, 'PATCH', item.token, {
          selected: answer.selected, flagged: false, essay: answer.essay, seq,
        });
        if (saved?.stale || saved?.saved === false) throw Error(`Save was stale for question ${q.id}; stopping before submit`);
      }
    }
    const result = await request(`/student/attempt/${attemptId}/submit`, 'POST', item.token);
    if (!['SUBMITTED', 'AUTO_SUBMITTED'].includes(result?.status)) throw Error(`Submit did not produce a terminal attempt: ${result?.status}`);
    completed++;
    console.log(`[DONE] ${item.email} — ${item.mode}, ${attempt.questions.length} questions, ${essayCount} essays`);
    await log({ email: item.email, mode: item.mode, attemptId, status: 'SUBMITTED', submitStatus: result.status, questions: attempt.questions.length, essays: essayCount });
  } catch (error) {
    failed++;
    console.error(`[FAIL] ${item.email}: ${error.message}`);
    await log({ email: item.email, mode: item.mode, attemptId, status: 'FAILED', error: error.message });
  }
}, opts.concurrency);
console.log(`\nFINISHED: ${completed}/47 expected submissions, ${failed} failures, 3 skipped ABSENT.`);
console.log(`Log: ${opts.output} (no passwords or bearer tokens stored)`);
console.log('Absent results are created by the server after the exam end, not immediately.');
if (failed || completed !== 47) process.exitCode = 1;

}

// No forced process.exit(), and no native fetch/Undici socket pool.
// Let Node naturally close all HTTP and filesystem handles.
try {
  await main();
} catch (error) {
  console.error(`Autopilot error: ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
}
