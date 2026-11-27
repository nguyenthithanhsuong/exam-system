> **PostgreSQL development cutover (27/11/2026):** Default `dev:*`, Studio and database maintenance now point to PostgreSQL/NestJS (original UI, Next/React deferred). Read [postgres/README_MIGRATION.md](postgres/README_MIGRATION.md) before running. Not certified for real exams. The older instructions below refer to the preserved SQLite reference runtime.

# Exam Platform — Khảo thí + Thi LAN

Hai ứng dụng độc lập, hai SQLite offline. `khao-thi` (mặc định cổng 3000) tạo ngân hàng câu hỏi, ma trận, kỳ thi, đề, phân phòng, xuất gói bảo mật; `thi` (mặc định cổng 3001) nhập gói, phục vụ giám thị/sinh viên qua LAN và xuất kết quả để trả lại Khảo thí.

**Hướng dẫn đầy đủ từ bản ZIP mới:** `../HuongDanCaiDat.txt`.

**Hướng dẫn 9 biểu mẫu Word/Excel:** `examples/HuongDanSuDung.txt`.

## Khởi tạo lần đầu

Yêu cầu Node.js 24 LTS. Mở PowerShell trong thư mục `exam-platform`:

```powershell
npm ci
npm run setup
npm run seed:admin:apply

```

Ghi lại mật khẩu quản trị Khảo thí (ADMIN Thi LAN dùng ROOM_ADMIN_TOKEN trong thi/.env), không chia sẻ `.env`.

```powershell
# Terminal 1
npm run dev:khao-thi
# Terminal 2
npm run dev:thi
```

Dữ liệu lưu tại `khao-thi/data/khao-thi.sqlite` và `thi/data/thi-lan.sqlite`. Mở Prisma Studio độc lập:

```powershell
npm run studio:khao-thi
npm run studio:thi
```

Mã ADMIN LAN là `ADMIN`, PIN ADMIN là `ROOM_ADMIN_TOKEN` trong `thi/.env`. ADMIN Thi LAN đảm nhiệm cả quản trị và điều hành phòng (không có tài khoản cán bộ vận hành riêng). Giám thị chỉ nằm trong hồ sơ phân công. Khi nhập Excel sinh viên chỉ lưu hồ sơ, KHÔNG cấp PIN. Sau khi phân phòng, mục Xuất gói có hai nút: Xuất gói thi (JSON mã hóa) và Xuất PIN (Excel theo phòng). PIN của cùng sinh viên/kỳ thi ổn định qua các môn và có thể tải lại từ bản mã hóa trong SQLite; PIN đăng nhập vẫn được lưu hash. Cấp lại PIN chỉ thực hiện trước khi xuất bất kỳ gói nào có sinh viên đó.

## Các lệnh phục vụ thử nghiệm

```powershell
npm run seed:examples:preview
npm run seed:examples:apply
npm run seed:examples:verify
npm run check
npm run db:status
npm run db:snapshot
npm run db:clean -- --confirm=CLEAN_TEST_DATA
npm run db:seed -- --confirm=RESTORE_TEST_SNAPSHOT
```

Bộ `examples/Mock Data` có 5 môn, 25 CĐR, 8.992 câu Word McMIX-Pro, 50 ma trận Excel, 150 sinh viên và 10 giám thị. Tất cả dữ liệu có tính **giả tưởng**, dùng thử nghiệm, không phải ngân hàng được giảng viên thẩm định. Bản seed chỉ xuất PIN theo phòng sau khi đã phân phòng; lưu Excel tại `outputs/` (không đưa vào Git/ZIP).

## Bàn giao sang LAN

Khảo thí xuất `.goithi.json` **mã hóa và xác thực**, Thi LAN nhập file JSON đó. Sau ca thi Thi LAN xuất `.ketqua.json` bảo mật, Khảo thí nhận và phát hành `.biennhan.json`, Thi LAN xác nhận trước khi dọn gói. Những file chứa mã hóa không phải bảng để điền tay. Để công khai, dùng nút **Danh sách công khai** và **Kết quả công khai** (không xuất PIN/giám thị).

Trong kỳ thi, một kỳ thi có thể chứa nhiều môn; mỗi môn gắn với một đề và lịch/thời lượng riêng. Phòng được gán đúng một đề/môn trước khi khóa và xuất gói.

Các CLI JSON đời cũ được giữ trong `scripts/legacy-fixtures/` phục vụ tương thích/kiểm thử, **không** nằm trong `examples/` và không dành cho giảng viên.

**An toàn:** Chỉ vận hành trên mạng LAN được quản lý; sao lưu SQLite trước khi nâng cấp. Dùng `npm run check` và kiểm tra thực tế trên Windows trước khi tổ chức thi.
