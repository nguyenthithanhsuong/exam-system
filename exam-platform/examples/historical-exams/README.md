# Kỳ thi lịch sử giả lập — Khảo thí UHS

**Chỉ phục vụ kiểm thử.** Tên kỳ thi viết tự nhiên theo học phần/học kỳ nhưng không đại diện cho kỳ thi thực đã tổ chức. Tên sinh viên và giám thị được tạo giả lập. Mã `MOCK-UHS-*` để phân biệt nguồn thử nghiệm. Không có email, thông tin định danh thật hoặc PIN trong thư mục `examples`.

## Dữ liệu

- 5 kỳ thi có **thời gian dự kiến trong quá khứ** (2025–2026), mỗi kỳ thi dùng một trong năm môn thuộc ngân hàng 7.500 câu và một ma trận có sẵn.
- 232 **lượt ghi danh sinh viên**, 11 phòng, **22 lượt phân công giám thị**, 2 giám thị/phòng.
- `manifest.json`: metadata để CLI tạo kỳ thi/đề.
- `*-students.csv`: có thể nhập thủ công trong Phân phòng (MSSV, Họ tên, Lớp).
- `*-proctors.csv`: có thể nhập thủ công trong Phân phòng (Mã, Họ tên).
- `*-rooms.json`: **chỉ là minh họa** lịch phân phòng, không phải định dạng API import.

## Chuẩn bị

1. Khảo thí đã khởi động ở `http://127.0.0.1:3000`, không trỏ đến môi trường production.
2. Đã có 5 môn, 7.500 câu và 50 ma trận, chạy `seed:faculty:verify` để xác nhận.
3. Đảm bảo thư mục `exam-platform/outputs/` không chứa file `uhs-historical-credentials.json` cũ, hoặc kiểm tra kỹ trước khi thực hiện. **Không xóa file chứa PIN cũ để chạy lại khi đã tạo một phần kỳ thi.**

```powershell
npm --prefix exam-platform run seed:historical:preview
npm --prefix exam-platform run seed:historical:apply
npm --prefix exam-platform run seed:historical:verify
```

Thử một kỳ thi trước khi chạy cả bộ:

```powershell
cd exam-platform
node --env-file=khao-thi/.env scripts/seed-historical-exams.mjs --apply --confirm=SEED_HISTORICAL_UHS --campaign=MOCK-UHS-LTP-GK-2526 --output=outputs/uhs-historical-first-credentials.json
```

**Lưu ý:** lệnh `apply` sẽ tạo **hồ sơ kỳ thi, một đề khóa, danh sách tài khoản, 2 giám thị/phòng và phân phòng**. Script cố ý **không bịa kết quả, biên nhận hay sự cố đã xử lý**, bởi các bản ghi này cần được tạo qua luồng Thi LAN → Khảo thí hoặc một chế độ mô phỏng được đánh dấu rõ. Các kỳ thi hiện ra theo **lịch quá khứ**, không có nghĩa là đã thật sự diễn ra.

Tệp PIN được sinh mới, lưu cục bộ ở `exam-platform/outputs/uhs-historical-credentials.json`, không nằm trong ZIP và không được đưa vào Git. Lặp lại `apply` sẽ bị chặn nếu đã có mã kỳ thi; trường hợp seed dở, xem trạng thái và tệp PIN trước khi xử lý thủ công.
