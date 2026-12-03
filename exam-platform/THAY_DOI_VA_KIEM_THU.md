> Tài liệu lịch sử của bản 26/11/2026; không dùng làm hướng dẫn cài đặt hoặc kết quả nghiệm thu bản 02/12/2026.

# Tổng hợp thay đổi — Khảo thí, Thi LAN, Sinh viên (26/11/2026)

## Phạm vi đã chỉnh sửa

### Khảo thí
- Thông báo đầu trang: đóng bằng X, tự ẩn khi đổi trang sidebar; các xác nhận chuyển sang dialog riêng của hệ thống.
- Môn học/CĐR, ma trận, kỳ thi, soạn đề, phân phòng: thu gọn các khu vực tạo dữ liệu; đưa nhập Excel môn học/CĐR, nhập ma trận và nhập Excel/Word câu hỏi về gần phần tạo tương ứng; giản lược phụ đề rườm rà.
- Ngân hàng câu hỏi: 10/20/50/100 câu/trang, khung danh sách cuộn độc lập, biểu mẫu tạo/sửa nằm đầu khu vực; loại bỏ luồng hiển thị/chỉnh sửa phiên bản câu hỏi; báo câu trùng ngay khi xem trước nhập liệu; không cung cấp nút tiếp tục bản nháp nhập cũ.
- Kỳ thi/soạn đề: điều hướng nhanh sang soạn đề từ kỳ thi; gợi ý tên đề từ kỳ thi + môn, có thể sửa; tìm ma trận bằng mã/tên; đưa khóa đề qua giỏ câu hỏi, hiển thị lỗi kiểm tra ngay trong giỏ.
- Phân phòng: thông báo lỗi ngay ở màn hình xem trước; ẩn thao tác cấp lại PIN; ưu tiên chỉ xem khi đề đã gán/khóa; bố cục và vị trí nút lưu đề đã điều chỉnh.
- Xuất/nhận gói và kết quả: bổ sung tìm kiếm, trang Sự cố thi; kết quả tiếp nhận và hiển thị được nhiều tệp minh chứng của một sự cố.
- Excel PIN theo phòng: ba dòng đầu nêu **Mã kỳ thi, Môn thi, Phòng thi**; bảng bên dưới chỉ còn **STT, MSSV, Họ, Tên, Lớp, PIN đăng nhập**; lớp đọc Excel tương thích định dạng mới.

### Thi LAN / quản trị phòng thi
- Một phòng/máy chủ LAN chỉ giữ một gói thi hoạt động; khâu nhận gói bắt buộc có **xem trước → xác nhận nhập**, hỗ trợ gói JSON và Excel tương ứng.
- Giao diện thông báo/xác nhận đồng nhất; tinh giản phụ đề, tìm kiếm/sắp xếp danh sách sinh viên, xem chi tiết cá nhân và tình trạng kết nối.
- Sự cố cho phép tối đa năm tệp minh chứng (ảnh, PDF, văn bản, DOCX), tổng tối đa 2 MiB; giữ và truyền các tệp sang Khảo thí.
- Cho phép đóng ca ngay khi mọi người đã nộp; chặn đóng sớm nếu còn bài chưa xong và người làm còn thời gian, kể cả cộng giờ. Có lối dừng khẩn cấp tách biệt để xử lý sự cố nghiêm trọng.
- Ghi nhận những lần đổi trạng thái hiển thị trang trình duyệt (ẩn/hiện, mất/nhận focus), ngừng ghi sự kiện sau khi nộp.

