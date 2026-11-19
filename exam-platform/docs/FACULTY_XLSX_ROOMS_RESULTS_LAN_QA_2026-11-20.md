# Khảo thí UHS — Excel môn học, hồ sơ môn, điều phối phòng và Thi LAN

## Phạm vi bản vá

Chỉ có thay đổi trong `exam-platform/`; không đổi `prototype/`, `.env`, Compose, các kho dữ liệu đang chạy hoặc bộ seed 7.500 câu.

### Môn học và CĐR — Excel `.xlsx`

File mẫu: `exam-platform/examples/uhs-mau-mon-hoc-cdr.xlsx`.

- Cột chính xác theo thứ tự **Mã | Tên Môn | CDR | Tên CDR**. Một dòng ứng với một CĐR, môn học có thể xuất hiện ở nhiều dòng; mã và tên môn phải nhất quán trên các dòng cùng mã.
- Dùng **Tải mẫu Excel** để điền; **Xuất Excel** để sao lưu danh sách hiện có; **Kiểm tra file** để xem báo cáo; **Xác nhận nhập** chỉ mở khi không có xung đột.
- Môn/CĐR mới được bổ sung; dòng trùng chính xác được bỏ qua. Nếu cùng mã môn hoặc cùng mã CĐR nhưng tên khác, từ chối cả file (không thêm một phần). Không ghi đè thông tin cũ.
- Giới hạn 8 MB file, 20.000 dòng; không hỗ trợ công thức, file `.xls` hoặc file đổi đuôi giả `.xlsx`. Không cần Excel trên máy chủ hoặc thư viện tải từ Internet.
- API có xác thực: `GET /api/subjects/template.xlsx`, `GET /api/subjects/export.xlsx`, `POST /api/subjects/import/preview`, `POST /api/subjects/import/apply` với `X-Import-Confirm` bằng checksum từ lần xem trước. Mọi thay đổi được xác minh lại khi áp dụng.
- Click **Chi tiết** ở danh sách môn để mở drawer có mã/tên, CĐR, số câu từng độ khó và các ma trận đề liên quan. Đếm câu/ma trận dựa trên kho dữ liệu hiện có.

### Các màn hình nghiệp vụ

- **Ngân hàng câu hỏi**: form phân nhóm môn/CĐR/độ khó, nội dung và phương án; giữ cơ chế 4 phương án, một đáp án đúng và độ khó nguyên 1–6.
- **Ma trận đề thi**: lọc danh sách theo môn; không ghi đè ma trận đã có.
- **Kỳ thi**: form thu gọn; nút lưu và tạo kỳ thi mới ở góc phải cuối form.
- **Soạn đề thi**: thu gọn cấu hình, giỏ câu nổi ở góc phải dưới mở modal kiểm tra; chọn câu/thư viện ma trận giữ theo hệ thống hiện có.
- **Phân phòng**: form thu gọn; phòng trình bày dạng lưới tối đa ba card mỗi hàng, click mở drawer chứa 2 giám thị và danh sách sinh viên.
- **Xuất gói**: GET endpoint preview xác minh trạng thái gói, số câu, ma trận, đề, giám thị, sinh viên trước khi có thể xác nhận xuất. Xuất gói khóa kỳ thi khỏi sửa tùy tiện. **Mỗi phòng phải có đúng 2 giám thị**, áp dụng ở backend (các phòng cũ chỉ có 1 giám thị cần được phân lại trước khi xuất).
- **Nhập kết quả**: server mở và xác thực gói mã hóa trước khi hiển thị danh sách kết quả và sự cố; xác nhận rồi mới ghi và tạo biên nhận. Phòng nhận trùng bị từ chối.
- **Kết quả thi**: thống kê theo phòng, số bài, phân bố đúng/sai, tỷ lệ, danh sách giám thị dựa trên dữ liệu đã nhận; KHÔNG nhận số liệu live trực tiếp từ phòng Thi LAN khi offline.
- **Logo**: hai file `favicon.svg` được thay bằng biểu trưng ứng dụng vector màu UHS tối ưu kích thước nhỏ; đây **không phải logo chính thức được UHS cấp**. Nên thay bằng file logo đã duyệt nếu trường cung cấp bộ nhận diện chuẩn.

## Chạy và kiểm tra

Từ root repository, sau khi áp dụng Changes Only:

```powershell
npm run check:system
npm run dev:faculty
```

