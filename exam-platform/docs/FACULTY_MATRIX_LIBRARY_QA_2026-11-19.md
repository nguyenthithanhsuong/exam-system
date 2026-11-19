# Khảo thí — Thư viện Ma trận đề và Chuẩn đầu ra

## Phạm vi

Chỉ chỉnh `exam-platform/khao-thi`, không thay đổi Thi LAN hoặc Prototype. Các câu hỏi vẫn là trắc nghiệm **chọn một đáp án đúng**. Thuộc tính phân loại dùng khi lấy câu: **môn học → CĐR/chương → độ khó (1–6)**. Tác giả câu hỏi là metadata, không tham gia ma trận.

## Quy trình sử dụng

1. **Môn học & CĐR:** tạo môn `LTP – Kỹ thuật lập trình`, khai báo `CH1 | Chương I`, `CH2 | Chương II`; có thể quay lại thêm chương và sửa tiêu đề. Không cho xóa mã CĐR đã được câu hỏi, ma trận, hoặc đề sử dụng.
2. **Ngân hàng câu hỏi:** tạo/nhập trắc nghiệm một đáp án, chỉ định đúng môn, CĐR và độ khó. Có thể tìm/lọc theo môn, CĐR/chương, độ khó; mặc định sắp theo môn → CĐR → độ khó.
3. **Ma trận đề (sidebar độc lập):** tạo mã và tên ma trận; thêm từng ô theo môn + CĐR + độ khó + số câu. Nhìn số câu hiện có ngay trong thư viện; màu cảnh báo khi số câu còn thiếu. Lưu, sửa, xem, nhân bản hoặc lưu trữ ma trận.
4. **Kỳ thi:** tạo kỳ thi và chọn danh sách môn. Ma trận áp dụng cho kỳ thi phải có tất cả các môn nằm trong kỳ thi.
5. **Soạn đề:** chọn kỳ thi và ma trận đã lưu, nhấn **Chọn câu theo ma trận**, kiểm tra số câu và ô thiếu, chỉnh thủ công khi cần, lưu nháp, rồi khóa đề. Gói Thi LAN không thay đổi.
6. **Sau khi dùng:** đề lưu snapshot `matrix` và `templateId` để sửa/lưu trữ ma trận thư viện không âm thầm sửa đề đã soạn.

## Dữ liệu

- `khao-thi/data/question-bank.json`: môn/CĐR và ngân hàng câu hỏi.
- `khao-thi/data/exam-matrices.json`: **thư viện ma trận độc lập**; có mã, tên, rows, thời gian tạo/chỉnh, trạng thái lưu trữ.
- `khao-thi/data/exam-workspace.json`: kỳ thi và đề (gồm snapshot ma trận được áp dụng).
- `khao-thi/data/exam-results.json`: kết quả tiếp nhận từ Thi LAN.

Không cần migration. Khi chạy bản cập nhật với dữ liệu cũ, file `exam-matrices.json` được tạo ở lần lưu dữ liệu tiếp theo. Đề cũ với ma trận viết trực tiếp vẫn đọc, sửa và khóa theo luồng cũ.

## API mới

| Method | Endpoint | Chức năng |
|---|---|---|
| GET | `/api/matrices` | Danh sách thư viện |
| GET | `/api/matrices/:id` | Chi tiết |
| POST | `/api/matrices` | Tạo ma trận `{ code, name, rows }` |
| PATCH | `/api/matrices/:id` | Sửa ma trận đang hoạt động |
| POST | `/api/matrices/:id/clone` | Nhân bản với mã mới |
| POST | `/api/matrices/:id/archive` | Lưu trữ, không còn áp dụng mới |
| PATCH | `/api/subjects/:id` | Sửa môn và thêm/chỉnh CĐR |
| POST | `/api/papers/preview` | Nhận `{ campaignId, templateId }` hoặc `{ campaignId, matrix }` |
| POST | `/api/papers` | Tạo đề từ `templateId` hoặc ma trận riêng |

Tất cả các endpoint nghiệp vụ yêu cầu xác thực Khảo thí. API kiểm tra ô trùng, mã CĐR không thuộc môn, độ khó ngoài 1–6, ma trận không thuộc các môn trong kỳ thi, mã ma trận trùng. Không cho sửa môn đang nằm trong kỳ thi đã phát hành gói thi.

## Kiểm thử

Tại root repo:

```powershell
npm run check:system
npm run dev:faculty
```

Nếu Khảo thí chạy trong Docker:

```powershell
npm run docker:system:up
```

Không chạy Node và Docker cùng lúc trên cổng `3000`.

Bộ test bổ sung tại `tests/faculty-matrix-library.test.mjs` gồm lưu/sửa/nhân bản/lưu trữ ma trận, lọc môn, snapshot đề, bảo vệ CĐR đang dùng và cách ly dữ liệu ngân hàng/ma trận. Kiểm thử UI trên trình duyệt thật trong môi trường LAN vẫn cần nghiệm thu tại máy chạy ứng dụng.
