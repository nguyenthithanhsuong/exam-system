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
npm run seed:lan-operator:apply
```

Ghi lại mật khẩu quản trị Khảo thí và PIN cán bộ vận hành LAN do script in một lần, không chia sẻ `.env`.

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

Mã ADMIN LAN là `ADMIN`, PIN ADMIN là `ROOM_ADMIN_TOKEN` trong `thi/.env`. Cán bộ vận hành dùng mã `NVKT01` và PIN được in từ `seed:lan-operator:apply`. Khảo thí không cấp tài khoản vận hành. SV và giám thị được cấp mã/PIN khi Khảo thí nhập danh sách Excel.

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

Bộ `examples/Mock Data` có 5 môn, 25 CĐR, 7.500 câu Word McMIX, 50 ma trận Excel, 150 sinh viên và 10 giám thị. Tất cả dữ liệu có tính **giả tưởng**, dùng thử nghiệm, không phải ngân hàng được giảng viên thẩm định. PIN mới cấp được lưu riêng ở `outputs/` (không đưa vào Git/ZIP).

## Bàn giao sang LAN

Khảo thí xuất `.xlsx` **mã hóa và xác thực**, Thi LAN nhập file Excel đó. Sau ca thi Thi LAN xuất `.xlsx` kết quả bảo mật, Khảo thí nhận và phát hành `.xlsx` biên nhận bảo mật, Thi LAN xác nhận trước khi dọn gói. Những file chứa mã hóa không phải bảng để điền tay. Để công khai, dùng nút **Danh sách công khai** và **Kết quả công khai** (không xuất PIN/giám thị).

Trong kỳ thi, một kỳ thi có thể chứa nhiều môn; mỗi môn gắn với một đề và lịch/thời lượng riêng. Phòng được gán đúng một đề/môn trước khi khóa và xuất gói.

Các CLI JSON đời cũ được giữ trong `scripts/legacy-fixtures/` phục vụ tương thích/kiểm thử, **không** nằm trong `examples/` và không dành cho giảng viên.

**An toàn:** Chỉ vận hành trên mạng LAN được quản lý; sao lưu SQLite trước khi nâng cấp. Dùng `npm run check` và kiểm tra thực tế trên Windows trước khi tổ chức thi.
