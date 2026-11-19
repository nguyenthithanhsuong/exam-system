# Khảo thí — ứng dụng độc lập

Có thể sao chép **một mình thư mục này** sang máy được bàn giao. Yêu cầu Node.js 22+, **không dùng npm dependencies**, không cần Prototype, PostgreSQL hoặc app Thi chạy cùng máy.

```powershell
cd exam-platform\khao-thi
node --env-file=.env server.mjs
# Hoặc: npm run start
```

- Local: http://localhost:3000
- Giao diện: username `khaothi` + mật khẩu local sinh bằng `cd exam-platform; npm run seed:admin:apply`; chỉ lưu scrypt hash trong `.env`. Không dùng SSO/email hay bảng tài khoản.
- `OFFICE_ADMIN_TOKEN` giữ riêng cho các API/CLI seed, xuất/nhập gói; **không** dùng trên màn hình đăng nhập. Không đưa `.env` thật lên Git.
- Dữ liệu: `data/question-bank.json` (lâu dài), `data/exam-workspace.json` (kỳ thi tạm), `data/exam-results.json` (kết quả lâu dài). Không lưu email/SSO hoặc PIN dạng rõ.
- Quản lý môn/CĐR, trắc nghiệm một đáp án, ma trận đề, kỳ thi, nhập sinh viên, chia phòng, xuất gói/nhận kết quả và minh chứng.
- File `.env.example` là mẫu; nếu thiếu `.env`, chạy `node scripts/setup-env.mjs` trong `exam-platform/` hoặc tự tạo khóa qua kênh bảo mật.

**Chưa phải hệ thống sản xuất**: dữ liệu JSON thiếu giao dịch, chưa có RBAC nhiều cán bộ, audit hệ thống chuẩn, HA và chữ ký số.


**Lưu trữ/chuyển gói cải tiến:** xem `../docs/OPERATIONS_V2.md`.
