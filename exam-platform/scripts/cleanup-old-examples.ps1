# Safe post-update cleanup for legacy example files only.
# Backs up old fixtures before moving; DOES NOT modify .env, SQLite or user records.
$ErrorActionPreference = 'Stop'
$platform = Split-Path -Parent $PSScriptRoot
$examples = Join-Path $platform 'examples'
$backup = Join-Path $platform ('examples-legacy-backup-' + (Get-Date -Format 'yyyyMMdd-HHmmss'))
$targets = [System.Collections.Generic.List[string]]::new()
foreach ($name in @('questions.demo.json','students.demo.csv','proctors.demo.csv','matrix.demo.csv')) {
  $path = Join-Path $examples $name
  if (Test-Path -LiteralPath $path) { $targets.Add($path) }
}
$oldOps = Join-Path $examples 'operations-demo'
if (Test-Path -LiteralPath $oldOps) { $targets.Add($oldOps) }
foreach ($folder in @('faculty-7500\questions','faculty-7500\matrices')) {
  $dir=Join-Path $examples $folder
  if (Test-Path -LiteralPath $dir) {
    Get-ChildItem -LiteralPath $dir -File -Filter '*.json' | ForEach-Object { $targets.Add($_.FullName) }
  }
}
$historical=Join-Path $examples 'historical-exams'
if (Test-Path -LiteralPath $historical) {
  Get-ChildItem -LiteralPath $historical -File | Where-Object { $_.Name -match '^(mock|demo)-.*\.(csv|json)$' } | ForEach-Object { $targets.Add($_.FullName) }
}
if ($targets.Count -eq 0) { Write-Host 'OK: Khong con file examples cu can chuyen.'; exit 0 }
New-Item -ItemType Directory -Path $backup -Force | Out-Null
foreach ($path in $targets) {
  $relative=[System.IO.Path]::GetRelativePath($examples,$path)
  $dest=Join-Path $backup $relative
  New-Item -ItemType Directory -Force -Path (Split-Path -Parent $dest) | Out-Null
  Move-Item -LiteralPath $path -Destination $dest -ErrorAction Stop
  Write-Host ('BACKUP: ' + $relative)
}
Write-Host ('Hoan tat. File cu da duoc chuyen vao: ' + $backup)
Write-Host 'Du lieu SQLite, file .env, PIN va source khong thay doi.'
