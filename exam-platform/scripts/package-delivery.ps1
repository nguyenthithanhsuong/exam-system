# Build handover ZIP containing ONLY the Exam Platform source, no prototype or credentials.
[CmdletBinding()]
param([string]$Output = 'exam-platform-delivery.zip')
$ErrorActionPreference = 'Stop'
$root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$stage = Join-Path ([System.IO.Path]::GetTempPath()) ('exam-delivery-' + [guid]::NewGuid().ToString('N'))
$destination = if ([System.IO.Path]::IsPathRooted($Output)) { $Output } else { Join-Path (Split-Path $root -Parent) $Output }
try {
  $base = Join-Path $stage 'exam-platform'
  New-Item -ItemType Directory -Force $base | Out-Null
  foreach ($part in @('khao-thi', 'thi')) {
    $from = Join-Path $root $part
    $to = Join-Path $base $part
    New-Item -ItemType Directory -Force $to | Out-Null
    foreach ($name in @('server.mjs','store.mjs','db-store.mjs','secure.mjs','io.mjs','office-auth.mjs','subject-xlsx.mjs','prisma.config.ts','package.json','.env.example','README.md','.gitignore','Dockerfile')) {
      if (Test-Path (Join-Path $from $name)) { Copy-Item -LiteralPath (Join-Path $from $name) -Destination $to }
    }
    Copy-Item -Path (Join-Path $from 'public') -Destination $to -Recurse
    if (Test-Path (Join-Path $from 'prisma')) { Copy-Item -Path (Join-Path $from 'prisma') -Destination $to -Recurse }
    New-Item -ItemType Directory -Force (Join-Path $to 'data') | Out-Null
  }
  foreach ($name in @('compose.yaml','.dockerignore')) { Copy-Item -LiteralPath (Join-Path $root $name) -Destination $base }
  Copy-Item -Path (Join-Path $root 'ui') -Destination $base -Recurse
  foreach ($part in @('examples','docs','tests','scripts')) {
    Copy-Item -Path (Join-Path $root $part) -Destination $base -Recurse
  }
  Copy-Item -LiteralPath (Join-Path $root 'README.md') -Destination $base
  Copy-Item -LiteralPath (Join-Path $root 'package.json') -Destination $base
  # Explicitly avoid copying runtime outputs and real envs even if they exist.
  Get-ChildItem -Path $base -Recurse -Force -File | Where-Object {
    $_.Name -eq '.env' -or ($_.Name -like '.env.*' -and $_.Name -ne '.env.example') -or
    $_.Name.EndsWith('.jsonl') -or $_.Name.EndsWith('.log') -or
    $_.FullName -match '[\\/](node_modules|outputs|\.next)[\\/]'
  } | Remove-Item -Force
  if (Test-Path $destination) { throw "File ZIP da ton tai: $destination (khong ghi de)" }
  # ZipFile includes hidden dotfiles (.dockerignore, .env.example), unlike Compress-Archive on some Windows setups.
  Add-Type -AssemblyName System.IO.Compression.FileSystem
  [System.IO.Compression.ZipFile]::CreateFromDirectory($base, $destination, [System.IO.Compression.CompressionLevel]::Optimal, $true)
  Write-Host "Created: $destination"
  Write-Host 'Included: Khao thi + Thi + docs/examples/tests/scripts; excluded: Prototype, .env, data and PIN outputs.'
} finally { Remove-Item -LiteralPath $stage -Recurse -Force -ErrorAction SilentlyContinue }