### Sinh viên và API
- Hiển thị họ tên sinh viên sau đăng nhập; nút Báo sự cố và Nộp bài ở khu vực bên phải, Báo sự cố đứng trước Nộp bài.
- Đánh dấu/bỏ đánh dấu câu hỏi, giữ sau khi tải lại.
- Khắc phục lỗi `Cannot read properties of null (reading 'reset')` sau khi gửi form sự cố.
- Chỉ một phiên đăng nhập đang hoạt động cho mỗi MSSV; khi đăng nhập chồng từ máy khác API trả 409, ghi sự kiện. Có thao tác thu hồi phiên cho giám thị, xử lý phiên mất kết nối quá hạn.
- Hoán vị thứ tự câu và phương án trả lời ổn định theo sinh viên/ca thi, quy đổi chỉ số đáp án về gốc trước chấm; không để máy sinh viên sửa đáp án gốc để vượt qua hoán vị.

### Script giả lập và kiểm thử
- Script `scripts/simulate-lan-submissions.mjs` giả lập hoàn tất/nộp bài các sinh viên còn lại trong ca **đã bắt đầu**, không ghi đè bài đã nộp. Mặc định xem trước và phải xác nhận rõ ràng mới ghi.
- Xem trước: `npm run simulate:lan:preview -- --data-dir=thi/data`
- Ghi dữ liệu giả lập: `npm run simulate:lan:apply -- --data-dir=thi/data --confirm=SIMULATE_LAN_RESULTS`
- Chỉ chạy script trên dữ liệu **demo/thử nghiệm cục bộ**, không trên hệ thống thi thật. Script từ chối khi `NODE_ENV=production`.
- `npm run check`: **59/59 test đạt** trong lần kiểm tra 26/11/2026, bao gồm SQLite, API, xuất/nhập, PIN mới, phiên đăng nhập, đánh dấu, hoán vị/chấm, sự cố, đóng ca và script giả lập.

## Giới hạn và các mục chưa được xác nhận hoàn tất

1. **Chưa chạy được kiểm thử thao tác giao diện bằng Playwright/Chromium (`npm run test:ui`)** trong môi trường xử lý: nguồn ZIP gốc thiếu dependency `playwright-core`, cài lại chưa thành công; môi trường Chromium cũng hạn chế truy cập URL cục bộ. Vì vậy **chưa thể chứng nhận tất cả modal, bố cục màn hình và thao tác thực tế trên trình duyệt đạt 100%**. Cần chạy `npm ci`, `npm run test:ui` và kiểm tra thủ công sau khi giải nén trên máy phát triển.
2. **Không thể ghi chính xác tên chương trình khác mà sinh viên chuyển sang** chỉ với web app/Browser API. Hệ thống ghi được các lần mất/nhận focus và ẩn/hiện tab (kể cả chuyển tab trong phần mềm thi LAN); muốn biết tên ứng dụng desktop cần phần mềm giám sát được cài ở máy sinh viên và cơ chế đồng ý/phân quyền phù hợp.
3. Yêu cầu **“Kết quả thi: ??”** không mô tả tính năng/hiện trạng cụ thể để xác định thay đổi cần thiết. Đã giữ báo cáo kết quả, kết nối thêm mục Sự cố thi; **chưa làm thiết kế lại phần Kết quả thi từ đầu**.
4. Việc loại bỏ **phiên bản câu hỏi** áp dụng cho logic nghiệp vụ/hiển thị. Trường `version` có thể còn tồn tại ở SQLite/schema di sản để tương thích dữ liệu cũ; **chưa tiến hành migration phá hủy cột dữ liệu**.
5. Bộ dữ liệu mẫu và tài khoản trong các thư mục dữ liệu không được đóng gói lại từ môi trường vận hành; ZIP chứa mã nguồn/template và không cố ý đưa file `.env` thật hoặc SQLite hoạt động vào gói.

## Hướng dẫn triển khai/kiểm chứng

Tại thư mục `exam-platform`:

```bash
npm ci
npm run setup
npm run check
npm run test:ui
```

Lưu ý: `npm run setup` có thể tạo tệp cấu hình `.env` trong thư mục từng app. Hãy kiểm tra các cổng, bí mật và kết nối dữ liệu phù hợp môi trường chạy trước khi khởi động. Không chạy script giả lập trên dữ liệu thi thực tế.
