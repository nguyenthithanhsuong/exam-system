# Exam Platform V2 — Khảo thí / Thi LAN (pilot)

> Đây là ứng dụng thử nghiệm nội bộ, **chưa** đáp ứng yêu cầu kỳ thi chính thức (không có DB giao dịch, HA, backup/restore đã nghiệm thu, load test nhiều máy, HTTPS/PKI hoàn chỉnh). Không chứa Prototype. Các ví dụ dùng **cổng Khảo thí 3000, Thi LAN 3001**.

## 1. Tách phạm vi dữ liệu

- **`khao-thi/data/question-bank.json`**: môn học và các CĐR gắn với ngân hàng câu hỏi; câu trắc nghiệm **chọn đúng một trong bốn phương án**. Độ khó 1–6 là cấu hình pilot và cần xác nhận với phòng Khảo thí.
- **`khao-thi/data/exam-workspace.json`**: kỳ thi đang chuẩn bị/phát hành, ma trận CĐR × độ khó, đề, phòng logic và phòng máy, danh sách sinh viên và giám thị theo kỳ. Chỉ lưu mã định danh/tên/lớp và **PIN hash** cần thiết trong ca thi; **không** tạo kho tài khoản SSO, không lưu email, không lưu PIN rõ. PIN chỉ được trả về trong phản hồi tạo danh sách để cán bộ tải xuống lưu **ngoài kho hệ thống**.
- **`khao-thi/data/exam-results.json`**: kết quả từng phòng đã nhập, điểm đúng/sai từng câu, sự cố và snapshot đề đã phát hành phục vụ hậu kiểm. Chưa quy đổi ra điểm thang 10.
- **`thi/data/room.json`**: chỉ có một gói phòng thi, dữ liệu bài làm, sự cố và biên nhận trong ca; chỉ xóa sau khi nhận đúng biên nhận kết quả từ Khảo thí và xác nhận `PURGE_Px`.

Dữ liệu kỳ thi **chưa** được xóa sau khi nhận một phòng: chỉ dọn workspace bằng lệnh **Đóng kỳ thi** khi kết quả của **tất cả** phòng đã được nhận. Dữ liệu kết quả và ngân hàng câu hỏi vẫn lưu.

**Di trú từ `office.json` cũ:** lần ghi đầu tiên, Khảo thí tự tách ba kho JSON, loại email/SSO/PIN rõ khỏi kho đang hoạt động, lưu lại file cũ thành `office.json.legacy-backup` để người vận hành kiểm tra và xử lý thủ công. **Bản backup này có thể còn email/PIN cũ; tuyệt đối không commit hoặc gửi trong ZIP bàn giao.** Sao lưu riêng an toàn và lập kế hoạch xóa khi hoàn thành xác nhận di trú.

## 2. Chuẩn bị chạy độc lập

Chạy từ `exam-platform/` trong PowerShell (Node 22+; không cần npm install, Docker hay Prisma):

```powershell
node scripts/setup-env.mjs
npm run check
# Terminal A
npm run dev:khao-thi
# Terminal B
npm run dev:thi
```

Mở `http://localhost:3000` và `http://localhost:3001`. Nhập `OFFICE_ADMIN_TOKEN` và `ROOM_ADMIN_TOKEN` đúng từ `.env` của môi trường riêng (không dùng chung token quản trị giữa các máy).

Dữ liệu mẫu:

```powershell
npm run seed:preview
npm run seed:list
node --env-file=khao-thi/.env scripts/demo-office.mjs --apply --confirm=SEED_OFFICE_DEMO --output=outputs/demo-01.json
```

Dừng app, sao lưu dữ liệu trước khi nâng cấp; **không dùng Docker `down -v` hoặc xóa `data/` để sửa lỗi**.

## 3. Quy trình Khảo thí

