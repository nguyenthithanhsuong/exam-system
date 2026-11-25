# Bộ hồ sơ học phần và ngân hàng câu hỏi (Excel) — 7.500 câu

Các tài liệu được **giả lập có chủ đích** để kiểm thử nhập liệu, tìm kiếm, lập ma trận, phân phòng và hiệu năng. Mã học phần, họ tên, nội dung và nhãn độ khó **không phải dữ liệu của một cơ sở đào tạo có thật**, chưa được giảng viên thẩm định. **Không dùng làm đề thi thật.**

| Học phần | Mã giả lập theo quy cách đào tạo | Chương / CĐR | Câu | Ma trận |
|---|---|---:|---:|---:|
| Kỹ thuật lập trình | LTP101 | CH01–CH05 | 1.500 | 10 |
| Cơ sở dữ liệu | CSDL201 | CH01–CH05 | 1.500 | 10 |
| Cấu trúc dữ liệu và giải thuật | CTDL201 | CH01–CH05 | 1.500 | 10 |
| Mạng máy tính | MMT301 | CH01–CH05 | 1.500 | 10 |
| Công nghệ phần mềm | CNPM301 | CH01–CH05 | 1.500 | 10 |
| **Tổng** | | **25 chương** | **7.500** | **50** |

- `mon-hoc-va-cdr.xlsx`: tạo 5 môn học và 25 chương theo nút **Môn học → Nhập Excel**.
- `questions/*.xlsx`: **25 file Excel**, mỗi file 300 câu để tương thích giới hạn import mỗi lần của app. **Phân bố số câu theo từng độ khó 1–6 thay đổi giữa các chương**, không áp cứng 50 câu/mức. Mỗi câu có 4 phương án, 1 đáp án đúng.
- `matrices/*.xlsx`: **5 file Excel**, mỗi file bao gồm 10 ma trận cho môn đó; từng ô có lượng câu không đồng nhất (từ 5 trở lên). Nhập ở **Thư viện ma trận → Nhập ma trận Excel**, không nhập vào nút câu hỏi.
- `manifest.json`: chỉ dùng **nội bộ cho script seed/kiểm thử**, giảng viên không phải mở hoặc sửa file này.

## Nhập bằng giao diện

1. Vào **Môn học** và nhập `mon-hoc-va-cdr.xlsx`.
2. Vào **Ngân hàng câu hỏi → Nhập Excel / Word**, chọn lần lượt các file trong `questions/`, xem trước và xác nhận. Một file tối đa 300 câu. Tránh nhập một file hai lần bằng tay vì lặp nội dung có thể phát sinh.
3. Vào **Ma trận đề thi → Nhập ma trận Excel** và chọn file ma trận của từng môn.
4. Tạo **Kỳ thi → nhiều môn thi**, chọn thời gian và số phút cho từng môn. **Mỗi môn thi chỉ có một đề riêng**; chọn đúng ma trận của môn để soạn đề.

## Seed bằng dòng lệnh (có chống nhập trùng)

Khởi động Khảo thí tại `localhost:3000`, cấu hình `exam-platform/khao-thi/.env`:

```powershell
npm --prefix exam-platform run seed:faculty:preview
npm --prefix exam-platform run seed:faculty:apply
npm --prefix exam-platform run seed:faculty:verify
```

Nhập thử một chương:

```powershell
cd exam-platform
node --env-file=khao-thi/.env scripts/seed-faculty-7500.mjs --apply --confirm=SEED_FACULTY_7500 --subject=LTP101 --chapter=CH01
```

Seed không xóa dữ liệu cũ. Nếu có mã hoặc câu hỏi trùng nhưng nội dung khác, script dừng để tránh ghi đè. **Các môn `DEMO-*` từng seed trước đây vẫn được giữ nguyên**, không tự xóa hoặc thay mã trong database đang dùng.

Để tái tạo các file ví dụ từ dữ liệu gốc:

```powershell
npm --prefix exam-platform run examples:faculty:generate
```

Việc tái tạo chỉ cập nhật file ví dụ; không gọi API, không sửa SQLite.
