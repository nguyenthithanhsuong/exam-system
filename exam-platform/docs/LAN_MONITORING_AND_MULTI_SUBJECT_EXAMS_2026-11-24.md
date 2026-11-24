# Khảo thí + Thi LAN — luồng vận hành và thay đổi 24/11/2026

> Phạm vi: bản prototype/testing **chưa được chứng nhận dùng cho thi chính thức**. Mọi dữ liệu mẫu, giám sát trình duyệt và phép tính đều phải được kiểm tra trước khi sử dụng trong kỳ thi thật.

## 1. Có phân biệt máy chủ giám thị với máy sinh viên không?

**Có phân quyền theo tài khoản; không phải hai server phần mềm độc lập.** Một instance `thi/server.mjs` chạy trên **máy chủ phòng thi**. Máy này chứa database SQLite, câu hỏi, đáp án, bài làm, nhật ký và API. Các máy sinh viên/giám thị/cán bộ kỹ thuật mở **trình duyệt** kết nối địa chỉ LAN của máy chủ đó. Cùng một URL, server quyết định trang và API được phép truy cập qua tài khoản:

| Mã/vai trò | Nơi đăng nhập | Làm được gì |
|---|---|---|
| Sinh viên | Máy thí sinh | Xem bài của mình sau khi phòng mở, chọn đáp án, nộp bài, báo sự cố, xem trạng thái xử lý sự cố của chính mình |
| Giám thị | Máy giám thị | Mở ca, xem danh sách và tiến độ sinh viên, nhận và xử lý sự cố, ghi nhận sự cố có minh chứng; không xem đáp án đúng của thí sinh từ API bài thi |
| Cán bộ vận hành | Máy hỗ trợ | Theo dõi phòng, gia hạn có lý do cho thí sinh theo API hiện có; không được thay giám thị xử lý sự cố |
| `ADMIN` | Máy chủ phòng (nên dùng tại máy chủ) | Nhập gói mã hóa, kiểm tra trạng thái, xuất kết quả, nhận biên nhận, dọn dữ liệu và hủy gói kẹt có xác nhận |

**Khảo thí** là server và database riêng (không nằm trong vòng lặp hoạt động của LAN khi đang thi). Không cần chạy Khảo thí trong ca thi. Mỗi phòng máy cần một instance LAN + database riêng; không dùng chung thư mục dữ liệu giữa các phòng.

### Cấu hình kết nối cho nhiều máy thử nghiệm

Trên máy chủ phòng, trong `exam-platform/thi/.env` (sao lưu trước khi sửa):

```dotenv
THI_HOST=0.0.0.0
THI_PORT=3001
```

Khởi động bằng `npm run start` từ `exam-platform/thi`, hoặc `node --env-file=thi/.env thi/server.mjs` từ `exam-platform`. Tìm **IPv4 LAN** của máy chủ bằng `ipconfig` (ví dụ minh họa `192.168.1.20`). Máy sinh viên/giám thị mở `http://<IP-MAY-CHU>:3001`. Không dùng `localhost` trên máy sinh viên vì đó là địa chỉ của chính máy sinh viên.

**An toàn:** Chỉ dùng HTTP như trên trên LAN cách ly cho thử nghiệm. HTTP không mã hóa PIN và đáp án khi đi qua mạng; triển khai thật phải có HTTPS/TLS, firewall giới hạn subnet, cách ly mạng thi, bảo vệ máy chủ và chính sách phiên đăng nhập phù hợp. Không mở port ra Internet. Chỉ lắng nghe `0.0.0.0` nếu đã chủ động cấu hình mạng cách ly.

## 2. Tài khoản / mật khẩu được tạo thế nào?

1. Khảo thí: tạo kỳ thi với các môn, danh sách sinh viên, giám thị (đúng hai người/phòng) và cán bộ vận hành. Mã sinh viên/giám thị nhập theo danh sách; **PIN ngẫu nhiên được cấp ở lần tạo đầu**, phản hồi và file xuất phải lưu an toàn ngay lúc phát hành, vì backend không lưu PIN rõ.
2. Khảo thí: phân phòng, chọn đề tương ứng cho từng phòng, khóa phân công và xuất file gói JSON mã hóa cho **từng phòng**.
3. Máy chủ Thi LAN: tài khoản `ADMIN` đăng nhập với mã `ADMIN` và `ROOM_ADMIN_TOKEN` trong `.env` (ít nhất 24 ký tự). Nhập file JSON tại tab quản trị. `EXAM_TRANSFER_KEY` trên hai máy phải giống nhau; dùng khóa riêng không đoán được cho môi trường thực tế.
4. Sinh viên, giám thị, vận hành đăng nhập bằng **mã + PIN** được Khảo thí cấp. Có thể dùng các máy và trình duyệt khác nhau, không phải 4 màn hình server tách biệt.
5. Giám thị mở ca, sinh viên bắt đầu làm bài; server giữ câu trả lời và trạng thái trong SQLite máy chủ Thi LAN.
6. Khi tất cả đã nộp/tự nộp/vắng, ADMIN xuất kết quả mã hóa về Khảo thí. Khảo thí nhập kết quả và trả biên nhận; ADMIN Thi LAN nhận biên nhận rồi dọn theo quy trình. Trường hợp gói bị kẹt có thao tác **hủy khẩn cấp**, giữ bản sao có kiểm soát để hỗ trợ phục hồi, không dùng thay quy trình bàn giao thông thường.

Không phải tài khoản máy Windows, tài khoản Google hay tài khoản riêng tại từng máy học sinh. Toàn bộ phân quyền do API Thi LAN thực hiện. Tài khoản `ADMIN` dùng bí mật `.env`, không nằm trong danh sách cấp PIN Khảo thí.

