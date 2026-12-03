# Báo cáo rà soát Exam Platform — 02/12/2026

Baseline: `exam-system-source-clean-20261202-170159.zip`, chỉ có `exam-platform/`, không có source Prototype, launcher/CI cấp monorepo, dữ liệu/volume Docker, hoặc node_modules. Các kết luận dưới đây dựa trên source và chạy test cục bộ, không phải nghiệm thu vận hành thật.

## 1. Đối chiếu công nghệ

| Yêu cầu | Source thực tế | Kết luận |
|---|---|---|
| PostgreSQL 16, Prisma Migration | Compose 2 DB độc lập, Prisma 7.10.1, 3 migrations cũ mỗi DB | Đúng công nghệ; thêm migrations revision/index/answer |
| NestJS + REST + Swagger | NestJS 12.6.3, controllers động, dispatch service TypeScript, logic handler MJS | Có runtime NestJS, chưa chuyển hẳn sang domain services/DTO/guards chuẩn |
| Socket.IO | Server xác thực admin, thông báo exam:changed, REST/polling cho trạng thái sinh viên | Có nhưng chưa phủ toàn bộ realtime; cần load test |
| JWT + refresh + Argon2id | HS256 JWT, refresh token hash trong AuthSession, rotation conditional, Argon2id 0.45.2 cho mật khẩu/PIN mới | Có; giữ verifier scrypt cũ cho tài khoản/PIN đã phát hành, raw admin secret cho CLI |
| Next.js, React, TypeScript, Tailwind | UI HTML/CSS/JS; một phần backend TypeScript | Chưa đạt frontend ban đầu; không tự rewrite UI trong đợt sửa DB |
| Lưu file nội bộ trường | EvidenceFile lưu base64 trong PostgreSQL; file trao đổi mã hóa AES-256-GCM | Không có file store nghiệp vụ đang hoạt động; nếu tiêu chuẩn yêu cầu storage service riêng thì chưa hoàn thành |
| Jest/Supertest/Playwright/k6 | Script và test có sẵn | Chưa chạy thật trong môi trường audit này |
| Docker Compose | Hai PostgreSQL + hai app tùy profile apps; k6 tùy profile load | Có; chưa build image hoặc khởi động Docker thực tế |

## 2. Legacy cleanup

Đã loại khỏi cây source sạch hai server SQLite, hai db-store, Prisma schema/config SQLite, script seed admin kiểu cũ, simulator SQLite, công cụ reset SQLite, import SQLite một lần, prompt cutover cũ, và các test phụ thuộc runtime đã bỏ. `scripts/retire-legacy.ps1` liệt kê chính xác path, preview mặc định; `-Apply` di chuyển ra thư mục ngoài repo. File test scenario được chuyển thành fixture mock PG, giữ test thực trong `postgres/integration`. Các test cũ chưa được chuyển hoàn toàn sang PostgreSQL; lưu archive/Git để tiếp tục port, không xem việc bỏ test cũ là tăng coverage. Giữ module dùng chung, biểu mẫu, seed qua API, `scripts/legacy-fixtures` (fixture được seed), `.env`, data/outputs/volumes, Prisma migration history, package lock. Chỉ giữ scrypt verifier và hàm hash test/legacy cần cho đọc dữ liệu hiện hữu; JWT cũ 2 phần đã loại. Không cần cài Next hoặc khởi động Prototype.

Hai file `.env.ports-backup` trong ZIP đầu vào có trường secret được thiết lập (không in giá trị). Bỏ khỏi ZIP sạch, bổ sung ignore và script đóng gói. Coi các secret trong backup là đã có thể bị lộ; đổi OFFICE_ADMIN_TOKEN và ROOM_ADMIN_TOKEN khi không có ca thi, thu hồi phiên cũ. EXAM_TRANSFER_KEY còn dùng để giải mã gói và PIN vault; không đổi mù quáng, phải chuẩn bị kế hoạch re-encrypt/giữ khóa cũ để đối soát và chuyển tất cả máy đồng bộ. File backup archive có thể chứa secret; không chia sẻ.

