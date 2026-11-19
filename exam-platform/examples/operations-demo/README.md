# UHS — Bộ examples vận hành Khảo thí / Thi LAN

**Tất cả họ tên và mã định danh dưới đây là GIẢ LẬP**, không phải sinh viên, giám thị hoặc phòng thi có thật ở UHS. Không dùng các câu hỏi demo trong kỳ thi chính thức.

## Danh mục và chức năng thực sự được hỗ trợ

| File | Dữ liệu | Cách dùng |
|---|---|---|
| `mon-hoc-5mon-25cdr.xlsx` | 5 môn × 5 CĐR, 25 dòng chuẩn | Nhập trực tiếp **Khảo thí → Môn học → Nhập Excel**. Khớp hoàn toàn mã/tên với bộ `faculty-7500` |
| `mon-hoc-5-mon-25-cdr.json` | Môn và CĐR dạng JSON | **Chỉ tham khảo**, không có API import môn JSON |
| `sinh-vien-01phong.csv` | 12 sinh viên | Nhập **Phân phòng → Danh sách sinh viên** |
| `giam-thi-01phong.csv` | 2 giám thị | Nhập **Phân phòng → Giám thị** |
| `sinh-vien-03phong.csv`, `giam-thi-03phong.csv` | 60 SV, 6 GT cho 3 phòng | Nhập qua mục Phân phòng |
| `sinh-vien-05phong.csv`, `giam-thi-05phong.csv` | **150 SV, 10 GT** cho 5 phòng | Nhập qua mục Phân phòng |
| `phan-phong-*.json` | Kết quả chia phòng dự kiến, 2 GT/phòng | **Chỉ đối chiếu**, không có API nhập sơ đồ phòng từ JSON |
| `ky-thi-05phong.json` | Cấu hình 1 kỳ thi 5 phòng, ma trận và cán bộ vận hành | **Chỉ tham khảo** hoặc dùng CLI `seed:operations:apply` |
| `su-co-minh-hoa.json` | Kịch bản thử tính năng sự cố | **Chỉ kiểm thử thủ công**, không import vào server |

**Lưu ý:** CSV sinh viên chỉ có 3 cột `Mã,Họ tên,Lớp`; CSV giám thị chỉ có 2 cột `Mã,Họ tên`. Các CSV **không chứa dòng tiêu đề**, khớp form import ở Khảo thí. File được lưu UTF-8 có BOM giúp Excel trên Windows hiển thị tiếng Việt. Nếu xem Excel rồi lưu lại CSV, hãy giữ UTF-8. Không dùng địa chỉ email hoặc PIN ở đây.

## 1. Import môn, CĐR, ngân hàng và ma trận

- Nếu chưa có dữ liệu: nhập file `mon-hoc-5mon-25cdr.xlsx`, sau đó chạy seed câu hỏi và ma trận từ `../faculty-7500/` (hoặc seed CLI tự tạo môn+CĐR). **Không cần nhập Excel nếu đã chạy `seed:faculty:apply`**.
- Ngân hàng câu hỏi: `../faculty-7500/questions/` gồm 25 JSON, mỗi file 300 câu. Nhập từng file tại Ngân hàng câu hỏi hoặc CLI tự tránh trùng.
- Ma trận: `../faculty-7500/matrices/` gồm 5 JSON, mỗi file 10 ma trận. Ứng dụng hiện **chưa có nút import trực tiếp JSON ma trận**; sử dụng `seed:faculty:apply` hoặc tạo qua UI.
- `../uhs-mau-mon-hoc-cdr.xlsx` là file Excel trống để tự nhập môn mới.

```powershell
# Từ root exam-system, Khảo thí phải đang chạy ở http://localhost:3000
npm --prefix exam-platform run seed:faculty:preview
npm --prefix exam-platform run seed:faculty:apply
npm --prefix exam-platform run seed:faculty:verify
```

## 2. Tạo kỳ thi có SV/giám thị/PIN thật do server sinh

**Khuyên dùng CLI để dựng đủ 5 phòng**, sau khi Khảo thí đã có bộ `faculty-7500`:

