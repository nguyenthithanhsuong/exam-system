param(
  [string]$ProjectRoot = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
)
$ErrorActionPreference = "Stop"
$Source = Join-Path $PSScriptRoot "exam-platform"
$Target = Join-Path $ProjectRoot "exam-platform"
if (!(Test-Path (Join-Path $Target "package.json"))) {
  throw "Không tìm thấy exam-platform/package.json tại $ProjectRoot. Hãy đặt thư mục patch cạnh thư mục exam-platform."
}
if (!(Test-Path (Join-Path $Source "examples\HuongDanSuDung.txt"))) {
  throw "Patch thiếu examples, không thể áp dụng."
}
Write-Host "Cập nhật source: $Target" -ForegroundColor Cyan
Write-Host "Hãy tắt Khảo thí, Thi LAN và Prisma Studio trước khi chạy."
$Existing = Join-Path $Target "examples"
$Backup = $null
if (Test-Path $Existing) {
  $Backup = Join-Path $Target ("examples-backup-" + (Get-Date -Format "yyyyMMdd-HHmmss-fff"))
  Move-Item -LiteralPath $Existing -Destination $Backup
  Write-Host "Đã chuyển examples cũ sang: $Backup" -ForegroundColor Yellow
}
try {
  Copy-Item -Path (Join-Path $Source "*") -Destination $Target -Recurse -Force
  Copy-Item -LiteralPath (Join-Path $PSScriptRoot "HuongDanCaiDat.txt") -Destination (Join-Path $ProjectRoot "HuongDanCaiDat.txt") -Force
  Write-Host "Cập nhật thành công. examples/ chỉ có Mẫu Tài liệu, Mock Data và HuongDanSuDung.txt." -ForegroundColor Green
  Write-Host "Không đụng đến .env, SQLite hoặc outputs của bạn."
  Write-Host "Khuyến nghị: cd exam-platform; npm run check; npm run seed:examples:preview"
} catch {
  Write-Warning "Cài đặt bị lỗi: $($_.Exception.Message)"
  $New = Join-Path $Target "examples"
  if (Test-Path $New) { Remove-Item -LiteralPath $New -Force -Recurse }
  if ($Backup -and (Test-Path $Backup)) { Move-Item -LiteralPath $Backup -Destination $New; Write-Warning "Đã khôi phục examples cũ." }
  throw
}
