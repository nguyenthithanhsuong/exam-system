# Exam Platform — Khảo thí / Thi LAN

Bản PostgreSQL + NestJS backend-first, cập nhật 02/12/2026. Hai ứng dụng độc lập; không cần Prototype. Chỉ sử dụng môi trường phát triển/kiểm thử cho đến khi nghiệm thu thực tế. Xem `HuongDanCaiDat.txt` và `AUDIT_BASELINE_20261209.md`.

## Khởi động

Node 24.15+ (<25), Docker Desktop/Compose. Từ thư mục `exam-platform`:

```powershell
npm ci
npm run setup
npm --prefix postgres run setup:env
npm --prefix postgres ci
npm run db:up
npm --prefix postgres run db:generate
npm run db:migrate
```

Cài admin mới chỉ khi chưa có tài khoản: `npm run seed:admin:apply`. Không ghi đè `.env` hoặc đổi khóa trao đổi tùy tiện. Mở hai PowerShell: `npm run dev:khao-thi` (3000) và `npm run dev:thi` (3001). Hoặc `npm run docker:up` cho cả hai app trong Docker; không chạy cùng dev server. `npm run studio:khao-thi` (5555), `npm run studio:thi` (5556). `npm run db:inspect` xem thống kê PostgreSQL không xuất dữ liệu cá nhân.

## Dữ liệu và kiểm thử

Hai PostgreSQL 16 ở 5545 và 5546, volumes độc lập. Các bảng nghiệp vụ và đáp án được lưu PostgreSQL; JSON/Excel/Word dùng để nhập/xuất, seed, backup. Một số snapshot nghiệp vụ vẫn dùng JSON text trong PostgreSQL để bảo toàn giao thức hiện có. Không có runtime SQLite/JSON file. Không sửa trực tiếp bảng StoreRevision. `npm run check`, `npm run test:ui`, `npm run test:load`/`npm run test:load:exam` (chỉ demo). Bộ test thực tạo DB riêng và xóa DB test sau khi chạy.

## Bàn giao

Kỳ thi -> môn có lịch/thời lượng riêng -> khóa đề theo barem -> phân phòng -> khóa -> xuất gói và PIN -> Thi LAN nhập, mở ca, sinh viên làm bài -> xuất kết quả -> Khảo thí nhập và đối soát. Gói thi dùng JSON/ZIP/Excel bảo mật; kết quả mới dùng .exam (giữ tương thích JSON/Excel). Không chỉnh tay gói mã hóa.

Repository đã loại bỏ Prototype; xem README ở root và `FILE_SYSTEM_MAP.md`. Không xóa volume hay dùng `docker system prune`. CI repository nằm tại `../.github/workflows/exam-platform-ci.yml`. `powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\package-delivery.ps1` đóng gói source sạch.

## Test matrix (SCRIPT-MATRIX-03)
Từ `exam-platform/` có đủ 12 lệnh test giống root: `test`, `test:khaothi`, `test:thi`, `test:frontend`, `test:backend`, `test:database` và hậu tố `:khaothi` / `:thi` cho từng tầng. `-- --plan` xem kế hoạch, `-- --static` chỉ static/unit. Full cần Node 24.15+, DB local và Chromium, dependency frontend/backend. `test:exchange` kiểm tra luồng .exam mới; `test:cross` giữ luồng cũ; `test:roles` quyền LAN. Xem root README nếu có và FILE_SYSTEM_MAP.md.