```powershell
npm --prefix exam-platform run seed:operations:preview
npm --prefix exam-platform run seed:operations:apply
npm --prefix exam-platform run seed:operations:verify
```

CLI tạo **một kỳ thi mô phỏng** `DEMO-UHS-LTP-05PHONG`, sử dụng ma trận đã lưu `DEMO-MT-LTP-01`, tự chọn/khóa 50 câu, thêm 150 SV, 10 giám thị, 1 cán bộ vận hành và phân 5 phòng (30 SV, 2 GT mỗi phòng). Giờ dự kiến là 30 phút sau lúc chạy, thời lượng 45 phút. **Không xuất gói/không nhập kết quả tự động**; bạn chủ động thử từng phòng tại màn hình Xuất/Nhận.

PIN thực tế do Khảo thí tạo ngẫu nhiên khi nhập danh sách; CLI lưu vào file **riêng** `exam-platform/outputs/operations-05phong-credentials.json`, nằm trong `.gitignore`. Trên Windows, quyền truy cập file cần được người vận hành bảo vệ. **KHÔNG** copy file này vào `examples`, Git, ZIP bàn giao, ảnh chụp màn hình hoặc máy thí sinh. Không có mật khẩu/PIN mặc định cho sinh viên hoặc giám thị.

CLI có `preview`, `apply` với confirmation và `verify`. Nếu kỳ thi mẫu đã tồn tại thì từ chối `apply` để không cấp lại PIN. Nếu bị gián đoạn giữa quá trình, **không chạy lại apply**; kiểm tra kỳ thi và file credentials hiện có trước khi khôi phục thủ công. `verify` chỉ kiểm tra cấu trúc, **không thử login**.

## 3. Thử LAN bằng tay (không dùng tài khoản thật)

1. Xuất gói mã hóa của **phòng P1** ở Khảo thí, copy bằng USB sang máy chủ Thi LAN. Không cần Internet nếu có file và khóa được cấu hình đúng.
2. Máy chủ Thi LAN nhập gói; đăng nhập giám thị `DEMO-GT01` hoặc `DEMO-GT02` bằng mã + PIN trong file credentials (không dùng tài khoản ADMIN cho giám thị).
3. Máy thí sinh mở `http://IP-may-chu:3001`, đăng nhập `DEMO-SV001` bằng PIN riêng; chỉ máy chủ lưu thông tin xác thực. Không copy PIN hash hoặc kho tài khoản xuống máy con.
4. Giám thị mở ca, sinh viên trả lời/nộp, thử báo sự cố; quản trị xuất kết quả, Khảo thí xác minh/nhận rồi gửi biên nhận về phòng trước khi cân nhắc xóa dữ liệu ca.
5. Thử **ngắt Internet nhưng giữ LAN**, sau đó kiểm tra lưu/nộp bài, và kiểm tra `Test-NetConnection IP-may-chu -Port 3001` từ máy con.

**Gói thi, kết quả và biên nhận là file mã hóa/ký nhận sinh từ ứng dụng**, không thể tạo sẵn bản nhập hợp lệ trong `examples` khi chưa biết khóa và trạng thái thật. Chỉ file mô phỏng *minh họa* mới có mặt ở đây; tuyệt đối không sửa JSON kết quả để giả lập gói hợp lệ.

Để test sớm một phòng ít máy hơn, import cặp CSV `01phong` qua UI và chọn `1` phòng. Các CSV/sơ đồ `03phong` và `05phong` cũng độc lập, không nhập nhiều bộ vào cùng một kỳ thi.

## Tham khảo tài khoản và quyền

`vai-tro-dang-nhap.json` liệt kê **vai trò và cách cấp mã**, không có mật khẩu/PIN. Khảo thí có tài khoản admin riêng; Thi LAN quản trị có mã `ADMIN` và mã bí mật trong `.env`, còn giám thị/sinh viên/cán bộ vận hành nhận PIN do server Khảo thí sinh riêng khi tạo danh sách.
