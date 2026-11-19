# Examples — Khảo thí và Thi LAN UHS

**Tất cả là dữ liệu mô phỏng, không có thông tin cá nhân thật hay PIN cố định.** Các tệp ở đây chỉ dùng để demo và kiểm thử.

## 1. Bộ mẫu đầy đủ (khuyên dùng)

[`operations-demo/README.md`](operations-demo/README.md) hướng dẫn đủ từ nhập **môn + CĐR → ngân hàng câu hỏi → ma trận → kỳ thi → danh sách 150 sinh viên + 10 giám thị → phân 5 phòng → Thi LAN → nhận kết quả**.

- `operations-demo/mon-hoc-5mon-25cdr.xlsx`: Excel có sẵn 25 dòng (5 môn × 5 CĐR), dùng trực tiếp với nút **Nhập Excel**.
- `operations-demo/sinh-vien-{01phong,03phong,05phong}.csv`: 12/60/150 sinh viên, `Mã,Họ tên,Lớp`, **không header**.
- `operations-demo/giam-thi-{01phong,03phong,05phong}.csv`: 2/6/10 giám thị, `Mã,Họ tên`, **không header**.
- `operations-demo/phan-phong-*.json`, `ky-thi-05phong.json`, `su-co-minh-hoa.json`: file **tham khảo**, không hỗ trợ nhập trực tiếp vào UI.

## 2. Ngân hàng quy mô lớn

- [`faculty-7500/README.md`](faculty-7500/README.md): 5 môn × 5 chương × 6 độ khó × 50 câu = **7.500 câu**; 25 file JSON cho import câu hỏi và 50 ma trận trong 5 file JSON.
- Chỉ CLI `seed:faculty:apply` mới nhập toàn bộ ma trận JSON, tránh trùng; nhập file câu hỏi thủ công phải kiểm tra để không import lặp.

## 3. Các mẫu nhỏ/legacy

- `students.demo.csv`, `proctors.demo.csv`: bộ CSV nhỏ 1 phòng, đúng format form Phân phòng.
- `questions.demo.json`: ví dụ trắc nghiệm một đáp án theo mã `DEMO-LTP/CH01`, cần có môn/CĐR trước khi import.
- `matrix.demo.csv`: ví dụ bảng mô tả ô ma trận; **không có nút import CSV ma trận** ở thư viện hiện tại.
- `uhs-mau-mon-hoc-cdr.xlsx`: Excel mẫu trống có sẵn giao diện chuẩn.

## Lệnh nhanh

```powershell
npm --prefix exam-platform run seed:faculty:preview
npm --prefix exam-platform run seed:faculty:apply
npm --prefix exam-platform run seed:faculty:verify
npm --prefix exam-platform run seed:operations:preview
npm --prefix exam-platform run seed:operations:apply
npm --prefix exam-platform run seed:operations:verify
```

**Không lưu PIN, gói thi mã hóa, đáp án thật, thông tin người dùng UHS thực hoặc file kết quả của phòng vào `examples/`.** PIN do server tạo khi import danh sách, lưu riêng tại `exam-platform/outputs/` và phải bảo vệ. Các kỳ thi demo không chứng minh hệ thống sẵn sàng tổ chức thi thực tế.

## Lịch sử kỳ thi giả lập (thêm 20/11/2026)

Xem [`historical-exams/README.md`](historical-exams/README.md) để dùng 5 kỳ thi có tên tự nhiên, danh sách sinh viên/giám thị, phân phòng và lệnh seed có xem trước/xác minh. Các dữ liệu này **chỉ mô phỏng**, không phải kết quả thi thật.