## 3. Database, cấu trúc và hiệu năng

### Trước sửa
- PostgreSQL schema: 17 model office, 10 model LAN (gồm AuthSession và EvidenceFile). Nhiều trường `data String` chứa JSON serialization; đây là dữ liệu trong DB, không phải file JSON. Thời gian nhiều bảng vẫn String.
- `postgres/tables.mjs` đọc toàn bộ bảng `findMany()` khi refresh, rồi đọc toàn bộ lần nữa để kiểm tra baseline trước mỗi save và đọc lại lần nữa sau save. `ExamDispatchService` tuần tự hóa request để giữ nguyên logic shared state. Không có index trên nhiều FK / cột tra cứu.
- LAN đọc cả `CanceledPackage` chứa snapshot lịch sử dù xử lý một bài đang thi. `StudentAttempt.data` chứa map đáp án; chỉnh một đáp án ghi lại blob chi tiết. `RoomSession.data`, `ResultImport.data`, `CanceledPackage.data`, `AppMeta.value`, `EvidenceFile.base64` có thể lớn; `Question` lặp các scalar và payload. Không đủ dữ liệu thật để kết luận số dòng/dung lượng cụ thể. Chưa có query plan/load measurement.

### Sau sửa
- Hai migration `20261202000000_store_revision_indexes` tạo revision singleton và trigger statement-level cho các bảng nghiệp vụ. Cache dùng revision trong transaction Serializable; cập nhật ngoài runtime (ví dụ Studio) làm tăng revision; stale write trả conflict thay vì ghi đè. Runtime không đọc lại rows khi revision không đổi; save chỉ cập nhật diff và không fetch toàn DB sau save. Vẫn deserialize/encode state trong RAM, nên không phải repository per-domain hoàn chỉnh.
- LAN runtime bỏ `CanceledPackage` khỏi hot read; close/cancel append snapshot trong cùng transaction với việc xóa ca hiện hành. Không xóa lịch sử cũ, maintenance vẫn có thể đọc để backup/cascade.
- LAN migration `20261202010000_normalize_attempt_answers` tạo `AttemptAnswer` với FK tới StudentAttempt, unique attempt/question, choice INT 0..3 và backfill từ data cũ. Bảo toàn thứ tự hoán vị và answer index gốc; không cần seed. Sau backfill xóa riêng trường answers đã chuyển khỏi payload. Snapshot export cũ được kiểm checksum trước chuyển đổi khi restore. Không đổi giao thức import/export hoặc frontend.
- Thêm 12 index office, 7 index LAN cho FK, code, status, tra cứu kết quả/lịch sử. Index không tự làm tăng tốc các lệnh findMany toàn bảng; là bước chuẩn bị cho query theo miền nghiệp vụ. Chưa đo hiệu quả index thực.
- `npm run db:inspect`: phiên bản/database, thống kê số dòng ước tính, dead tuples, dung lượng bảng/index/TOAST, avg_width và số lần scan index. Không in nội dung cá nhân/đáp án.

### Còn lại nếu yêu cầu chuẩn hóa DB nghiêm ngặt
- CampaignSubjectSchedule, MatrixCell, QuestionChoice, PaperQuestion, RoomPackage, StudentResult, AttemptEvent, IncidentAttachment nên được chuẩn hóa tiếp; tách lịch, kết quả/snapshot lớn khỏi hot state. Cần giữ snapshot ký/đóng băng và versioning import/export. Auth account hash hiện còn nằm trong .env (cấu hình bảo mật) và secret dùng `.env`; nếu yêu cầu tài khoản nghiệp vụ hoàn toàn ở DB cần AuthAdmin riêng và quy trình di chuyển.
- Tách service NestJS, DTO/validation/guards; thay shared-state serializer bằng transaction theo miền/attempt; thêm client sequence/idempotency cho autosave. Server-side pagination câu hỏi (UI hiện lấy toàn bank), realtime sinh viên, TLS, role DB least privilege, tách khóa CLI/đăng nhập/JWT/transfer. Giới hạn một gói đang hoạt động mỗi LAN instance; cần triển khai nhiều room instance hoặc mô hình multiroom nếu muốn một server quản nhiều phòng đồng thời.
- AuditLog office cũ giới hạn 1000 event; RoomAudit / ResultImport lịch sử có thể tăng không giới hạn, cần chính sách retention/archiving có phê duyệt, không tự xóa audit. Hiện still JSON text snapshot, không đạt mô hình relational fully normalized.

