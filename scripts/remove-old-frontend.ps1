param([switch]$Apply)
$ErrorActionPreference = 'Stop'
$root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$required = @(
    'frontend/runtime/office-controller.js',
    'frontend/runtime/lan-controller.js',
    'frontend/components/workflow/LanNavigation.tsx',
    'frontend/components/parity/usePortalRuntime.ts',
    'tests/fixtures/ui-baseline/khao-thi.html',
    'tests/fixtures/ui-baseline/thi.html'
)
foreach ($f in $required) {
    if (-not (Test-Path -LiteralPath (Join-Path $root $f) -PathType Leaf)) {
        throw "New React-only patch missing: $f. Nothing deleted."
    }
}
$files = @(
    'khao-thi/public/index.html',
    'khao-thi/public/app.js',
    'thi/public/index.html',
    'thi/public/app.js',
    'frontend/components/common.tsx',
    'frontend/components/imports.tsx',
    'frontend/components/lan-staff.tsx',
    'frontend/components/office/OfficeSidebar.tsx',
    'frontend/lib/api.ts',
    'frontend/lib/office.ts',
    'frontend/styles/uhs-components.css',
    'frontend/styles/uhs-tokens.css'
)
foreach ($f in $files) {
    $path = Join-Path $root $f
    if (Test-Path -LiteralPath $path -PathType Leaf) {
        if ($Apply) {
            Remove-Item -LiteralPath $path
            Write-Host "Deleted: $f"
        } else {
            Write-Host "Would delete: $f"
        }
    } else {
        Write-Host "Already absent: $f"
    }
}
if (-not $Apply) {
    Write-Host 'Preview only. Stop dev, verify the new UI, then rerun with -Apply.'
} else {
    Write-Host 'Done. Database, .env, original CSS, shared modules and fixtures untouched.'
}
