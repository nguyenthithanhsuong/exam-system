# Retire only known old runtime/source artifacts. Default: preview. No database or Docker commands.
[CmdletBinding()]
param([switch]$Apply)
$ErrorActionPreference = 'Stop'
$root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
if (-not (Test-Path (Join-Path $root 'postgres/thi/schema.prisma'))) { throw 'Invalid exam-platform root' }
$repo = Split-Path $root -Parent
$archive = Join-Path (Split-Path $repo -Parent) ('exam-legacy-source-' + (Get-Date -Format 'yyyyMMdd-HHmmss') + '-' + [guid]::NewGuid().ToString('N').Substring(0,8))
$paths = @(
    'compose.sqlite-legacy.yaml',
    'khao-thi/.env.ports-backup',
    'khao-thi/Dockerfile',
    'khao-thi/db-store.mjs',
    'khao-thi/prisma',
    'khao-thi/prisma.config.ts',
    'khao-thi/server.mjs',
    'postgres/CODEX_FINAL_CUTOVER.txt',
    'postgres/build-web.mjs',
    'postgres/migrate-sqlite.mjs',
    'postgres/web',
    'scripts/prepare-docker.mjs',
    'scripts/seed-lan-operator.mjs',
    'scripts/seed-office-admin.mjs',
    'scripts/simulate-lan-submissions.mjs',
    'scripts/testing-db.mjs',
    'tests/browser-exam.cjs',
    'tests/browser-feedback.cjs',
    'tests/browser-fixture.mjs',
    'tests/browser-followup.cjs',
    'tests/browser-lan-layout.cjs',
    'tests/browser-ui.cjs',
    'tests/browser-ux.cjs',
    'tests/database-integrity.test.mjs',
    'tests/default-port-contract.test.mjs',
    'tests/examples-rehaul.test.mjs',
    'tests/faculty-7500-seed.test.mjs',
    'tests/faculty-matrix-library.test.mjs',
    'tests/faculty-ui-drafts.test.mjs',
    'tests/followup-ux-contract.test.mjs',
    'tests/lan-new-contract.test.mjs',
    'tests/multi-file-excel-import.test.mjs',
    'tests/multi-file-import-review.test.mjs',
    'tests/multi-file-import-scale.test.mjs',
    'tests/multi-subject-lan-monitor.test.mjs',
    'tests/office-admin-auth.test.mjs',
    'tests/office-cli.test.mjs',
    'tests/office-demo-cleanup.test.mjs',
    'tests/office-lifecycle-transfer.test.mjs',
    'tests/office-subject-xlsx.test.mjs',
    'tests/operations-examples.test.mjs',
    'tests/question-authorship-removal.test.mjs',
    'tests/question-version-historical.test.mjs',
    'tests/rehaul-lan-controls.test.mjs',
    'tests/room-paper-operator-ui.test.mjs',
    'tests/room-pin-excel.test.mjs',
    'tests/security-api-regression.test.mjs',
    'tests/sqlite-room-workflows.test.mjs',
    'tests/testing-db-reset.test.mjs',
    'tests/three-apps-offline.test.mjs',
    'tests/ui-components-behavior.test.mjs',
    'tests/ui-design-contract.test.mjs',
    'thi/.env.ports-backup',
    'thi/Dockerfile',
    'thi/db-store.mjs',
    'thi/prisma',
    'thi/prisma.config.ts',
    'thi/server.mjs'
)
foreach ($rel in $paths) {
    $src = Join-Path $root $rel
    if (-not (Test-Path -LiteralPath $src)) { continue }
    if (-not $Apply) { Write-Host "Would archive: $rel"; continue }
    $dst = Join-Path $archive $rel
    New-Item -ItemType Directory -Path (Split-Path $dst -Parent) -Force | Out-Null
    Move-Item -LiteralPath $src -Destination $dst
    Write-Host "Archived: $rel"
}
if ($Apply) { Write-Host "Archive outside repo: $archive (may contain old secrets; do not share)" }
else { Write-Host 'Preview only. Use -Apply after backup and stopping apps.' }
