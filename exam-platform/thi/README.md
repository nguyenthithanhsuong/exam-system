# Thi LAN — ứng dụng độc lập

Có thể sao chép **một mình thư mục này** lên một máy chủ riêng của từng phòng thi. Node.js 22.5+; không dùng PostgreSQL hoặc API Khảo thí khi đang thi.

```powershell
cd exam-platform\thi
node --env-file=.env server.mjs
# Hoặc: npm run start
```

- Local: http://localhost:3001 (mặc định chỉ loopback).
- Khi chạy ở LAN cô lập: cấu hình `THI_HOST=0.0.0.0` và firewall chỉ cho phép dải IP phòng thi; sử dụng TLS nếu có thể. HTTP chỉ dùng trong lab cách ly, **không dùng cho kỳ thi chính thức**.
- `EXAM_TRANSFER_KEY` phải khớp khóa xuất gói bên Khảo thí. `ROOM_ADMIN_TOKEN` **riêng cho từng phòng**.
- Dữ liệu thi: `data/thi-lan.sqlite` (tự nhập `room.json` cũ một lần nếu có). Dọn thông thường chỉ khi có biên nhận. Quản trị có nút **Hủy nhanh gói bị kẹt** với lý do và xác nhận `CANCEL_MÃ_PHÒNG`, lưu bản sao vào `CanceledPackage` để có thể phục hồi ngoại lệ.
- ADMIN nhập gói, mở ca, theo dõi sinh viên, gia hạn có lý do, xử lý sự cố và trao đổi biên nhận; sinh viên đăng nhập MSSV/PIN. Không có tài khoản vận hành hoặc giám thị riêng.

Không commit `.env`, PIN, đề thi xuất hoặc kết quả về Git. Không xóa thư mục `data` để bỏ qua quy trình bàn giao.


**Lưu trữ/chuyển gói cải tiến:** xem `../docs/OPERATIONS_V2.md`.

**Prisma Studio (chỉ dùng tại máy quản trị):** từ root `npm install; npm run studio:thi`. Xem `../docs/PRISMA_SQLITE_AND_ROOM_OPERATIONS.md`.
