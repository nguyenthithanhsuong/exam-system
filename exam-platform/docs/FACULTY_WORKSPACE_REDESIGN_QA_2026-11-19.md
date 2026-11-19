# Khảo thí — Workspace UI, ma trận, giỏ câu và bản nháp

**Phạm vi:** chỉ `exam-platform/khao-thi` và một bài kiểm thử mới. Không sửa Prototype, Thi LAN, Docker Compose, `.env` hoặc nguồn dữ liệu đã seed.

## Các thay đổi giao diện

1. **Tổng quan:** chỉ số ngân hàng/cấu trúc/đề/phòng, phân bố câu theo mức khó và môn, tiến độ tiếp nhận kết quả theo phòng. Danh sách kỳ thi có trạng thái **theo khung giờ dự kiến** và tình trạng đề/gói đã xuất/kết quả đã nhập. Đây **không phải trạng thái live** từ các máy Thi LAN độc lập.
2. **Môn học:** khối tạo/sửa thu gọn bằng `details`, thêm/xóa dòng mã CĐR và tên CĐR tự do, tối đa 100 dòng. Backend giữ nguyên kiểm tra mã trùng và ngăn xóa CĐR đã được sử dụng.
3. **Ngân hàng câu hỏi:** lề rõ giữa bộ lọc và bảng, 2 thao tác sửa/xóa trên một dòng. CĐR chỉ hiện khi đã chọn môn cụ thể. Phân trang vẫn 100 câu/trang.
4. **Ma trận đề thi:** khối tạo thu gọn; lưới CĐR/chương × 6 mức cố định; ô nhập `0…200`, ô 0 không tạo bản ghi. Hiển thị số câu sẵn có mỗi ô để phát hiện thiếu; bảng xem chi tiết ma trận cũng dùng dạng lưới. API/schema ma trận hiện tại vẫn tương thích, giữ snapshot khi gắn ma trận vào đề.
5. **Kỳ thi:** khối tạo thu gọn; checklist môn học; bổ sung giờ kết thúc dự kiến. UI đồng bộ giờ kết thúc = giờ bắt đầu + thời lượng, hoặc tự tính lại thời lượng khi thay giờ kết thúc. Backend vẫn giữ `plannedStart` và `durationMinutes` (không thêm cột/field persistent mới); giới hạn 1–240 phút.
6. **Soạn đề thi:** chỉ chọn ma trận từ thư viện có tìm kiếm, không hiển thị phần nhập ma trận thủ công. Lọc ngân hàng theo từ khóa/môn/CĐR/độ khó, phân trang 40 câu, chọn thủ công vào giỏ; bảng so sánh trực tiếp mục tiêu ma trận và số câu đã chọn; modal rà soát đầy đủ nội dung/đáp án; gợi ý ma trận là thao tác tùy chọn. Những đề cũ có ma trận embedded vẫn có thể đọc, không phải migration.
7. **Kết quả thi:** đổi nhãn từ “Kết quả thô”. Không thêm thuật toán quy đổi điểm.
8. **Trợ giúp:** 8 chủ đề theo sidebar, có lưu đồ SVG nội tuyến và liên kết mở trực tiếp màn hình nghiệp vụ.

## Autosave

- Mỗi **20 giây**, khi có chỉnh sửa chưa lưu, UI gửi bản nháp có xác thực tới `PUT /api/ui-drafts`.
- `GET /api/ui-drafts` khôi phục bản nháp lần đầu sau khi đăng nhập; `DELETE /api/ui-drafts?section=...` xóa khi lưu bản chính.
- Kho dữ liệu bản nháp riêng: `khao-thi/data/ui-drafts.json` (hoặc `KHAO_THI_DATA_DIR`). Không động vào ngân hàng câu hỏi, kỳ thi thật, hoặc đề thi đang khóa.
- Phạm vi: form câu hỏi, môn/CĐR, ma trận, kỳ thi, đề thi/giỏ câu, *cấu hình* phân phòng (số phòng, phòng vật lý, giám thị/phòng).
- **Không autosave** nội dung CSV danh sách sinh viên/giám thị, PIN, email hoặc mã đăng nhập vào kho bản nháp; dữ liệu này cần được nhập và lưu bằng thao tác nghiệp vụ để tránh tạo thêm nơi giữ thông tin định danh.
- Autosave dùng HTTP và phụ thuộc kết nối Khảo thí. Đăng xuất, tắt máy hoặc mất kết nối ngay trước chu kỳ có thể khiến các thay đổi chưa lưu bị mất; chú ý trạng thái `Có thay đổi chưa lưu`.