1. **Môn & CĐR:** nhập mã môn, tên môn và danh sách CĐR lấy từ đề cương.
2. **Ngân hàng câu hỏi:** nhập từng câu với môn, CĐR, độ khó, đề bài, A/B/C/D và một đáp án đúng; hoặc tải file JSON theo `examples/questions.demo.json`. Câu đã tham chiếu trong đề không được sửa/xóa nhằm bảo toàn kết quả.
3. **Tạo kỳ thi:** đặt mã, tên, giảng viên, thời lượng, ngày dự kiến, các môn. Cho phép sửa tên/giảng viên/giờ/thời lượng khi **chưa** xuất gói.
4. **Soạn đề:** nhập ma trận `MÃ_MÔN,CĐR,ĐỘ_KHÓ,SỐ_CÂU`, bấm gợi ý tự động (hiển thị số câu thiếu), hoặc chọn thủ công các câu từ ngân hàng. Lưu nháp và khóa đề khi đủ phân bổ. **Không** tự sinh câu hỏi ngoài ngân hàng.
5. **Phân phòng:** nhập danh sách sinh viên **mã,họ tên,lớp** và giám thị **mã,họ tên** qua ô văn bản hoặc CSV UTF‑8 (chấp nhận template cũ có email nhưng **bỏ qua cột email**). Cấp mã cán bộ vận hành theo kỳ. Chia đều theo số phòng, 2 giám thị/phòng theo ví dụ của buổi trao đổi (có thể chỉnh). Gắn phòng logic với mã phòng máy vật lý. Trước khi phát hành có thể **hủy phân phòng để chia lại**.
6. **Xuất danh sách thi:** `Phân phòng → Xuất danh sách thi (.csv)`, có các cột mã kỳ thi, phòng logic, phòng máy, mã SV, họ tên, lớp, giám thị. Không xuất email, tài khoản SSO hoặc mã PIN trong file này.
7. **Phát hành:** từ `Xuất / nhận`, tải từng file gói thi mã hóa cho phòng; sau khi xuất, kỳ thi được khóa tránh sửa nội dung/kết quả đối chiếu.
8. **Nhận kết quả:** từ file JSON kết quả của Thi LAN hoặc qua CLI. Khảo thí kiểm tra tính toàn vẹn, tính đúng/sai theo đáp án đã khóa, lưu kết quả, sinh **biên nhận JSON** gửi lại phòng. Xem `Kết quả` theo từng phòng, gồm sự cố, file minh chứng.
9. **Đóng kỳ thi:** chỉ khi tất cả phòng đã gửi kết quả. Workspace kỳ thi được xóa, **ngân hàng câu hỏi + kết quả và snapshot đề** vẫn giữ.

## 4. Cách chuyển dữ liệu

**Mặc định, an toàn và không cần Internet: USB/chọn file trên trình duyệt**:

```text
Khảo thí (xuất exam-....json) --USB--> Thi LAN (Nhận gói)
Thi LAN (xuất ket-qua-....json) --USB--> Khảo thí (Nhập kết quả)
Khảo thí (xuất xac-nhan-....json) --USB--> Thi LAN (Xác nhận biên nhận)
Thi LAN (PURGE_P1 khi đã bàn giao thành công) => xóa dữ liệu ca phòng
```

**Tùy chọn qua IP:port (lệnh CLI)**: hai máy phải nhìn thấy nhau qua LAN; Thi LAN mặc định `THI_HOST=127.0.0.1`, chỉ khi được phép và cấu hình firewall hạn chế mạng nội bộ mới đổi `THI_HOST=0.0.0.0`. Tương tự `KHAO_THI_HOST=0.0.0.0` nếu nhận kết quả từ máy khác. Thi LAN độc lập khi Khảo thí offline.

```powershell
# Chạy từ exam-platform/ ; nhập token quản trị đích qua prompt, không ghi vào lệnh/commit.
# Nếu chạy trên đúng máy Thi LAN có thể dùng: node --env-file=thi/.env scripts/transfer.mjs ...
$secure = Read-Host 'ROOM_ADMIN_TOKEN (của máy phòng đích)' -AsSecureString
$env:ROOM_ADMIN_TOKEN = [System.Net.NetworkCredential]::new('', $secure).Password
node scripts/transfer.mjs send-package --file=exam-P1.json --to=http://192.168.1.10:3001
node scripts/transfer.mjs get-results --to=http://192.168.1.10:3001 --output=results-P1.json
node scripts/transfer.mjs send-receipt --file=receipt-P1.json --to=http://192.168.1.10:3001
Remove-Item Env:ROOM_ADMIN_TOKEN

$secure = Read-Host 'OFFICE_ADMIN_TOKEN (của Khảo thí)' -AsSecureString
$env:OFFICE_ADMIN_TOKEN = [System.Net.NetworkCredential]::new('', $secure).Password
node scripts/transfer.mjs send-results --file=results-P1.json --to=http://127.0.0.1:3000 --output=receipt-P1.json
Remove-Item Env:OFFICE_ADMIN_TOKEN
```

Các bước có thể chạy trên máy khác nhau, chuyển file bằng USB khi một phía không online. Các token và khóa mã hóa gói phải được phân phối bằng phương thức tin cậy **ngoài** phần mềm; **không** copy `.env` nguyên bản lên USB công cộng.

**CẢNH BÁO bảo mật:** HTTP LAN **không mã hóa Bearer token**. Chỉ dùng trên mạng thử nghiệm cách ly; để vận hành thật cần TLS tin cậy, kiểm soát firewall và phân quyền máy. CLI cố ý từ chối IP public/hostname Internet nhằm tránh gửi đề thi ra ngoài.

## 5. Kiểm thử và bàn giao

```powershell
npm run check
node --test tests/office-lifecycle-transfer.test.mjs
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\package-delivery.ps1
```

CI yêu cầu hai job Khảo thí/Thi, test lưu trữ tách lớp + HTTP offline + truyền IP:port, và gói bàn giao không chứa Prototype. Test tự động **không thay thế** kiểm thử 24–50 máy LAN, mất nguồn giữa khi lưu bài, UPS/backup, quét dependency và kiểm thử bảo mật mạng. Không dùng kết quả `PASS` này làm chứng nhận đủ điều kiện thi chính thức.
