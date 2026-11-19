# Prototype Windows — Docker Desktop paused và Next SWC `EPERM`

## Chẩn đoán từ log 19/11/2026

1. `Docker Desktop is manually paused`: Docker daemon không sẵn sàng. Trong Docker Desktop chọn **Resume**, xác nhận biểu tượng Engine Running trước khi chạy `docker info`.
2. `npm ci` dừng tại `node_modules/@next/swc-win32-x64-msvc/next-swc.win32-x64-msvc.node` với `EPERM unlink`: thường là tệp native đang được Next.js/Node giữ mở, hoặc phần mềm bảo mật/ACL chặn thay thế. Không phải lỗi của PostgreSQL/Prisma và **không cần xóa Docker volume**.
3. Theo log, root repository hiện tại là `F:\2026-2027\Internship\exam-system`, không phải `exam-system-prototype`.

## Khắc phục an toàn

1. Đóng `npm run dev:all`/`dev:prototype` bằng **Q** hoặc Ctrl+C ở đúng cửa sổ terminal; đóng các Next.js server liên quan. Không dùng lệnh xóa tất cả `node.exe` vì các dự án khác có thể đang chạy.
2. Mở một PowerShell mới và chạy ở root repository:

```powershell
cd 'F:\2026-2027\Internship\exam-system'
# Chỉ đọc và liệt kê tiến trình; không sửa/xóa gì
.\prototype\scripts\repair-windows-deps.ps1
# Khi đã đóng server Next/Node liên quan và sẵn sàng cài lại dependency:
.\prototype\scripts\repair-windows-deps.ps1 -Apply
```

3. Sau khi có kết quả `Dependencies + Prisma Client + API typecheck PASS`, vào Prototype xác minh Docker + migrations **đọc-only** trước khi bắt đầu:

```powershell
cd .\prototype
docker info --format '{{.ServerVersion}}'
npm run db:up
npm run db:migrate:status
```

4. Nếu migration đã đủ: về root chạy `npm run dev:prototype`. Nếu migration còn thiếu, kiểm tra tên DB/connection `.env`, backup trước khi chủ động chạy `npm run db:migrate:deploy` tại Prototype; **không** dùng `prisma db push`, `migrate reset` hay `docker compose down -v` để che lỗi.

## Nếu cần chạy `setup.ps1` lại

`setup.ps1` có các tùy chọn:

- `-SkipInstall`: dùng dependency đã cài, tránh chạy lại `npm ci` nếu vẫn có tiến trình sử dụng SWC. Chỉ dùng khi `node_modules` còn đầy đủ.
- `-SkipSeed`: tránh tạo/cập nhật lại tài khoản demo trên DB hiện có.
- `-NoStart`: hoàn tất cấu hình nhưng không mở Next/Nest trong cùng terminal.
- `-SkipBuild`: bỏ bước build khi chỉ muốn kiểm tra docker/migrations (không phải là kiểm thử PASS).

```powershell
cd 'F:\2026-2027\Internship\exam-system\prototype'
.\scripts\setup.ps1 -SkipInstall -SkipSeed -NoStart
```

**Cẩn trọng:** setup vẫn chạy `db:migrate:deploy`, nên phải kiểm tra đúng local DATABASE_URL và sao lưu khi DB có dữ liệu cần giữ. Không dùng setup như một lệnh chẩn đoán chỉ-đọc.

Nếu `EPERM` tiếp tục sau khi đã đóng server, xem PID trong `repair-windows-deps.ps1`, mở Resource Monitor để kiểm tra handle khóa tệp và phần mềm antivirus. Không tự động xóa `node_modules` hoặc tắt bảo mật toàn máy.
