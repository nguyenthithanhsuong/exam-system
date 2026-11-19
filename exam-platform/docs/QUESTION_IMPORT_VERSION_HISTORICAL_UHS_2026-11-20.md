# Khảo thí — bản cập nhật câu hỏi, soạn đề và kịch bản lịch sử

## Giao diện

- Dashboard: bỏ panel/nút **Tạo dữ liệu thử nghiệm Demo**; không thay đổi API seed vốn dùng cho test CLI.
- Môn học/CĐR, ma trận, phân phòng, kết quả và Trợ giúp: giữ nghiệp vụ cũ.
- Ngân hàng câu hỏi: 3 panel độc lập: **Tạo câu hỏi**, **Nhập ngân hàng**, **Ngân hàng câu hỏi**. File JSON tối đa 300 câu/lượt.
- Import: upload → kiểm tra toàn bộ trên server → modal preview (25 câu/trang) → chọn/bỏ chọn, sửa nội dung/đáp án, xóa dòng → lưu bản nháp server (sau thay đổi, mỗi 20s hoặc khi đóng) → xác nhận nhập. Có nút mở lại bản nháp sau reload.
- Câu hỏi: thêm `version` (v1 ban đầu) và `revisionHistory` (tối đa 50 ảnh cũ) khi sửa câu chưa được sử dụng trong đề, có thể mở lịch sử bằng nút phiên bản. Sửa câu đã dùng trong đề tiếp tục bị chặn.
- Kỳ thi: bố cục metadata 3 cột × 2 dòng desktop, phần môn học thành một section checklist riêng.
- Soạn đề: bên trái là ma trận thực tế, bên phải là ngân hàng thủ công có lọc/phân trang; giỏ nổi mở modal rà soát đầy đủ. Có **Lưu nháp** và **Lưu chính thức & khóa đề**. Chỉ khóa khi mọi ô ma trận và tổng câu khớp (server xác thực lại).
- Nhận kết quả: hiển thị chi tiết sự cố (thời gian, người xử lý, kết quả), và danh sách thao tác (`audit`) nếu gói Thi LAN có cung cấp. Thông tin được giải mã/xác thực trước khi xem trước.

## Lưu trữ / Migration

Không dùng PostgreSQL hay ORM ở Khảo thí. Thông tin phiên bản câu hỏi nằm trong `khao-thi/data/question-bank.json` cùng record; câu hỏi cũ mặc định v1 khi đọc. Bản nháp nhập nằm riêng `khao-thi/data/question-import-stage.json`. Không tự reset, xóa hoặc viết lại data cũ. Không đổi định dạng gói Thi LAN.

**Đặc tính:** bộ import có phát hiện trùng bằng môn + CĐR + độ khó + nội dung + các đáp án + đáp án đúng. Nếu hai câu khác nhau chỉ ở tác giả, chúng cũng được coi trùng (tác giả không phải chiều nhận diện câu). Không nhập quá 300 câu/lần. Nếu nội dung đang sửa không hợp lệ, server từ chối lưu bản nháp đó và giữ bản hợp lệ trước đó.

## Seed lịch sử

Xem `examples/historical-exams/README.md` và lệnh `seed:historical:*`. Seed chỉ tạo lịch giả lập, không tạo sự cố hoặc kết quả thi giả dưới dạng như dữ liệu thật.

## Cách nghiệm thu

1. `npm run check:system` tại root; chạy server Khảo thí local.
2. Import 1 JSON 2–3 câu → sửa nội dung, bỏ chọn/xóa một câu, đóng modal, reload và **Tiếp tục bản nháp**, xác nhận nhập; kiểm tra tổng câu.
3. Sửa câu chưa nằm trong đề → v2 và lịch sử v1; thử sửa câu đã nằm trong đề để nhận lỗi phù hợp.
4. Thử lưu đề thiếu một ô CĐR × độ khó: lưu nháp được nhưng nút khóa báo sai số đỏ; chọn đủ câu rồi khóa.
5. Kiểm tra lịch sử seed và chỉ số 2 giám thị/phòng; không nhầm lịch quá khứ với kết quả đã thi.

Kiểm thử Chromium với địa chỉ localhost bị chặn bởi chính sách trình duyệt của môi trường tạo bản vá; cần nghiệm thu E2E trên Windows/mạng LAN thực tế.
