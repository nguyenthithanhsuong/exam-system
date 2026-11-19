## Turborepo Setup

This project uses npm Workspaces and Turborepo to run the Next.js frontend and NestJS backend together with an interactive terminal interface.

### 1. Install dependencies

From the project root:

```powershell
npm ci
```

Turborepo must be declared as a development dependency in the root `package.json`.

If Turborepo has not been installed yet:

```powershell
npm install -D turbo
```

Verify:

```powershell
npx turbo --version
```

### 2. Configure Turborepo

Create `turbo.json` in the repository root:

```json
{
  "$schema": "https://turborepo.dev/schema.json",
  "ui": "tui",
  "tasks": {
    "dev": {
      "cache": false,
      "persistent": true
    },
    "build": {
      "dependsOn": ["^build"],
      "outputs": [
        "dist/**",
        ".next/**",
        "!.next/cache/**"
      ]
    },
    "lint": {
      "outputs": []
    },
    "typecheck": {
      "outputs": []
    }
  }
}
```

Ensure the root `package.json` contains the following scripts:

```json
{
  "dev": "turbo run dev --ui=tui",
  "dev:api": "npm run start:dev --workspace=api",
  "dev:web": "npm run dev --workspace=web",
  "build": "turbo run build",
  "build:api": "npm run build --workspace=api",
  "build:web": "npm run build --workspace=web",
  "check:all": "npm run lint && npm run build && npm test"
}
```

Merge these entries into the existing `scripts` object. Keep all database, testing, cleanup and CI/CD scripts.

### 3. Start the database

Ensure Docker Desktop is running.

```powershell
npm run db:up
```

For a first-time installation, follow the database initialization steps in this guide to apply Prisma migrations, generate Prisma Client and seed demo accounts.

### 4. Start frontend and backend

```powershell
npm run dev
```

Turborepo launches both applications and displays an interactive terminal interface.

Select the desired task in the left sidebar using the arrow keys:

- `web:dev`: Next.js frontend
- `api:dev`: NestJS backend

Application addresses:

| Service | URL |
|---|---|
| Frontend | http://localhost:3000 |
| Backend | http://localhost:4000 |
| Backend health | http://localhost:4000/api/prototype/health |
| pgAdmin | http://localhost:5050 |

### 5. Verify application startup

Open a second PowerShell terminal:

```powershell
Invoke-RestMethod http://localhost:4000/api/prototype/health
```

```powershell
Invoke-WebRequest http://localhost:3000 -UseBasicParsing | Select-Object StatusCode
```

The backend should report a successful database connection, and the frontend should return HTTP 200.

### 6. Run code checks and tests

Keep the backend and database running because the integration and load tests call the live API.

In a separate terminal:

```powershell
npm run check:all
```

This executes:

1. Lint
2. Build both applications
3. Jest unit tests
4. Security tests
5. Functional tests
6. Bounded load tests

The functional tests create demonstration records in PostgreSQL. Run them only against a local disposable/test database.

### 7. Alternative development commands

Run only the frontend:

```powershell
npm run dev:web
```

Run only the backend:

```powershell
npm run dev:api
```

Run both with traditional combined logs:

```powershell
npx turbo run dev --ui=stream
```

Stop development servers using `Ctrl+C`.

### 8. Important notes

- Always run root npm scripts from the repository root.
- Use an interactive terminal for Turbo TUI.
- Keep `.env` private and do not commit credentials.
- Do not delete PostgreSQL volumes when cleaning build artifacts.
- Commit `turbo.json`, root `package.json` and `package-lock.json` to GitHub.
- Turborepo coordinates builds and development servers; it does not automatically start PostgreSQL or deploy the applications.

## Windows: Docker Desktop Paused / Next.js SWC EPERM

Nếu `setup.ps1` báo `Docker Desktop is manually paused` hoặc `npm ci` không xóa được `@next/swc-win32-x64-msvc/*.node`, đọc [`docs/WINDOWS_DOCKER_SWC_EPERM.md`](docs/WINDOWS_DOCKER_SWC_EPERM.md) và chạy script chẩn đoán an toàn `scripts/repair-windows-deps.ps1`. Không xóa PostgreSQL volume hoặc DB để xử lý lỗi này.
