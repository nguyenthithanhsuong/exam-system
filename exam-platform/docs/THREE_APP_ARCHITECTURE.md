# Thiết kế ba ứng dụng tách biệt

## Giữ nguyên Prototype

`../prototype/apps/web` + `../prototype/apps/api`: Next.js / NestJS / Prisma / PostgreSQL. Đây là một app nhiều tiến trình. Mọi tính năng đã xây dựng (MCQ_SINGLE, MCQ_MULTI, ESSAY, Barem, chấm/phúc khảo, lịch sử và module demo) **không di chuyển hoặc xóa**. API `api/prototype` chỉ phục vụ Prototype.

## Khảo thí mới

Node HTTP độc lập, port 3000 và kho JSON riêng, xác thực `OFFICE_ADMIN_TOKEN`. Thực hiện các nghiệp vụ từ phần transcript đã trao đổi:

- **Môn và chuẩn đầu ra**: mỗi môn sở hữu danh sách CLO; mỗi câu hỏi thuộc đúng một CLO, môn, mức độ khó.
- **Ngân hàng câu hỏi**: chỉ `MCQ_SINGLE` (4 lựa chọn, 1 đáp án). Đây là phạm vi triển khai mới, không rút bớt loại câu của Prototype.
- **Ma trận đề**: `subjectId × outcomeCode × difficulty × count`; xem số câu đủ/thiếu và chọn thủ công; lưu nháp, khóa khi đạt ma trận.
- **Kỳ thi**: thông tin giảng viên phụ trách, thời gian dự kiến, số phút làm bài, danh sách môn, một đề khóa, một/nhiều phòng.
- **Phân phòng**: nhập CSV sinh viên, gán giám thị (mặc định 2 người/phòng), cán bộ vận hành riêng, chọn mã phòng máy và chia tương đối đều.
- **Bàn giao**: xuất gói mã hóa riêng cho từng phòng; sau khi nhận kết quả trả biên nhận; lưu đúng/sai từng câu nhưng không quy đổi thành điểm.

## Thi LAN mới

Node HTTP độc lập, port 3001 và kho JSON riêng, không có kết nối DB hay API với Khảo thí/Prototype. Mỗi máy chủ phòng nhập **một gói tại một thời điểm**, dành cho một phòng vật lý. Các máy sinh viên, giám thị và cán bộ vận hành chỉ truy cập server phòng qua mạng LAN; có thể truyền file qua USB hoặc script port trong mạng cách ly.

- **Sinh viên**: mã + PIN; chỉ thấy câu hỏi sau khi mở ca; lưu từng đáp án; nộp; sau khi nộp không thể xem lại.
- **Giám thị**: mã + PIN; xem trạng thái sinh viên, **chủ động bắt đầu thi**, báo sự cố kèm ảnh/PDF/TXT <= 1 MB. Không có quyền cộng giờ.
- **Cán bộ vận hành**: mã + PIN, có quyền gia hạn thời gian cho từng sinh viên với lý do và audit; không thay điểm.
- **Quản trị máy chủ phòng**: dùng mã quản trị riêng để nhập gói, xuất kết quả, nhập biên nhận, rồi xóa dữ liệu phiên.
- **Tự hết giờ**: server kiểm tra hạn giờ riêng của từng sinh viên trên mỗi request; bài chưa nộp khi hết hạn sẽ được trả trạng thái `AUTO_SUBMITTED` hoặc `ABSENT` khi xuất kết quả.

## Tách biệt vận hành

```text
Prototype (apps/web → apps/api → PostgreSQL riêng)
    [không có kết nối dữ liệu]
Khảo thí (khao-thi → question-bank.json + exam-workspace.json + exam-results.json)
     -- file package mã hóa (USB/kênh kiểm soát) -->
Thi / phòng A (thi → room.json) ... Thi / phòng N
     -- file kết quả mã hóa -->
Khảo thí (đọc kết quả đúng/sai, trả biên nhận mã hóa)
     -- file biên nhận -->
Thi (xác nhận → cho phép xóa dữ liệu cục bộ)
```

## Trách nhiệm và giới hạn

- Đề gốc và khóa đáp án nằm tại Khảo thí, trong gói mã hóa khi vận chuyển, tại server phòng sau giải mã. Không trả khóa đáp án qua API sinh viên.
- Kết quả được tính lại trên server Khảo thí theo đề đã khóa, tránh tin tuyệt đối vào điểm do server phòng cung cấp.
- Tính toàn vẹn và bí mật của **gói trao đổi** dựa vào AES-256-GCM. Chưa có xác thực mTLS giữa thiết bị, HSM quản lý khóa, hay chữ ký số bất đối xứng.
- Chỉ khi đã nhận **biên nhận đúng gói** mới mở thao tác xóa. Biên nhận không thay thế đối soát kế toán/kiểm định kết quả.
- Giai đoạn nghiên cứu cần xác nhận từ phòng Khảo thí: thang độ khó chính thức (pilot dùng 1–6), danh mục CLO, công thức chuyển số câu đúng thành điểm, đồng bộ giờ mở thi giữa các phòng, số mã đề từ đề gốc và quy trình phục hồi khi hỏng máy.
