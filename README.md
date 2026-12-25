# Exam System — Khảo thí + Thi LAN

Hệ thống gồm ứng dụng Khảo thí và ứng dụng Thi LAN, sử dụng PostgreSQL, Prisma và frontend Next.js.

> **Phạm vi:** Tài liệu này phục vụ phát triển và kiểm thử trên Windows. Việc cài đặt hoặc chạy thành công không đồng nghĩa hệ thống đã được nghiệm thu cho kỳ thi thật hoặc môi trường production.

## 1. Cấu trúc repository

Repository đã được flatten: các ứng dụng và thư mục dùng chung nằm trực tiếp tại root; working tree không còn cấp `exam-platform/`.

```text
exam-system/
├── .github/workflows/       # CI ở repository root
├── khao-thi/                # Ứng dụng Khảo thí
├── thi/                     # Ứng dụng Thi LAN
├── postgres/                # API, PostgreSQL, Prisma, migrations, Docker
├── frontend/                # Next.js
├── shared/                  # Logic dùng chung
├── ui/                      # Design system và assets
├── examples/                # Template và dữ liệu mẫu
├── scripts/                 # Launcher và script vận hành/kiểm thử
├── tests/                   # Product tests
├── compose.yaml             # Compose entrypoint ở root
├── package.json             # Manifest tổng hợp
└── package-lock.json        # Lockfile root
```

`postgres/compose.yaml` là cấu hình Compose thuộc package PostgreSQL; `compose.yaml` ở root là entrypoint khi thao tác từ repository root. Không thay đổi Compose project name `exam-platform-postgres-candidate` hoặc tên các volume hiện có. Hai file Compose phải được giữ nhất quán nếu cùng quản lý các database này.

## 2. Yêu cầu môi trường

- Windows 10/11 và PowerShell.
- Node.js `24.15.x` (nhánh 24, nhỏ hơn 25).
- npm đi kèm Node.js.
- Docker Desktop và Docker Compose.
- Chromium cho các bài kiểm thử browser.

Tất cả lệnh trong tài liệu này chạy tại repository root — thư mục chứa `package.json` — trừ khi có ghi chú khác.

Kiểm tra môi trường:

```powershell
node -v
docker compose version
```

## 3. Cài đặt lần đầu hoặc cập nhật

```powershell
npm ci
npm run setup:system
npm run setup:postgres
npm --prefix frontend ci
npx --no-install playwright-core install chromium
```

Ý nghĩa:

- `npm ci`: cài dependencies theo root lockfile.
- `setup:system`: tạo `khao-thi/.env` và `thi/.env` nếu chưa tồn tại; không ghi đè cấu hình/secret hiện có.
- `setup:postgres`: chuẩn bị dependencies PostgreSQL, tạo `postgres/.env` nếu cần, khởi động hai database, generate Prisma Client và deploy migrations đang chờ.
- `npm --prefix frontend ci`: cài dependencies frontend.
- Lệnh Playwright cài Chromium phục vụ browser tests; chỉ cần thiết khi chạy các suite sử dụng browser.

**Không cần `.env` ở repository root.** Cấu hình/secret ứng dụng nằm trong các file môi trường riêng:

```text
khao-thi/.env
thi/.env
postgres/.env
```

Không dùng `.env` để lưu ghi chú hoặc thông tin tài khoản bên ngoài không theo định dạng `KEY=VALUE`. Không commit hoặc gửi các file môi trường này.

Trước khi cập nhật một hệ thống đã có dữ liệu:

1. Dừng ứng dụng và Prisma Studio.
2. Backup riêng cả hai database và các file `.env`.
3. Xem lại migration sẽ áp dụng.
4. Không reset/clean/seed lại database đang sử dụng.
5. Không xóa Docker volumes và không đổi `EXAM_TRANSFER_KEY` khi vẫn còn các gói thi/PIN vault được phát hành bằng key hiện tại.

## 4. Chạy ứng dụng

```powershell
npm run all                 # 4 tab: 2 app + 2 Prisma Studio
npm run dev                 # 2 app
npm run studio              # 2 Prisma Studio
npm run dev:khaothi         # Khảo thí, port 3000
npm run dev:thi             # Thi LAN, port 3001
npm run studio:khaothi      # Studio Khảo thí, port 5555
npm run studio:thi          # Studio Thi LAN, port 5556
```

Launcher live (gateway + Next.js) dùng khi cần kiểm thử giao diện Next.js:

```powershell
npm run dev:live
npm run all:live
npm run studio:live
```

Không chạy Docker app và dev server đồng thời trên cùng port.

Các địa chỉ mặc định:

| Thành phần | Địa chỉ/cổng |
|---|---|
| Khảo thí | `http://localhost:3000` |
| Thi LAN | `http://localhost:3001` |
| Prisma Studio Khảo thí | `http://localhost:5555` |
| Prisma Studio Thi LAN | `http://localhost:5556` |
| Swagger | `/docs` trên API tương ứng |

## 5. PostgreSQL, Docker và Prisma

Các lệnh npm tiện ích:

```powershell
npm run db:up
npm run db:status
npm run db:inspect
npm run db:migrate
npm run docker:system:up
npm run docker:system:status
npm run docker:system:down
```

Database mặc định:

| Database | Host | Port | Tên database |
|---|---|---:|---|
| Khảo thí | `127.0.0.1` | `5545` | `exam_office` |
| Thi LAN | `127.0.0.1` | `5546` | `exam_lan` |

Nếu chạy Docker Compose **trực tiếp từ repository root**, chỉ định file môi trường PostgreSQL vì repository không sử dụng `.env` ở root:

```powershell
docker compose --env-file .\postgres\.env config --quiet
docker compose --env-file .\postgres\.env up -d
docker compose --env-file .\postgres\.env ps
```

