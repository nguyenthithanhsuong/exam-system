# SetUP — One-command installation (Windows)

This guide is intentionally only about installation and first launch. Run commands in **Windows PowerShell**.

## 1. Install once

Install **Git**, **Docker Desktop** (Linux containers), and **Node.js 24.15.0 or later in the 24.x line**, with npm. VS Code is optional. Start Docker Desktop and ensure it is running. Ports **3000**, **4000**, **5050**, and **5432** should be available.

- Git: https://git-scm.com/download/win
- Node.js: https://nodejs.org/
- Docker Desktop: https://www.docker.com/products/docker-desktop/
- VS Code: https://code.visualstudio.com/

If using nvm-windows, run `nvm install 24.15.0` and `nvm use 24.15.0`, then open a new terminal.

## 2. Clone, set up and launch — one paste

Run this **single PowerShell command** from the folder where you want the repository:

```powershell
git clone https://github.com/nguyenthithanhsuong/exam-system-prototype.git; if ($LASTEXITCODE -ne 0) { throw 'git clone failed' }; Set-Location exam-system-prototype; powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\setup.ps1
```

If you have **already cloned** the repository, run **just one command** from the repository root:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\setup.ps1
```

The script automatically:

1. Checks Node.js, Git, npm, Docker, and required project files.
2. Creates root `.env` **only if missing** using `.env.example`, with strong random local credentials and JWT secret. **Existing `.env` is never overwritten.**
3. Installs exact committed workspace dependencies with `npm ci`.
4. Starts PostgreSQL and pgAdmin with Docker Compose; waits until PostgreSQL is healthy.
5. Validates Prisma schema, applies unapplied migrations, generates Prisma Client.
6. Seeds local demonstration accounts and questions.
7. Builds NestJS and Next.js.
8. Runs **both** applications in the foreground with `npm run dev`.

If any step fails, the script stops at that step with an error. It **does not** reset the database or delete Docker volumes.

> The repo must already contain the complete V3 source, Prisma migrations, Docker Compose/pgAdmin configuration, committed dependencies in `package-lock.json`, and `scripts/setup.ps1`. If these have not been pushed to GitHub, clone alone cannot recreate them. The script deliberately refuses to install missing dependencies ad hoc and tells you what is missing.

## 3. Open the application

Once started:

| Service | URL |
|---|---|
| Web frontend | http://localhost:3000 |
| API database health | http://localhost:4000/api/prototype/health |
| pgAdmin | http://localhost:5050 |

Demo accounts (for a freshly seeded database): `khaothi`, `giamthi`, `sv001`, `sv002`. Their password is `DEMO_PASSWORD` in the root `.env` (defaults to `Demo12345!`). pgAdmin sign-in is from `PGADMIN_DEFAULT_EMAIL` and `PGADMIN_DEFAULT_PASSWORD` in that same `.env`. The pgAdmin database connection uses the PostgreSQL password from `POSTGRES_PASSWORD`.

## 4. Verify and test

Open **another** PowerShell terminal at the repository root:

```powershell
Invoke-RestMethod http://localhost:4000/api/prototype/health
Invoke-WebRequest http://localhost:3000 -UseBasicParsing | Select-Object StatusCode
npm run lint
npm test
node scripts/smoke-demo.mjs
```

The smoke test **inserts additional demonstration records**. Only run it on a disposable/local database after confirming the API is running. A successful build is not a substitute for testing the three roles in separate browser sessions.

## 5. Later runs and safe stopping

After the first successful setup, to start the existing database and both apps again:

```powershell
docker compose up -d; npm run dev
```

Press **Ctrl+C** to stop both applications. To stop Docker services while preserving database data:

```powershell
docker compose down
```

To repeat the safe setup (e.g. after pulling new migrations):

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\setup.ps1
```

To prepare everything **without starting development servers**:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\setup.ps1 -NoStart
```

**Never** use `docker compose down -v` or `prisma migrate reset` on a database whose data you want to keep. If an older PostgreSQL Docker volume has different credentials, retain its original `.env` credentials. Never commit `.env`.
