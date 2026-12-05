# Single verification sequence, not a claim that all 25 tasks are complete.
# Verification only: no normal DB migration.
param([switch]$Deploy,[switch]$ConfirmOffline,[string]$BackupRoot,[switch]$ReusePreparedDependencies)
$ErrorActionPreference = 'Stop'
# Release deployment remains locked until the remaining implementation and frontend gates are added.
if ($Deploy) { throw 'Deployment gate locked: the remaining tasks and frontend verification have not been completed. Do not deploy this intermediate patch.' }
if (-not $ConfirmOffline) { throw 'Close all exam clients/Node launchers and confirm no active exam before using -ConfirmOffline.' }
$root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$pg = Join-Path $root 'postgres'
$stamp = Get-Date -Format 'yyyyMMdd-HHmmss-fff'
if (-not $BackupRoot) { $BackupRoot = Join-Path (Split-Path (Split-Path $root -Parent) -Parent) 'exam-release-backups' }
$backup = Join-Path $BackupRoot $stamp
$logDir = Join-Path $root 'outputs\release-verification'
New-Item -ItemType Directory -Path $logDir -Force | Out-Null
$log = Join-Path $logDir "$stamp.log"
$script:failed = $false
function Invoke-Stage([string]$Name,[string]$Exe,[string[]]$Arguments) {
    Write-Host "`n=== $Name ===" -ForegroundColor Cyan
    & $Exe @Arguments
    if ($LASTEXITCODE -ne 0) { throw "$Name failed (exit $LASTEXITCODE). Stop; do not bypass the gate." }
    Write-Host "PASS: $Name" -ForegroundColor Green
}
function Invoke-Docker([string]$Name,[int]$Timeout,[string[]]$Arguments) {
    Invoke-Stage $Name 'node' (@((Join-Path $root 'scripts/run-bounded.mjs'),[string]$Timeout,'docker') + $Arguments)
}
$compose = @('compose','-p','exam-platform-postgres-candidate','--env-file',(Join-Path $pg '.env'),'-f',(Join-Path $pg 'compose.yaml'))
Push-Location $root
Start-Transcript -Path $log | Out-Null
try {
    foreach ($file in @('postgres/.env','khao-thi/.env','thi/.env')) { if (-not (Test-Path (Join-Path $root $file))) { throw "Existing configuration missing: $file. This is an upgrade, not a fresh install." } }
    Invoke-Stage 'Node 24.15+' 'node' @('-e','const [a,b]=process.versions.node.split(String.fromCharCode(46)).map(Number);if(a!==24||b<15)process.exit(1)')
    Invoke-Docker 'Docker availability' 30000 @('info','--format','{{.ServerVersion}}')
    Invoke-Docker 'Stop only the two normal application containers' 120000 ($compose + @('--profile','apps','stop','office-app','lan-app'))
    if (Get-NetTCPConnection -LocalPort 3000,3001 -State Listen -ErrorAction SilentlyContinue) { throw 'Port 3000/3001 is still occupied. Close the host Node launcher; no process was killed automatically.' }
    Invoke-Docker 'Start existing databases (keep volumes)' 360000 ($compose + @('up','-d','--wait','--wait-timeout','300','office-db','lan-db'))
    if ($ReusePreparedDependencies) {
        # Resume only after the previous install stages passed. Recheck package trees
        # and all build/security/test gates; do not repeat npm ci.
        foreach ($file in @('package-lock.json','postgres/package-lock.json','frontend/package-lock.json','node_modules','postgres/node_modules','frontend/node_modules')) {
            if (-not (Test-Path (Join-Path $root $file))) { throw "Cannot reuse dependencies: missing $file. Run without -ReusePreparedDependencies." }
        }
        Invoke-Stage 'Check installed root dependencies' 'npm.cmd' @('ls','--depth=0')
        Invoke-Stage 'Check installed API dependencies' 'npm.cmd' @('--prefix','postgres','ls','--depth=0')
        Invoke-Stage 'Check installed frontend dependencies' 'npm.cmd' @('--prefix','frontend','ls','--depth=0')
    } else {
        Invoke-Stage 'Install root dependencies from lock' 'npm.cmd' @('ci')
        Invoke-Stage 'Install API dependencies from lock' 'npm.cmd' @('--prefix','postgres','ci')
        # The frontend is a new package. Generate its first lockfile once; never rewrite existing locks.
        if (-not (Test-Path (Join-Path $root 'frontend/package-lock.json'))) {
            Invoke-Stage 'Generate initial frontend lockfile' 'npm.cmd' @('--prefix','frontend','install','--package-lock-only','--ignore-scripts','--no-fund')
        }
        Invoke-Stage 'Install frontend dependencies from lock' 'npm.cmd' @('--prefix','frontend','ci')
    }
    Invoke-Stage 'Reject root high/critical dev advisories' 'npm.cmd' @('audit','--audit-level=high')
    Invoke-Stage 'Audit frontend production' 'npm.cmd' @('--prefix','frontend','audit','--omit=dev')
    Invoke-Stage 'Reject frontend high/critical advisories' 'npm.cmd' @('--prefix','frontend','audit','--audit-level=high')
    Invoke-Stage 'Frontend typecheck' 'npm.cmd' @('--prefix','frontend','run','typecheck')
    Invoke-Stage 'Next export build' 'npm.cmd' @('--prefix','frontend','run','build')
    Invoke-Stage 'Generate Prisma'  'npm.cmd' @('--prefix','postgres','run','db:generate')
    Invoke-Stage 'Audit root production' 'npm.cmd' @('audit','--omit=dev')
    Invoke-Stage 'Audit API production' 'npm.cmd' @('--prefix','postgres','audit','--omit=dev')
    Invoke-Stage 'Reject high/critical dev advisories' 'npm.cmd' @('--prefix','postgres','audit','--audit-level=high')
    Invoke-Stage 'Source regression' 'npm.cmd' @('run','test:source')
    Invoke-Stage 'Prisma schemas' 'npm.cmd' @('--prefix','postgres','run','db:validate')
    Invoke-Stage 'Backend typecheck' 'npm.cmd' @('--prefix','postgres','run','typecheck:backend')
    Invoke-Stage 'Static/mock regression' 'npm.cmd' @('--prefix','postgres','run','test:static')
    Invoke-Stage 'Jest' 'npm.cmd' @('--prefix','postgres','run','test:jest')
    Invoke-Stage 'Chromium installation' 'node' @('node_modules/playwright-core/cli.js','install','chromium')
    # test:real --browser includes the real migration, Nest/Supertest and UI workflow.
    # Do not duplicate the same real integration through npm run check first.
    Invoke-Stage 'One isolated real integration and browser run' 'npm.cmd' @('--prefix','postgres','run','test:real','--','--browser','--next-browser')
    Invoke-Docker 'Build both images' 1800000 ($compose + @('--progress','plain','--profile','apps','build'))
    foreach ($case in @(@{Students=6;Questions=10},@{Students=30;Questions=40},@{Students=60;Questions=40})) {
        Invoke-Stage "Isolated exam $($case.Students) x $($case.Questions)" 'node' @('postgres/load/run-isolated.mjs',"--students=$($case.Students)","--questions=$($case.Questions)")
    }
    Invoke-Stage 'Backup and restore/migration rehearsal of existing data' 'node' @('postgres/rehearse-upgrade.mjs',"--backup-dir=$backup",'--offline-confirmed')
    Write-Host 'Verification only: real databases not migrated; normal app containers remain stopped.'
    Write-Host "Automated candidate gate PASS. This is not release certification; frontend parity, UAT and remaining tasks need separate evidence. Backup: $backup" -ForegroundColor Green
} catch {
    $script:failed = $true
    Write-Host "FAILED: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host 'No automatic database reset/restore. Existing backup files, if created, remain available.'
} finally {
    Stop-Transcript | Out-Null
    Pop-Location
    Write-Host "Log: $log"
}
if ($script:failed) { exit 1 }