`docker:system:down` dùng để dừng các service theo script của dự án; không dùng `-v`. Không chạy `docker volume prune` và không xóa volume database trong quá trình cập nhật thông thường.

Giữ nguyên Compose project name:

```text
exam-platform-postgres-candidate
```

Đổi project name có thể khiến Compose tạo volume mới, làm ứng dụng kết nối vào một bộ database rỗng thay vì dữ liệu hiện có.

## 6. Cấu hình port và truy cập LAN

```powershell
npm run ports:sync
```

`ports:sync` tạo backup trước khi thay đổi port trong file `.env` ứng dụng. Mặc định Khảo thí dùng port `3000`, Thi LAN dùng port `3001`.

Thi LAN có năm room slots mặc định (`M1`–`M5`), có thể cấu hình bằng `LAN_ROOM_CODES` trong `thi/.env`.

Để mở truy cập LAN:

- Cấu hình `THI_HOST`/`THI_BIND_IP` phù hợp với cách chạy dev hoặc Docker.
- Chỉ mở Windows Firewall cho mạng nội bộ cần thiết.
- Kiểm tra địa chỉ bind, định tuyến và khả năng truy cập từ một máy trong LAN trước khi sử dụng.
- HTTP LAN không mã hóa dữ liệu truyền tải. Khi nghiệm thu hoặc sử dụng trên mạng không hoàn toàn tin cậy, cần cấu hình TLS và mạng được quản lý phù hợp.

## 7. Tài khoản quản trị và transfer key

```powershell
npm run seed:admin
npm run seed:admin:apply
```

Dùng bước đầu để xem/chuẩn bị và chỉ chạy bước apply sau khi kiểm tra đúng môi trường, đúng database và xác nhận đây là lần tạo admin cần thiết. Không seed lại trên database đang có dữ liệu nếu chưa đánh giá tác động.

`EXAM_TRANSFER_KEY` phải khớp giữa `khao-thi/.env` và `thi/.env`. Không tự đổi key nếu đã phát hành gói thi hoặc PIN vault phụ thuộc key hiện tại.

Secret và cấu hình phải nằm trong file môi trường phù hợp, không commit, không đưa vào ZIP bàn giao và không gửi qua chat/email.

## 8. Kiểm thử

Các lệnh chính:

```powershell
npm run test -- --plan
npm run test -- --static
npm run test
npm run test:khaothi
npm run test:thi
npm run test:frontend
npm run test:backend
npm run test:database
```

Có thể chạy riêng phạm vi frontend/backend/database cho từng ứng dụng bằng hậu tố `:khaothi` hoặc `:thi`, ví dụ:

```powershell
npm run test:frontend:khaothi
npm run test:backend:thi
npm run test:database:khaothi
```

| Phạm vi | Cả hai ứng dụng | Khảo thí | Thi LAN |
|---|---|---|---|
| FE + BE + DB | `npm run test` | `npm run test:khaothi` | `npm run test:thi` |
| Frontend | `npm run test:frontend` | `npm run test:frontend:khaothi` | `npm run test:frontend:thi` |
| Backend | `npm run test:backend` | `npm run test:backend:khaothi` | `npm run test:backend:thi` |
| Database | `npm run test:database` | `npm run test:database:khaothi` | `npm run test:database:thi` |

- `--plan` chỉ hiển thị kế hoạch, không thực thi test.
- `--static` chỉ chạy các suite được đánh dấu không cần DB/browser thực; không phải kết quả full PASS.
- Full test có thể cần Node.js 24.15.x, cài dependencies theo lockfile, Prisma Client đã generate, database local đang chạy và Chromium.
- Khi test database hoặc integration, xác nhận script dùng database cô lập và không trỏ nhầm vào database có dữ liệu cần giữ.

## 9. Seed và dữ liệu mẫu

Các lệnh seed là thao tác chủ động, chỉ dùng trên database demo hoặc môi trường đã xác nhận an toàn.

- Chạy preview/verify và kiểm tra dữ liệu trước khi apply.
- Không seed/reset/clean trên database đang được sử dụng.
- PIN và output nhạy cảm được lưu dưới `outputs/`; không commit và không đưa vào ZIP bàn giao.

## 10. Đóng gói source standalone

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\package-delivery.ps1 -Output exam-platform-delivery.zip
```

ZIP bàn giao vẫn có thư mục archive `exam-platform/` để tương thích cấu trúc standalone. Đây là cấu trúc bên trong gói bàn giao, không phải vị trí source trong working tree hiện tại.

Script đóng gói loại trừ `.env`, credentials, data, outputs, generated clients và cache theo quy tắc của script. Không gửi `.env`, PIN, credentials hoặc dữ liệu thi thật.

## 11. Lưu ý bảo mật và vận hành

- Không commit hoặc chia sẻ `.env`, credentials, PIN hoặc dữ liệu thi thật.
- Không đổi `EXAM_TRANSFER_KEY` khi các gói thi/PIN vault cũ vẫn còn hiệu lực.
- Không đổi Compose project name `exam-platform-postgres-candidate` hoặc xóa các volume database hiện có.
- Đường dẫn `/srv/exam-platform/` bên trong Docker image và các định danh/issuer `exam-platform` không phải đường dẫn source trên host; không thay thế hàng loạt chuỗi `exam-platform`.
- Bản phát triển/kiểm thử không tự động đồng nghĩa đã nghiệm thu thi thật hoặc production. Trước khi triển khai chính thức cần rà soát bảo mật, backup/restore, TLS, phân quyền, giám sát, tải và quy trình vận hành.

Xem thêm `FILE_SYSTEM_MAP.md` và các báo cáo audit của dự án để biết bản đồ source và các giới hạn/blocker đã được ghi nhận.