## 3. Giám thị nhìn thấy gì?

Thông tin **cập nhật mỗi 10 giây** trên máy giám thị và cán bộ vận hành:

- 8 chỉ số: tổng thí sinh, đang kết nối, đang làm, đã nộp, tự nộp, chưa kết nối/quá hạn, số sự cố chưa nhận, tổng số câu đã trả lời.
- Mỗi sinh viên: mã, họ tên, trạng thái làm bài, tín hiệu kết nối (`lastSeenAt`), số câu đã làm / số câu đề, thời gian còn lại tính từ deadline server, số lần tín hiệu **hiển thị/ẩn tab** thay đổi.
- Sự cố: sinh viên báo; giám thị tiếp nhận (`NEW→ACKNOWLEDGED`) rồi xử lý (`ACKNOWLEDGED→RESOLVED`), có lịch sử và nội dung xử lý. Sinh viên chỉ xem sự cố do chính tài khoản mình tạo.
- Chấm hết giờ: trên request tiếp theo, server kiểm tra deadline; bài đang làm quá giờ được đánh dấu tự nộp. Sinh viên không có bài bắt đầu trước deadline được ghi nhận vắng khi tổng hợp.

**Giới hạn phải hiểu đúng:** Một heartbeat trong 35 giây gần nhất chỉ cho biết trình duyệt đã giao tiếp với server; không chứng minh sinh viên ngồi đúng máy. `visibilitychange` có thể không gửi khi máy tắt đột ngột hoặc thiết bị chặn JS, cũng **không phải bằng chứng gian lận**. Không có khóa trình duyệt/kiosk mode, quay video giám sát, nhận diện sinh viên, xác minh IP hoặc chống nhiều thiết bị đầy đủ trong phạm vi cập nhật này. Đồng hồ/metrics không được dùng làm kết luận xử lý kỷ luật tự động.

## 4. Những thay đổi ở Khảo thí

- Dashboard đưa số bản ghi lên to và rõ; kỳ thi cho thấy `x/y đề / môn` thay vì chỉ hiển thị đề đầu tiên.
- Nút **Lưu đề nháp** và **Lưu chính thức & khóa đề** nằm cạnh nhau ở thanh hành động sau khu chọn câu/đối chiếu; yêu cầu xác nhận khóa.
- Trong Ma trận, chọn **Barem / mẫu phân bổ theo môn** để áp dụng cấu trúc đã lưu cho một môn. Không tự quy đổi điểm, vì chưa có quy tắc chấm/điểm số được giảng viên duyệt.
- Một kỳ thi nhận nhiều môn; mỗi môn có **một đề mới riêng**. Mỗi phòng phải được gán **đề cụ thể** nếu kỳ thi có hơn một đề; không xuất thiếu gán đề. Mỗi phòng thi hiện tổ chức **một đề trong một lượt**; tính năng lịch nhiều ca/mỗi thí sinh học nhiều môn chưa được thêm.
- Ma trận mới tạo từ UI yêu cầu từng ô được dùng có **tối thiểu 5 câu**, ô không sử dụng là 0. API hỗ trợ `minCriterion:5`; giữ khả năng đọc ma trận cũ và seed DEMO có các ô ít hơn 5 để tránh làm hỏng dữ liệu mẫu trước đó. Dùng chức năng tạo ma trận mới để áp dụng chuẩn 5 câu.
- Hồ sơ môn hiển thị CĐR theo hàng, 6 độ khó theo cột với số lượng câu hỏi hiện có, các ma trận liên quan hiển thị tách biệt theo từng môn.
- Ngân hàng và danh sách đề mới được xếp **mới nhất trước**. Soạn đề có bảng đối chiếu 2 chiều `đã chọn / mục tiêu` ở từng ô; nút **Máy chọn ngẫu nhiên theo ma trận** bốc không lặp câu trong một đề.
- Xuất gói chỉ kiểm tra phòng, đề, danh sách, khóa/hoàn thiện và tóm tắt nghiệp vụ; **không yêu cầu mở lại từng câu hỏi để review**. Nút Rà soát khi soạn đề vẫn tồn tại trước khi khóa để bảo đảm chất lượng.

## 5. Các ghi chú từ ảnh và ghi âm

Ảnh bảng trắng cho thấy ý tưởng **hàng là CĐR/CLO, cột là mức 1–6, mỗi ô biểu thị số câu**. Đây là căn cứ để chọn bảng phân cấp hai chiều trong hồ sơ môn và khi soạn đề. Ảnh không xác định quy tắc đổi điểm hay phạm vi từng mức; không tự thêm.

**Chưa có file ghi âm trong bản người dùng gửi**, vì vậy không thể xác minh nội dung nguyên văn tại **20:35, trước 30:40 và 34:00**. Các hạng mục phụ thuộc các mốc này chỉ mới triển khai phần được ghi thành chữ/ảnh; cần đối chiếu sau khi có âm thanh.

## 6. Kiểm thử

```powershell
cd exam-platform
npm run check
```

Có bài test tích hợp `tests/multi-subject-lan-monitor.test.mjs` bao phủ: 2 môn → 2 đề → 2 phòng → gán đề → xuất gói → import LAN → phân quyền → heartbeat → trả lời → báo sự cố → tiếp nhận → hoàn tất. Luồng cũ chuyển kết quả → biên nhận → dọn phòng vẫn có test riêng.

**Không thao tác sửa dữ liệu trực tiếp trong Prisma Studio khi server đang thi.** Trước khi dùng `db:clean` hoặc `db:seed`, dừng toàn bộ server/Studio và sao lưu SQLite.
