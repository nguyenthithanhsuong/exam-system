param([switch]$Apply)
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$expected = @{
  'prototype/apps/web/public/exam-icons.svg' = 'da691dc052949b00874244cbc9d3dffa6a0be9fd2c8b89b8b76cc0979710430f'
  'prototype/apps/web/src/app/icon.svg' = '0af99c57af1e1b73cb0e33e961bbc1f1a99a8499d299d8e48c983260dd338fc1'
  'prototype/apps/web/src/app/loading.tsx' = 'fbf1d3377314571de838c6479d5755b3933ea5da72b08601ecdcf8f4dcd48fe1'
  'prototype/apps/web/src/app/not-found.tsx' = '7f15937a506e4b8369a24c3db6ae9257a7ff693cc6cea27a0c581fc3869983f3'
}
foreach($entry in $expected.GetEnumerator()) {
  $file=Join-Path $root ($entry.Key.Replace('/', [IO.Path]::DirectorySeparatorChar))
  if(-not (Test-Path -LiteralPath $file)){continue}
  $actual=(Get-FileHash -LiteralPath $file -Algorithm SHA256).Hash.ToLowerInvariant()
  if($actual -ne $entry.Value){Write-Warning "Skipped locally modified file: $($entry.Key)";continue}
  if($Apply){Remove-Item -LiteralPath $file -Force;Write-Host "Removed redesign-only asset: $($entry.Key)"}
  else{Write-Host "Would remove redesign-only asset: $($entry.Key)"}
}
if(-not $Apply){Write-Host 'Preview only. Run again with -Apply after applying the ZIP.'}
