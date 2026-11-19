# Exam System Prototype V3 - Windows PowerShell bootstrap.
# Usage (repository root): powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\setup.ps1
[CmdletBinding()]
param(
  [switch]$NoStart,
  [switch]$SkipInstall,
  [switch]$SkipSeed,
  [switch]$SkipBuild,
  [switch]$RunSmokeTest
)
$ErrorActionPreference = 'Stop'
$root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
Set-Location $root

function Stage([string]$Message) { Write-Host "`n==> $Message" -ForegroundColor Cyan }
function Fail([string]$Message) { throw $Message }
function Invoke-Checked([string]$Program, [string[]]$Arguments) {
  & $Program @Arguments
  if ($LASTEXITCODE -ne 0) { Fail "Command failed (exit $LASTEXITCODE): $Program $($Arguments -join ' ')" }
}
function RandomHex([int]$Bytes) {
  $buffer = New-Object byte[] $Bytes
   $rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
  try { $rng.GetBytes($buffer) } finally { $rng.Dispose() }
  return [System.BitConverter]::ToString($buffer).Replace('-', '').ToLowerInvariant()
}
function Set-EnvLine([string]$Text, [string]$Name, [string]$Value) {
  $escapedName = [regex]::Escape($Name)
  $line = "$Name=$Value"
  if ($Text -match "(?m)^$escapedName=") {
    return [regex]::Replace($Text, "(?m)^$escapedName=.*$", [System.Text.RegularExpressions.MatchEvaluator]{param($m) $line})
  }
  return $Text.TrimEnd() + "`r`n" + $line + "`r`n"
}

Stage 'Checking dependencies'
foreach ($exe in @('git','node','npm','docker')) {
  if (-not (Get-Command $exe -ErrorAction SilentlyContinue)) { Fail "$exe is missing. Install it first; see SetUP.md." }
}
$versionText = (& node -p 'process.versions.node').Trim()
$nodeVersion = [version]$versionText
if ($nodeVersion.Major -ne 24 -or $nodeVersion -lt [version]'24.15.0') {
  Fail "Node.js 24.15.0+ (24.x) required; detected $versionText. Use nvm-windows to install/switch versions."
}
try { Invoke-Checked 'docker' @('info','--format','{{.ServerVersion}}') } catch { Fail 'Docker Engine chua san sang (co the Docker Desktop dang Pause). Mo Docker Desktop > Resume, doi Engine Running roi chay lai. Khong xoa volume.' }
Invoke-Checked 'docker' @('compose','version')
foreach ($path in @('package.json','package-lock.json','docker-compose.yml','.env.example','apps/api/prisma/schema.prisma','apps/api/prisma7.config.ts','apps/api/scripts/seed-demo.ts','apps/web/src/app/page.tsx','docker/pgadmin/servers.json')) {
  if (-not (Test-Path (Join-Path $root $path))) { Fail "Missing '$path'. Confirm the complete V3 source has been committed to GitHub." }
}

Stage 'Preparing root .env'
if (-not (Test-Path '.env')) {
  $envText = Get-Content '.env.example' -Raw -Encoding UTF8
  $dbPass = 'db_' + (RandomHex 20)
  $pgPass = 'pg_' + (RandomHex 20)
  $jwt = RandomHex 48
  $envText = Set-EnvLine $envText 'POSTGRES_USER' 'exam_admin'
  $envText = Set-EnvLine $envText 'POSTGRES_PASSWORD' $dbPass
  $envText = Set-EnvLine $envText 'POSTGRES_DB' 'exam_system'
  $envText = Set-EnvLine $envText 'DATABASE_URL' "postgresql://exam_admin:${dbPass}@localhost:5432/exam_system?schema=public"
  $envText = Set-EnvLine $envText 'JWT_SECRET' $jwt
  $envText = Set-EnvLine $envText 'PGADMIN_DEFAULT_EMAIL' 'admin@example.local'
  $envText = Set-EnvLine $envText 'PGADMIN_DEFAULT_PASSWORD' $pgPass
  $envText = Set-EnvLine $envText 'DEMO_PASSWORD' 'Demo12345!'
  $envText = Set-EnvLine $envText 'WEB_ORIGIN' 'http://localhost:4000'
  $envText = Set-EnvLine $envText 'NEXT_PUBLIC_API_URL' 'http://localhost:4001/api'
  $envText = Set-EnvLine $envText 'API_PORT' '4001'
  $envText = Set-EnvLine $envText 'WEB_PORT' '4000'
  [System.IO.File]::WriteAllText((Join-Path $root '.env'), $envText, [System.Text.UTF8Encoding]::new($false))
  Write-Host 'Created .env with generated local DB, pgAdmin and JWT secrets.' -ForegroundColor Green
  Write-Warning 'If an existing PostgreSQL Docker volume was previously initialized using different credentials, use its ORIGINAL credentials in .env. Never delete the volume to fix login.'
} else {
  Write-Host 'Existing .env preserved without modification.' -ForegroundColor Green
}
if ((git check-ignore .env 2>$null) -ne '.env') {
  Write-Warning '.env is not ignored by Git! Add it to .gitignore before committing.'
}

