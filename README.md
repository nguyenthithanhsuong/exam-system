# Exam System — Khảo thí + Thi LAN

Hệ thống gồm ứng dụng Khảo thí và ứng dụng Thi LAN, sử dụng PostgreSQL, Prisma và frontend Next.js.

> **Phạm vi:** Tài liệu này phục vụ phát triển và kiểm thử trên Windows. Việc cài đặt hoặc chạy thành công không đồng nghĩa hệ thống đã được nghiệm thu cho kỳ thi thật hoặc môi trường production.

## 1. Cấu trúc repository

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
npm run build:all
npx --no-install playwright-core install chromium
```

Ý nghĩa:

- `npm ci`: cài dependencies theo root lockfile.
- `setup:system`: tạo `khao-thi/.env` và `thi/.env` nếu chưa tồn tại; không ghi đè cấu hình/secret hiện có.
- `setup:postgres`: chuẩn bị dependencies PostgreSQL, tạo `postgres/.env` nếu cần, khởi động hai database, generate Prisma Client và deploy migrations đang chờ.
- `npm --prefix frontend ci`: cài dependencies frontend.
- `npm run build:all`: build frontend Next.js, tạo `frontend/out/` để hai ứng dụng phục vụ giao diện khi chạy bằng `npm run all`. Đây là bước bắt buộc trên máy mới và cần chạy lại sau khi thay đổi mã nguồn frontend.
- Lệnh Playwright cài Chromium phục vụ browser tests; chỉ cần thiết khi chạy các suite sử dụng browser.

Cấu hình/secret nằm trong ba file môi trường riêng; **không tạo `.env` ở repository root**:

```text
khao-thi/.env    # host/port Khảo thí, OFFICE_ADMIN_TOKEN, EXAM_TRANSFER_KEY
thi/.env         # host/port Thi LAN, LAN_ROOM_CODES, ROOM_ADMIN_TOKEN, EXAM_TRANSFER_KEY
postgres/.env    # mật khẩu PostgreSQL và các DATABASE_URL
```

### Tạo `.env` tự động

Chạy tại repository root:

```powershell
npm run setup:system
npm --prefix postgres run setup:env
```

Hai lệnh trên chỉ tạo file còn thiếu và **không ghi đè** file `.env` đã tồn tại:

- `setup:system` tạo `khao-thi/.env` và `thi/.env`. Script sinh `OFFICE_ADMIN_TOKEN` và `ROOM_ADMIN_TOKEN` ngẫu nhiên, đồng thời tạo một `EXAM_TRANSFER_KEY` dùng chung cho cả hai ứng dụng.
- `postgres run setup:env` tạo `postgres/.env`, gồm mật khẩu PostgreSQL riêng cho Khảo thí và Thi LAN cùng các URL kết nối tương ứng. Secret được sinh ngẫu nhiên; script không in giá trị secret ra terminal.

Trong quy trình cài đặt đầy đủ ở trên, `npm run setup:postgres` đã tự gọi bước `postgres/setup-env.mjs`. Vì vậy **không cần chạy thêm** `npm --prefix postgres run setup:env` nếu bạn đã chạy `npm run setup:postgres`.

Nếu cần tham khảo cấu trúc, các file `.env.example` tương ứng là:

```text
khao-thi/.env.example
thi/.env.example
postgres/.env.example
```

Các giá trị `REPLACE_WITH_...` trong file mẫu chỉ là placeholder, không phải secret hợp lệ. Không copy nguyên placeholder vào `.env` để chạy hệ thống.

Cấu trúc biến chính sau khi tạo:

`khao-thi/.env`:

```dotenv
KHAO_THI_HOST=127.0.0.1
KHAO_THI_PORT=3000
OFFICE_ADMIN_TOKEN=<secret được sinh tự động>
EXAM_TRANSFER_KEY=<khóa dùng chung với thi/.env>
```

`thi/.env`:

```dotenv
THI_HOST=127.0.0.1
THI_PORT=3001
LAN_ROOM_CODES=M1,M2,M3,M4,M5
ROOM_ADMIN_TOKEN=<secret được sinh tự động>
EXAM_TRANSFER_KEY=<cùng giá trị với khao-thi/.env>
```

`postgres/.env`:

```dotenv
OFFICE_PG_PASSWORD=<mật khẩu PostgreSQL được sinh tự động>
LAN_PG_PASSWORD=<mật khẩu PostgreSQL được sinh tự động>
KHAO_THI_DATABASE_URL=postgresql://exam_office:<mật khẩu>@127.0.0.1:5545/exam_office
THI_DATABASE_URL=postgresql://exam_lan:<mật khẩu>@127.0.0.1:5546/exam_lan
OFFICE_CONTAINER_DATABASE_URL=postgresql://exam_office:<mật khẩu>@office-db:5432/exam_office
LAN_CONTAINER_DATABASE_URL=postgresql://exam_lan:<mật khẩu>@lan-db:5432/exam_lan
```

Các chuỗi trong dấu `<...>` ở trên chỉ mô tả vị trí giá trị, không phải nội dung để copy nguyên văn. Hai mật khẩu PostgreSQL được sinh riêng; các URL được script tạo tự động từ đúng mật khẩu đó.

**Lưu ý khi đã có cấu hình:** script không hợp nhất hoặc tự bổ sung các biến còn thiếu vào một file `.env` đã tồn tại. Nếu cần đổi cấu hình, backup file trước rồi chỉnh đúng biến cần thiết. `EXAM_TRANSFER_KEY` phải giống hệt nhau trong `khao-thi/.env` và `thi/.env`; nếu script phát hiện hai key hiện có khác nhau, nó dừng và không tự chọn/thay key vì có thể làm các gói thi hoặc PIN vault cũ không còn xác thực được.

Không gửi nội dung thật của `.env` qua chat, email, issue hoặc commit vào Git. Khi cần kiểm tra, chỉ chia sẻ tên biến và che toàn bộ giá trị.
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

### Giả lập kết quả thi LAN (chỉ dùng cho dữ liệu thử nghiệm)

Script `postgres/simulate-lan.mjs` tạo dữ liệu thi giả lập trực tiếp trong PostgreSQL của Thi LAN. Công cụ này phục vụ kiểm tra màn hình theo dõi, trạng thái bài thi, sự cố và kết quả; **không phải kiểm thử trình duyệt/E2E** và không mô phỏng máy sinh viên kết nối thật.

**Điều kiện trước khi chạy:**

- Chạy lệnh tại repository root.
- Đã nhập một gói thi vào Thi LAN và mở ca thi tại phòng cần kiểm tra. Phòng phải được cấu hình, đang hoạt động và đã bắt đầu.
- Ca thi chưa xuất kết quả và chưa được xác nhận bàn giao.
- `postgres/.env` phải trỏ đến PostgreSQL LAN thử nghiệm local (`127.0.0.1:5546/exam_lan`; hoặc database kiểm thử cô lập theo cấu hình script). Không chạy trên dữ liệu thi thật.
- Script từ chối `NODE_ENV=production`. Không đặt `EXAM_PG_COMPAT=YES`, vì biến này bỏ qua bước giới hạn host/database local của simulator.

**Bước 1 – Xem trước, không ghi dữ liệu:**

```powershell
npm run simulate:lan:preview -- --room=M1 --scenario=mixed
```

Thay `M1` bằng mã phòng đang có ca thi. Có thể bỏ `--room` khi chỉ có đúng một phòng đang hoạt động và đã bắt đầu. Lệnh preview in ra kỳ thi, phòng, danh sách sinh viên đủ điều kiện và tình huống dự kiến; không lưu thay đổi vào database.

**Bước 2 – Áp dụng sau khi đã kiểm tra preview:**

```powershell
npm run simulate:lan:apply -- --room=M1 --scenario=mixed --confirm=SIMULATE_LAN_RESULTS
```

Giữ nguyên `--room` và `--scenario` như lần preview. Chỉ thêm `--confirm=SIMULATE_LAN_RESULTS` khi chắc chắn đang dùng database thử nghiệm có thể thay đổi.

**Các kịch bản (`--scenario`):**

| Kịch bản | Dữ liệu được tạo |
|---|---|
| `mixed` (mặc định) | Luân phiên nhiều trạng thái: nộp đủ, đúng/sai xen kẽ, làm một phần, vắng, đình chỉ, tự nộp, bài trắng và sự cố liên quan. |
| `live` | Sinh viên đủ điều kiện đầu tiên được mô phỏng mất kết nối. Nếu ca chưa hết giờ, trạng thái vẫn `IN_PROGRESS` để kiểm tra màn hình theo dõi; nếu đã hết giờ, trạng thái chuyển `AUTO_SUBMITTED`. Các sinh viên còn lại nhận tình huống hỗn hợp. |
| `full` | Tất cả sinh viên đủ điều kiện được đánh dấu đã nộp đủ số câu; đáp án gồm cả đúng và sai. |

**Lưu ý tác động dữ liệu:**

- Preview không ghi database. Apply ghi trạng thái bài làm, hiện diện, sự cố và nhật ký kiểm toán; các sự cố được đánh dấu `[GIẢ LẬP]` và tác nhân là `SIMULATION`.
- Các bài đã ở trạng thái kết thúc (`SUBMITTED`, `AUTO_SUBMITTED`, `ABSENT`, `DISQUALIFIED`) được bỏ qua. Tuy nhiên, các sinh viên chưa có trạng thái kết thúc, kể cả đang làm bài, có thể bị thay thế dữ liệu bài làm giả lập.
- Apply xóa phiên đăng nhập sinh viên hiện có của những sinh viên được giả lập; cần đăng nhập lại nếu tiếp tục kiểm tra bằng các tài khoản đó.
- Script không gửi email và không liên hệ sinh viên qua mạng. Dù có các giới hạn bảo vệ, chỉ chạy apply trên database thử nghiệm local đã được xác nhận và sao lưu khi cần giữ dữ liệu.
- Không thể chạy với phòng chưa bắt đầu, gói thi chưa được nhập/mở, ca đã xuất kết quả/bàn giao, hoặc không xác định được phòng đang hoạt động. Khi có nhiều phòng đang thi, phải chỉ định `--room=M1` tương ứng.

Xem cú pháp đầy đủ:

```powershell
npm run simulate:lan:preview -- --help
```

## 9. Seed và dữ liệu mẫu

Các lệnh seed là thao tác chủ động, chỉ dùng trên database demo hoặc môi trường đã xác nhận an toàn.
Chạy tại repository root:
- Chạy preview/verify và kiểm tra dữ liệu trước khi apply.
- Không seed/reset/clean trên database đang được sử dụng.
- PIN và output nhạy cảm được lưu dưới `outputs/`; không commit và không đưa vào ZIP bàn giao.

## 10. Lưu ý bảo mật và vận hành

- Không commit hoặc chia sẻ `.env`, credentials, PIN hoặc dữ liệu thi thật.
- Không đổi `EXAM_TRANSFER_KEY` khi các gói thi/PIN vault cũ vẫn còn hiệu lực.
- Không đổi Compose project name `exam-platform-postgres-candidate` hoặc xóa các volume database hiện có.
- Đường dẫn `/srv/exam-platform/` bên trong Docker image và các định danh/issuer `exam-platform` không phải đường dẫn source trên host; không thay thế hàng loạt chuỗi `exam-platform`.
- Bản phát triển/kiểm thử không tự động đồng nghĩa đã nghiệm thu thi thật hoặc production. Trước khi triển khai chính thức cần rà soát bảo mật, backup/restore, TLS, phân quyền, giám sát, tải và quy trình vận hành.

Xem thêm `FILE_SYSTEM_MAP.md` và các báo cáo audit của dự án để biết bản đồ source và các giới hạn/blocker đã được ghi nhận.
