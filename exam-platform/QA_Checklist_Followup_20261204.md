# Checklist hồi quy — Soạn đề, kỳ thi xuất một phần, UI

Baseline: đã áp dụng `exam-system-qa-ui-office-lan-20261204-changes-only.zip` và các migration trước đó. Dùng dữ liệu kiểm thử, không dùng kỳ thi thật. Tất cả mục dưới đây ở trạng thái CHƯA KIỂM THỬ TAY. Ghi PASS/FAIL và ảnh hoặc lỗi console nếu phát hiện.

## A. P0 — Ma trận và máy chọn ngẫu nhiên

| ID | Thao tác | Kết quả mong đợi | Trạng thái |
|---|---|---|---|
| M01 | Chọn kỳ thi, môn chưa khóa, ma trận đã lưu. Bấm Máy chọn ngẫu nhiên | Không báo chưa chọn ma trận; giỏ có câu đúng môn và từng ô CĐR × độ khó | Chưa chạy |
| M02 | Lưu đề nháp, rời trang rồi mở lại đề | Hiển thị ma trận đã lưu cùng đề và số câu; giỏ giữ nguyên | Chưa chạy |
| M03 | Mở đề ở M02; bấm Máy chọn ngẫu nhiên, xác nhận thay giỏ | Dùng snapshot ma trận của chính đề nháp; không bắt chọn lại ma trận | Chưa chạy |
| M04 | Đổi sang ma trận khác của cùng môn; bấm ngẫu nhiên | Chỉ tiêu mới được dùng cho cả đối chiếu, chọn ngẫu nhiên và lưu đề | Chưa chạy |
| M05 | Lưu nháp ở M04, mở lại | Snapshot mới và số câu đúng, không quay về ma trận trước | Chưa chạy |
| M06 | Trong đề nháp, quay lại lựa chọn ma trận đã lưu cùng đề | Khôi phục snapshot và các câu đã lưu | Chưa chạy |
| M07 | Đổi kỳ thi/môn trong lúc request gợi ý đang xử lý | Kết quả cũ không ghi đè giỏ của môn mới | Chưa chạy |
| M08 | Chưa chọn ma trận hoặc ngân hàng không đủ câu | Thông báo hợp lệ/chỉ rõ thiếu; không được khóa đề không khớp | Chưa chạy |
| M09 | Mở đề đã khóa | Xem được giỏ; không thể ngẫu nhiên lại, thêm/bỏ câu hoặc lưu sửa | Chưa chạy |
| M10 | Mở nhanh đề từ thư viện ma trận (môn có đề nháp) | Mở đúng đề hiện có; không tạo đề trùng | Chưa chạy |

## B. P0 — Kỳ thi xuất một phần

Tạo kỳ thi kiểm thử 2 môn A/B, lịch không trùng. Chuẩn bị danh sách chung SV/GT trước khi khóa phòng. Chỉ soạn, khóa, phân phòng và xuất gói môn A trước; giữ môn B chưa hoàn thành.

| ID | Thao tác | Kết quả mong đợi | Trạng thái |
|---|---|---|---|
| K01 | Xuất gói môn A | Môn A đã phát hành; kỳ thi vẫn cho phép tiếp tục môn B | Chưa chạy |
| K02 | Vào Xem lịch thi rồi Sửa lịch thi | Lịch A chỉ đọc, lịch B sửa được | Chưa chạy |
| K03 | Sửa giờ hoặc thời lượng B, trong khoảng ngày kỳ thi | Lưu thành công; lịch A không đổi | Chưa chạy |
| K04 | Soạn đề B bằng ma trận, chọn ngẫu nhiên, lưu nháp | Thành công dù A đã xuất | Chưa chạy |
| K05 | Mở nháp B, sửa và khóa đề B | Thành công, không tác động đề A | Chưa chạy |
| K06 | Phân phòng B hoặc hiệu chỉnh phòng B chưa khóa | Thành công; phòng A vẫn chỉ xem | Chưa chạy |
| K07 | Hủy phân phòng chưa khóa của B rồi phân lại | Chỉ tác động B; phòng A không thay đổi | Chưa chạy |
| K08 | Thử đặt lịch B trùng A khi dùng chung SV/GT/phòng | Backend từ chối; lịch đã lưu vẫn giữ nguyên | Chưa chạy |
| K09 | Thử sửa lịch, đề, phòng A đã khóa/xuất | Bị chặn | Chưa chạy |
| K10 | Thử đổi tên chung kỳ thi hoặc danh sách chung sau xuất | Bị chặn, tránh sai gói A đã phát hành | Chưa chạy |
| K11 | Tải lại gói A khi còn được phép xuất | Giữ bundle ID và nội dung gói gốc | Chưa chạy |
| K12 | Khóa phòng B và xuất gói B | Thành công; mỗi môn dùng đúng đề/lịch/phân công | Chưa chạy |

