# Thư viện hồ sơ thử nghiệm — thao tác bằng Word / Excel

Tất cả tên, mã sinh viên, giảng viên và học phần là **thông tin hư cấu theo định dạng thường gặp trong đào tạo đại học**. Nội dung câu hỏi không được thẩm định để thi thật. Không có PIN hoặc tài khoản thật trong thư mục này.

## 1. Tài liệu dễ dùng cho giảng viên

- `cau-hoi-mau.xlsx` và `cau-hoi-mau.docx`: câu hỏi một đáp án, mở bằng Excel hoặc Word, nhập vào Ngân hàng câu hỏi.
- `sinh-vien-mau.xlsx`, `giam-thi-mau.xlsx`: danh sách 1 phòng, có hàng tiêu đề, nhập trong Phân phòng.
- `ma-tran-mau.xlsx`: ma trận của môn LTP101, nhập tại Thư viện ma trận.
- `uhs-mau-mon-hoc-cdr.xlsx`: mẫu trống cho môn học và CĐR.
- `faculty-7500/mon-hoc-va-cdr.xlsx`: danh sách có sẵn 5 môn, 25 CĐR.

## 2. Bộ dữ liệu 7.500 câu

Thư mục `faculty-7500/` có **25 file câu hỏi Excel (300 câu/file)** và **5 file ma trận Excel (50 ma trận)**. Phân bố câu hỏi giữa các độ khó và số câu mỗi ô ma trận không đồng đều. Xem `faculty-7500/README.md`.

## 3. Tổ chức thi với danh sách 1, 3 hoặc 5 phòng

Thư mục `operations/` chứa hồ sơ tham khảo **định dạng Excel**:

- `mon-hoc-5mon-25cdr.xlsx`;
- `sinh-vien-{01phong,03phong,05phong}.xlsx`: 24 / 78 / 150 người;
- `giam-thi-{01phong,03phong,05phong}.xlsx`: 2 / 6 / 10 người;
- `phan-phong-{01phong,03phong,05phong}.xlsx`: danh sách gán phòng tham khảo;
- `tinh-huong-su-co.xlsx`: ba tình huống mẫu.

`ky-thi-05phong.json` là **cấu hình riêng của script seed**, không phải file thao tác của người dùng. Tài khoản/PIN được tạo khi nhập và được xuất Excel riêng; không chia sẻ danh sách PIN cho cả lớp.

## 4. Lịch thi giả lập trong quá khứ

Thư mục `historical-exams/` có Excel danh sách sinh viên, giám thị, phân phòng cho năm kỳ thi có lịch cụ thể. Đây chỉ là dữ liệu lịch, **không có kết quả thi thực tế**.

## 5. Lệnh seed dành cho kỹ thuật viên

```powershell
npm --prefix exam-platform run seed:faculty:preview
npm --prefix exam-platform run seed:faculty:apply
npm --prefix exam-platform run seed:faculty:verify
npm --prefix exam-platform run seed:operations:preview
npm --prefix exam-platform run seed:operations:apply
npm --prefix exam-platform run seed:operations:verify
```

**Lưu ý:** `manifest.json` và một số file cấu hình nội bộ dạng JSON vẫn tồn tại cho chương trình đọc; **giảng viên không phải mở chúng**. Gói thi LAN, kết quả và biên nhận phải giữ mã hóa/xác thực, không chuyển thành tài liệu Word/Excel có đáp án ở dạng rõ.
