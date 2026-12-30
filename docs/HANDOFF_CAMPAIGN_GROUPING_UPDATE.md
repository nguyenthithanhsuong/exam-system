# Gói thi — nhóm theo kỳ thi, lọc dropdown
Áp dụng sau patch Followup Workflow và Image Toolbar Hotfix. Giải nén vào thư mục gốc có package.json, đồng ý ghi đè. Không cần migration, không đổi .env hoặc dữ liệu. Dừng app, chạy:
```powershell
npm run build:all
npm run all
```
Hoặc dùng npm run dev. Ctrl+F5 sau khi build.

## Quy tắc
- Dropdown xuất ZIP gói, key/PIN và ZIP biên nhận chỉ hiện kỳ thi hiện tại (dùng cùng logic activeCampaigns với trang Kỳ thi; kỳ thi nhiều môn chỉ tính quá khứ sau khi tất cả ca đã kết thúc). Kỳ thi lưu trữ không có trong dropdown.
- Bảng gói thi gom theo ID kỳ thi, một ô Kỳ thi gộp các hàng môn/phòng giống bảng tiến độ Kết quả thi. Mỗi kỳ thi có một nút thu gọn/mở rộng; duy trì trạng thái khi tìm kiếm/sắp xếp. Kỳ thi quá khứ có nhãn riêng, không xuất gói/PIN mới.
- Các kỳ thi cũ vẫn có hồ sơ và nút tải ZIP biên nhận ngay trong nhóm kỳ thi nếu đã có biên nhận. Nhập kết quả đến muộn vẫn được xử lý theo xác thực gói hiện có; không lọc lịch sử khỏi dropdown tra cứu báo cáo Kết quả thi.
- Không thay đổi API hoặc logic xác thực, lưu trữ, vòng đời ca thi.

## Testing
1. Tạo kỳ thi có các môn khác nhau/phòng khác nhau: chỉ một nút thu gọn kỳ thi, mở ra thấy tất cả môn/phòng.
2. Tìm kiếm theo tên môn/phòng; sắp xếp theo môn, phòng, thời gian; đổi chiều; nhóm không bị tách.
3. Kỳ thi đã hết lịch tất cả môn và kỳ thi đã lưu trữ: không có trong hai dropdown. Kỳ thi còn môn tương lai vẫn hiện.
4. Đợi qua giờ kết thúc cuối cùng khi trang đang mở hoặc quay lại trang; dropdown cập nhật.
5. Với kỳ thi cũ có biên nhận: thử tải ZIP từ cột kỳ thi và từng biên nhận phòng, xác nhận tại Chủ tịch.
6. Nhập .exam/ZIP kết quả kỳ thi cũ chưa bàn giao; kiểm tra báo cáo quá khứ vẫn tra cứu được.
7. Không có kỳ thi hiện tại: dropdown và nút liên quan disabled.

Test tự động: `node --test postgres/tests/room-section-ui.test.mjs` (8/8 PASS); `npm run test:static` (345/350 PASS, 5 lỗi baseline đã biết không liên quan). Chưa kiểm thử giao diện trên trình duyệt Windows/Docker thực.
