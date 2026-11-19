# Exam Prototype — môi trường thử nghiệm độc lập

Đây là **nhánh sản phẩm thử nghiệm đã được lưu trữ dưới `prototype/`**. Gồm hai tiến trình thuộc cùng một ứng dụng Prototype: Next.js (`apps/web`) và NestJS/Prisma (`apps/api`), sử dụng PostgreSQL riêng. Giữ toàn bộ nhiều loại câu hỏi, Barem, tự luận, chấm thi/phúc khảo, seed LAB và các test cũ; **không phục vụ app Khảo thí hoặc Thi LAN**.

> Không đưa thư mục này vào gói bàn giao cho phòng Khảo thí. Từ root repository, chuyển vào `cd prototype` trước khi chạy lệnh.

## Cài đặt từ đầu (PowerShell, Node.js 24.15.x / Docker Desktop)

```powershell
cd prototype
npm ci
npm run db:up
npm run db:migrate:status
# Chỉ với database local/test và sau khi đã kiểm tra mục tiêu:
npm run db:migrate:deploy
npm run db:generate
npm run db:seed
npm run dev:prototype
```

Mặc định Frontend: http://localhost:4000, API: http://localhost:4001. Chỉ truy cập pgAdmin tại http://localhost:5050. File `.env` đính kèm là **local-development only**, tạo từ đầu với giá trị ngẫu nhiên; không dùng làm khóa production. Nếu DB Docker đã tồn tại trước đây, **giữ nguyên mật khẩu của volume cũ** và sửa `.env` cho trùng, không reset volume.

Kiểm tra: `npm run typecheck`, `npm run lint`, `npm run build`, `npm test`. Xem `SETUP.md`, `API.md`, `docs/` cho phần legacy.

Dữ liệu ví dụ legacy: `examples/`; CLI mô phỏng `scripts/demo-exam-lab.mjs`, `scripts/demo-exam-autopilot.mjs` chỉ chạy trong Prototype. Xóa dữ liệu qua cleanup có xác nhận, không xóa database tùy tiện.

## Khôi phục giao diện cũ và tài khoản demo

UI (`ExamApp`, login, sidebar, Dashboard, CSS) đã khôi phục theo `prototype.rar` gốc; không dùng giao diện redesign của Exam Platform. Xem `../docs/PROTOTYPE_RESTORE_AND_SEEDS_2026-11-19.md` để có toàn bộ danh sách email/role, hướng dẫn seed/dry-run/cleanup và tài khoản Khảo thí riêng.

`npm run db:seed:logins:info` chỉ liệt kê thông tin fixture, không sửa database; `-- --show-password` để in password local theo `DEMO_PASSWORD` nếu cần. `npm run db:seed` có thể thay đổi mật khẩu tài khoản demo trùng tên.
