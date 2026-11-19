param(
  [switch]$SkipInstall
)

$ErrorActionPreference = 'Stop'
$root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$main = Join-Path $root 'apps/api/src/main.ts'
$moduleSource = Join-Path $root 'apps/api/src/swagger.ts'
$moduleDest = Join-Path $root 'apps/api/src/swagger.ts'

if (-not (Test-Path $main)) {
  throw "Cannot find $main . Extract the ZIP contents into the repository root."
}
if (-not (Test-Path $moduleSource)) {
  throw "Cannot find $moduleSource . Extract all ZIP files before running the installer."
}

$source = Get-Content -Raw -Encoding UTF8 $main
if ($source -notmatch "app\.setGlobalPrefix\(\s*['""]api['""]\s*\)") {
  throw "Expected app.setGlobalPrefix('api') in main.ts. No changes made."
}
if ($source -notmatch 'configureSwagger') {
  $import = "import { configureSwagger } from './swagger';`r`n"
  $updated = $import + $source
  $pattern = "(app\.setGlobalPrefix\(\s*['""]api['""]\s*\)\s*;?)"
  $regex = [regex]::new($pattern)
  $updated = $regex.Replace($updated, '$1' + "`r`n  configureSwagger(app);", 1)
  if ($updated -notmatch 'configureSwagger\(app\)') {
    throw "Unable to insert Swagger setup. No changes made."
  }
  Copy-Item $main "$main.swagger-backup" -Force
  Set-Content -Path $main -Value $updated -Encoding UTF8
  Write-Host "Patched apps/api/src/main.ts (backup: main.ts.swagger-backup)"
} else {
  Write-Host "Swagger already configured in main.ts; skipping insertion."
}

Write-Host "Found apps/api/src/swagger.ts"

if (-not $SkipInstall) {
  Push-Location $root
  try {
    npm install --workspace=api '@nestjs/swagger'
    if ($LASTEXITCODE -ne 0) { throw "npm install failed ($LASTEXITCODE)" }
  } finally { Pop-Location }
}
Write-Host ""
Write-Host "Done. Restart npm run dev:all, then visit http://localhost:4001/api/docs"