## 4. Bảo mật

- Fix rate limit login Khảo thí: trước đó count lỗi không reset đúng sau khi hết 15 phút, dễ bị khóa lặp. Cả hai app dùng fixed-window, số key có giới hạn. Khảo thí xác thực trước refresh; LAN loại token không hợp lệ trước read nặng (auth endpoints giữ hành vi). Mô phỏng LAN chặn URL DB không phải local demo/isolated test.
- Giữ kiểm tra JWT, refresh hash và rotation, Argon2id, AES-GCM, request size limits, explicit asset allowlist/CSP đã có. Secret CLI vẫn có quyền admin qua bearer; LAN ADMIN PIN là secret trong env. Không xem đây là production-grade security. HTTP LAN mặc định chưa mã hóa transport; TLS chỉ tùy chọn Thi LAN. PostgreSQL POSTGRES_USER do image init là superuser; cần role ứng dụng quyền tối thiểu trước production. Swagger đang public trong dev. Login limiter local memory không chống distributed abuse. Còn cần kiểm tra static dependencies/CVE trên máy thật: `npm --prefix postgres audit --omit=dev`, `npm --prefix postgres audit` và audit root nếu cần. Không dùng `audit fix --force` tùy tiện. Production mode vẫn bị chặn bởi source.

## 5. Docker và deployment

Compose canonical `exam-platform/postgres/compose.yaml` project name `exam-platform-postgres-candidate` phải giữ để dùng volume hiện có. `office-db` postgres:16, 127.0.0.1:5545 ->5432, `office_db`; `lan-db` postgres:16, 127.0.0.1:5546 ->5432, `lan_db`. Chạy Node trên host: chỉ 2 container DB. Full Docker: thêm `office-app` 3000 loopback và `lan-app` 3001 bind theo THI_BIND_IP; k6 run --rm chỉ khi load test. Studio là process host, không phải container bắt buộc; không cần pgAdmin hoặc Redis, không cần Prototype. GreenPlus Supabase độc lập, không xóa. Log docker ps chỉ thấy GreenPlus; docker ps không chứng minh container/volume exam/prototype đã bị xóa. Xem `docker ps -a`, `docker volume ls`, lọc Compose label chính xác trước khi hủy container cũ. Không dùng down -v hoặc prune volumes.

## 6. Kiểm thử và nghiệm thu

Chạy thực tế tại sandbox với Node 22.16.0 (khác Node 24.15+ mục tiêu), `node --test --test-reporter=tap tests/*.test.mjs postgres/tests/*.test.mjs`: 54 tests, 52 pass, 0 fail, 2 skip (source Prototype và launcher gốc không có). Gồm mock adapter workflow, revision mock, no archive hot-read, archive rollback, normalized answer codec, throttle, pure UI/format tests. Không có Docker/PG/Node24/dependency install trong sandbox: chưa xác nhận Prisma validate/typecheck/Jest/actual PostgreSQL migration, Playwright, k6, Docker build, npm audit, CI. Added real backfill check on isolated DB inside `run-real-tests.mjs`, real answer SQL assertion in integration flow; cần chạy bằng `npm run check`. Migrations mới phải deploy và generate trước start app. Không reset/seed database thật. Sao lưu PG cả hai trước khi migrate; nếu lỗi migration giữ nguyên volume và log, không sửa migration đã apply. Chạy seed chỉ khi DB mới rỗng và xác nhận không cần dữ liệu cũ.
