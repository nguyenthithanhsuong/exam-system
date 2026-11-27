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
    Get-ChildItem -LiteralPath $from -File -Filter '*.mjs' | ForEach-Object { Copy-Item -LiteralPath $_.FullName -Destination $to }
    foreach ($name in @('prisma.config.ts','package.json','.env.example','README.md','.gitignore','Dockerfile')) {
      if (Test-Path (Join-Path $from $name)) { Copy-Item -LiteralPath (Join-Path $from $name) -Destination $to }
    }
    Copy-Item -Path (Join-Path $from 'public') -Destination $to -Recurse
    if (Test-Path (Join-Path $from 'prisma')) { Copy-Item -Path (Join-Path $from 'prisma') -Destination $to -Recurse }
    New-Item -ItemType Directory -Force (Join-Path $to 'data') | Out-Null
  }
  foreach ($name in @('compose.yaml','.dockerignore')) { Copy-Item -LiteralPath (Join-Path $root $name) -Destination $base }
  Copy-Item -Path (Join-Path $root 'ui') -Destination $base -Recurse
  foreach ($part in @('shared','examples','docs','tests','scripts')) {
    if (Test-Path -LiteralPath (Join-Path $root $part)) { Copy-Item -LiteralPath (Join-Path $root $part) -Destination $base -Recurse }
  }
  # Copy only source from PostgreSQL cutover; never copy installed/generated/secret data.
  $pg = Join-Path $root 'postgres'
  if (Test-Path -LiteralPath $pg) {
    $prefix = $pg.TrimEnd([IO.Path]::DirectorySeparatorChar) + [IO.Path]::DirectorySeparatorChar
    Get-ChildItem -LiteralPath $pg -Recurse -File -Force | ForEach-Object {
      $rel = $_.FullName.Substring($prefix.Length)
      if ($rel -notmatch '(^|[\\/])(node_modules|generated|outputs|data|\.next[^\/]*)([\\/]|$)' -and
          $_.Name -notmatch '^\.env(?!\.example$)' -and $_.Name -notmatch '\.(log|jsonl|sqlite|tsbuildinfo)$' -and
          $rel -notmatch '^load[\\/]credentials\.json$') {
        $target = Join-Path (Join-Path $base 'postgres') $rel
        New-Item -ItemType Directory -Force (Split-Path $target -Parent) | Out-Null
        Copy-Item -LiteralPath $_.FullName -Destination $target
      }
    }
  }
  if (Test-Path (Join-Path $root 'compose.sqlite-legacy.yaml')) { Copy-Item -LiteralPath (Join-Path $root 'compose.sqlite-legacy.yaml') -Destination $base }
  Copy-Item -LiteralPath (Join-Path $root 'README.md') -Destination $base
  Copy-Item -LiteralPath (Join-Path $root 'package.json') -Destination $base
  if (Test-Path -LiteralPath (Join-Path $root 'package-lock.json')) { Copy-Item -LiteralPath (Join-Path $root 'package-lock.json') -Destination $base }
  # Explicitly avoid copying runtime outputs and real envs even if they exist.
  Get-ChildItem -Path $base -Recurse -Force -File | Where-Object {
    $_.Name -eq '.env' -or ($_.Name -like '.env.*' -and $_.Name -ne '.env.example') -or
    $_.Name.EndsWith('.jsonl') -or $_.Name.EndsWith('.log') -or $_.Name -match '\.sqlite(?:-wal|-shm)?$' -or
    $_.FullName -match '[\\/](node_modules|outputs|\.next)[\\/]'
  } | Remove-Item -Force
  if (Test-Path $destination) { throw "File ZIP da ton tai: $destination (khong ghi de)" }
  # ZipFile includes hidden dotfiles (.dockerignore, .env.example), unlike Compress-Archive on some Windows setups.
  Add-Type -AssemblyName System.IO.Compression.FileSystem
  Add-Type -AssemblyName System.IO.Compression
  # Windows PowerShell/.NET may otherwise emit backslash paths that do not unpack
  # portably on Linux. Write canonical slash-separated ZIP entries explicitly.
  $archive = [IO.Compression.ZipFile]::Open($destination, [IO.Compression.ZipArchiveMode]::Create)
  try {
    $basePrefix = $base.TrimEnd([IO.Path]::DirectorySeparatorChar) + [IO.Path]::DirectorySeparatorChar
    Get-ChildItem -LiteralPath $base -Recurse -File -Force | ForEach-Object {
      $relative = $_.FullName.Substring($basePrefix.Length).Replace('\','/')
      [IO.Compression.ZipFileExtensions]::CreateEntryFromFile($archive, $_.FullName, ('exam-platform/' + $relative), [IO.Compression.CompressionLevel]::Optimal) | Out-Null
    }
    foreach ($part in @('khao-thi','thi')) { $archive.CreateEntry("exam-platform/$part/data/") | Out-Null }
  } finally { $archive.Dispose() }
  Write-Host "Created: $destination"
  Write-Host 'Included: Khao thi + Thi + docs/examples/tests/scripts; excluded: Prototype, .env, data and PIN outputs.'
} finally {
  $tempRoot = [IO.Path]::GetFullPath([IO.Path]::GetTempPath()).TrimEnd([IO.Path]::DirectorySeparatorChar) + [IO.Path]::DirectorySeparatorChar
  $resolvedStage = [IO.Path]::GetFullPath($stage)
  if (-not $resolvedStage.StartsWith($tempRoot, [StringComparison]::OrdinalIgnoreCase) -or
      [IO.Path]::GetFileName($resolvedStage) -notmatch '^exam-delivery-[a-f0-9]{32}$') { throw 'Unsafe staging cleanup path; refusing recursive deletion.' }
  Remove-Item -LiteralPath $resolvedStage -Recurse -Force -ErrorAction SilentlyContinue
}
