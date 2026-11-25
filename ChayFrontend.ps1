# Run only exam-platform; no Prototype, PostgreSQL or Prisma Studio startup hooks.
[CmdletBinding()]
param()
$ErrorActionPreference = 'Stop'
$projectRoot = $PSScriptRoot
$nodeCandidates = @()
$installedNode = Get-Command node -CommandType Application -ErrorAction SilentlyContinue
if ($installedNode) { $nodeCandidates += $installedNode.Source }
$cachedNodes = Join-Path $env:LOCALAPPDATA 'npm-cache\_npx'
if (Test-Path -LiteralPath $cachedNodes) {
  $nodeCandidates += @(Get-ChildItem -LiteralPath $cachedNodes -Directory | ForEach-Object {
    $candidate = Join-Path $_.FullName 'node_modules\node\bin\node.exe'
    if (Test-Path -LiteralPath $candidate) { $candidate }
  })
}
$nodeRuntime = $null
foreach ($candidate in ($nodeCandidates | Select-Object -Unique)) {
  $runtimeVersion = & $candidate --version
  if ($LASTEXITCODE -eq 0 -and $runtimeVersion -match '^v24\.') {
    $nodeRuntime = $candidate
    break
  }
}
if (-not $nodeRuntime) { throw 'Node 24 is required. Install Node.js 24 LTS and reopen PowerShell.' }
foreach ($app in @('khao-thi', 'thi')) {
  if (-not (Test-Path -LiteralPath (Join-Path $projectRoot "exam-platform\$app\.env"))) {
    throw "Missing exam-platform/$app/.env. Run setup first; see HuongDanCaiDat.txt."
  }
}
$runningApps = 0
foreach ($service in @(@{Port=3000; App='khao-thi'}, @{Port=3001; App='thi'})) {
  $health = $null
  try { $health = Invoke-RestMethod -Uri "http://127.0.0.1:$($service.Port)/api/health" -TimeoutSec 2 } catch {}
  if ($health -and $health.ok -eq $true -and $health.app -eq $service.App) { $runningApps++ }
}
if ($runningApps -eq 2) {
  Write-Host 'Both apps are already running. Open http://localhost:3000 and http://localhost:3001.'
  return
}
if ($runningApps -eq 1) { throw 'Only one app is already running. Stop its original terminal before starting both apps here.' }
Write-Host "Node: $nodeRuntime"
Write-Host 'Khao thi: http://localhost:3000'
Write-Host 'Thi LAN:  http://localhost:3001'
Write-Host 'Keep this terminal open. Press Ctrl+C to stop both apps.'
Push-Location $projectRoot
try {
  & $nodeRuntime (Join-Path $projectRoot 'scripts\dev.mjs') system
  if ($LASTEXITCODE -ne 0) { throw 'App startup failed. Check the error above and whether ports 3000/3001 are already in use.' }
} finally { Pop-Location }