Nếu ứng dụng chạy bằng Docker, thay `dev:faculty` bằng `npm run docker:system:up` để build lại (không chạy hai phiên cùng cổng).

### Thi LAN — mô hình phòng máy được đề xuất

Một **máy chủ phòng thi** chạy Node Thi LAN ở port 3001, nhập gói thi mã hóa cho một phòng; máy sinh viên là **máy con dùng trình duyệt**, không cài Node, không sao chép tài khoản/PIN ra ổ đĩa máy con. Sau khi nhập gói, máy chủ xác thực MSSV/PIN của từng sinh viên. Giám thị có tài khoản riêng (không dùng quyền quản trị); 2 giám thị/phòng. Quản trị phòng nhập gói, xuất kết quả, nhận biên nhận; cán bộ vận hành quản lý hỗ trợ kỹ thuật và gia hạn theo quyền.

**Kiểm thử mạng nội bộ trên thiết bị thật**:

1. Dùng kỳ thi *giả lập*, tối thiểu một phòng, hai giám thị, hai sinh viên; xuất gói từ Khảo thí. Giữ backup của file gói, PIN và key bên ngoài kho mã nguồn; không dùng dữ liệu cá nhân thật.
2. Trên máy chủ phòng: chọn mạng Windows `Private`, đặt `THI_HOST=0.0.0.0` trong `exam-platform/thi/.env` (chỉ cho môi trường thử nghiệm); khởi động Thi LAN, ví dụ `npm run dev:testing` ở root. Chỉ mở port TCP 3001 từ subnet thiết bị phòng đã tin cậy, **không mở ra Internet**. Máy chủ lấy IPv4 bằng `ipconfig`.
3. Từ một **máy sinh viên khác** chạy PowerShell, thay IP thật vào:

   ```powershell
   Test-NetConnection 192.168.1.10 -Port 3001
   Invoke-RestMethod http://192.168.1.10:3001/api/health
   ```

   `TcpTestSucceeded: True` và `{ok:true,...}` cho biết đường TCP/HTTP hoạt động, **không đủ để khẳng định cùng broadcast subnet hay mạng đã cách ly**. Đối chiếu IP/subnet của từng máy bằng `ipconfig` và cấu hình switch/router. Cần thêm kiểm thử firewall, quyền và vận hành.
4. Mở `http://<IP-may-chu>:3001` bằng trình duyệt trên máy sinh viên. Trên máy chủ đăng nhập `ADMIN` + mã quản trị, nhập gói thi; giám thị đăng nhập mã/PIN riêng để bắt đầu ca. Hai sinh viên đăng nhập **MSSV + PIN từ danh sách gói thi**, làm và nộp. Kiểm tra không thể xem các chức năng của vai trò khác.
5. Mô phỏng sự cố bằng cách rút kết nối Internet/WAN **nhưng giữ LAN**, rồi thử lưu đáp án và báo sự cố. Thử mất LAN để xác nhận giao diện báo lỗi rõ ràng; kiểm tra khôi phục kết nối và dữ liệu đã được server lưu. Không rút điện máy chủ trước khi backup.
6. Sau khi kết thúc ca, quản trị xuất kết quả; chuyển gói kết quả về Khảo thí, xem preview và xác nhận nhập; chuyển biên nhận về Thi LAN. Chỉ sau khi nhận biên nhận và sao lưu/đối chiếu thành công mới thử xóa dữ liệu phòng.

**Giới hạn an toàn:** cấu hình HTTP mặc định ở mạng LAN không mã hóa PIN và session trên đường truyền. Trước kỳ thi chính thức cần triển khai HTTPS tin cậy, firewall/VLAN cách ly, bảo vệ thiết bị, kiểm thử khôi phục mất điện/mạng và quy trình bảo mật/bàn giao được UHS phê duyệt. Thành công ở bài kiểm thử dev không đủ chứng nhận hệ thống sẵn sàng thi thật.

## Trạng thái kiểm thử của bản vá

- Bộ kiểm thử Node (`npm run check:system`) gồm kiểm tra XLSX qua API, nhập lặp, toàn vẹn gói, 2 giám thị, toàn bộ luồng xuất–nhập và UI static.
- `.xlsx` được xác minh ZIP hợp lệ và được công cụ đọc workbook; không cần thư viện động từ CDN.
- **Chưa nghiệm thu tương tác UI trên trình duyệt với server thực / máy Windows** vì Chromium localhost trong môi trường build bị chặn truy cập; phải test tay từng màn hình và LAN theo các bước trên.
