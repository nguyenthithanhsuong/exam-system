# Khảo thí / Thi LAN — SQLite + Prisma Studio và xử lý phân phòng/gói bị kẹt

Bản cập nhật 20/11/2026. Khuyến nghị **Node.js 24 LTS**; một số phiên bản Node 22 cần thêm cờ `--experimental-sqlite`. Hai ứng dụng **giữ độc lập/offline**; không chia sẻ database với nhau hoặc với Prototype (Prototype dùng Prisma + PostgreSQL). Ứng dụng sử dụng Node.js 22.5+ với `node:sqlite` làm backend SQLite, và cung cấp schema **Prisma Studio** để theo dõi các bảng bằng giao diện trực quan. Prisma CLI chỉ cần cho Studio; **backend không phụ thuộc Prisma Client hay kết nối Internet khi thi**.

## 1. Dữ liệu thực tế và chuyển đổi một lần

| Ứng dụng | Database làm nguồn dữ liệu | Các bảng chính |
| --- | --- | --- |
| Khảo thí | `khao-thi/data/khao-thi.sqlite` | `Subject`, `Question`, `ExamMatrix`, `Campaign`, `Student`, `Proctor`, `CampaignOperator`, `ExamRoom`, `RoomStudent`, `RoomProctor`, `ExamPaper`, `ResultImport`, `AuditLog`, `AppMeta` |
| Thi LAN (mỗi máy một file riêng) | `thi/data/thi-lan.sqlite` | `RoomSession`, `StudentAttempt`, `RoomIncident`, `RoomAudit`, `ResultExport`, `CanceledPackage`, `AppMeta` |

Lần chạy đầu nếu chưa có SQLite, hệ thống tự đọc JSON hiện hữu (`question-bank.json`, `exam-workspace.json`, `exam-results.json`, `exam-matrices.json`, `ui-drafts.json`, `question-import-stage.json`, `room.json`) và nhập vào SQLite. Sau đó **chỉ SQLite được cập nhật**. Các JSON cũ được giữ nguyên để đối chiếu, tuyệt đối không hiểu nhầm chúng vẫn đang cập nhật đồng bộ. Nếu database đã có thì khởi động lại không nhập lại JSON.

Tệp `data/exam-platform-studio.db` cũ ở thư mục gốc **không phải database đang kết nối**; không nhập nhằng với đường dẫn trên. Không tự ghi đè database bằng tệp này.

Có thể đổi đường dẫn nếu chạy trực tiếp qua `KHAO_THI_DB_PATH` và `THI_DB_PATH` (đường dẫn tuyệt đối), nhưng đặt chúng trong thư mục dữ liệu tương ứng. Khi chạy Docker, mặc định nằm trong mount `/state`; Studio mở bản SQLite trên máy host tại các đường dẫn ở bảng trên.

**Sao lưu trước khi cập nhật:** dừng cả ứng dụng/containers, lưu trọn thư mục `khao-thi/data` và `thi/data` (bao gồm `.sqlite`, `-wal`, `-shm` nếu tồn tại), `.env` bí mật qua kênh riêng. Không đưa database, đề thi, mã PIN hoặc file xuất kết quả vào Git/ZIP giao nộp. Không xóa JSON cũ trước khi so sánh nghiệm thu.

## 2. Mở Prisma Studio

Ở máy có Internet, từ `exam-platform/` chạy:

```powershell
npm install
npm run studio:khao-thi     # Studio Khảo thí tại http://localhost:5555
# Ở một terminal khác nếu cần mở đồng thời:
npm run studio:thi          # Studio Thi LAN tại http://localhost:5556
```

Backend vẫn chạy theo lệnh cũ, **không cần `npm install`** cho chế độ server offline. Prisma CLI v7 được khai báo trong `devDependencies` nhưng không thể cài nếu máy không truy cập npm registry. Mỗi Studio sử dụng file `prisma.config.ts` + `prisma/schema.prisma` của đúng ứng dụng, dùng URL `file:///...` chuẩn từ đường dẫn tuyệt đối đến database thực tế ở `khao-thi/data/khao-thi.sqlite` hoặc `thi/data/thi-lan.sqlite`. Khắc phục lỗi Prisma 7 `Prisma Studio is not supported for the "file:../data/..." protocol`. Nếu SQLite chưa tồn tại, Studio báo rõ lỗi thay vì tự tạo database rỗng. Hãy khởi động server tương ứng ít nhất một lần để hệ thống nhập JSON cũ rồi mở Studio.

