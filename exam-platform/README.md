# Exam Platform — Khảo thí / Thi LAN

Bản PostgreSQL + NestJS backend-first, cập nhật 02/12/2026. Hai ứng dụng độc lập; không cần Prototype. Chỉ sử dụng môi trường phát triển/kiểm thử cho đến khi nghiệm thu thực tế. Xem `HuongDanCaiDat.txt` và `TECHSTACK_AUDIT_20261202.md`.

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

Kỳ thi -> môn có lịch/thời lượng riêng -> khóa đề theo barem -> phân phòng -> khóa -> xuất gói và PIN -> Thi LAN nhập, mở ca, sinh viên làm bài -> xuất kết quả -> Khảo thí nhập và đối soát. Dùng JSON bảo mật cho gói thi/kết quả chi tiết. Không chỉnh tay gói mã hóa.

`powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\retire-legacy.ps1` xem trước việc lưu trữ source cũ bên ngoài repo; thêm `-Apply` để thực hiện. Không xóa dữ liệu/volume. `powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\package-delivery.ps1` đóng gói source sạch sau khi retire. Không gửi .env, backup, PIN hoặc credentials.