## Thi LAN — kiến trúc đề xuất, chưa sửa code

Nên tổ chức **hai cửa giao diện** trong **một ứng dụng Thi LAN**:

- **Cửa điều hành trên máy chủ:** quản trị phòng nhận gói, quản lý ca/biên nhận; giám thị chỉ xem phòng và báo cáo sự cố; cán bộ vận hành cấp giờ theo quyền.
- **Cửa làm bài trên trình duyệt máy sinh viên:** chỉ đăng nhập MSSV + PIN được cấp trong gói thi, đọc câu, lưu đáp án và nộp bài; không có đường vào tác vụ quản trị.

Gói từ Khảo thí có danh sách sinh viên, mã và PIN hash. **Không sao chép tài khoản sinh viên xuống từng máy con.** Máy con mở URL của máy chủ LAN (ví dụ `http://192.168.1.10:3001`) và xác thực với **máy chủ Thi LAN**, nơi chứa dữ liệu tạm của phiên. Mã/PIN không được lưu ở URL, không hiển thị ở màn hình quản trị thông thường.

Kiểm thử trước khi triển khai thật:

1. Trong `.env` máy chủ, đặt `THI_HOST` thành IP LAN lắng nghe hoặc `0.0.0.0` trên **mạng riêng được giới hạn firewall**; mặc định `127.0.0.1` chỉ dùng local, máy con không truy cập được.
2. Trên máy chủ, xem IP bằng `ipconfig` và thử `http://127.0.0.1:3001/api/health` trước.
3. Trên máy con khác, cùng mạng (IP/subnet hợp lệ), mở `http://<SERVER-LAN-IP>:3001/api/health`, sau đó truy cập giao diện và thử đăng nhập bằng mã/PIN demo đúng phòng. Kiểm tra đăng nhập sai phòng bị từ chối.
4. Ngắt Internet nhưng giữ LAN: thí sinh vẫn làm bài/nộp được. Ngắt LAN giữa lúc làm: thao tác lưu đáp án phải báo lỗi và không được âm thầm xác nhận thành công; cần quy trình hỗ trợ/máy dự phòng.
5. Xác thực lại phân quyền: sinh viên không gọi được API mở phòng/import/purge, giám thị không chỉnh giờ bằng quyền quản trị, cán bộ vận hành có thao tác cộng giờ riêng.
6. Xuất file kết quả + biên nhận, thử nhập trùng, thử khôi phục sao lưu trước khi xóa dữ liệu cục bộ.

**An toàn:** HTTP và Bearer/PIN trên mạng LAN thường không đủ bảo mật cho kỳ thi thực. Cần thiết kế TLS/HTTPS, cách ly VLAN hoặc mạng thi, kiểm soát firewall, timeout phiên và kiểm thử tải trước khi triển khai chính thức. Không nhập gói thi thật vào môi trường thử nghiệm.

## Nghiệm thu

```powershell
cd F:\2026-2027\Internship\exam-system-prototype
npm run check:system
npm run dev:faculty
```

Để dùng Docker thay Node, hãy rebuild image Khảo thí/Thi LAN bằng lệnh Compose của repo sau khi đã dừng tiến trình trên cổng 3000/3001. Không chạy song song hai chế độ và không reset volume.

Đã kiểm tra: cú pháp Node/JS; HTTP test bản nháp (quyền, giới hạn, từ chối dữ liệu nhạy cảm, giữ sau restart); bộ test hệ thống; Chromium với state mô phỏng cho thao tác CĐR, lưới ma trận, chọn câu, giỏ, modal (không có lỗi JS). Browser E2E qua localhost với server thật và máy LAN Windows **chưa nghiệm thu** trong môi trường này.