Dùng Studio để **xem/tra cứu** các bản ghi và bản ghi hủy. Các cột `data` chứa JSON snapshot phức tạp; thay đổi thủ công trong Studio có thể làm mất tính nhất quán nếu không đi qua kiểm tra nghiệp vụ của API. Hãy sử dụng giao diện Khảo thí/Thi LAN để sửa phân công, khóa, xuất gói, nhập kết quả và hủy gói. Sửa những cột đơn lẻ từ Studio có thể được server phát hiện giữa các request, nhưng không coi Studio là đường chính để thực hiện quy trình thi.

## 3. Khảo thí — hiệu chỉnh phòng trước khi khóa

- Trong **Phân phòng**, chọn kỳ thi, chọn **Xem / hiệu chỉnh** của từng phòng.
- Đổi mã phòng máy, chọn lại 2 giám thị, sửa danh sách mã sinh viên. Mã phải thuộc kỳ thi, không trùng hoặc đang thuộc phòng khác; có thể để thiếu giám thị trong giai đoạn chỉnh sửa.
- **Lưu phân công (chưa khóa)** để chỉnh tiếp; **Khóa phân công phòng này** khi đủ người và đề thi đã khóa.
- Sau khóa (hoặc sau khi xuất gói), phòng đó không thể sửa. Các phòng **chưa khóa/chưa xuất** vẫn chỉnh được, ngay cả khi phòng khác đã xuất gói.
- Xuất gói từ trang **Xuất / nhận kết quả** theo từng phòng. API xuất gói cũ tương thích ngược: nếu phòng chưa khóa, lệnh xuất sẽ tự khóa phân công cùng lần xuất. Để tránh lỗi thao tác, nên khóa chủ động trước.
- Khi chưa có phòng khóa/xuất, có thể nhập lại toàn bộ roster sinh viên và giám thị **mà không cần hủy phân phòng**. PIN của mã đã có được giữ nguyên; chỉ mã mới được cấp PIN mới và xuất file. Muốn xóa mã đang phân phòng, trước hết gỡ mã khỏi phòng.
- Hủy phân phòng bằng nút reset chỉ được khi chưa có phòng bị khóa hoặc đã xuất. Không cho sửa danh sách chung sau khi một phòng đã bị khóa/xuất, để bảo vệ thông tin gói đã phát hành.

Các API bổ sung:

```text
PATCH /api/campaigns/:campaignId/rooms/:roomId
  { "physicalCode": "LAB202", "proctorCodes": ["GT01", "GT02"], "students": ["SV01", "SV02"] }

POST /api/campaigns/:campaignId/rooms/:roomId/lock
  {}
```

## 4. Thi LAN — hủy nhanh gói thi bị kẹt

Quản trị phòng đăng nhập `ADMIN`, mở **Hủy nhanh gói thi bị kẹt**. Nhập lý do tối thiểu 8 ký tự, mã xác nhận chính xác `CANCEL_P1` (thay `P1` bằng mã phòng thực tế), xác nhận hai lần. API chỉ cho phép ADMIN dùng:

```text
POST /api/admin/cancel-package
  { "reason": "Gói thử bị kẹt, cần khởi động lại", "confirm": "CANCEL_P1" }
```

Lệnh này **có thể chạy ngay khi phòng đã bắt đầu**, không cần biên nhận. Ngay sau hủy, phiên sinh viên/giám thị/cán bộ cũ vô hiệu, phòng ở trạng thái trống, có thể nhập gói mới. Bản sao state trước hủy (bao gồm bài làm đang dở, đề và mã xác thực hash) được lưu vào bảng **`CanceledPackage`** ở SQLite, kèm lý do/thời điểm/nhận diện gói. Không gửi bản sao đó về Khảo thí tự động; không nhận kết quả của gói hủy bằng luồng bàn giao thông thường. Đây là chức năng phục hồi **cho chạy thử/pilot**, không thay thế quy trình xử lý sự cố thi chính thức.

**Phân biệt:** `purge` bình thường vẫn đòi biên nhận Khảo thí; `cancel-package` là thao tác ngoại lệ, không cần biên nhận và có cảnh báo mất luồng gửi kết quả. Chỉ hủy khi đã quyết định bỏ phiên hoặc cần phục hồi từ bản sao lưu. Không mở Studio ra mạng công khai.

## 5. Kiểm tra

```powershell
node --test tests/sqlite-room-workflows.test.mjs
npm run check
npm run docker:up
npm run docker:status
```

Với Docker, không được chạy đồng thời bản Node local và container trỏ cùng file SQLite trên cùng tài khoản/quy trình nghiệp vụ (tránh sửa song song và dùng hai listener). Tập tin WAL/SHM là một phần trạng thái đang mở, không tự ý xóa khi server chạy.