## C. UI và thông báo

| ID | Thao tác | Kết quả mong đợi | Trạng thái |
|---|---|---|---|
| U01 | Soạn đề ở desktop: 900–1600 px | Kỳ thi / Môn chưa khóa đề / Tên đề cùng một hàng | Chưa chạy |
| U02 | Soạn đề, chọn ma trận | Dropdown và nút soạn môn tiếp theo cùng hàng khi hiển thị; 3 nút chọn ngẫu nhiên, lưu nháp, giỏ cùng hàng | Chưa chạy |
| U03 | Mở giỏ câu hỏi | Bỏ chọn tất cả / Lưu đề nháp / Lưu chính thức & khóa đề cùng hàng; Xem tất cả cạnh tiêu đề danh sách | Chưa chạy |
| U04 | Thu viewport còn 390 px | Trường soạn đề xếp dọc có chủ đích; nút thao tác vẫn cùng hàng, chữ xuống dòng, không tràn viewport | Chưa chạy |
| U05 | Khảo thí và Thi LAN: gây thông báo thành công khi thanh thông báo ngoài viewport | Toast góc trên bên phải, animation pop; nút đóng xanh cùng màu thông báo | Chưa chạy |
| U06 | Tương tự U05 với lỗi | Toast đỏ, nút đóng đỏ theo thông báo; bấm X đóng cả thông báo | Chưa chạy |
| U07 | Kiểm thử khi thanh thông báo đang trong viewport hoặc đang mở modal | Giữ thông báo tại chỗ; không nhân đôi toast; lỗi modal vẫn thấy được | Chưa chạy |
| U08 | Vào Ngân hàng câu hỏi | Thanh Tạo câu hỏi trắc nghiệm nằm phía trên ngân hàng, mặc định thu gọn | Chưa chạy |
| U09 | Mở thanh, tạo câu mới; sau đó sửa một câu ở phía dưới danh sách | Form phía trên mở đúng, tự cuộn về form, nút lưu nằm trong form | Chưa chạy |
| U10 | Chi tiết kỳ thi có nháp/đề khóa | Nút Xem đề đã soạn / Xem đề đã khóa mở đúng đề và giỏ rà soát | Chưa chạy |
| U11 | Chi tiết kỳ thi đã qua lịch còn đề nháp | Xem nội dung ở chế độ chỉ đọc; có Quay lại lịch thi | Chưa chạy |
| U12 | Reload, chuyển route, Back/Forward | Không đổi giao diện mặc định sang Next; giữ điều hướng và phiên hợp lệ | Chưa chạy |

## Phạm vi nghiệm thu

- 98 source/mock tests: 96 PASS, 0 FAIL, 2 SKIP (thiếu launcher và Prototype trong bản source standalone).
- Chromium DOM/CSS cô lập: 1600/1366/1100/900/390 px, vị trí form, hàng nút và màu toast đã kiểm tra. Không chạy app đầy đủ qua HTTP vì môi trường Chromium báo ERR_BLOCKED_BY_ADMINISTRATOR.
- Mock Prisma kiểm tra gói A không đổi khi tiếp tục soạn B; chưa chạy PostgreSQL/NestJS runtime thật sau patch.
- Không thêm migration, không sửa lockfile, không thay đổi DB trực tiếp. Các migration cũ vẫn phải được áp dụng trước khi chạy app.
