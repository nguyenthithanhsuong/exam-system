# Exam System — 2 môi trường, 3 ứng dụng trong cùng một repository

**`prototype/`** là môi trường nghiên cứu độc lập (Next.js + NestJS + Prisma/PostgreSQL) giữ tất cả tính năng legacy như nhiều loại câu hỏi, Barem, tự luận và phúc khảo. **Không bàn giao** Prototype khi chuyển hệ thống cho phòng Khảo thí.

**`exam-platform/`** là sản phẩm triển khai thử, gồm hai ứng dụng **không phụ thuộc vào Prototype**: `khao-thi/` (tạo ngân hàng, ma trận đề, kỳ thi, phân phòng, xuất/nhận gói) và `thi/` (phòng thi LAN nhập gói, giám thị mở thi, sinh viên làm bài, cán bộ vận hành cộng giờ, báo sự cố và trả kết quả). Khi thi offline, app Thi **không gọi API Khảo thí**.

```text
exam-system/
  prototype/                  # archive, npm workspace riêng + PostgreSQL riêng
    apps/api/                 # NestJS / Prisma
    apps/web/                 # Next.js
    examples/ scripts/ .env docker-compose.yml package-lock.json
  exam-platform/              # sản phẩm bàn giao, không có dependency vào prototype
    khao-thi/                 # độc lập: server.mjs, public/, package.json, .env, data/
    thi/                      # độc lập: server.mjs, public/, package.json, .env, data/
    scripts/ examples/ tests/ docs/ package.json
```


## Chạy nhanh từ repository root (Node.js 24)

```powershell
npm run setup:system
npm run ports:sync
npm run dev:system          # Khảo thí :3000 + Thi LAN :3001
npm run dev:prototype       # Prototype web :4000 + API :4001 (cần Docker, npm ci riêng)
npm run dev:all             # cả 3 app, Ctrl+C để dừng
npm run dev:all:turbo       # Turbo TUI cho Prototype, log riêng cho 2 app hệ thống
npm run check:system        # required checks
npm run check:all           # Prototype advisory, lỗi Prototype không làm fail
```

**Cổng:** Khảo thí http://localhost:3000, Thi LAN http://localhost:3001, Prototype http://localhost:4000, Prototype API http://localhost:4001, pgAdmin http://localhost:5050. `npm run ports:sync` giữ nguyên token/khóa, chỉ cập nhật các biến cổng và URL trong ba file `.env`, tạo backup `*.ports-backup` (đã ignore khỏi Git).

Xem `PORTS_AND_CI.md` về CI yêu cầu cho hệ thống, job advisory Prototype và phạm vi kiểm thử.

## Khởi động từ đầu trên Windows (PowerShell)

Yêu cầu: Node.js **24.15.x** (để chạy cả Prototype và hai app mới), npm, Docker Desktop chỉ cho Prototype. Mở **hai hoặc ba terminal riêng**:

**Terminal 1 — Khảo thí (không cần npm install):**

```powershell
cd exam-platform
node scripts/setup-env.mjs
node --env-file=khao-thi/.env khao-thi/server.mjs
```

Truy cập http://localhost:3000; trước lần đăng nhập đầu, chạy `cd exam-platform; npm run seed:admin:apply` để tạo tài khoản `khaothi` và nhận mật khẩu ngẫu nhiên. `OFFICE_ADMIN_TOKEN` chỉ dành cho script/API.

**Terminal 2 — Thi LAN (không cần Khảo thí đang chạy khi thi):**

```powershell
cd exam-platform
node --env-file=thi/.env thi/server.mjs
```

Truy cập http://localhost:4300; mã quản trị là `ROOM_ADMIN_TOKEN` trong `exam-platform/thi/.env`. Hai file `.env` đã có **giá trị local-dev ngẫu nhiên** trong ZIP full để có thể thử ngay; lệnh setup chỉ tạo file thiếu, **không ghi đè khóa**. Không dùng chúng khi triển khai thật.

**Terminal 3 — Prototype (tùy chọn, không cần cho hai app mới):**

