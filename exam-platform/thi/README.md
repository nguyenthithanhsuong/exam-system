# Thi LAN — ứng dụng độc lập

Có thể sao chép **một mình thư mục này** lên một máy chủ riêng của từng phòng thi. Node.js 22+; không dùng PostgreSQL hoặc API Khảo thí khi đang thi.

```powershell
cd exam-platform\thi
node --env-file=.env server.mjs
# Hoặc: npm run start
```

- Local: http://localhost:3001 (mặc định chỉ loopback).
- Khi chạy ở LAN cô lập: cấu hình `THI_HOST=0.0.0.0` và firewall chỉ cho phép dải IP phòng thi; sử dụng TLS nếu có thể. HTTP chỉ dùng trong lab cách ly, **không dùng cho kỳ thi chính thức**.
- `EXAM_TRANSFER_KEY` phải khớp khóa xuất gói bên Khảo thí. `ROOM_ADMIN_TOKEN` **riêng cho từng phòng**.
- Dữ liệu thi: `data/room.json`; sao lưu trước khi triển khai/nhận gói; chỉ cho dọn khi đã có biên nhận kết quả.
- Điều hành phòng, Giám thị mở thi, sinh viên làm bài, cán bộ vận hành gia hạn, sự cố và trao đổi biên nhận.

Không commit `.env`, PIN, đề thi xuất hoặc kết quả về Git. Không xóa thư mục `data` để bỏ qua quy trình bàn giao.


**Lưu trữ/chuyển gói cải tiến:** xem `../docs/OPERATIONS_V2.md`.
