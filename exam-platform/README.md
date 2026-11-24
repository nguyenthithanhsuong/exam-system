# Exam Platform — sản phẩm bàn giao (Khảo thí + Thi LAN)

Thư mục này **không import một dòng code hay phụ thuộc npm/DB nào từ `../prototype`**. Khảo thí và Thi có server riêng, cơ sở dữ liệu SQLite riêng (mở bằng Prisma Studio), file `.env` và lệnh riêng. Máy chủ Thi không kết nối API Khảo thí trong ca thi; trao đổi qua file mã hóa được kiểm tra toàn vẹn.

**Bản cập nhật SQLite/Prisma Studio, hiệu chỉnh phân phòng và hủy gói bị kẹt:** xem `docs/PRISMA_SQLITE_AND_ROOM_OPERATIONS.md`.

## Cấu trúc

```text
exam-platform/
  khao-thi/{server.mjs,db-store.mjs,store.mjs,prisma/,prisma.config.ts,public/,data/,.env.example,package.json}
  thi/{server.mjs,db-store.mjs,prisma/,prisma.config.ts,public/,data/,.env.example,package.json}
  scripts/{setup-env.mjs,demo-office.mjs,transfer.mjs,package-delivery.ps1}
  examples/{students.demo.csv,proctors.demo.csv,matrix.demo.csv}
  tests/ docs/ outputs/ package.json
```

## Cài và chạy

Khuyến nghị Node.js 24 LTS (22.5+ có thể cần `--experimental-sqlite`); **không cần chạy `npm ci` để vận hành backend**; Prisma CLI chỉ cài khi muốn mở Studio. Khảo thí dùng tài khoản quản trị local được tạo bằng script; không lưu bảng tài khoản, SSO hoặc email. `cd exam-platform`, sau đó:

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

## Prisma Studio (cơ sở dữ liệu Khảo thí và Thi LAN)

Hai server dùng `node:sqlite` cho khả năng chạy offline; Prisma Studio dùng schema độc lập để xem các bảng quan hệ, **không dùng chung PostgreSQL của Prototype**. Database mặc định: `khao-thi/data/khao-thi.sqlite` và `thi/data/thi-lan.sqlite`. Lần đầu tự nhập các JSON hiện có; sau đó SQLite là nguồn dữ liệu. Không xóa JSON sao lưu trước khi kiểm chứng. Lưu ý `data/exam-platform-studio.db` ở root là file cũ, không tự động dùng làm database mới.

```powershell
npm install                     # Chỉ cần ở máy dùng Prisma Studio, cần kết nối npm registry
npm run studio:khao-thi
# Terminal khác:
npm run studio:thi
```

Ở Khảo thí có thể sửa phân công từng phòng trước khi khóa/xuất; ở Thi LAN quản trị có thể hủy nhanh gói kẹt bằng lý do và `CANCEL_MÃ_PHÒNG` (bản sao lưu phục hồi giữ trong bảng `CanceledPackage`). Chi tiết an toàn và API: `docs/PRISMA_SQLITE_AND_ROOM_OPERATIONS.md`.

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

Compose project `exam-platform-system` chứa riêng hai container Khảo thí và Thi LAN; không sử dụng PostgreSQL/pgAdmin của Prototype. Dữ liệu SQLite được bind mount vào thư mục `khao-thi/data` và `thi/data` hiện tại. JSON cũ chỉ được đọc khi chuyển đổi lần đầu và được giữ làm bản sao lưu. **Không chạy thêm tiến trình Node local trên các cổng này cùng lúc.** Xem `../docs/PROTOTYPE_DOCKER_AND_PRISMA_RECOVERY_2026-11-19.md`.

## Dữ liệu mẫu lớn dành cho Khảo thí (chỉ test)

Bộ 7.500 câu và 50 ma trận nằm ở `examples/faculty-7500/` (25 file JSON môn–chương, 5 file ma trận, có manifest). Để import qua server Khảo thí đang chạy:

```sh
npm run seed:faculty:preview
npm run seed:faculty:apply
npm run seed:faculty:verify
```

Chi tiết về mã môn, CĐR, 6 mức khó và import riêng từng file xem tại `examples/faculty-7500/README.md`. Chỉ gồm câu hỏi giả lập, không dùng để thi thật.

## Reset dữ liệu testing cho Khảo thí và Thi LAN

Dừng cả hai app, Docker và Prisma Studio trước khi chạy. Các lệnh không xóa tài khoản quản trị trong `.env`:

```powershell
npm run db:snapshot                                      # lưu trạng thái hiện tại
npm run db:clean -- --confirm=CLEAN_TEST_DATA             # xóa nghiệp vụ về 0
npm run db:seed -- --confirm=RESTORE_TEST_SNAPSHOT        # phục hồi đúng snapshot
npm run db:status                                        # xem số bản ghi
```

Xem [docs/TESTING_DB_SNAPSHOT_CLEAN_SEED.md](docs/TESTING_DB_SNAPSHOT_CLEAN_SEED.md) để biết lệnh chạy riêng từng app, cách cập nhật snapshot và cảnh báo dữ liệu nhạy cảm.

## Cập nhật vận hành LAN và kỳ thi nhiều môn (24/11/2026)

Tách giao diện theo vai trò sinh viên/giám thị/cán bộ vận hành/ADMIN **trên cùng một server Thi LAN**, giám sát tiến độ và heartbeat, hoàn thiện tiếp nhận sự cố, mỗi kỳ thi nhiều môn–đề, ma trận CĐR × mức độ và lựa chọn ngẫu nhiên. Đọc `docs/LAN_MONITORING_AND_MULTI_SUBJECT_EXAMS_2026-11-24.md` để cấu hình các máy khách kết nối LAN, cách phát hành PIN và các giới hạn an toàn. Bản vá này chưa bổ sung những ý chưa rõ trong file ghi âm tại các mốc 20:35, trước 30:40 và 34:00.