```powershell
cd prototype
npm ci
npm run db:up
npm run db:migrate:status
# Chỉ sau khi xác nhận đang dùng DB LOCAL TEST:
npm run db:migrate:deploy
npm run db:generate
npm run db:seed
npm run dev:prototype
```

Prototype: http://localhost:4000 (web), http://localhost:4001 (API). Xem `prototype/README.md` và `prototype/SETUP.md`.

## Seed kiểm thử riêng cho Khảo thí

Chạy **từ `exam-platform/`**, khi app Khảo thí đã mở ở cổng 4200:

```powershell
node --env-file=khao-thi/.env scripts/demo-office.mjs --list
node --env-file=khao-thi/.env scripts/demo-office.mjs --preview
node --env-file=khao-thi/.env scripts/demo-office.mjs --apply --confirm=SEED_OFFICE_DEMO --output=outputs/demo-office-01.json
```

Seed tạo 2 môn + 4 CĐR, 36 câu trắc nghiệm một đáp án, ma trận 12 câu, 1 đề khóa, 1 kỳ thi bắt đầu khoảng 5 phút sau seed, 18 sinh viên, 6 giám thị, 3 phòng máy. File output chứa PIN, phải giữ riêng tư và không commit.

**Dọn thử nghiệm (chỉ trước khi xuất bất kỳ gói thi/kết quả):**

```powershell
node --env-file=khao-thi/.env scripts/demo-office.mjs --cleanup --campaign-id=UUID_THUC_TE
node --env-file=khao-thi/.env scripts/demo-office.mjs --cleanup --campaign-id=UUID_THUC_TE --apply --confirm=DELETE_OFFICE_DEMO
```

Sau khi đã xuất gói hoặc nhận kết quả, cleanup tự từ chối. Không xóa dữ liệu thi thủ công để vượt qua kiểm tra.

## Kiểm thử, bàn giao

```powershell
cd exam-platform
node --test tests/three-apps-offline.test.mjs
node --check khao-thi/server.mjs
node --check thi/server.mjs
```

Luồng: Khảo thí tạo/khóa đề → phát gói mã hóa từng phòng → Thi nhập gói ở máy chủ LAN → giám thị mở thi → sinh viên làm bài → Thi xuất kết quả → Khảo thí nhập kết quả và xuất biên nhận → Thi nhận biên nhận rồi mới cho phép dọn dữ liệu cục bộ.

**Bàn giao:** chỉ đóng gói `exam-platform/khao-thi`, `exam-platform/thi`, `exam-platform/docs`, `exam-platform/examples` cùng hướng dẫn; bỏ `prototype/` và các file `.env` có khóa thật, thư mục `data/`, `outputs/`. Xem `exam-platform/README.md` và lệnh đóng gói ở `exam-platform/scripts/package-delivery.ps1`.

**Giới hạn:** Đây là bản pilot. App mới hiện dùng JSON, chưa có giao dịch database, HA hoặc vận hành nhiều phòng trên mạng thực; phải đánh giá bảo mật, đồng bộ thời gian, mất kết nối, tải đồng thời, khôi phục và quy trình chấm/đối soát trước kỳ thi chính thức.

## Tabbed development terminal

Run `npm run dev:all:tabs` to switch between Khảo thí, Thi LAN, Prototype and a Docker/API status tab in one terminal. `npm run dev:system:tabs` runs only the deliverable apps. See [TABBED_TERMINAL.md](TABBED_TERMINAL.md).

## Giao diện (19/11/2026)

Khảo thí/Thi LAN giữ giao diện thiết kế mới và tài nguyên SVG/CSS local. **Prototype đã phục hồi nguyên bộ giao diện cũ từ `prototype.rar`** (login/sidebar/dashboard/CSS), không dùng UI redesign. Xem `docs/PROTOTYPE_RESTORE_AND_SEEDS_2026-11-19.md` về tài khoản và các lệnh seed.

## Docker độc lập & khắc phục Prisma Prototype

Xem `docs/PROTOTYPE_DOCKER_AND_PRISMA_RECOVERY_2026-11-19.md`. Hai Compose project `exam-system-prototype` và `exam-platform-system` tách riêng. `npm run repair:prototype:prisma` tái sinh client và kiểm tra API trước khi chạy.
