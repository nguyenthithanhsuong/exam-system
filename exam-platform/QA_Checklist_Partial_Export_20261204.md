# Checklist — xuất gói nhiều môn (2026-12-04)
Điều kiện: áp dụng sau ZIP QA Follow-up 20261204; chỉ dùng kỳ thi kiểm thử, không xóa gói hoặc dữ liệu cũ. Dừng dev launcher, giải nén ZIP vào root exam-system, npm run dev:system, Ctrl+F5.

- [ ] Kỳ thi có A, B, C với lịch không chồng nhau và đều chưa qua lịch thi.
- [ ] Nhập danh sách chung SV/GT, soạn và khóa đề A, phân phòng A, khóa phân công, xuất gói A và PIN.
- [ ] Mở lại Phân phòng: thấy danh sách chung đã khóa; B/C vẫn chọn được.
- [ ] Nhập lại chính file SV và GT đã dùng: báo tái sử dụng, không đổi dữ liệu/PIN.
- [ ] Thử thay đổi một người trong danh sách chung: bị từ chối 409; không ảnh hưởng gói A.
- [ ] Soạn B, chọn ngẫu nhiên, lưu nháp, khóa đề B, phân phòng B, khóa phân công B.
- [ ] Xuất PIN, xem trước và xuất gói B thành công.
- [ ] Tiếp tục các bước tương tự cho C; xuất gói C thành công.
- [ ] A/B/C có mã gói riêng; không thay đổi PIN chung của SV.
- [ ] Tải lại gói A và B nếu chưa qua lịch: cùng mã gói, cùng envelope.
- [ ] Sửa lịch/đề/phòng A đã xuất: vẫn bị chặn.
- [ ] Nếu sử dụng giả lập: nhập gói vào Thi LAN, mở ca, dừng app LAN, chạy preview rồi apply trên DB demo, không sửa bài đã kết thúc.

Không có migration, dependency, thay đổi schema hoặc reset dữ liệu. Bản vá không thay đổi phạm vi roster chung của kỳ thi: danh sách khác thực sự vẫn bị chặn. Không sửa simulator. Test hồi quy HTTP với mock Prisma tái hiện đúng thông báo cũ trước sửa, PASS sau sửa cho A→B→C; tổng 97 PASS, 0 FAIL, 2 SKIP (thiếu launcher/Prototype). Chưa chạy trên PostgreSQL/Chromium thật. Nếu còn lỗi, gửi Network Request URL, HTTP status và response JSON (không gửi token/PIN), bước cụ thể và tên môn.
