# PostgreSQL / NestJS backend-first development cutover — 27/11/2026

**Development only. Not certified for real examinations.** This cumulative patch includes the earlier Candidate and Cutover backend changes, replaces the default commands, and keeps the original SQLite server and files for explicitly named legacy tests/rollback. No production or live-exam migration is authorized. Source reference: `exam-system-source-clean-main(2).zip`.

## What changed

- Two independent PostgreSQL 16 Docker services and named volumes, ports 5545 (office), 5546 (LAN). Separate from Prototype (5432). The default application launch connects via PrismaPg; health checks query PostgreSQL; no SQLite runtime fallback. Prisma Studio uses the corresponding PostgreSQL config.
- Next.js, React and Tailwind conversion is deferred. NestJS serves the existing HTML/CSS/JS directly on ports 3000 and 3001; no Next process, proxy or build in the default runtime. Existing UI and business contracts are retained; the JS token-refresh/realtime additions remain.
- NestJS groups routes into Auth, QuestionBank, ExamPlanning, StudentExam, RoomOperations, ExchangeResults and System controllers with a shared injected, typed dispatch service. Business validation stays in the compatibility handlers. Swagger includes schemas for key auth and exam operations; not every DTO/response is typed.
- JWT HS256 access tokens and opaque refresh tokens backed by PostgreSQL `AuthSession`. Conditional rotation rejects replay; refresh survives restart, logout and role revocation invalidate records, credentials changes invalidate sessions. Existing scrypt hashes verify; new passwords and PINs use Argon2id. Private CLI tokens are retained; student session binding still uses existing 90-second presence rules.
- Socket.IO authenticated admin invalidation with coalesced trailing notifications, direct same-origin access and REST/heartbeat fallback. Background LAN expiry checks run every five seconds when the serialized dispatcher is idle. No answers or private data are broadcast.
- Internal PostgreSQL `EvidenceFile` storage separates canonical evidence bytes (base64 text, deduplicated by SHA-256) from incident/result payloads. API/export contracts stay unchanged. Legacy inline evidence remains readable and migrates on a successful save; snapshots and sealed result archives retain their content. Cascade prunes unreferenced blobs.
- PostgreSQL maintenance and simulation commands, separate migration preview/apply, guarded cascade and archive policy. Existing HTTP seed and transfer commands use the same API endpoint; they do not require direct DB access. They have not been regression-tested against actual PostgreSQL in this environment.
- Jest/Supertest tests, real PostgreSQL workflow runner with separate temporary test databases, Playwright smoke and k6 scripts; CI includes new required integration/build and Docker jobs, retains old tests separately. New package has no generated lockfile because install could not be run here.

## Local setup (PowerShell)

Use a copy of the repository, Node 24.15+ (<25), Docker Compose >=2.30 (raw env file support). Stop all old app servers and Studio, and back up both SQLite files while they are closed. Keep all old `.env` files and identical transfer key on both apps. Keep the old repo and files until verified.

From `exam-platform`:

```powershell
npm ci
npm run setup
npm run pg:prepare
```

`pg:prepare` installs dependencies, creates `postgres/.env` if missing (never overwrites), starts the two databases, generates clients and deploys migrations. Verify each step; an install/build/migration error is a blocker. The dependency versions are aligned with the supplied Prototype manifests where possible, not verified against registry in this environment. Commit the locally generated `postgres/package-lock.json` after a successful installation.

### Import existing data before starting the applications

If existing SQLite data is to be retained, do not start the new runtime against the empty target first. Preview both imports. Paths below are relative to `exam-platform/postgres` because the npm wrapper runs there; adjust if you use custom paths. On a fresh demo system with no data to preserve, skip import.

```powershell
npm run db:import:preview -- --app=khao-thi --source=../khao-thi/data/khao-thi.sqlite
npm run db:import:preview -- --app=thi --source=../thi/data/thi-lan.sqlite
```

Use each actual `token` from its own preview:

```powershell
npm run db:import:apply -- --app=khao-thi --source=../khao-thi/data/khao-thi.sqlite --confirm=IMPORT_SQLITE --plan=TOKEN_OFFICE
npm run db:import:apply -- --app=thi --source=../thi/data/thi-lan.sqlite --confirm=IMPORT_SQLITE --plan=TOKEN_LAN
npm run db:status
```

Import is read-only on SQLite, checks integrity, refuses a conflicting destination, verifies rows in each PostgreSQL transaction. Two databases do not form one atomic transaction. If the second fails, first remains imported. Do not delete the source backups. Data is not imported automatically.

### Run

Run separate terminals from `exam-platform`:

```powershell
npm run dev:khao-thi
npm run dev:thi
```

Or from repository root: `npm run dev:system` (Windows launcher + Studio tabs). If Studio was already open on 5555/5556, close old instances first. Default UI and API share ports 3000/3001; Studio 5555/5556. Verify:

```powershell
Invoke-RestMethod http://localhost:3000/api/health
Invoke-RestMethod http://localhost:3001/api/health
```

Both must report `database: postgresql`. Swagger at `http://localhost:3000/docs` and `http://localhost:3001/docs`. To create an admin if none exists: `npm run seed:admin:apply`. Existing password hashes are preserved.

