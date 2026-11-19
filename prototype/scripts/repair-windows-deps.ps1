# Prototype-only troubleshooting of Windows EPERM on @next SWC native .node.
# Default is read-only. -Apply installs dependencies after operators close app processes.
[CmdletBinding()]
param([switch]$Apply, [switch]$Help)
$ErrorActionPreference = 'Stop'
$root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
if ($Help) {
  Write-Host 'Preview: .\scripts\repair-windows-deps.ps1'
  Write-Host 'Apply AFTER shutting down Node/Next.js terminals: .\scripts\repair-windows-deps.ps1 -Apply'
  return
}
Write-Host "Prototype root: $root"
if (Test-Path (Join-Path $root 'node_modules')) { Write-Host 'node_modules exists (may be incomplete after failed npm ci).' }
else { Write-Warning 'node_modules does not exist. npm ci is required.' }
$nodes = @(Get-CimInstance Win32_Process -Filter "Name='node.exe'" -ErrorAction SilentlyContinue)
if ($nodes.Count -gt 0) {
  Write-Warning 'Running node.exe processes (close dev terminals before dependency install):'
  $nodes | Select-Object ProcessId, CommandLine | Format-Table -Wrap
}
if (-not $Apply) { Write-Host 'PREVIEW ONLY — no files/processes changed. Run with -Apply after closing servers.'; return }
$prototypeNodes = @($nodes | Where-Object { $_.CommandLine -and $_.CommandLine.Contains($root) })
if ($prototypeNodes.Count -gt 0) {
  throw 'Node.js from Prototype is still running. Exit dev:all/dev:prototype using Q or Ctrl+C. Stop the relevant processes yourself; this script will never kill them automatically.'
}
Push-Location $root
try {
  & npm.cmd ci --no-audit --no-fund
  if ($LASTEXITCODE -ne 0) { throw "npm ci failed ($LASTEXITCODE). Check file locks / antivirus if EPERM continues." }
  & npm.cmd run db:generate
  if ($LASTEXITCODE -ne 0) { throw "Prisma generate failed ($LASTEXITCODE)." }
  & npm.cmd run typecheck:api
  if ($LASTEXITCODE -ne 0) { throw "API typecheck failed ($LASTEXITCODE)." }
  Write-Host 'Dependencies + Prisma Client + API typecheck PASS.' -ForegroundColor Green
} finally { Pop-Location }
