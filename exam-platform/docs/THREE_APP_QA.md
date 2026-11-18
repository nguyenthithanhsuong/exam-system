# Báo cáo QA — Three App Pilot

## Đã kiểm thử tại môi trường tạo mã (Node.js v22.16.0)

Lệnh:

```powershell
npm run test:three-apps
```

Kiểm thử tích hợp tạo **hai server độc lập** trên cổng ngẫu nhiên, data dir tạm, không dùng PostgreSQL và không gọi Internet. Các tình huống đã khẳng định trong bài test:

- Office từ chối API khi thiếu token.
- Tạo dữ liệu mẫu, có 3 phòng, đề khóa, 12 ô ma trận, 18 SV.
- Xuất file AES-256-GCM không chứa văn bản câu hỏi ở dạng rõ.
- Thay đổi auth-tag bị từ chối; không cho nhập gói khi phòng đã có gói.
- Thí sinh chưa xem câu hỏi trước khi giám thị mở phòng; API thí sinh không trả khóa đáp án.
- Giám thị không được cộng giờ; cán bộ vận hành được cộng giờ và phải có lý do.
- Giám thị gửi sự cố có minh chứng, chuyển qua file kết quả và xem được ở phía Khảo thí.
- 6 thí sinh mô phỏng nộp bài; xuất và nhận kết quả, chặn nhập trùng.
- Khảo thí tính lại số câu đúng từ câu trả lời và khóa đề.
- Thi từ chối xóa nếu thiếu receipt; khi đã nhận receipt đúng, dọn trạng thái, không còn bundle.

**Không kiểm thử:** full build/API/FE của Prototype, migration PostgreSQL trên Windows, chạy máy thật qua LAN, TLS, mTLS, mất mạng, mất điện, phản hồi đồng thời quy mô lớn, đánh giá pentest, bản đóng gói OS/Windows service.

## Các hạng mục cần làm tiếp trước khi tổ chức thi thật

1. Thay kho JSON bằng SQLite/PostgreSQL giao dịch phù hợp, theo nhu cầu triển khai và kiểm thử crash-consistency; backup/restore có diễn tập.
2. HTTPS trên tất cả máy thi, certificate nội bộ có xác thực máy chủ, mã PIN được cấp phát và thu hồi có kiểm toán.
3. Thiết kế đồng bộ thời gian/điểm bắt đầu giữa nhiều phòng khi LAN cô lập, giám thị và cán bộ kiểm soát.
4. Nhập `.xlsx` trực tiếp, quản lý hình ảnh/âm thanh câu hỏi, kiểm soát thiết bị/màn hình và phát hiện đăng nhập đồng thời (hiện chỉ vô hiệu hóa token cũ cho cùng mã SV).
5. Điểm số cần mô hình quy đổi, thẩm định chính thức và lưu version/audit. Hiện chỉ công bố số câu đúng/sai.
6. Khả năng cập nhật phiên bản, thu hồi gói, khôi phục dữ liệu sau lỗi, và nhập kết quả nhiều lần có đối soát.
7. Test tải hàng trăm người, nhiều phòng; giám sát và log hệ thống; backup dữ liệu export/receipt.
8. Xóa ở cấp ứng dụng hiện chỉ ghi lại trạng thái không có thông tin cá nhân, **không bảo đảm secure erase trên ổ cứng hoặc trong backup**.

## Lệnh kiểm tra riêng

```powershell
node --check khao-thi/server.mjs
node --check khao-thi/public/app.js
node --check thi/server.mjs
node --check thi/public/app.js
node --test tests/three-apps-offline.test.mjs
```