Alternative: `npm run docker:up` from `exam-platform` builds and starts both app images plus the databases. Stop host app processes first. Compose app ports are fixed at 3000/3001; PostgreSQL host ports only bind loopback. `THI_BIND_IP` defaults to loopback; LAN exposure requires deliberate configuration and verified secure reverse proxy. Direct host LAN TLS is supported with both certificate and key; Docker HTTP health checks require the default HTTP mode or an explicitly configured reverse proxy. Production mode is blocked. Do not use with real students.

### Database commands

- `npm run studio:khao-thi`, `npm run studio:thi`, `npm run db:status`.
- `npm run simulate:lan:preview -- --scenario=mixed`; `npm run simulate:lan:apply -- --scenario=mixed --confirm=SIMULATE_LAN_RESULTS`. `live`, `full` supported. No `--data-dir`: targets configured PostgreSQL. Only demo exams.
- Stop both apps and Studio before maintenance. `npm run db:snapshot` writes a private JSON snapshot; `npm run db:clean -- --confirm=CLEAN_TEST_DATA --offline=YES` deletes business data including results, not env login configuration. `npm run db:seed -- --confirm=RESTORE_TEST_SNAPSHOT --offline=YES` restores the snapshot. Existing snapshot not overwritten. Active or ambiguous schedules block clean/restore.
- `npm run db:cascade:preview`, inspect targets and blocked; `npm run db:cascade:apply -- --confirm=CASCADE_EXAMS --plan=TOKEN --offline=YES`. Preserves question bank, matrices, archive imports not tied to deleted active campaigns, audit logs. Only local development DBs; cannot verify remote LAN activity. The `--offline=YES` acknowledgement is not a process-lock. Safety backup first; compensation for a partially committed cross-DB change is best effort, not distributed atomic rollback. Protect backup files containing sensitive data.
- `npm run dev:sqlite:khao-thi` and `npm run dev:sqlite:thi` explicitly select the legacy servers; do not use concurrently with PostgreSQL or assume changes sync between them.

## Verification

In authoring environment: `node --test postgres/tests/*.test.mjs tests/docker-isolation-contract.test.mjs` passed 19/19 (static and mock). JS syntax checks passed; typed dispatch checked with global TypeScript 5.8 and local Node type definitions (not the pinned install). Mock tests do not exercise Prisma, Nest, Argon2, PostgreSQL or real browser behavior. No Docker/PostgreSQL, no npm registry access, Node 22.16 only.

On the user's machine, run from `exam-platform` after prepare:

```powershell
npm run check
npx playwright-core install chromium
npm run test:ui
npm run check:legacy
npm run test:ui:legacy
```

`check` validates both Prisma schemas, static/mock tests, Jest unit tests, backend TypeScript, real Nest/PostgreSQL and Supertest integration on isolated databases. `test:ui` adds a basic browser login/sidebar smoke; not the entire former browser suite on the new runtime. Legacy commands are supplementary, not evidence the new runtime works. With Docker app services running, `npm run test:load` runs the health smoke via k6; `postgres/load/exam.js` is an optional demo-student load script, requires explicit fictional credentials and demo confirmation. Put a JSON array of `{ "code": "SV...", "pin": "..." }` in ignored `postgres/load/credentials.json`, prepare a disposable running room, set `$env:DEMO_ONLY="YES"`, then `npm run test:load:exam`. Optional `$env:SUBMIT="YES"` finalizes demo attempts. Never use real credentials.

## Release blockers / incomplete migrations

1. Actual dependency resolution, lockfile, Prisma generate/migration drift, PostgreSQL transfer, Docker, Nest startup, Jest/Supertest and real Playwright/k6 were NOT executed here. Static/mock tests are not a real-runtime pass. `npm run check` and `npm run test:ui` must run on the user's Node 24.15+/Docker machine.
2. Frontend Next/React/Tailwind refactor is deferred explicitly. Backend now has domain controllers and typed dispatcher, but existing business handlers are compatibility services; full per-domain TypeScript service/DTO refactor and full OpenAPI typing remain unfinished.
3. Prisma retains some legacy JSON snapshots and serializable compare-and-swap transactions; not yet the Prototype's fully normalized concurrency model. Need benchmark 8,992 questions and concurrent student requests. No new `client_seq` behavior introduced. Realtime uses Socket.IO invalidation plus REST/heartbeat, not a comprehensive event-based replacement.
4. Evidence bytes stored internally in PostgreSQL, not a dedicated filesystem/object store; transient import/export documents are handled as before. One active package per LAN service remains by prior requirement; multiple independent instances on one physical host need a separate configuration/DB per room. Single app instance managing multiple simultaneous rooms is not implemented.
5. No certification of every seed/maintenance/transfer workflow or full 668-case regression; production mode deliberately blocked. Prototype remains unchanged.

## Updating from the earlier Cutover

Stop both apps and Studio, back up existing PostgreSQL and SQLite data, then overlay this ZIP from repository root. Run `npm run pg:prepare` inside `exam-platform` to install changed dependencies, generate clients and apply the two added migrations (`AuthSession`, `EvidenceFile`). Do not rerun SQLite import on an already populated PostgreSQL database. Old `postgres/web/` and `build-web.mjs` from the earlier patch are dormant and may be retained for later frontend work; not called by runtime or tests. Auth sessions from the earlier process-local registry cannot be transferred; sign in again after update. Preserve existing `.env` and Docker volumes. No `docker compose down -v`.
