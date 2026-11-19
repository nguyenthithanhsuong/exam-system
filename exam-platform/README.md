# Exam Platform — sản phẩm bàn giao (Khảo thí + Thi LAN)

Thư mục này **không import một dòng code hay phụ thuộc npm/DB nào từ `../prototype`**. Khảo thí và Thi có server riêng, kho JSON riêng, file `.env` và lệnh riêng. Máy chủ Thi không kết nối API Khảo thí trong ca thi; trao đổi qua file mã hóa được kiểm tra toàn vẹn.

**Bản cải tiến quản lý dữ liệu và chuyển gói:** xem `docs/OPERATIONS_V2.md`.

## Cấu trúc

```text
exam-platform/
  khao-thi/{server.mjs,store.mjs,secure.mjs,io.mjs,public/,data/,.env,.env.example,package.json}
  thi/{server.mjs,secure.mjs,io.mjs,public/,data/,.env,.env.example,package.json}
  scripts/{setup-env.mjs,demo-office.mjs,transfer.mjs,package-delivery.ps1}
  examples/{students.demo.csv,proctors.demo.csv,matrix.demo.csv}
  tests/ docs/ outputs/ package.json
```

## Cài và chạy

Node.js 22+; **không cần chạy `npm ci`** vì hai app không có package phụ thuộc. Khảo thí dùng tài khoản quản trị local được tạo bằng script; không lưu bảng tài khoản, SSO hoặc email. `cd exam-platform`, sau đó:

```powershell
node scripts/setup-env.mjs
npm run seed:admin         # xem trước, không ghi dữ liệu
npm run seed:admin:apply   # tạo tài khoản một lần, in mật khẩu ngẫu nhiên
# Lưu password ở nơi riêng, rồi khởi động lại app Khảo thí nếu đang chạy.
# Terminal 1:
node --env-file=khao-thi/.env khao-thi/server.mjs
# Terminal 2:
node --env-file=thi/.env thi/server.mjs
```

Hoặc chạy từng app ở thư mục riêng: `cd khao-thi; npm run start` và `cd thi; npm run start` (chúng không cần cùng ở một máy). Local: http://localhost:3000 và http://localhost:3001. Đăng nhập Khảo thí bằng username `khaothi` và mật khẩu in ở bước `seed:admin:apply`. Khóa `OFFICE_ADMIN_TOKEN` chỉ dành cho CLI chuyển file và seed; không nhập khóa đó trên màn hình đăng nhập.

## Seed preview → tạo → cleanup

```powershell
node --env-file=khao-thi/.env scripts/demo-office.mjs --list
node --env-file=khao-thi/.env scripts/demo-office.mjs --preview
node --env-file=khao-thi/.env scripts/demo-office.mjs --apply --confirm=SEED_OFFICE_DEMO --output=outputs/demo-01.json
# Lấy campaignId/UUID từ output:
node --env-file=khao-thi/.env scripts/demo-office.mjs --cleanup --campaign-id=UUID_THUC_TE
node --env-file=khao-thi/.env scripts/demo-office.mjs --cleanup --campaign-id=UUID_THUC_TE --apply --confirm=DELETE_OFFICE_DEMO
```

Tài khoản sinh viên và giám thị có PIN trong file output, không commit lên Git. Cleanup chỉ áp dụng cho bộ demo chưa từng xuất gói; đã phát hành gói cần giữ hồ sơ và xử lý qua luồng bàn giao.

## Kiểm thử

```powershell
node --test tests/three-apps-offline.test.mjs
# hoặc
npm run check
```

## Bàn giao không kèm Prototype

Trong PowerShell tại `exam-platform/`:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\package-delivery.ps1
```

Tệp ZIP mặc định ở `exam-platform-delivery.zip` (root repo). Bản bàn giao gồm mã nguồn hai app, `.env.example`, docs và examples; **không gồm** `.env` local (mã bí mật), data JSON có câu hỏi/kết quả, output chứa PIN hay Prototype. Tạo khóa mới tại máy Khảo thí/Thi bằng `node scripts/setup-env.mjs`; chuyển khóa dùng chung qua kênh an toàn; mỗi máy phòng có token quản trị riêng.

Xem `docs/TRANSFER_CONTRACT_V1.md` và `docs/THREE_APP_QA.md` để nghiệm thu. Đây là pilot, không phải phiên bản triển khai cho kỳ thi chính thức.

## Giao diện (19/11/2026)

Đã đồng bộ giao diện cho ba ứng dụng; xem `UI_DESIGN_QA_2026-11-19.md` ở root và `exam-platform/docs/UI_DESIGN_QA_2026-11-19.md`. Khảo thí/Thi LAN giữ tài nguyên SVG và CSS local để vận hành offline; Prototype giữ bộ màu riêng để phân biệt sandbox.

## Docker cho riêng Exam Platform

```bash
npm run setup
npm run docker:up
npm run docker:status
```

Compose project `exam-platform-system` chứa riêng hai container Khảo thí và Thi LAN; không sử dụng PostgreSQL/pgAdmin của Prototype. Dữ liệu JSON được bind mount vào thư mục `khao-thi/data` và `thi/data` hiện tại. **Không chạy thêm tiến trình Node local trên các cổng này cùng lúc.** Xem `../docs/PROTOTYPE_DOCKER_AND_PRISMA_RECOVERY_2026-11-19.md`.

## Dữ liệu mẫu lớn dành cho Khảo thí (chỉ test)

Bộ 7.500 câu và 50 ma trận nằm ở `examples/faculty-7500/` (25 file JSON môn–chương, 5 file ma trận, có manifest). Để import qua server Khảo thí đang chạy:

```sh
npm run seed:faculty:preview
npm run seed:faculty:apply
npm run seed:faculty:verify
```

Chi tiết về mã môn, CĐR, 6 mức khó và import riêng từng file xem tại `examples/faculty-7500/README.md`. Chỉ gồm câu hỏi giả lập, không dùng để thi thật.
