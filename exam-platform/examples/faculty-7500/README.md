# Bộ dữ liệu mẫu Khảo thí — 7.500 câu

**Chỉ phục vụ kiểm thử giao diện, import, phân loại, ma trận và hiệu năng.** Không dùng làm đề thi thật: nội dung được tạo bằng mẫu có lặp tình huống; mức khó 1–6 là nhãn giả lập, chưa được chuẩn hóa theo đo lường giáo dục hoặc giảng viên thẩm định.

## Cấu trúc

| Môn | Mã | Chương/CĐR | Số câu | Ma trận |
|---|---|---:|---:|---:|
| Kỹ thuật lập trình | `DEMO-LTP` | CH01–CH05 | 1.500 | 10 |
| Cơ sở dữ liệu | `DEMO-CSDL` | CH01–CH05 | 1.500 | 10 |
| Cấu trúc dữ liệu & giải thuật | `DEMO-CTDL` | CH01–CH05 | 1.500 | 10 |
| Mạng máy tính | `DEMO-MMT` | CH01–CH05 | 1.500 | 10 |
| Công nghệ phần mềm | `DEMO-CNPM` | CH01–CH05 | 1.500 | 10 |
| **Tổng** | | **25 chương** | **7.500** | **50** |

- `questions/DEMO-LTP-CH01.json`, v.v.: **25 file**, mỗi file **300 câu** = 50 câu cho **mỗi** độ khó 1, 2, 3, 4, 5, 6.
- `matrices/DEMO-LTP.json`, v.v.: **5 file**, mỗi file chứa **10 ma trận** tái sử dụng (mỗi ma trận trải trên năm chương và một số cấp độ khó).
- `manifest.json`: tên môn, năm chương, đường dẫn các file để seed tự động.
- Mỗi câu có đúng bốn phương án, đúng một đáp án, `type=MCQ_SINGLE`, mã duy nhất trong phần mở đầu `stem`.
- Mọi câu hỏi và ma trận dùng mã `DEMO-*` để không lẫn với dữ liệu giảng viên cung cấp.

## Seed nhanh (từ root repository)

Khởi động app Khảo thí (`http://localhost:3000`) và bảo đảm `exam-platform/khao-thi/.env` đã có `OFFICE_ADMIN_TOKEN` đúng server.

```powershell
npm --prefix exam-platform run seed:faculty:preview
npm --prefix exam-platform run seed:faculty:apply
npm --prefix exam-platform run seed:faculty:verify
```

Lệnh `apply` xác nhận rõ bằng chuỗi `SEED_FACULTY_7500` trong script, **không xóa dữ liệu cũ**, và có thể chạy lại để bỏ qua câu hỏi/ma trận đã nhập với nội dung khớp. Nếu mã dữ liệu mẫu đã tồn tại với nội dung khác, lệnh **dừng an toàn**, không âm thầm thay thế.

Nhập một chương để thử trước:

```powershell
cd exam-platform
node --env-file=khao-thi/.env scripts/seed-faculty-7500.mjs --apply --confirm=SEED_FACULTY_7500 --subject=DEMO-LTP --chapter=CH01
```

Để nhập thêm các chương và đủ 10 ma trận cho môn đó:

```powershell
node --env-file=khao-thi/.env scripts/seed-faculty-7500.mjs --apply --confirm=SEED_FACULTY_7500 --subject=DEMO-LTP
```

## Nhập từng file qua giao diện

1. Tạo môn và đầy đủ năm CĐR/chương trong **Môn học** theo `manifest.json` (hoặc chạy seed CLI để tạo tự động).
2. Trong **Ngân hàng câu hỏi**, chọn **Nhập JSON**, rồi chọn một file trong `questions/`. Mỗi file 300 câu nằm đúng giới hạn API.
3. Có thể chọn **Môn → CĐR/Chương → Độ khó** để xem, trang danh sách có phân trang 100 câu/trang.
4. Thư viện ma trận được tạo tự động bằng CLI seed; các file `matrices/*.json` là bộ dữ liệu cho CLI, **không nhập bằng nút nhập câu hỏi**.

**Chú ý:** Nhập thủ công cùng một file lần hai hiện không chống trùng; tính idempotent thuộc script seed CLI. Không nhập thủ công và chạy CLI song song.

## Kiểm thử

```powershell
npm --prefix exam-platform run check
```

Test tự động xác nhận: 25×300 câu, mỗi ô chương–độ khó có 50 câu, 50 ma trận, seed trọn bộ qua API HTTP thật, chạy lại không trùng, và API từ chối mức khó 0, 7, 2.5.

## Tạo lại file mẫu

```powershell
npm --prefix exam-platform run examples:faculty:generate
```

Lệnh này ghi lại chính các file ví dụ DEMO, **không gọi API và không sửa dữ liệu ứng dụng**. Nên dùng sau khi đã chỉnh sửa `scripts/faculty-7500-fixtures.mjs` và muốn tạo lại bộ ví dụ tương ứng.