Stage 'Installing npm dependencies'
if ($SkipInstall) {
  if (-not (Test-Path (Join-Path $root 'node_modules/.bin/prisma.cmd'))) {
    Fail '-SkipInstall chi dung khi node_modules da cai day du. Dong server va chay npm ci de phuc hoi.'
  }
  Write-Host 'SkipInstall enabled: reusing existing dependencies.' -ForegroundColor Yellow
} else {
  # npm ci removes native modules, so a concurrently running Next.js process
  # can leave the installation half-finished with Windows EPERM (SWC .node).
  $running = @(Get-CimInstance Win32_Process -Filter "Name='node.exe'" -ErrorAction SilentlyContinue | Where-Object {
    $_.CommandLine -and $_.CommandLine.Contains($root)
  })
  if ($running.Count -gt 0) {
    $running | Select-Object ProcessId, CommandLine | Format-Table -Wrap
    Fail 'Prototype dang duoc Node su dung. Dong dev:all/dev:prototype truoc khi chay npm ci. Khong dung taskkill /F /IM node.exe.'
  }
  try { Invoke-Checked 'npm' @('ci','--no-audit','--no-fund') }
  catch { Fail 'npm ci that bai: Neu EPERM next-swc.win32-x64-msvc.node, hay dong terminal dev/Next.js va cac process dang dung Prototype, roi thu lai. Khong xoa DB/volume. Chi tiet: scripts/repair-windows-deps.ps1 -Help.' }
}
# npm ci depends on DOCX dependencies already being committed to the API workspace lockfile.
# Avoid npm install here: setup should be reproducible and not rewrite package-lock.json.
foreach ($pkg in @('jszip','@xmldom/xmldom')) {
  Invoke-Checked 'npm' @('ls','-w','api',$pkg,'--depth=0')
}

Stage 'Starting PostgreSQL and pgAdmin'
Invoke-Checked 'docker' @('compose','config','--quiet')
Invoke-Checked 'docker' @('compose','up','-d')
Write-Host 'Waiting for PostgreSQL health check...'
$healthy = $false
for ($i = 0; $i -lt 60; $i++) {
  $containerId = (& docker compose ps -q postgres).Trim()
  if ($LASTEXITCODE -ne 0 -or -not $containerId) { Fail 'PostgreSQL container is unavailable.' }
  $health = (& docker inspect --format '{{if .State.Health}}{{.State.Health.Status}}{{else}}{{.State.Status}}{{end}}' $containerId 2>$null).Trim()
  if ($health -eq 'healthy') { $healthy = $true; break }
  if ($health -eq 'unhealthy' -or $health -eq 'exited') { Fail "PostgreSQL status: $health. Check: docker compose logs postgres" }
  Start-Sleep -Seconds 2
}
if (-not $healthy) { Fail 'PostgreSQL did not become healthy. Check docker compose logs postgres.' }

Stage 'Migrating PostgreSQL and generating Prisma Client'
Invoke-Checked 'npm' @('run','db:validate')
Invoke-Checked 'npm' @('run','db:migrate:deploy')
Invoke-Checked 'npm' @('run','db:generate')
Stage 'Seeding local demo accounts and question bank'
if ($SkipSeed) { Write-Host 'SkipSeed enabled: existing database records preserved.' -ForegroundColor Yellow }
else { Invoke-Checked 'npm' @('run','db:seed') }

if (-not $SkipBuild) {
  Stage 'Compiling API and web applications'
  Invoke-Checked 'npm' @('run','build')
} else { Write-Warning 'Skipping build by explicit request.' }

if ($RunSmokeTest) {
  # Smoke test requires a running API; this script intentionally does not silently launch
  # long-lived background processes or insert extra smoke records without operator action.
  Write-Warning 'Smoke test is not launched automatically because it needs the API running and writes extra test data.'
  Write-Host 'After start, run in a SECOND terminal: node scripts/smoke-demo.mjs'
}
Stage 'Setup completed'
Write-Host 'Frontend: http://localhost:4000' -ForegroundColor Green
Write-Host 'API:      http://localhost:4001/api/prototype/health' -ForegroundColor Green
Write-Host 'pgAdmin:  http://localhost:5050' -ForegroundColor Green
Write-Host 'Logins (if freshly seeded): khaothi / giamthi / sv001 / sv002; password from DEMO_PASSWORD in .env.'
Write-Host 'Stopping npm dev with Ctrl+C does NOT delete Docker volumes.'
if (-not $NoStart) {
  Stage 'Launching both apps (Ctrl+C to stop)'
  Invoke-Checked 'npm' @('run','dev')
} else {
  Write-Host 'To run both apps later: npm run dev'
}
