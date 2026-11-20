# Nút reset dữ liệu test: snapshot / clean / seed — Khảo thí & Thi LAN

Áp dụng trên `exam-platform` bản SQLite offline; **không phải lệnh `prisma migrate reset`**.
Dữ liệu thực là `khao-thi/data/khao-thi.sqlite` và `thi/data/thi-lan.sqlite` (hoặc `*_DB_PATH`/`*_DATA_DIR` nếu được cấu hình). Prisma Studio chỉ là giao diện xem cùng SQLite đó. Không tác động tới database Prototype.

## Lệnh thao tác nhanh

**DỪNG CẢ 2 server Khảo thí / Thi LAN, Prisma Studio và Docker trước khi thao tác.** Mở PowerShell trong thư mục **`exam-platform`**, chạy:

```powershell
# LẦN ĐẦU: chụp trạng thái hiện tại trước khi bắt đầu test
npm run db:status
npm run db:snapshot

# Xóa dữ liệu nghiệp vụ về 0 để test từ đầu
npm run db:clean -- --confirm=CLEAN_TEST_DATA
npm run db:status

# Khôi phục ĐÚNG trạng thái được chụp ở bước snapshot
npm run db:seed -- --confirm=RESTORE_TEST_SNAPSHOT
npm run db:status
```

Sau khi chụp snapshot **một lần**, những lần sau chỉ cần `db:clean` rồi `db:seed`, không cần chụp lại. Sau mỗi lệnh, khởi động lại app để kiểm tra. Trước mỗi lần clean/seed tiếp theo lại dừng app và Studio.

Snapshot mặc định lưu ở `outputs/testing-db/current/` (hai file SQLite và manifest checksum). **Giữ kín**, vì có thể chứa đề thi, bài làm, mã PIN hash và lịch sử dữ liệu bị hủy. Mỗi lần clean/seed script lưu thêm bản sao độc lập vào `outputs/testing-db/safety-backups/` để phục hồi nếu thao tác sai hoặc lỗi. Không đưa `outputs/`, các database, `.env` vào Git hay gửi công khai. Snapshot không tự đồng bộ các file khác trong `outputs` chứa PIN gốc.

## Lệnh bổ sung

```powershell
# Xem số lượng bản ghi mỗi bảng, không xóa gì
npm run db:status

# Chỉ clean dữ liệu Khảo thí (vẫn giữ snapshot cả hai)
npm run db:clean -- --scope=khao-thi --confirm=CLEAN_TEST_DATA
# Chỉ restore Thi LAN
npm run db:seed -- --scope=thi --confirm=RESTORE_TEST_SNAPSHOT

# Cập nhật baseline theo trạng thái database MỚI (thao tác có chủ đích)
npm run db:snapshot -- --replace --confirm=REPLACE_TEST_SNAPSHOT
```

Nếu muốn reset **cả hai về cùng thời điểm**, nên luôn dùng lệnh không có `--scope`. Không cần `npm install`, vì lệnh dùng `node:sqlite` và không cần Prisma CLI. Yêu cầu Node >=22.5; khuyên dùng Node 24 LTS.

## Chính xác những gì bị xóa

- **Khảo thí**: môn học (`Subject`), câu hỏi (`Question`), ma trận (`ExamMatrix`), kỳ thi (`Campaign`), thí sinh (`Student`), giám thị (`Proctor`), cán bộ (`CampaignOperator`), phòng thi (`ExamRoom`), phân công (`RoomStudent`, `RoomProctor`), đề thi (`ExamPaper`), kết quả (`ResultImport`) và lịch sử thao tác (`AuditLog`). Đồng thời làm sạch các `AppMeta` của UI nháp/import trung gian.
- **Thi LAN**: phiên gói (`RoomSession`), bài làm (`StudentAttempt`), sự cố (`RoomIncident`), audit (`RoomAudit`), gói xuất kết quả (`ResultExport`) và **cả bản sao gói đã hủy** (`CanceledPackage`).
- **Giữ nguyên**: schema SQLite, `AppMeta.schema-version=1` để ngăn nhập JSON cũ trở lại, tài khoản/password hash Khảo thí trong `khao-thi/.env`, token ADMIN của Thi LAN trong `thi/.env`, toàn bộ file JSON cũ, thư mục `examples`, `outputs` (trừ những bản sao mới tạo), và Prototype.

**Lưu ý:** Sinh viên, giám thị và cán bộ trong *gói thi* không phải tài khoản ADMIN hệ thống; họ là dữ liệu của kỳ thi nên bị xóa khi clean. Seed khôi phục lại các hash/PIN đã tồn tại trong snapshot, nhưng không phát PIN mới. Sau clean các tài khoản thuộc gói không thể đăng nhập cho tới khi bạn nhập/khôi phục gói.

## Tính an toàn

- Nếu SQLite chưa tồn tại, thiếu snapshot, sai xác nhận, dữ liệu/snapshot lỗi checksum, schema có thêm bảng lạ, hoặc port app/Studio vẫn mở, script **dừng thay vì xóa**.
- Script kiểm tra ràng buộc khóa ngoại và kiểm tra cấu trúc hai DB trước khi ghi. Mỗi lần clean/seed tạo safety backup trước khi sửa bất kỳ DB nào. Nếu lỗi giữa hai DB, cố gắng hoàn tác về safety backup.
- `db:seed` là **restore snapshot hiện tại**, không phải tạo fixture/demo mới. Nếu bạn muốn một bộ demo khác, các lệnh cũ `seed:faculty:apply`, `seed:operations:apply`, v.v. vẫn giữ nguyên.
- Nếu sử dụng Thi LAN trên **máy khác**, bản lệnh này tác động đúng file SQLite trên **máy đang chạy lệnh**, không thể tự xóa/seed các máy LAN qua mạng. Thao tác riêng trên máy đó hoặc khi database đó được gắn vào đúng đường dẫn cấu hình.
- Dùng cho **testing**. Không thực hiện khi kỳ thi thật đang diễn ra hoặc khi chưa bàn giao kết quả.
