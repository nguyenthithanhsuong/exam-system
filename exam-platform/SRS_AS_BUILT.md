# SRS AS-BUILT — HỆ THỐNG QUẢN LÝ KHẢO THÍ VÀ THI LAN UHS

**Mã tài liệu:** EXAM-SRS-07  
**Ngày:** 10/12/2026  
**Baseline:** PERF-ROLE-07 (tích hợp SCRIPT-MATRIX-03, HOTFIX-CAMPAIGN-ZIP-04, HANDOFF-KEY-05, ADMIN-KEY-UI-06)  
**Trạng thái:** đặc tả hiện trạng source và tiêu chí nghiệm thu; chưa phải biên bản nghiệm thu production.  
**Tài liệu đi kèm:** `SOURCE_TRACEABILITY.md`, `FILE_SYSTEM_MAP.md`, `TRANSFER_PERFORMANCE_07.md`.

## 0. Hướng dẫn sử dụng tài liệu

Tài liệu này mô tả **những gì source bàn giao thực sự có**, gồm giao diện chính, API, persistence, kiểm thử, công cụ triển khai và những phần còn tồn tại ở mức legacy/ứng viên. Các yêu cầu FR được đánh mã KT, LAN, SYS để theo dõi trong backlog, test case và commit. Mỗi yêu cầu ghi actor, màn hình, điều kiện, luồng xử lý, quy tắc/ngoại lệ, tiêu chí kiểm tra và file/điểm neo. Không lấy số lượng route làm số lượng chức năng hoàn thành. Các line number áp dụng đúng bản source đóng gói này; dùng tên hàm để đối chiếu khi source thay đổi.

Căn cứ: source `Exam_System_Handoff_Key_Full.zip` + `Exam_System_Admin_Key_UI_Changes_Only.zip`, các thay đổi hiệu năng và phân quyền UI tiếp theo. Đã rà cấu trúc, package manifests, hai runtime, module import/export, UI chính, role policy, schema/migrations, route registry, test catalog và CI. Phụ lục được trích tự động toàn bộ cây file, khai báo hàm, form/section, schema, scripts, test title và API. Đây là rà soát code và các bộ test có thể thực thi, không phải chứng minh mọi dòng code không có lỗi. Không có access vào DB/máy Windows đang chạy của người dùng, không có ảnh màn hình mới đính kèm trong yêu cầu cuối.

### 0.1. Quy ước trạng thái

| Trạng thái | Diễn giải |
|---|---|
| Có code | Đọc được implementation trong source; chưa tự động suy ra đã pass UAT. |
| HTTP mock pass | Luồng HTTP runtime chạy với Prisma giả lập; không chứng minh transaction/DB thật. |
| Static pass | Kiểm tra tĩnh hoặc unit trong môi trường Node hiện tại. |
| Một phần/legacy | Có module hoặc handler nhưng chưa đồng bộ/không cấp quyền/không phải UI chính. |
| Chưa chứng nhận | Cần xác minh bằng Node 24, PostgreSQL 16, Docker, browser hoặc CI thật. |

## 1. Mục tiêu và phạm vi sản phẩm

1. Khảo thí quản lý danh mục môn/CĐR, ngân hàng MCQ, ma trận, kỳ thi nhiều môn, đề thi, roster, phân phòng, PIN, xuất key/gói, nhận và đối soát kết quả, công bố báo cáo và lưu trữ.
2. Thi LAN tổ chức thi độc lập, không đòi hỏi kết nối trực tiếp sang Khảo thí trong lúc thi. Admin quản trị kỹ thuật; Chủ tịch chịu trách nhiệm kỳ thi; Giám thị theo phòng/ca; Sinh viên làm bài của mình.
3. Trao đổi dữ liệu qua file xác thực/mã hóa. Không chia sẻ trực tiếp DB giữa hai ứng dụng. Một phòng vật lý có thể tổ chức nhiều ca qua các ngày; một slot LAN chỉ nhận một ca đang hoạt động. 5 slot cấu hình toàn server; danh sách chờ có thể chứa hơn 5 ca.
4. Ưu tiên bảo toàn đề, PIN, kết quả, lịch sử, minh chứng và phạm vi role trong mọi thay đổi. Không phải hệ thống thi production đã được chứng nhận, không có deploy tự động lên môi trường thi thật, không có SSO/sinh viên tự đăng ký, không hỗ trợ câu hỏi tự luận ở engine chính.

### 1.1. Thuật ngữ

| Thuật ngữ | Ý nghĩa trong source |
|---|---|
| Campaign/kỳ thi | Nhóm nhiều môn; có roster chung, subjectExams, phòng và lịch. |
| Subject/CĐR | Môn học và chuẩn đầu ra/chương; trục ma trận cùng độ khó. |
| ExamPaper | Đề một môn; DRAFT hoặc LOCKED; giỏ ID câu hỏi, matrix. |
| Room record/ca | Bản ghi phòng gắn môn/ca của Khảo thí; roomId ổn định. |
| physicalCode | Phòng máy vật lý; dùng để kiểm tra trùng lịch và khóa bàn giao. |
| LAN slot | M1–M5 mặc định (có thể cấu hình 5 mã); room.code sau khi gán. |
| Bundle | Snapshot gói đề, roster và hash PIN được phát hành; bundleId duy nhất. |
| Campaign key | Encrypted manifest các ca dự kiến của kỳ thi; .key, không phải EXAM_TRANSFER_KEY. |
| Pending package | Gói đã nhập hợp lệ, chưa gán slot. |
| Chốt nội bộ | Khóa kết quả một ca và lưu snapshot; chưa bàn giao ra ngoài. |
| Receipt | Biên nhận có checksum và identity của kết quả đã nhập. |
| AppMeta | Bảng key/value; đang lưu JSON lớn `lan-multi-room-v1`, draft và metadata. |

### 1.2. Actor và trách nhiệm

| Actor | Phạm vi | Không được phép |
|---|---|---|
| Cán bộ Khảo thí | Toàn bộ workspace Khảo thí theo tài khoản quản trị | Điều hành Thi LAN trực tiếp |
| Admin Thi LAN | Đăng ký key/cấp Chủ tịch, tổng quan kỹ thuật, nhận thông báo thiết bị | Nhập gói đề, xem roster/đáp án, xử lý sự cố SV, mở/đóng ca, xuất kết quả |
| Chủ tịch | Kỳ thi gắn campaignId, các ca/slot của kỳ đó, nhập và quản lý gói, quyết định nghiệp vụ | Truy cập campaign khác, quản trị secret/hạ tầng Admin |
| Giám thị | Bundle/phòng được phân; giám sát, báo cáo, chuyển thông báo thiết bị | Đăng ký key, nhập gói, xuất kết quả, quyết định gia hạn/thu hồi/đình chỉ theo policy hiện tại |
| Sinh viên | Bài thi, phiên và sự cố của chính mình | Xem đáp án đúng/danh sách khác, gọi API staff/Admin |
| Kỹ thuật triển khai | Docker, setup, backup, migration, test, CI | Dùng script test/reset vào DB thi thật |

### 1.3. Luồng nghiệp vụ toàn hệ thống

```mermaid
flowchart TD
  A[Khảo thí: môn/CĐR, ngân hàng, ma trận] --> B[Kỳ thi nhiều môn, roster, lịch, phân phòng]
  B --> C[Khảo thí: cấp key kỳ thi]
  C --> D[Admin: đăng ký key và cấp Chủ tịch]
  B --> E[Soạn/khóa đề từng môn, xuất PIN và gói ZIP]
  D --> F[Chủ tịch: nhập gói đúng key]
  E --> F
  F --> G[Danh sách chờ, gán slot và cấp giám thị]
  G --> H[Chủ tịch mở ca, SV làm bài]
  H --> I[Giám thị/Chủ tịch giám sát, xử lý sự cố]
  I --> J[Chốt nội bộ và đóng ca]
  J --> K{Tất cả ca dự kiến của phòng vật lý đã xong?}
  K -->|Chưa| G
  K -->|Rồi| L[Chủ tịch xuất kết quả .exam]
  L --> M[Khảo thí preview và nhập]
  M --> N[Biên nhận đúng checksum]
  N --> O[Chủ tịch xác nhận biên nhận]
  M --> P[Điểm, báo cáo, lưu trữ kỳ thi]
```

Trạng thái phòng và trạng thái bàn giao là hai trục khác nhau. Chốt nội bộ giải phóng slot, kể cả chưa nhận biên nhận. Điều kiện xuất kết quả dựa trên manifest của tất cả key đăng ký chung physicalCode; source chưa có đối tượng đợt bàn giao để giới hạn theo khoảng thời gian. Không tự động bỏ qua một ca chưa nhập, cũng không cho nhập nhiều campaign trong cùng ZIP của một Chủ tịch.

## 2. Kiến trúc và Tech Stack triển khai thật trong source

### 2.1. Kiến trúc logic

```mermaid
flowchart LR
  O[Browser Khảo thí] --> OA[NestJS REST + runtime Khảo thí]
  OA --> OD[(PostgreSQL exam_office)]
  L[Browser 4 role Thi LAN] --> LA[NestJS REST + runtime LAN]
  LA --> LD[(PostgreSQL exam_lan)]
  OA -. File key, JSON/XLSX/ZIP .-> LA
  LA -. .exam .-> OA
  OA -. receipt .-> LA
  L <-. Socket.IO invalidation .-> LA
```

Không có HTTP service-to-service để vận hành kỳ thi. FE chính là HTML/CSS/JS cùng origin, dùng fetch; Next.js static export là lớp ứng viên. Tầng NestJS hiện là lớp routing/dispatch/Swagger, không phải clean architecture đầy đủ: nghiệp vụ tập trung trong `khao-thi/postgres-runtime.mjs` và `thi/postgres-runtime.mjs`. Dispatch serialize request để tránh xung đột mutable state; giới hạn hàng đợi 128, có maintenance. ORM và codec chuyển dữ liệu logic qua bảng/snapshot. `postgres/tables.mjs` có revision/CAS và transaction serializable; không đồng nghĩa toàn bộ nghiệp vụ đã sử dụng mô hình quan hệ tối ưu.

### 2.2. Tech stack (phiên bản lấy từ manifest, không phải thông tin release mới nhất)


| Thành phần | Phiên bản | File | Hiện trạng |
|---|---|---|---|
| Node.js | >=24.15.0 <25 | Root/package manifests; Dockerfile node:24.15.0-bookworm-slim | Runtime bắt buộc; sandbox hiện Node 22.16.0 chỉ test tĩnh |
| HTML/CSS/JavaScript | ES module | khao-thi/public; thi/public; ui | UI chính hiện hành |
| Next.js / React / React DOM | 16.4.6 / 19.3.1 / 19.3.1 | frontend/package.json; frontend/next.config.ts | Ứng viên static export /next, không thay UI chính |
| TypeScript / Tailwind | 5.9.3 / 4.3.5 | frontend; postgres/dispatch-service.ts | TS boundary và frontend ứng viên |
| NestJS / Swagger | 12.6.3 / 12.0.2 | postgres/package.json; start.mjs; api-contracts.mjs | REST wrapper và API docs; bảo vệ docs cần kiểm tra |
| PostgreSQL | 16 | postgres/compose.yaml | 2 DB độc lập, host ports 5545/5546 |
| Prisma Client / CLI / adapter-pg | 7.10.1 | postgres/package.json; client.mjs | Generate, migrate, ORM/transactions |
| pg | 8.23.1 | postgres/package.json | PostgreSQL driver |
| Socket.IO | ^4.8.1 server, 4.8.4 FE candidate | postgres/package.json; frontend/package.json | Invalidation, không thay REST authoritative |
| argon2 | 0.45.2 | postgres/passwords.mjs | Argon2id memoryCost=19456, timeCost=2, parallelism=1; giữ scrypt legacy |
| Node crypto / zlib | Built-in | secure.mjs; shared/exam-file.mjs; shared/office-xlsx.mjs | AES-256-GCM, SHA-256, JWT signing, CRC32 native, deflate/inflate |
| Node Test / Jest / Supertest | built-in / 30.5.2 / 7.3.1 | tests; postgres/tests; postgres/integration | Unit/static/HTTP integration |
| Playwright Core / k6 | 1.57.0 / grafana/k6:0.58.0 | postgres/integration; postgres/load; compose | E2E/load test, chưa chạy thật lần này |
| Docker Compose / GitHub Actions | Compose v2 include/profiles; Ubuntu 24.04 + Windows | postgres/compose.yaml; .github/workflows/exam-platform-ci.yml | Build, migration, tests, audit, delivery; không auto deploy thi thật |


### 2.3. Thành phần và bố trí thư mục

- Repository root: `.github/workflows/exam-platform-ci.yml`, `scripts/dev-tabs.mjs`, `scripts/dev.mjs`, `scripts/sync-ports.mjs`, `tests/repository-contract.test.mjs`, root `package.json`, README. Không còn thư mục Prototype.
- `exam-platform/khao-thi/`: runtime Khảo thí, auth, secure, model campaign, export, PIN, Word/Excel, score/receipt/report; `public/` chứa HTML/JS/CSS.
- `exam-platform/thi/`: runtime LAN, role policy, secure, student exam domain; `public/` chứa toàn bộ UI 4 role.
- `exam-platform/postgres/`: Nest API entry, route/contract, Prisma schemas và migrations theo app, store/codec, transaction helpers, auth, evidence, Docker, tests/integration/load.
- `exam-platform/shared/`: file formats, ZIP, XLSX, key manifest, media, attempt detail, rate limit, static UI policy.
- `exam-platform/ui/`: design system, components, route contract, question tree/policy, icon/font/assets.
- `exam-platform/frontend/`: Next.js candidate app router (office, student, lan redirect), lib/api, shared components, TS/Tailwind.
- `exam-platform/scripts/`: setup, seed, fixtures, delivery, transfer, benchmark và test matrix. `examples/`: mẫu và data giả lập.

### 2.4. Docker và các môi trường

| Service | Image/build | Port host | Network / dữ liệu | Khi chạy |
|---|---|---|---|---|
| office-db | postgres:16 | 127.0.0.1:5545 | office_net / office_db volume, exam_office | db:up |
| lan-db | postgres:16 | 127.0.0.1:5546 | lan_net / lan_db volume, exam_lan | db:up |
| office-app | postgres/Dockerfile, Node 24 | 127.0.0.1:3000 | office_net; OFFICE_CONTAINER_DATABASE_URL | profile apps |
| lan-app | cùng Dockerfile | THI_BIND_IP:3001 (default localhost) | lan_net; LAN_CONTAINER_DATABASE_URL | profile apps |
| k6 | grafana/k6:0.58.0 | Không publish | lan_net; mount load read-only | profile load |

Hai DB có healthcheck, app phụ thuộc DB healthy; entrypoint wait DB → migrate deploy → launch. Dockerfile COPY source vào image, không bind mount source runtime: **apply ZIP khi chạy Docker apps phải rebuild app image**. Local dev dùng Node trên host, DB Docker có thể vẫn giữ nguyên. Prisma Studio host 5555/5556, browser không tự mở. Source hiện có production guard; chưa coi Docker image là production release.

### 2.5. Ràng buộc cấu hình

`KHAO_THI_DATABASE_URL`, `THI_DATABASE_URL` dành cho từng runtime; `EXAM_TRANSFER_KEY` giống nhau giữa hai app (tối thiểu 32 ký tự); `OFFICE_ADMIN_TOKEN`, `ROOM_ADMIN_TOKEN` và cấu hình username/password hash là dữ liệu nhạy cảm. `LAN_ROOM_CODES` đúng 5 mã hợp lệ riêng biệt. Không đưa secret thật vào tài liệu, ZIP hoặc log. `THI_TLS_CERT`/`THI_TLS_KEY` phải có đồng thời khi dùng TLS; TLS chưa bắt buộc. Không đổi các key đang dùng khi còn gói thi hoặc PIN vault cũ.

## 3. Đặc tả yêu cầu chức năng (FR/UC)

Mỗi mục dưới đây là một nhóm chức năng có thể phân rã thành nhiều test case. Đọc phần “Ngoại lệ/tiêu chí” để thiết kế test dương, âm, truy cập chéo, mất kết nối hoặc dữ liệu sai. File trong mục truy vết tính từ `exam-platform/`, ngoại trừ đường dẫn có `../` (repository root).


### 3.1. Khảo thí (33 nhóm)

#### FR-KT-01 — Đăng nhập, làm mới và đăng xuất

**Actor:** Cán bộ Khảo thí.  
**Màn hình/entry:** `Đăng nhập; thanh đầu trang`.  
**Tiền điều kiện:** Tài khoản quản trị được cấu hình; kết nối DB sẵn sàng.

**Luồng chính và hậu điều kiện:** Gửi username/password; đối chiếu hash, cấp access/refresh token, lưu AuthSession; FE khôi phục phiên, refresh khi gần hết hạn và revoke khi thoát.

**Ngoại lệ/tiêu chí nghiệm thu:** Sai thông tin bị từ chối; giới hạn thử sai; API nghiệp vụ yêu cầu xác thực. Không có cơ chế self-register hoặc SSO hoàn chỉnh trong luồng này.

**Truy vết source:** `khao-thi/postgres-runtime.mjs:1536` (`handle`); `khao-thi/public/app.js:171` (`officeAccess`); `postgres/passwords.mjs`; `postgres/persistent-auth.mjs`; `postgres/auth-session.mjs`.

**Hiện trạng:** Có code; test auth, chưa chứng nhận DB thật.



#### FR-KT-02 — Dashboard và tiến độ kỳ thi

**Actor:** Cán bộ Khảo thí.  
**Màn hình/entry:** `dashboard`.  
**Tiền điều kiện:** Đã đăng nhập.

**Luồng chính và hậu điều kiện:** Đọc state/summary; hiển thị số môn, câu hỏi, phân bố độ khó, trạng thái đề, lịch môn, tiến độ kết quả; hỗ trợ lọc/đi đến phân hệ.

**Ngoại lệ/tiêu chí nghiệm thu:** Không truy cập trực tiếp DB từ browser; thông tin thời gian dựa trên lịch lưu trong source.

**Truy vết source:** `khao-thi/public/app.js:524` (`render`); `khao-thi/public/app.js` (`drawDashboardExtras`); `khao-thi/postgres-runtime.mjs:1536` (`handle`).

**Hiện trạng:** Có code.



#### FR-KT-03 — Quản lý môn học và chuẩn đầu ra

**Actor:** Cán bộ Khảo thí.  
**Màn hình/entry:** `subjects`.  
**Tiền điều kiện:** Tạo môn mới hoặc sửa môn hiện có.

**Luồng chính và hậu điều kiện:** Mã môn, tên, danh sách CĐR/chương; chuẩn hóa mã; lưu môn, hiển thị chi tiết và số câu theo CĐR. Có lưu trữ môn thay vì xóa dữ liệu lịch sử khi có liên kết.

**Ngoại lệ/tiêu chí nghiệm thu:** Cần 1–100 CĐR, không trùng mã; CĐR đã được tham chiếu không được tùy ý bỏ; môn archived không dùng cho câu mới.

**Truy vết source:** `khao-thi/postgres-runtime.mjs:876` (`normalizeOutcomes`); `khao-thi/postgres-runtime.mjs:887` (`outcomeIsReferenced`); `khao-thi/public/app.js:5012` (`showSubjectDetail`); `postgres/khao-thi/schema.prisma`.

**Hiện trạng:** Có code.



#### FR-KT-04 — Nhập/xuất danh mục môn và CĐR

**Actor:** Cán bộ Khảo thí.  
**Màn hình/entry:** `subjects`.  
**Tiền điều kiện:** File XLSX theo mẫu; môn/CĐR hợp lệ.

**Luồng chính và hậu điều kiện:** Tải mẫu, nhập file, preview thay đổi, xác nhận apply; tạo/cập nhật danh mục; xuất Excel danh mục.

**Ngoại lệ/tiêu chí nghiệm thu:** Lỗi cột/dòng, mã trùng hoặc mất CĐR tham chiếu phải được báo; preview không đồng nghĩa apply.

**Truy vết source:** `khao-thi/subject-xlsx.mjs:164` (`planSubjectsImport`); `shared/office-xlsx.mjs:190` (`readOfficeWorkbook`); `khao-thi/postgres-runtime.mjs:1536` (`handle`); `khao-thi/public/app.js:5012` (`showSubjectDetail`).

**Hiện trạng:** Có code.



#### FR-KT-05 — Tạo và chỉnh sửa câu hỏi trắc nghiệm

**Actor:** Cán bộ Khảo thí.  
**Màn hình/entry:** `questions`.  
**Tiền điều kiện:** Môn hoạt động, CĐR có thật.

**Luồng chính và hậu điều kiện:** Chọn môn/CĐR/độ khó 1–6; nhập stem, 4 lựa chọn, 1 đáp án đúng; lưu và cập nhật version.

**Ngoại lệ/tiêu chí nghiệm thu:** Chỉ MCQ_SINGLE, stem tối đa 1600 ký tự, lựa chọn tối đa 500, 4 lựa chọn không rỗng, đúng 1 chỉ số 0–3; phát hiện trùng nội dung/phương án; câu đã tham chiếu được bảo vệ.

**Truy vết source:** `khao-thi/postgres-runtime.mjs:723` (`normalizeQuestion`); `khao-thi/postgres-runtime.mjs:711` (`assertUniqueQuestion`); `khao-thi/public/app.js:2397` (`syncQuestionEditor`); `ui/question-policy.js`.

**Hiện trạng:** Có code.



#### FR-KT-06 — Đính kèm tài liệu câu hỏi

**Actor:** Cán bộ Khảo thí.  
**Màn hình/entry:** `questions`.  
**Tiền điều kiện:** Có câu hỏi hợp lệ, file media được phép.

**Luồng chính và hậu điều kiện:** Chuẩn hóa tên, MIME, base64; gắn ảnh/PDF vào câu; hiển thị media ở bài thi.

**Ngoại lệ/tiêu chí nghiệm thu:** Tối đa 5 file/câu, 3 MiB/file, 5 MiB tổng; PNG/JPEG/GIF/WebP/PDF; xác thực chữ ký file. Không cho HTML/script.

**Truy vết source:** `shared/exam-media.mjs:24` (`normalizeExamMedia`); `khao-thi/postgres-runtime.mjs:723` (`normalizeQuestion`); `thi/public/app.js:951` (`renderAttempt`).

**Hiện trạng:** Có code.



#### FR-KT-07 — Ngân hàng, lọc, phân trang, xóa/lưu trữ

**Actor:** Cán bộ Khảo thí.  
**Màn hình/entry:** `questions`.  
**Tiền điều kiện:** Có câu hỏi trong ngân hàng.

**Luồng chính và hậu điều kiện:** Tìm kiếm/cây môn-CĐR, lọc độ khó, phân trang, chỉnh câu; thao tác lưu trữ/xóa theo mức tham chiếu; cập nhật số lượng.

**Ngoại lệ/tiêu chí nghiệm thu:** Câu đang được đề dùng không được làm mất dữ liệu đã tham chiếu; kiểm tra bằng API chứ không chỉ nút UI.

**Truy vết source:** `khao-thi/public/app.js:833` (`drawQuestions`); `ui/question-tree.js`; `khao-thi/postgres-runtime.mjs:721` (`questionIsReferenced`); `khao-thi/postgres-runtime.mjs:1536` (`handle`).

**Hiện trạng:** Có code.



#### FR-KT-08 — Import Word/McMIX và Excel ngân hàng

**Actor:** Cán bộ Khảo thí.  
**Màn hình/entry:** `questions`.  
**Tiền điều kiện:** Có file hợp lệ và môn/CĐR đã tồn tại.

**Luồng chính và hậu điều kiện:** Đọc workbook hoặc đoạn văn Word, ánh xạ cấu trúc câu/McMIX; preview, báo lỗi trùng, chọn các dòng hợp lệ; xác nhận nhập. Hỗ trợ JSON batch riêng.

**Ngoại lệ/tiêu chí nghiệm thu:** JSON trực tiếp 1–300 câu; draft tối đa 12.000 câu. Không nhập từng phần khi batch trực tiếp không hợp lệ. Word hỗ trợ định dạng parser hiện có, không phải mọi file DOCX tùy ý.

**Truy vết source:** `khao-thi/office-word.mjs:215` (`readQuestionsWord`); `khao-thi/postgres-runtime.mjs:765` (`checkImportItems`); `khao-thi/public/app.js:2075` (`renderQuestionImport`); `shared/office-xlsx.mjs:190` (`readOfficeWorkbook`).

**Hiện trạng:** Có code; test parser.



#### FR-KT-09 — Bản nháp nhập câu hỏi và xử lý trùng

**Actor:** Cán bộ Khảo thí.  
**Màn hình/entry:** `questions / dialog`.  
**Tiền điều kiện:** Đã parse file.

**Luồng chính và hậu điều kiện:** Lưu stage độc lập AppMeta question-import-stage với rowId, nguồn file, selected và nội dung; chỉnh sửa/lọc/chọn; commit phần được chọn hoặc xóa draft.

**Ngoại lệ/tiêu chí nghiệm thu:** Draft không tự ghi vào bank; trùng rowId hoặc câu không hợp lệ bị từ chối; hỗ trợ quay lại sau refresh.

**Truy vết source:** `khao-thi/postgres-runtime.mjs:787` (`saveQuestionImportStage`); `khao-thi/public/app.js:2154` (`saveImportDraft`); `khao-thi/public/app.js:2062` (`importDuplicates`); `postgres/stores.mjs`.

**Hiện trạng:** Có code.



#### FR-KT-10 — Xuất câu hỏi và mẫu nhập

**Actor:** Cán bộ Khảo thí.  
**Màn hình/entry:** `questions / help`.  
**Tiền điều kiện:** Đã đăng nhập; chọn phạm vi ngân hàng.

**Luồng chính và hậu điều kiện:** Xuất XLSX/DOCX theo phạm vi; tải mẫu câu hỏi, môn, ma trận, sinh viên và giám thị.

**Ngoại lệ/tiêu chí nghiệm thu:** Tài liệu có đáp án dành cho Khảo thí, không gửi cho Sinh viên; xuất đề có kiểm soát trạng thái.

**Truy vết source:** `khao-thi/office-word.mjs:55` (`writeQuestionsWord`); `khao-thi/public/app.js:4711` (`exportQuestionScope`); `khao-thi/postgres-runtime.mjs:1536` (`handle`); `examples/Mẫu Tài liệu`.

**Hiện trạng:** Có code.



#### FR-KT-11 — Thư viện ma trận đề

**Actor:** Cán bộ Khảo thí.  
**Màn hình/entry:** `matrices`.  
**Tiền điều kiện:** Có môn và CĐR hợp lệ.

**Luồng chính và hậu điều kiện:** Tạo/sửa, clone, lưu trữ ma trận theo môn-CĐR-độ khó; xem tồn kho và số câu cần; dùng lại ma trận cho đề thi.

**Ngoại lệ/tiêu chí nghiệm thu:** 1–100 dòng; độ khó 1–6; số câu mỗi ô 1–200; không trùng tổ hợp. Khi minCriterion=5 thì ô sử dụng >=5; legacy không có cờ minCriterion vẫn có thể có số nhỏ hơn.

**Truy vết source:** `khao-thi/postgres-runtime.mjs:822` (`validateTemplate`); `khao-thi/postgres-runtime.mjs:798` (`validateMatrixRows`); `khao-thi/public/app.js:921` (`renderMatrixLibrary`).

**Hiện trạng:** Có code; quy tắc legacy khác mới.



#### FR-KT-12 — Nhập/xuất ma trận Excel và kiểm tra thiếu câu

**Actor:** Cán bộ Khảo thí.  
**Màn hình/entry:** `matrices`.  
**Tiền điều kiện:** File theo mẫu, có danh mục môn.

**Luồng chính và hậu điều kiện:** Chuẩn hóa hàng ma trận, kiểm tra ô/hàng trùng, import batch; xuất danh sách ma trận và mẫu; giao diện so sánh số câu khả dụng.

**Ngoại lệ/tiêu chí nghiệm thu:** Không dùng môn archived hoặc CĐR không tồn tại; thiếu ngân hàng không thể khóa đề đúng ma trận.

**Truy vết source:** `khao-thi/postgres-runtime.mjs:534` (`normalizeExcelMatrices`); `khao-thi/public/app.js:3495` (`renderMatrixEditor`); `khao-thi/public/app.js:913` (`matrixAvailability`).

**Hiện trạng:** Có code.



#### FR-KT-13 — Tạo kỳ thi nhiều môn và lịch

**Actor:** Cán bộ Khảo thí.  
**Màn hình/entry:** `campaigns`.  
**Tiền điều kiện:** Môn đang hoạt động, mã kỳ thi duy nhất.

**Luồng chính và hậu điều kiện:** Tạo campaign với subjectIds, lịch từng môn, thời lượng, ngày bắt đầu/kết thúc; xem theo lịch, sửa trước khi khóa phạm vi.

**Ngoại lệ/tiêu chí nghiệm thu:** Thời lượng kỳ thi 1–240 phút; lịch hợp lệ, môn thuộc kỳ; không dùng chung đề tổng hợp mới. Sau phát hành key, manifest ca/lịch phải không đổi.

**Truy vết source:** `khao-thi/campaign-model.mjs:51` (`campaignCalendar`); `khao-thi/campaign-model.mjs:2` (`normalizeSessions`); `khao-thi/postgres-runtime.mjs:987` (`campaignKeyPlan`); `khao-thi/public/app.js:3731` (`renderCampaignSessionRows`).

**Hiện trạng:** Có code.



#### FR-KT-14 — Danh sách sinh viên dùng chung và nhập roster

**Actor:** Cán bộ Khảo thí.  
**Màn hình/entry:** `campaigns / rooms`.  
**Tiền điều kiện:** Kỳ thi tồn tại; danh sách sinh viên hợp lệ.

**Luồng chính và hậu điều kiện:** Nhập Excel hoặc dữ liệu theo danh sách, chuẩn hóa mã, họ tên và các trường thông tin; dùng một roster kỳ thi để phân từng môn.

**Ngoại lệ/tiêu chí nghiệm thu:** Khi có phòng khóa/xuất gói, không thay danh sách nguồn đã phát hành; dùng danh sách chung cho môn tiếp theo. Mã người dùng không trùng.

**Truy vết source:** `khao-thi/postgres-runtime.mjs:401` (`normalizePerson`); `khao-thi/postgres-runtime.mjs:432` (`readRosterExcel`); `khao-thi/postgres-runtime.mjs:258` (`reuseFrozenRoster`); `khao-thi/public/app.js:4854` (`previewExcelFiles`).

**Hiện trạng:** Có code.



#### FR-KT-15 — Danh sách giám thị

**Actor:** Cán bộ Khảo thí.  
**Màn hình/entry:** `campaigns / rooms`.  
**Tiền điều kiện:** Có kỳ thi; roster giám thị hợp lệ.

**Luồng chính và hậu điều kiện:** Nhập/thêm giám thị, phân công vào từng phòng; theo dõi thông tin danh sách. Khảo thí chỉ phân công; PIN đăng nhập giám thị được cấp ở Thi LAN theo gói.

**Ngoại lệ/tiêu chí nghiệm thu:** Mỗi phòng cần đúng hai giám thị để xuất; chống trùng/lịch chồng; hash giám thị Khảo thí cũ bị bỏ ở startup.

**Truy vết source:** `khao-thi/postgres-runtime.mjs:432` (`readRosterExcel`); `khao-thi/postgres-runtime.mjs:1063` (`roomBundle`); `thi/postgres-runtime.mjs:666` (`ensureRoleAccounts`).

**Hiện trạng:** Có code.



#### FR-KT-16 — Soạn đề thi bằng ma trận và chọn ngẫu nhiên

**Actor:** Cán bộ Khảo thí.  
**Màn hình/entry:** `papers`.  
**Tiền điều kiện:** Có campaign, môn, matrix phù hợp.

**Luồng chính và hậu điều kiện:** Chọn matrix có sẵn hoặc matrix trực tiếp; random theo từng ô bằng randomInt, không lặp id, hiển thị stats/shortages; cho phép bổ sung/sửa giỏ.

**Ngoại lệ/tiêu chí nghiệm thu:** Không lấy câu từ môn khác; thiếu câu hiển thị số thiếu; không khóa khi số lượng/ma trận không khớp.

**Truy vết source:** `khao-thi/postgres-runtime.mjs:848` (`resolvePaperMatrix`); `khao-thi/postgres-runtime.mjs:912` (`pickMatrix`); `khao-thi/public/app.js:3903` (`renderPaperComparison`).

**Hiện trạng:** Có code.



#### FR-KT-17 — Soạn đề thủ công và giỏ câu hỏi

**Actor:** Cán bộ Khảo thí.  
**Màn hình/entry:** `papers`.  
**Tiền điều kiện:** Chọn kỳ thi, môn và ma trận.

**Luồng chính và hậu điều kiện:** Chọn từng câu qua cây ngân hàng; thêm/bỏ, xem giỏ, thống kê chênh lệch ma trận, rà soát trước lưu.

**Ngoại lệ/tiêu chí nghiệm thu:** Giỏ tối đa 500 câu, không trùng, tất cả cùng môn và active; draft có thể chưa đủ, chính thức phải đúng ma trận.

**Truy vết source:** `khao-thi/public/app.js:3995` (`drawManual`); `khao-thi/public/app.js:1803` (`persistPaper`); `khao-thi/postgres-runtime.mjs:947` (`validateSelected`); `ui/question-tree.js`.

**Hiện trạng:** Có code.



#### FR-KT-18 — Lưu đề nháp, khóa đề chính thức, xuất Word

**Actor:** Cán bộ Khảo thí.  
**Màn hình/entry:** `papers`.  
**Tiền điều kiện:** Đề thuộc môn; ma trận hợp lệ.

**Luồng chính và hậu điều kiện:** Tạo hoặc sửa DRAFT; xác nhận LOCKED sau kiểm tra strict; xuất Word theo chức năng. Mỗi môn trong kỳ có một đề mới.

**Ngoại lệ/tiêu chí nghiệm thu:** Không tạo đề khác nếu đã có đề môn; phòng/môn đã khóa/xuất không được chỉnh; đề tổng hợp legacy bị chặn phát hành.

**Truy vết source:** `khao-thi/postgres-runtime.mjs:947` (`validateSelected`); `khao-thi/public/app.js:1803` (`persistPaper`); `khao-thi/office-word.mjs:378` (`writePaperWord`).

**Hiện trạng:** Có code.



#### FR-KT-19 — Phân phòng tự động theo môn

**Actor:** Cán bộ Khảo thí.  
**Màn hình/entry:** `rooms`.  
**Tiền điều kiện:** Roster đã nhập; chọn môn, số phòng, phòng vật lý.

**Luồng chính và hậu điều kiện:** Chia SV vào phòng, phân giám thị, gán đề phù hợp; tạo bản ghi phòng của từng môn/ca. Hiển thị theo kỳ/môn.

**Ngoại lệ/tiêu chí nghiệm thu:** Không dùng cùng phòng vật lý hoặc người trong ca chồng thời gian; không đổi phòng đã khóa; roster dùng chung vẫn áp dụng cho môn sau.

**Truy vết source:** `khao-thi/postgres-runtime.mjs:1015` (`assertNoSessionClash`); `khao-thi/public/app.js:1146` (`drawRoom`); `khao-thi/public/app.js:5982` (`syncPhysicalInputs`).

**Hiện trạng:** Có code.



#### FR-KT-20 — Điều chỉnh, hủy phân phòng chưa khóa và khóa phòng

**Actor:** Cán bộ Khảo thí.  
**Màn hình/entry:** `rooms`.  
**Tiền điều kiện:** Phòng nháp, chưa phát hành phạm vi key ảnh hưởng.

**Luồng chính và hậu điều kiện:** Sửa phân công, mã phòng vật lý và đề; reset theo môn; khóa từng phòng hoặc nhóm phòng môn.

**Ngoại lệ/tiêu chí nghiệm thu:** Chặn hủy/sửa phòng đã khóa/xuất; sau key không thay manifest phòng/môn/lịch; không làm khóa môn khác chỉ vì môn trước đã xuất.

**Truy vết source:** `khao-thi/postgres-runtime.mjs:251` (`mustBeRoomDraft`); `khao-thi/postgres-runtime.mjs:1007` (`roomsConflict`); `khao-thi/public/app.js:5029` (`showRoomDetail`).

**Hiện trạng:** Có code.



#### FR-KT-21 — PIN sinh viên và xuất danh sách PIN

**Actor:** Cán bộ Khảo thí.  
**Màn hình/entry:** `handoff / rooms`.  
**Tiền điều kiện:** Phòng có SV; dữ liệu vault có thể xác thực.

**Luồng chính và hậu điều kiện:** Tạo PIN nếu chưa có, hash Argon2id và lưu encrypted vault; tải PIN Excel; dùng lại trong ca cùng kỳ; reissue qua nghiệp vụ nếu điều kiện cho phép.

**Ngoại lệ/tiêu chí nghiệm thu:** PIN đã phát hành không tự thay đổi; legacy hash một chiều không thể khôi phục PIN; vault/hash sai bị từ chối. Cache chỉ trong request.

**Truy vết source:** `khao-thi/room-pins.mjs:3` (`prepareRoomPins`); `khao-thi/postgres-runtime.mjs:480` (`prepareRoomPins`); `postgres/passwords.mjs`; `khao-thi/public/app.js:5318` (`exportRoomStudentPins`).

**Hiện trạng:** Có code; đã tối ưu.



#### FR-KT-22 — Phát hành key kỳ thi .key

**Actor:** Cán bộ Khảo thí.  
**Màn hình/entry:** `handoff`.  
**Tiền điều kiện:** Mỗi môn có phân phòng/lịch hợp lệ; kế hoạch đủ dữ liệu.

**Luồng chính và hậu điều kiện:** Tạo manifest version 1 chứa ID/mã/tên kỳ thi, roomId, physicalCode, subjectId, plannedStart, durationMinutes; xác thực và mã hóa envelope exam-campaign-key; tải .key.

**Ngoại lệ/tiêu chí nghiệm thu:** Không chứa đề hoặc PIN; sau phát hành lưu handoffKeyPlan, persist so sánh manifest; không có quy trình revoke/reissue đổi lịch chính thức.

**Truy vết source:** `shared/campaign-handoff.mjs:5` (`validateCampaignKey`); `khao-thi/postgres-runtime.mjs:987` (`campaignKeyPlan`); `khao-thi/public/app.js:1285` (`drawExport`); `khao-thi/secure.mjs:27` (`seal`).

**Hiện trạng:** Có code; chưa lifecycle key hoàn chỉnh.



#### FR-KT-23 — Preview và xuất gói từng phòng

**Actor:** Cán bộ Khảo thí.  
**Màn hình/entry:** `handoff`.  
**Tiền điều kiện:** Đề LOCKED, đủ SV/2 giám thị và lịch phù hợp.

**Luồng chính và hậu điều kiện:** Preview thông tin; xuất encrypted JSON hoặc chuyển sang Excel bảo mật. Ghi bundleId, paperId, at, envelope, audit và khóa phòng.

**Ngoại lệ/tiêu chí nghiệm thu:** Tải lại envelope cũ nếu đã phát hành; kiểm tra identity và khóa; không cấp PIN mới cho gói cũ; dữ liệu đề không mở cho SV trước thi.

**Truy vết source:** `khao-thi/postgres-runtime.mjs:574` (`previewRoomExport`); `khao-thi/postgres-runtime.mjs:1063` (`roomBundle`); `khao-thi/postgres-runtime.mjs:1164` (`exportRoomPackage`); `shared/exchange-xlsx.mjs`.

**Hiện trạng:** Có code.



#### FR-KT-24 — Xuất ZIP nhiều gói theo kỳ thi

**Actor:** Cán bộ Khảo thí.  
**Màn hình/entry:** `handoff`.  
**Tiền điều kiện:** Ít nhất một phòng đủ điều kiện.

**Luồng chính và hậu điều kiện:** Lọc phòng đã xuất hoặc đủ điều kiện; clone campaign, chuẩn bị PIN bounded 4 và tái dùng trong request; tạo gói; CRC32 native, deflate level 1; persist một lần, trả ZIP và Server-Timing.

**Ngoại lệ/tiêu chí nghiệm thu:** Bỏ phòng nháp/không đủ; giữ bundleId/envelope cũ; tối đa 100 gói, 9 MB mỗi gói, 45 MB raw, 40 MB ZIP; rollback state/audit khi persist lỗi.

**Truy vết source:** `khao-thi/campaign-export.mjs:8` (`eligibleCampaignRooms`); `khao-thi/campaign-export.mjs:30` (`buildCampaignExport`); `khao-thi/room-pins.mjs`; `shared/office-xlsx.mjs:30` (`zipOffice`).

**Hiện trạng:** Có code; HTTP mock pass; benchmark CPU.



#### FR-KT-25 — Nhập kết quả .exam và preview

**Actor:** Cán bộ Khảo thí.  
**Màn hình/entry:** `results`.  
**Tiền điều kiện:** Kết quả do Thi LAN phát hành, khớp gói đã xuất.

**Luồng chính và hậu điều kiện:** Đọc container .exam hoặc luồng tương thích encrypted envelope/Excel; verify AES-GCM; kiểm tra campaign/room/paper/roster/status; tính/đối chiếu kết quả và chi tiết; preview rồi import, lưu ResultImport và audit.

**Ngoại lệ/tiêu chí nghiệm thu:** Chặn trùng exportId hoặc phòng đã nhận; đối chiếu toàn bộ SV và câu theo gói nguồn; không tin kết quả chỉ từ tên file.

**Truy vết source:** `khao-thi/postgres-runtime.mjs:628` (`previewResultImport`); `khao-thi/postgres-runtime.mjs:1248` (`validateResult`); `shared/exam-file.mjs:39` (`decodeExamFile`); `khao-thi/public/app.js:5402` (`prepareResultImport`).

**Hiện trạng:** Có code; HTTP mock pass.



#### FR-KT-26 — Phát hành và phục hồi biên nhận

**Actor:** Cán bộ Khảo thí.  
**Màn hình/entry:** `handoff / results`.  
**Tiền điều kiện:** Đã nhập kết quả hợp lệ.

**Luồng chính và hậu điều kiện:** Tạo biên nhận exam-receipt chứa identity/checksum của envelope nguồn; tải lại hoặc recovery biên nhận khi bản ghi cũ chưa có checksum phù hợp.

**Ngoại lệ/tiêu chí nghiệm thu:** Không mã hóa lại envelope nguồn để tính checksum mới; recovery yêu cầu đối chiếu bản ghi và nội dung.

**Truy vết source:** `khao-thi/receipt-recovery.mjs:71` (`receiptFor`); `khao-thi/receipt-recovery.mjs:12` (`recoverReceiptChecksum`); `khao-thi/postgres-runtime.mjs:1536` (`handle`).

**Hiện trạng:** Có code; HTTP mock pass.



#### FR-KT-27 — Kết quả theo kỳ, môn, phòng và sinh viên

**Actor:** Cán bộ Khảo thí.  
**Màn hình/entry:** `results`.  
**Tiền điều kiện:** Có kết quả nhập hoặc snapshot lưu trữ.

**Luồng chính và hậu điều kiện:** Xem tiến độ từng môn/phòng, thống kê đã nộp/vắng/đình chỉ; xem chi tiết bài làm, câu trả lời, thứ tự hiển thị và audit.

**Ngoại lệ/tiêu chí nghiệm thu:** Phân biệt điểm trắc nghiệm gốc với điểm số do Khảo thí nhập; lọc đúng room/subject, dữ liệu archived vẫn đọc từ snapshot.

**Truy vết source:** `khao-thi/report-subjects.mjs:21` (`reportSubjectIds`); `shared/attempt-detail.mjs`; `khao-thi/public/app.js:2996` (`drawResultReport`); `khao-thi/public/app.js:3195` (`openStudentResult`).

**Hiện trạng:** Có code.



#### FR-KT-28 — Ghi điểm và phiên bản phúc khảo

**Actor:** Cán bộ Khảo thí.  
**Màn hình/entry:** `results / chi tiết SV`.  
**Tiền điều kiện:** Bài SUBMITTED/AUTO_SUBMITTED.

**Luồng chính và hậu điều kiện:** Ghi điểm/thang điểm và lý do, expectedVersion; phiên đầu INITIAL, tiếp theo APPEAL; lưu actor/timestamp; xem và xuất lịch sử.

**Ngoại lệ/tiêu chí nghiệm thu:** 0–1000, tối đa 2 chữ số thập phân; thang >0; điểm <= thang; không đổi thang sau phiên đầu, điểm mới khác cũ; CAS conflict 409.

**Truy vết source:** `khao-thi/score-versions.mjs:40` (`appendScoreVersion`); `postgres/khao-thi/schema.prisma:214` (`ResultVersion`); `khao-thi/public/app.js:3195` (`openStudentResult`).

**Hiện trạng:** Có code.



#### FR-KT-29 — Xuất danh sách dự thi và kết quả công khai

**Actor:** Cán bộ Khảo thí.  
**Màn hình/entry:** `campaigns / results`.  
**Tiền điều kiện:** Danh sách/điểm và phạm vi đã chọn.

**Luồng chính và hậu điều kiện:** Xuất DOCX/XLSX theo mẫu UHS; nhóm môn/phòng, dữ liệu kết quả và danh sách; tách xuất nội bộ và công khai, xuất lịch sử điểm.

**Ngoại lệ/tiêu chí nghiệm thu:** API kiểm tra kết quả/room/subject; công khai không có nghĩa endpoint unauthenticated. Mẫu file trong examples.

**Truy vết source:** `khao-thi/official-word.mjs`; `khao-thi/postgres-runtime.mjs:1536` (`handle`); `khao-thi/public/app.js:4685` (`downloadOfficeWorkbook`).

**Hiện trạng:** Có code.



#### FR-KT-30 — Sự cố, minh chứng đã bàn giao

**Actor:** Cán bộ Khảo thí.  
**Màn hình/entry:** `incidents`.  
**Tiền điều kiện:** Đã nhận kết quả từ Thi LAN.

**Luồng chính và hậu điều kiện:** Hiển thị danh sách sự cố và thông tin xử lý; xem/tải minh chứng qua API được xác thực; đọc audit đi kèm.

**Ngoại lệ/tiêu chí nghiệm thu:** Không trực tiếp điều hành phòng LAN từ Khảo thí; dữ liệu sự cố chỉ nhận qua gói kết quả.

**Truy vết source:** `khao-thi/public/app.js:5564` (`renderOfficeIncidents`); `postgres/evidence-storage.mjs`; `khao-thi/postgres-runtime.mjs:1536` (`handle`).

**Hiện trạng:** Có code.



#### FR-KT-31 — Lưu trữ kỳ thi và xem lịch sử

**Actor:** Cán bộ Khảo thí.  
**Màn hình/entry:** `campaigns / results`.  
**Tiền điều kiện:** Mọi môn đã có lịch qua thời điểm kết thúc; đủ phòng khóa, roster và kết quả nhận.

**Luồng chính và hậu điều kiện:** Xác nhận ARCHIVE_<code>; bỏ campaign/đề khỏi workspace active, giữ snapshot kết quả và audit; báo cáo lịch sử dựng từ imports.

**Ngoại lệ/tiêu chí nghiệm thu:** Chặn thiếu kết quả, sai roster, thiếu lịch, ca chưa kết thúc; không xóa ngân hàng gốc.

**Truy vết source:** `postgres/archive-policy.mjs:35` (`archiveBlockReason`); `khao-thi/report-subjects.mjs:27` (`archivedReportCampaigns`); `khao-thi/postgres-runtime.mjs:1536` (`handle`).

**Hiện trạng:** Có code.



#### FR-KT-32 — Lưu/khôi phục nháp giao diện

**Actor:** Cán bộ Khảo thí.  
**Màn hình/entry:** `subjects/questions/matrices/campaigns/papers/rooms`.  
**Tiền điều kiện:** Có thao tác chưa lưu chính thức.

**Luồng chính và hậu điều kiện:** Serialize phần form/draft, lưu vào AppMeta ui-drafts, restore; clear sau lưu/hủy.

**Ngoại lệ/tiêu chí nghiệm thu:** Nháp không cấp key/khóa đề/xuất gói; lọc trường nhạy cảm, không thay thế dữ liệu đã phát hành.

**Truy vết source:** `khao-thi/public/app.js:4385` (`captureDraft`); `khao-thi/public/app.js:4468` (`restoreDrafts`); `khao-thi/postgres-runtime.mjs:216` (`validateDraftSection`).

**Hiện trạng:** Có code.



#### FR-KT-33 — Dữ liệu demo, cleanup có điều kiện và tài liệu mẫu

**Actor:** Cán bộ Khảo thí / kỹ thuật.  
**Màn hình/entry:** `help / CLI`.  
**Tiền điều kiện:** Dữ liệu demo-owned; không sử dụng để thi thật.

**Luồng chính và hậu điều kiện:** Seed, preview cleanup, apply với confirmation; bộ sinh mẫu, seed lịch sử, dataset 7.500 câu và ví dụ vận hành; xem hướng dẫn.

**Ngoại lệ/tiêu chí nghiệm thu:** Không xóa demo đã xuất/nhập hoặc tài nguyên có nơi tham chiếu; CLI cần preview/confirm; simulator cũ chưa hoàn toàn đồng bộ 4 role.

**Truy vết source:** `khao-thi/postgres-runtime.mjs:1471` (`previewDemoCleanup`); `scripts/demo-office.mjs`; `scripts/seed-faculty-7500.mjs`; `scripts/seed-historical-exams.mjs`; `examples`.

**Hiện trạng:** Có code; một số script cũ cần xác minh.



### 3.2. Thi LAN (32 nhóm, gồm legacy)

#### FR-LAN-01 — Lobby 5 phòng và đường dẫn theo role

**Actor:** Khách; 4 role.  
**Màn hình/entry:** `/; /login; /admin; /chutich; /<room>/giamthi; /<room>/sinhvien`.  
**Tiền điều kiện:** Server online.

**Luồng chính và hậu điều kiện:** Đọc /api/public/rooms, hiển thị slot phòng có/không có ca; chọn role; định tuyến login theo role và phòng; canonical route khi vào workspace.

**Ngoại lệ/tiêu chí nghiệm thu:** Lobby chỉ hiển thị code/active/started, không lộ đề/roster; LAN_ROOM_CODES gồm đúng 5 mã riêng biệt. Hiện URL một segment có thể bị coi là mã phòng, test 200/404 legacy fail.

**Truy vết source:** `ui/page-routes.js:41` (`lanRouteForPath`); `thi/public/app.js:1991` (`configureLanEntry`); `postgres/multi-room-store.mjs:39` (`openMultiRoomStore`).

**Hiện trạng:** Có code; còn lỗi routing legacy.



#### FR-LAN-02 — Đăng nhập 4 role và phiên truy cập

**Actor:** Admin, Chủ tịch, Giám thị, Sinh viên.  
**Màn hình/entry:** `Login theo role`.  
**Tiền điều kiện:** Đã có credential thích hợp (Admin secret; Chủ tịch từ key; giám thị theo bundle; SV theo gói).

**Luồng chính và hậu điều kiện:** POST /api/auth; server xác định role, kiểm PIN/password; cấp JWT access/refresh, AuthSession theo campaign hoặc bundle; đăng xuất revoke; chống đăng nhập trùng SV.

**Ngoại lệ/tiêu chí nghiệm thu:** Sai thông tin 401, thử quá nhiều 429; SV bị đình chỉ/phiên đã thu hồi không được vào; login không dùng mã ADMIN cho người khác.

**Truy vết source:** `thi/postgres-runtime.mjs:802` (`handle`); `postgres/auth-session.mjs`; `postgres/persistent-auth.mjs`; `shared/login-throttle.mjs`.

**Hiện trạng:** Có code.



#### FR-LAN-03 — Badge, sidebar và khôi phục phiên đã xác thực

**Actor:** 4 role.  
**Màn hình/entry:** `Header; navigation`.  
**Tiền điều kiện:** Đăng nhập thành công hoặc có credential cache.

**Luồng chính và hậu điều kiện:** Hiển thị Vai trò: Admin/Chủ tịch/Giám thị/Sinh viên cạnh Làm mới/Đăng xuất; restore refresh nếu cần rồi GET /api/me, đối chiếu role/code, chỉ sau đó mở workspace; canonical route theo role; logout xóa badge.

**Ngoại lệ/tiêu chí nghiệm thu:** Role/code mismatch bị từ chối; truy cập URL role khác không nâng quyền, phiên hợp lệ được giữ để người dùng chủ động thoát; Admin đúng 3 menu; sourceRevision kiểm tra bản đang phục vụ.

**Truy vết source:** `thi/public/index.html`; `thi/public/app.js:563` (`enterAuthenticatedRole`); `thi/public/app.js:1926` (`restoreLanSession`); `ui/page-routes.js:106` (`verifiedLanActor`); `postgres/dispatch-service.ts`.

**Hiện trạng:** Mới PERF-ROLE-07; static pass, browser chưa chạy.



#### FR-LAN-04 — Admin đăng ký key kỳ thi

**Actor:** Admin.  
**Màn hình/entry:** `admin`.  
**Tiền điều kiện:** File .key xuất từ Khảo thí; cùng cấu hình EXAM_TRANSFER_KEY.

**Luồng chính và hậu điều kiện:** Chọn file .key, parse encrypted envelope, validateCampaignKey; đăng ký manifest, cấp tài khoản Chủ tịch gắn campaign, hiển thị thông tin cấp phát.

**Ngoại lệ/tiêu chí nghiệm thu:** Admin không nhập gói đề; key sai, sửa nội dung, sai phạm vi hoặc khác manifest đã đăng ký bị chặn; key không phải secret môi trường.

**Truy vết source:** `thi/postgres-runtime.mjs:666` (`ensureRoleAccounts`); `thi/postgres-runtime.mjs:802` (`handle`); `shared/campaign-handoff.mjs:5` (`validateCampaignKey`); `thi/public/app.js`.

**Hiện trạng:** Có code; HTTP mock pass.



#### FR-LAN-05 — Admin xem tổng quan kỹ thuật và ca thi

**Actor:** Admin.  
**Màn hình/entry:** `admin-devices`.  
**Tiền điều kiện:** Đã đăng nhập Admin.

**Luồng chính và hậu điều kiện:** GET /api/admin/devices; xem slot, tên/môn/ca đang hoạt động và số liệu kỹ thuật được phép; làm mới/poll.

**Ngoại lệ/tiêu chí nghiệm thu:** Không có điều hành, danh sách SV, đề hoặc quyết định sự cố nghiệp vụ. UI và role-policy khóa. Đây là tổng quan thiết bị/ca, không phải hệ thống agent giám sát phần cứng đầy đủ.

**Truy vết source:** `postgres/multi-room-store.mjs:268` (`adminSystemSummary`); `thi/public/app.js:732` (`refreshAdminStatus`); `thi/role-policy.mjs:17` (`lanRouteAllowed`).

**Hiện trạng:** Có code.



#### FR-LAN-06 — Admin nhận thông báo sự cố thiết bị

**Actor:** Admin.  
**Màn hình/entry:** `admin-notices`.  
**Tiền điều kiện:** Có thông báo staff chủ động gửi.

**Luồng chính và hậu điều kiện:** GET /api/admin/system-incidents; poll, hiển thị thông báo thiết bị đã phân loại; chỉ dữ liệu kỹ thuật cho phép.

**Ngoại lệ/tiêu chí nghiệm thu:** Sinh viên gửi loại Thiết bị không tự chuyển Admin; require category Thiết bị, notifyAdmin true và reporterRole CHAIR/PROCTOR. Không có quyền điều hành ca.

**Truy vết source:** `shared/campaign-handoff.mjs:21` (`isEquipmentNotice`); `postgres/multi-room-store.mjs:268` (`adminSystemSummary`); `thi/public/app.js:1318` (`fetchIncidents`).

**Hiện trạng:** Có code; HTTP mock pass.



#### FR-LAN-07 — Chủ tịch tổng quan kỳ thi, 5 phòng và gói chờ

**Actor:** Chủ tịch.  
**Màn hình/entry:** `monitor / overview`.  
**Tiền điều kiện:** Có tài khoản theo key đã đăng ký.

**Luồng chính và hậu điều kiện:** GET /api/chair/overview; lọc theo campaignId; xem slot phòng, môn, tiến độ, gói chờ; vào chi tiết phòng hoặc quay lại overview.

**Ngoại lệ/tiêu chí nghiệm thu:** Chỉ nhìn dữ liệu kỳ thi mình, không nhận đáp án đúng từ overview; 5 slot hoạt động toàn server, không phải 5 cho mỗi Chủ tịch.

**Truy vết source:** `thi/postgres-runtime.mjs:802` (`handle`); `postgres/multi-room-store.mjs:262` (`roomsForCampaign`); `thi/public/app.js:831` (`refreshRoom`).

**Hiện trạng:** Có code.



#### FR-LAN-08 — Preview gói JSON/XLSX/ZIP nhiều ca

**Actor:** Chủ tịch.  
**Màn hình/entry:** `monitor / import dialog`.  
**Tiền điều kiện:** Có key campaign, file được Khảo thí phát hành.

**Luồng chính và hậu điều kiện:** Chọn nhiều file; decode ZIP/Excel/JSON; xác thực AES-GCM, schema, roster, 2 giám thị, 4 lựa chọn, pinHash, media; loại bỏ thông tin không cần; đối chiếu manifest và trùng ca; trả summaries không ghi.

**Ngoại lệ/tiêu chí nghiệm thu:** Từ 1–100 file/gói; ZIP 40 MB, raw tổng 45 MB, entry 9 MB, tối đa 100; reject zip hỏng/path bất thường, sai key, gói khác kỳ, trùng slot/bundle.

**Truy vết source:** `thi/postgres-runtime.mjs:742` (`decodeBatchPackage`); `thi/postgres-runtime.mjs:532` (`importBundle`); `postgres/multi-room-store.mjs:39` (`openMultiRoomStore`); `thi/public/app.js:1658` (`previewChairPackages`).

**Hiện trạng:** Có code; tối ưu batch validation.



#### FR-LAN-09 — Confirm nhập batch và gói chờ

**Actor:** Chủ tịch.  
**Màn hình/entry:** `monitor / import dialog`.  
**Tiền điều kiện:** Preview đã đọc; dữ liệu còn hợp lệ.

**Luồng chính và hậu điều kiện:** POST /api/chair/import-batch; kiểm lại toàn bộ payload và trạng thái mới; stage packages cùng snapshot; hiển thị danh sách chờ, không tự khởi động ca.

**Ngoại lệ/tiêu chí nghiệm thu:** All-or-nothing batch; duplicate kiểm trong pending/active/archived. Preview và confirm gửi lại dữ liệu để không tin cache client; chưa có resumable upload.

**Truy vết source:** `thi/postgres-runtime.mjs:802` (`handle`); `postgres/multi-room-store.mjs:39` (`openMultiRoomStore`); `thi/public/app.js:1658` (`previewChairPackages`).

**Hiện trạng:** Có code; HTTP mock pass.



#### FR-LAN-10 — Gán gói chờ vào slot phòng và cấp Giám thị

**Actor:** Chủ tịch.  
**Màn hình/entry:** `monitor / pending`.  
**Tiền điều kiện:** Gói thuộc campaign, slot LAN trống, phòng vật lý không bận.

**Luồng chính và hậu điều kiện:** POST /api/chair/assign-package; chọn M1–M5 hoặc mã configured; giữ physicalCode, gán room.code slot; cấp PIN/hash giám thị theo bundle, lưu session state; gói rời hàng chờ.

**Ngoại lệ/tiêu chí nghiệm thu:** Không gán slot bận, không chạy hai ca cùng phòng vật lý, không gán gói khác campaign. Tài khoản giám thị gắn phòng/đợt, không tự có quyền Chủ tịch.

**Truy vết source:** `postgres/multi-room-store.mjs:39` (`openMultiRoomStore`); `thi/postgres-runtime.mjs:666` (`ensureRoleAccounts`); `thi/public/app.js:831` (`refreshRoom`).

**Hiện trạng:** Có code; HTTP mock pass.



#### FR-LAN-11 — Giám sát phòng và sinh viên

**Actor:** Chủ tịch, Giám thị.  
**Màn hình/entry:** `monitor`.  
**Tiền điều kiện:** Ca đã gán; role có scope.

**Luồng chính và hậu điều kiện:** Xem room, số lượng, thời gian, trạng thái đăng nhập/nộp bài, tiến độ, lọc/sort, mở chi tiết SV; Chủ tịch quay về overview.

**Ngoại lệ/tiêu chí nghiệm thu:** Giám thị chỉ bundle được phân công; Chủ tịch chỉ campaign; Admin không được xem roster; không gửi correctIndex vào dữ liệu công khai.

**Truy vết source:** `thi/postgres-runtime.mjs:358` (`monitorData`); `thi/postgres-runtime.mjs:327` (`studentMetrics`); `thi/public/app.js:831` (`refreshRoom`); `thi/role-policy.mjs`.

**Hiện trạng:** Có code.



#### FR-LAN-12 — Bắt đầu ca thi và tính thời gian

**Actor:** Chủ tịch.  
**Màn hình/entry:** `monitor`.  
**Tiền điều kiện:** Đã gán gói, chưa mở ca.

**Luồng chính và hậu điều kiện:** POST /api/room/start; lưu startedAt; tính deadline theo thời lượng và gia hạn; SV thấy trạng thái chờ/được làm.

**Ngoại lệ/tiêu chí nghiệm thu:** Chỉ Chủ tịch có quyền theo role policy; giờ bắt đầu có thể do điều hành thủ công, không coi lịch là tự động mở ca.

**Truy vết source:** `thi/postgres-runtime.mjs:248` (`deadlineFor`); `thi/postgres-runtime.mjs:802` (`handle`); `thi/public/app.js:831` (`refreshRoom`).

**Hiện trạng:** Có code.



#### FR-LAN-13 — Sinh viên đăng nhập đúng ca và xem thông tin

**Actor:** Sinh viên.  
**Màn hình/entry:** `student`.  
**Tiền điều kiện:** Đã gán gói; mã/PIN đúng, không có phiên hoạt động khác.

**Luồng chính và hậu điều kiện:** Đọc /api/student/entry, môn/ca/trạng thái; chờ ca mở; vào bài; phục hồi kết nối.

**Ngoại lệ/tiêu chí nghiệm thu:** Không vượt bundle, không đọc bài SV khác, không vào khi đình chỉ; sessionHash kiểm độc quyền login.

**Truy vết source:** `thi/postgres-runtime.mjs:196` (`asUser`); `thi/postgres-runtime.mjs:104` (`isLoginActive`); `thi/public/app.js:890` (`loadStudentEntry`).

**Hiện trạng:** Có code.



#### FR-LAN-14 — Khởi tạo bài làm, đảo câu/phương án

**Actor:** Sinh viên.  
**Màn hình/entry:** `exam`.  
**Tiền điều kiện:** Ca mở; chưa quá deadline; chưa kết thúc.

**Luồng chính và hậu điều kiện:** GET /api/student/attempt; ensureAttempt, tạo thứ tự câu và lựa chọn lần đầu, lưu; trả đề đã đảo và câu trả lời của chính SV.

**Ngoại lệ/tiêu chí nghiệm thu:** Không trả correctIndex; reconnect phải giữ thứ tự; chấm dùng original choice, không dùng vị trí hiển thị.

**Truy vết source:** `thi/postgres-runtime.mjs:425` (`ensureAttempt`); `thi/postgres-runtime.mjs:129` (`arrangedQuestions`); `thi/postgres-runtime.mjs:118` (`orderFor`); `thi/public/app.js:951` (`renderAttempt`).

**Hiện trạng:** Có code.



#### FR-LAN-15 — Chọn/lưu đáp án và chống ghi đè

**Actor:** Sinh viên.  
**Màn hình/entry:** `exam`.  
**Tiền điều kiện:** Attempt IN_PROGRESS, đúng câu, đúng phiên.

**Luồng chính và hậu điều kiện:** POST student/answer với questionId, display choice, expectedVersion; map về original choice; ghi version và audit; UI báo lưu.

**Ngoại lệ/tiêu chí nghiệm thu:** CAS phát hiện version cũ; duplicate idempotent; reject câu ngoài đề, sau deadline, bài đã chốt; multi-room saveStudent còn snapshot AppMeta.

**Truy vết source:** `thi/student-exam-domain.mjs:3` (`versionedAnswer`); `thi/postgres-runtime.mjs:240` (`persistStudent`); `thi/public/app.js:951` (`renderAttempt`); `postgres/multi-room-store.mjs`.

**Hiện trạng:** Có code; normalized delta còn hạn chế.



#### FR-LAN-16 — Đánh dấu, điều hướng và tiến độ câu hỏi

**Actor:** Sinh viên.  
**Màn hình/entry:** `exam`.  
**Tiền điều kiện:** Attempt đang làm.

**Luồng chính và hậu điều kiện:** Mark/unmark, chuyển câu, grid câu, lưu lastViewedQuestionId, audit; xem số đã trả lời, countdown.

**Ngoại lệ/tiêu chí nghiệm thu:** Câu phải thuộc đề; boolean mark; không thay đổi khi bài đã kết thúc.

**Truy vết source:** `thi/postgres-runtime.mjs:802` (`handle`); `thi/public/app.js:951` (`renderAttempt`); `shared/attempt-detail.mjs`.

**Hiện trạng:** Có code.



#### FR-LAN-17 — Heartbeat, reconnect và theo dõi hiện diện

**Actor:** Sinh viên; staff đọc.  
**Màn hình/entry:** `exam / monitor`.  
**Tiền điều kiện:** Phiên active.

**Luồng chính và hậu điều kiện:** Heartbeat 5s ở FE, visibilitychange, sync thời gian server; cập nhật login/lastSeen; Socket.IO invalidation và polling để refresh dữ liệu.

**Ngoại lệ/tiêu chí nghiệm thu:** Mạng lỗi hiển thị cảnh báo; HTTP vẫn authoritative; chưa chứng minh mất điện/network offline queue bền vững; socket chủ yếu invalidation chứ không truyền đề.

**Truy vết source:** `thi/postgres-runtime.mjs:275` (`touchStudent`); `thi/public/app.js:1755` (`pollStudentHeartbeat`); `postgres/start.mjs`; `postgres/thi/schema.prisma:119` (`StudentPresence`).

**Hiện trạng:** Có code; tải thực tế chưa chứng nhận.



#### FR-LAN-18 — Nộp bài thủ công và kết quả cá nhân

**Actor:** Sinh viên.  
**Màn hình/entry:** `exam`.  
**Tiền điều kiện:** Attempt IN_PROGRESS; chưa chốt.

**Luồng chính và hậu điều kiện:** POST student/submit; đặt SUBMITTED hoặc AUTO_SUBMITTED nếu hết giờ, timestamp, clear login; trả kết quả tổng hợp correct/answered/total.

**Ngoại lệ/tiêu chí nghiệm thu:** Nộp lại bài đã kết thúc trả kết quả cũ; không sửa câu sau nộp; không công khai đáp án đúng cho SV.

**Truy vết source:** `thi/postgres-runtime.mjs:244` (`resultFor`); `thi/student-exam-domain.mjs:23` (`submittedResult`); `thi/postgres-runtime.mjs:802` (`handle`).

**Hiện trạng:** Có code.



#### FR-LAN-19 — Tự hết giờ, vắng, đình chỉ

**Actor:** Server; Chủ tịch.  
**Màn hình/entry:** `monitor / exam`.  
**Tiền điều kiện:** Có deadline hoặc quyết định hợp lệ.

**Luồng chính và hậu điều kiện:** Maintenance tick/finishExpired cập nhật trạng thái hết hạn; tự nộp bài đã vào, quản lý các trạng thái terminal SUBMITTED/AUTO_SUBMITTED/ABSENT/DISQUALIFIED.

**Ngoại lệ/tiêu chí nghiệm thu:** Không đóng khi còn SV chưa kết thúc kể cả thời gian cộng; trạng thái terminal không nhận thay đổi bài trái phép.

**Truy vết source:** `thi/postgres-runtime.mjs:260` (`finishExpired`); `thi/postgres-runtime.mjs:385` (`currentStatus`); `postgres/dispatch-service.ts:87` (`maintenance`).

**Hiện trạng:** Có code.



#### FR-LAN-20 — Sinh viên báo sự cố và xem trạng thái

**Actor:** Sinh viên.  
**Màn hình/entry:** `student / exam`.  
**Tiền điều kiện:** Đã xác thực, đúng bundle.

**Luồng chính và hậu điều kiện:** Gửi sự cố thuộc mình; xem lịch sử/status; staff nhận theo phòng.

**Ngoại lệ/tiêu chí nghiệm thu:** Không thể báo danh nghĩa người khác, không tự notify Admin; dữ liệu sự cố không chứa quyền điều hành.

**Truy vết source:** `thi/postgres-runtime.mjs:802` (`handle`); `thi/public/app.js:1305` (`refreshStudentIncidents`); `thi/role-policy.mjs`.

**Hiện trạng:** Có code.



#### FR-LAN-21 — Giám thị ghi nhận sự cố và minh chứng

**Actor:** Giám thị, Chủ tịch.  
**Màn hình/entry:** `incident-actions / incidents`.  
**Tiền điều kiện:** Đúng phòng/campaign; ca chưa chốt.

**Luồng chính và hậu điều kiện:** Ghi sự cố, chọn SV nếu liên quan, loại/mô tả/minh chứng; xem chi tiết danh sách; ghi reporter và audit.

**Ngoại lệ/tiêu chí nghiệm thu:** Giám thị không có quyền gia hạn/đình chỉ/thu hồi phiên theo policy hiện tại; UI cần tiếp tục rà soát các form staff chung; API chặn trái quyền.

**Truy vết source:** `thi/postgres-runtime.mjs:802` (`handle`); `thi/public/app.js:1399` (`refreshIncidents`); `thi/role-policy.mjs`; `postgres/evidence-storage.mjs`.

**Hiện trạng:** Có code; UI staff còn cần kiểm chứng.



#### FR-LAN-22 — Chủ tịch tiếp nhận, xử lý sự cố

**Actor:** Chủ tịch.  
**Màn hình/entry:** `incidents / incident-actions`.  
**Tiền điều kiện:** Sự cố thuộc campaign/room.

**Luồng chính và hậu điều kiện:** Xem hồ sơ và audit; chuyển status, ghi nội dung xử lý và quyết định; hỗ trợ gia hạn, đình chỉ hoặc thu hồi phiên bằng API riêng.

**Ngoại lệ/tiêu chí nghiệm thu:** Mọi thao tác phải đúng scope; ca đã chốt không thay đổi hồ sơ; Giám thị xem/ghi nhận không có quyền quyết định cuối theo policy hiện tại.

**Truy vết source:** `thi/postgres-runtime.mjs:802` (`handle`); `thi/public/app.js:1399` (`refreshIncidents`); `thi/public/app.js:1542` (`refreshAuditLog`); `thi/role-policy.mjs`.

**Hiện trạng:** Có code.



#### FR-LAN-23 — Chuyển sự cố kỹ thuật tới Admin

**Actor:** Chủ tịch, Giám thị.  
**Màn hình/entry:** `incidents / incident-actions`.  
**Tiền điều kiện:** Ca chưa chốt; có mô tả thiết bị.

**Luồng chính và hậu điều kiện:** POST /api/staff/notify-device; tạo bản ghi kỹ thuật có category Thiết bị, notifyAdmin, reporterRole; liên hệ incidentId nếu có; Admin nhận summary riêng.

**Ngoại lệ/tiêu chí nghiệm thu:** Mô tả ít nhất 8 ký tự; incidentId phải thuộc ca; SV không gọi được; Admin không xem hồ sơ gốc.

**Truy vết source:** `shared/campaign-handoff.mjs:21` (`isEquipmentNotice`); `thi/postgres-runtime.mjs:802` (`handle`); `postgres/multi-room-store.mjs:268` (`adminSystemSummary`).

**Hiện trạng:** Có code; HTTP mock pass.



#### FR-LAN-24 — Gia hạn cá nhân/toàn phòng

**Actor:** Chủ tịch.  
**Màn hình/entry:** `incident-actions`.  
**Tiền điều kiện:** Ca đang diễn ra; lý do và phút cộng hợp lệ.

**Luồng chính và hậu điều kiện:** Cộng thời gian cá nhân hoặc room; cập nhật deadline, audit, refresh tới UI.

**Ngoại lệ/tiêu chí nghiệm thu:** Chỉ role policy CHAIR; không cộng trái phép sau chốt; kiểm tra trạng thái và giới hạn trong handler.

**Truy vết source:** `thi/postgres-runtime.mjs:248` (`deadlineFor`); `thi/postgres-runtime.mjs:802` (`handle`); `thi/public/app.js`.

**Hiện trạng:** Có code.



#### FR-LAN-25 — Thu hồi phiên sinh viên và xử lý kẹt máy

**Actor:** Chủ tịch.  
**Màn hình/entry:** `monitor / chi tiết SV`.  
**Tiền điều kiện:** SV thuộc bundle; có lý do.

**Luồng chính và hậu điều kiện:** POST admin/release-student-login; revoke session đúng role/bundle/code, xóa login, ghi audit; SV có thể đăng nhập lại nếu vẫn đủ điều kiện.

**Ngoại lệ/tiêu chí nghiệm thu:** Không thu hồi phiên của ca khác trùng MSSV; giám thị chưa có quyền thao tác này theo policy hiện tại.

**Truy vết source:** `thi/postgres-runtime.mjs:802` (`handle`); `thi/public/app.js`; `postgres/persistent-auth.mjs`; `thi/role-policy.mjs`.

**Hiện trạng:** Có code.



#### FR-LAN-26 — Đình chỉ/dừng phòng và quyết định toàn phòng

**Actor:** Chủ tịch.  
**Màn hình/entry:** `incident-actions`.  
**Tiền điều kiện:** Ca thuộc phạm vi; lý do/xác nhận nghiệp vụ.

**Luồng chính và hậu điều kiện:** Thực hiện force-stop hoặc quyết định sự cố theo handler; ghi actor và trạng thái kết thúc, audit.

**Ngoại lệ/tiêu chí nghiệm thu:** Không cho Admin hoặc SV thực thi; không đổi kết quả sau chốt; kiểm tra ca và thời lượng cộng.

**Truy vết source:** `thi/postgres-runtime.mjs:802` (`handle`); `thi/role-policy.mjs`; `thi/public/app.js`.

**Hiện trạng:** Có code.



#### FR-LAN-27 — Chốt nội bộ, đóng ca và giải phóng slot

**Actor:** Chủ tịch.  
**Màn hình/entry:** `monitor`.  
**Tiền điều kiện:** Tất cả SV terminal.

**Luồng chính và hậu điều kiện:** POST admin/close với CLOSE_<slot>; buildResult + seal nếu chưa chốt; lưu snapshot archived và internalOnly; giải phóng phòng LAN; revoke giám thị/SV của bundle.

**Ngoại lệ/tiêu chí nghiệm thu:** Chặn nếu có SV còn thời gian; chưa cần biên nhận để mở ca sau, không đồng nghĩa đã bàn giao.

**Truy vết source:** `thi/postgres-runtime.mjs:482` (`buildResult`); `thi/postgres-runtime.mjs:802` (`handle`); `postgres/multi-room-store.mjs:39` (`openMultiRoomStore`).

**Hiện trạng:** Có code; HTTP mock pass.



#### FR-LAN-28 — Khóa bàn giao kết quả theo phòng vật lý

**Actor:** Chủ tịch.  
**Màn hình/entry:** `monitor / results`.  
**Tiền điều kiện:** Ca đã chốt; đủ tất cả ca của physicalCode trong key đã đăng ký.

**Luồng chính và hậu điều kiện:** So danh sách dự kiến từ mọi campaign key đã đăng ký với completed; kiểm pending/active chưa xong; chỉ khi đủ mới cho xuất.

**Ngoại lệ/tiêu chí nghiệm thu:** Ca chưa nhập gói vẫn chặn; đổi slot M1→M2 không vượt khóa. Hiện thiếu đối tượng đợt bàn giao nên key kỳ thi xa trong tương lai có thể chặn ngoài ý muốn.

**Truy vết source:** `shared/campaign-handoff.mjs:32` (`roomReleaseReady`); `postgres/multi-room-store.mjs:39` (`openMultiRoomStore`).

**Hiện trạng:** Có code; giới hạn nghiệp vụ đã biết.



#### FR-LAN-29 — Xuất kết quả .exam và tải lại

**Actor:** Chủ tịch.  
**Màn hình/entry:** `monitor / kết quả`.  
**Tiền điều kiện:** Điều kiện bàn giao đạt, record thuộc campaign.

**Luồng chính và hậu điều kiện:** POST chair/export-result; releaseArchived, giữ exportId/envelope/checksum; encode container UHSXAM01 nén trước mã hóa AES-GCM, trả base64 để browser tải .exam.

**Ngoại lệ/tiêu chí nghiệm thu:** Cùng envelope và checksum được giữ; file .exam có IV mới nên byte toàn file có thể khác; không nhầm checksum envelope với checksum toàn file. Chưa xuất ZIP hàng loạt kết quả .exam.

**Truy vết source:** `thi/postgres-runtime.mjs:482` (`buildResult`); `shared/exam-file.mjs:25` (`encodeExamFile`); `postgres/multi-room-store.mjs:39` (`openMultiRoomStore`); `thi/public/app.js:369` (`downloadExam`).

**Hiện trạng:** Có code; HTTP mock pass.



#### FR-LAN-30 — Nhập biên nhận và đối soát kết quả

**Actor:** Chủ tịch.  
**Màn hình/entry:** `monitor / receipt`.  
**Tiền điều kiện:** Đã có biên nhận Khảo thí, đúng campaign và export record.

**Luồng chính và hậu điều kiện:** POST chair/receipt; unseal exam-receipt, acknowledgeArchived; so identity/checksum, lưu trạng thái bàn giao; có handler tương thích biên nhận active.

**Ngoại lệ/tiêu chí nghiệm thu:** Sai mã gói, checksum, scope hoặc key phải từ chối. Chốt ca nội bộ không được coi như đã nhận biên nhận.

**Truy vết source:** `thi/postgres-runtime.mjs:779` (`verifyReceipt`); `postgres/multi-room-store.mjs:39` (`openMultiRoomStore`); `thi/public/app.js:831` (`refreshRoom`).

**Hiện trạng:** Có code; HTTP mock pass.



#### FR-LAN-31 — Nhật ký và kết quả lịch sử

**Actor:** Chủ tịch; staff scope.  
**Màn hình/entry:** `monitor / timeline`.  
**Tiền điều kiện:** Có ca active/record lưu trữ.

**Luồng chính và hậu điều kiện:** Đọc nhật ký quyết định theo ca, danh sách kết quả đã chốt/xuất/đã biên nhận; chuyển đổi theo room và campaign.

**Ngoại lệ/tiêu chí nghiệm thu:** Không có quyền Admin đọc audit nghiệp vụ; route timeline tồn tại nhưng sidebar Chủ tịch hiện chưa có mục riêng, cần rà UI để thao tác thuận tiện.

**Truy vết source:** `thi/postgres-runtime.mjs:802` (`handle`); `thi/public/app.js:1542` (`refreshAuditLog`); `thi/public/app.js:468` (`renderNavigation`); `postgres/multi-room-store.mjs`.

**Hiện trạng:** Có API; UI cần hoàn thiện.



#### FR-LAN-32 — Endpoint nghiệp vụ cũ còn trong source

**Actor:** Không cấp quyền qua policy mới.  
**Màn hình/entry:** `Không có menu Admin`.  
**Tiền điều kiện:** Chỉ để truy vết code legacy.

**Luồng chính và hậu điều kiện:** Một số /api/admin/import*, assign, cancel, purge, queued, system-incident còn đăng ký route hoặc handler. Các API điều hành có prefix admin nhưng role policy cho CHAIR/PROCTOR phù hợp; 13 endpoint legacy bị DENY toàn bộ.

**Ngoại lệ/tiêu chí nghiệm thu:** Không coi handler có tên admin là quyền Admin; không xem endpoint bị DENY là feature đang sử dụng. Phụ lục route ghi rõ từng trường hợp.

**Truy vết source:** `postgres/routes.mjs`; `thi/role-policy.mjs:17` (`lanRouteAllowed`); `thi/postgres-runtime.mjs:802` (`handle`).

**Hiện trạng:** Legacy/không truy cập theo policy hiện tại.



### 3.3. Hạ tầng và chức năng dùng chung (10 nhóm)

#### FR-SYS-01 — NestJS REST, route inventory và Swagger

**Actor:** Kỹ thuật / client.  
**Màn hình/entry:** `API`.  
**Tiền điều kiện:** Hai runtime PostgreSQL hoạt động.

**Luồng chính và hậu điều kiện:** NestJS controller động từ routes.mjs; API contracts cho Swagger; dispatch vào runtime JS; health kiểm DB; serialize mutation bảo vệ state.

**Ngoại lệ/tiêu chí nghiệm thu:** Không phải toàn bộ nghiệp vụ đã chuyển sang Nest service/module độc lập; docs không phải evidence quyền truy cập. Production bị chặn trong start.mjs.

**Truy vết source:** `postgres/start.mjs`; `postgres/routes.mjs`; `postgres/api-contracts.mjs`; `postgres/dispatch-service.ts`.

**Hiện trạng:** Có code; cần refactor và xác minh bảo mật.



#### FR-SYS-02 — Hai DB PostgreSQL độc lập và migration

**Actor:** Kỹ thuật.  
**Màn hình/entry:** `CLI / DB`.  
**Tiền điều kiện:** Docker DB hoạt động; URL đúng app.

**Luồng chính và hậu điều kiện:** Prisma client adapter pg, schema riêng Khảo thí/Thi LAN, migrate deploy/generate; revision/CAS, indexes, foreign key và transaction; chuyển JSON legacy theo codec.

**Ngoại lệ/tiêu chí nghiệm thu:** Không chia sẻ DB qua mạng giữa hai app; không chỉnh dữ liệu nghiệp vụ trực tiếp Studio; migration cũ giữ nguyên; multi-room vẫn AppMeta.

**Truy vết source:** `postgres/client.mjs:5` (`connect`); `postgres/tables.mjs:126` (`replaceRuntimeTables`); `postgres/stores.mjs`; `postgres/khao-thi/schema.prisma`; `postgres/thi/schema.prisma`.

**Hiện trạng:** Có code; DB thật chưa xác nhận lần này.



#### FR-SYS-03 — Mã hóa trao đổi và kiểm soát tệp

**Actor:** Hai app.  
**Màn hình/entry:** `Import/export`.  
**Tiền điều kiện:** EXAM_TRANSFER_KEY đồng nhất, tối thiểu 32 ký tự.

**Luồng chính và hậu điều kiện:** AES-256-GCM envelope theo kind; SHA-256 checksum; .exam binary có header, IV/tag; ZIP/Excel parser và kiểm CRC32/giới hạn; mã hóa PIN vault; không tải file tùy tiện từ thư mục server.

**Ngoại lệ/tiêu chí nghiệm thu:** CRC32 không phải chữ ký bảo mật; tính toàn vẹn bảo mật do AES-GCM; extension .key chỉ là định dạng, không tự tạo mã hóa; secret cần bảo vệ.

**Truy vết source:** `khao-thi/secure.mjs`; `thi/secure.mjs`; `shared/exam-file.mjs`; `shared/office-xlsx.mjs`; `shared/request-limits.mjs`.

**Hiện trạng:** Có code; security audit thật chưa chạy.



#### FR-SYS-04 — Realtime và đồng bộ thời gian

**Actor:** 4 role, Khảo thí.  
**Màn hình/entry:** `Ứng dụng`.  
**Tiền điều kiện:** Socket token hợp lệ; HTTP API sẵn sàng.

**Luồng chính và hậu điều kiện:** Socket.IO handshake identity, exam:changed invalidation, polling fallback; maintenance tick; gửi event không chứa answer key.

**Ngoại lệ/tiêu chí nghiệm thu:** Admin LAN bị bỏ qua broadcast exam:changed, poll kỹ thuật riêng; scope broadcast staff/student còn rộng, cần phân phòng/campaign đúng mức.

**Truy vết source:** `postgres/start.mjs`; `thi/postgres-runtime.mjs:2132` (`socketIdentity`); `thi/public/app.js`; `khao-thi/public/app.js`.

**Hiện trạng:** Có code; chưa tối ưu realtime scope.



#### FR-SYS-05 — Lưu minh chứng và dữ liệu lịch sử

**Actor:** Hai app.  
**Màn hình/entry:** `DB / export`.  
**Tiền điều kiện:** File đã validate.

**Luồng chính và hậu điều kiện:** EvidenceFile content-addressed SHA-256 được dùng trong codec chuẩn hóa; blob inline legacy đọc được; pruning theo tham chiếu; trao đổi giữ nội dung minh chứng.

**Ngoại lệ/tiêu chí nghiệm thu:** Multi-room AppMeta vẫn có thể giữ inline; không tuyên bố mọi tệp đã tách object storage. Không có S3/MinIO trong compose.

**Truy vết source:** `postgres/evidence-storage.mjs`; `postgres/office-codec.mjs`; `postgres/lan-codec.mjs`; `postgres/multi-room-store.mjs`.

**Hiện trạng:** Có code; chuẩn hóa chưa toàn diện.



#### FR-SYS-06 — Docker, local runtime và Prisma Studio

**Actor:** Kỹ thuật.  
**Màn hình/entry:** `CLI`.  
**Tiền điều kiện:** Node 24.15+, Docker, .env, dependencies.

**Luồng chính và hậu điều kiện:** Docker office-db/lan-db, app profiles, k6 load; host dev hoặc Docker apps; npm all/dev/studio launcher 4/2/2 tabs; Studio 5555/5556 với --browser none.

**Ngoại lệ/tiêu chí nghiệm thu:** Host dev và Docker app không chạy cùng port; không xóa volume; khi image dùng COPY source, cần rebuild app image khi apply patch.

**Truy vết source:** `postgres/compose.yaml`; `postgres/Dockerfile`; `postgres/launch.mjs`; `scripts/dev-tabs.mjs` (không tìm thấy đường dẫn — cần xác minh); `package.json`; `postgres/package.json`.

**Hiện trạng:** Có code; Windows/Docker chưa chạy tại đây.



#### FR-SYS-07 — CLI seed, simulate, backup, cleanup, integrity

**Actor:** Kỹ thuật.  
**Màn hình/entry:** `CLI`.  
**Tiền điều kiện:** Có dữ liệu phù hợp và quyền DB.

**Luồng chính và hậu điều kiện:** Setup env, status/inspect, snapshot, clean/seed, cascade preview/apply, simulator, tạo mẫu và dataset; check integrity và rehearsal.

**Ngoại lệ/tiêu chí nghiệm thu:** Không reset DB production; preview trước apply; các lệnh legacy single-room/simulator cần rehaul theo key và AppMeta.

**Truy vết source:** `postgres/db-operations.mjs`; `postgres/db-integrity.mjs`; `postgres/inspect-db.mjs`; `postgres/simulate-lan.mjs`; `scripts/transfer.mjs`.

**Hiện trạng:** Có code; chưa kiểm chứng mọi lệnh.



#### FR-SYS-08 — Testing, CI và phát hành source

**Actor:** Kỹ thuật.  
**Màn hình/entry:** `CLI/GitHub Actions`.  
**Tiền điều kiện:** Node/dependencies/Docker phù hợp.

**Luồng chính và hậu điều kiện:** 12 test scope FE/BE/DB × app/all; static, Jest, Supertest, PostgreSQL tạm, Playwright, k6, npm audit, Docker smoke; root workflow và package-delivery.

**Ngoại lệ/tiêu chí nghiệm thu:** Không dùng DB nghiệp vụ cho test; lỗi trả exit code; static còn 1 fail legacy, full CI chưa chạy.

**Truy vết source:** `scripts/test-plan.mjs`; `scripts/run-tests.mjs`; `postgres/run-real-tests.mjs`; `../tests/repository-contract.test.mjs`; `../.github/workflows/exam-platform-ci.yml`.

**Hiện trạng:** Có code; chưa CI xanh.



#### FR-SYS-09 — Frontend Next.js ứng viên và design system

**Actor:** Kỹ thuật / người dùng.  
**Màn hình/entry:** `/next/office; /next/student; /next/lan`.  
**Tiền điều kiện:** Build static export nếu có.

**Luồng chính và hậu điều kiện:** Next.js/React/TS/Tailwind ứng viên; API client, components; server static handler CSP; /next/lan redirect /admin, giao diện chính vẫn HTML/CSS/JS và shared UI.

**Ngoại lệ/tiêu chí nghiệm thu:** Không coi Next.js đã thay thế toàn bộ legacy UI; build/browser chưa xác nhận; không triển khai hai Admin UI lệch nhau.

**Truy vết source:** `frontend/app/office/page.tsx`; `frontend/app/student/page.tsx`; `frontend/app/lan/page.tsx`; `postgres/frontend-static.mjs`; `ui/components.js`.

**Hiện trạng:** Một phần/ứng viên.



#### FR-SYS-10 — Đo và tối ưu import/export

**Actor:** Hai app / kỹ thuật.  
**Màn hình/entry:** `handoff / API / CLI`.  
**Tiền điều kiện:** Cùng dataset; đo trước/sau, không giảm kiểm tra bảo mật.

**Luồng chính và hậu điều kiện:** Request-local cache PIN, bounded parallel KDF, native CRC32, level 1 khi nén gói/EXAM, batch duplicate check, Server-Timing prepare/zip/persist và validate/store; benchmark synthetic.

**Ngoại lệ/tiêu chí nghiệm thu:** Không tuyên bố SLA hoặc speedup E2E khi chưa đo DB thật; body upload hiện base64 JSON và synchronous ZIP; CPU/memory/queue cần load test.

**Truy vết source:** `khao-thi/room-pins.mjs`; `khao-thi/campaign-export.mjs`; `shared/office-xlsx.mjs`; `shared/exam-file.mjs`; `scripts/benchmark-transfer.mjs`.

**Hiện trạng:** Mới PERF-ROLE-07; static/benchmark pass.



## 4. Phân quyền và các quy tắc bất biến

| Thao tác | Admin | Chủ tịch | Giám thị | Sinh viên |
|---|---|---|---|---|
| Đăng ký key/cấp Chủ tịch | Có | Không | Không | Không |
| Tổng quan thiết bị và thông báo kỹ thuật | Có | Không qua API Admin | Không qua API Admin | Không |
| Tổng quan kỳ thi và gói chờ | Không | Campaign mình | Không | Không |
| Nhập ZIP/JSON/XLSX, gán slot | Không | Campaign mình | Không | Không |
| Giám sát roster/ca | Không | Campaign mình | Bundle mình | Không |
| Mở ca, gia hạn, force-stop, close | Không | Campaign mình | Không | Không |
| Sự cố gốc và minh chứng | Không | Campaign mình | Bundle mình | Cá nhân qua API student |
| Ghi nhận sự cố staff/notify device | Không | Campaign mình | Bundle mình | Không |
| Quyết định sự cố/thu hồi phiên | Không | Campaign mình | Không | Không |
| Chốt/xuất kết quả/biên nhận | Không | Campaign mình | Không | Không |
| Làm bài, đánh dấu, nộp | Không | Không | Không | Cá nhân đúng bundle |

Nguồn chuẩn backend `thi/role-policy.mjs`, kết hợp `asRoomStaff`, `asUser`, `sessionFor` trong runtime. Các route có prefix `/api/admin/` vẫn có thể là thao tác của Chủ tịch; không suy ra quyền từ tên URL. Phụ lục có 57 route LAN và role-policy đánh giá cho từng route trong điều kiện campaignId khớp. 13 route cũ bị deny với cả bốn role; không tính là feature khả dụng. Public /auth flow vẫn có kiểm credential, không phải quyền truy cập tùy ý.

### 4.1. Phòng, ca, phiên

- Một môn có một đề mới trong một kỳ; roster kỳ thi dùng chung, phân phòng theo môn. Phòng vật lý không có ca chồng thời gian; slot LAN không chứa hai ca active.
- Gói đã phát hành không đổi bundleId/envelope; PIN cũ không được tạo lại vô cớ. Mỗi ca có đúng hai giám thị; quyền theo bundleId.
- Chủ tịch gắn campaignId. Student/proctor session gắn bundleId. Mã SV trùng ở các kỳ khác không đồng nghĩa cùng phiên. API phải kiểm scope ở server, không tin URL hoặc header do client gửi.
- Đề của SV chỉ có lựa chọn đảo, không có correctIndex. Điểm trắc nghiệm dựa trên original choice. Phiên thu hồi phải đúng scope.
- Admin chỉ nhận sự cố có cờ thông báo từ staff, không lộ báo cáo SV gốc. Giao diện Admin chỉ 3 mục; badge role từ API auth/me, không phải role dropdown hay tên tài khoản.

### 4.2. Máy trạng thái ở mức nghiệp vụ

| Đối tượng | Trạng thái chính | Điều kiện chuyển |
|---|---|---|
| Đề | DRAFT → LOCKED | Đúng môn/ma trận, giỏ không trùng, chưa khóa nguồn |
| Gói Khảo thí | Chưa xuất → xuất → nhận kết quả | Đề đủ điều kiện, khóa, nhận `.exam` đúng identity |
| Key | Chưa cấp → manifest đã cấp → đăng ký LAN | Đủ ca/lịch; không sửa manifest sau phát hành; chưa có lifecycle revoke |
| Gói LAN | Pending → assigned → active → finalized/archived → released → acknowledged | Đúng key/scope, slot trống, terminal SV, toàn phòng đủ ca, receipt khớp |
| Attempt | WAITING/IN_PROGRESS → SUBMITTED/AUTO_SUBMITTED/ABSENT/DISQUALIFIED | Mở ca, nộp/hết giờ/quyết định; terminal không chỉnh đáp án |
| Điểm | Chưa ghi → INITIAL → APPEAL... | Bài đã nộp, expectedVersion, lý do và thang hợp lệ |

Không có enum DB bắt buộc cho mọi trạng thái: phần lớn được mã hóa String/JSON và validate ở runtime. Các tên finalized/released/acknowledged là mô tả nghiệp vụ; xem `exports`, `internalOnly`, `archived`, `acknowledged` trong store để xác định field thật.

## 5. Đặc tả dữ liệu và giao tiếp

### 5.1. Khảo thí — 19 model Prisma

| Model | Vai trò |
|---|---|
| Subject | Môn và CĐR trong data JSON |
| Question | Môn, CĐR, difficulty, type, stem, version và nội dung JSON |
| ExamMatrix | Ma trận reusable |
| Campaign | Kỳ thi, lịch tổng thể, trạng thái, snapshot |
| CampaignSubject | Liên kết môn với kỳ, lịch/thời lượng |
| Student / Proctor / CampaignOperator | Roster và dữ liệu operator legacy |
| ExamRoom | Ca/phòng, physicalCode và khóa |
| RoomStudent / RoomProctor | Liên kết phân phòng, position, constraints theo campaign |
| ExamPaper | Đề theo kỳ/môn (chi tiết JSON), status |
| ResultImport | Kết quả nguồn, exportId, roomId, snapshot |
| ResultVersion | Phiên bản điểm, scoreHundredths, maxScoreHundredths, reason, actor |
| AuditLog | Nhật ký, không ghi đè lịch sử |
| AppMeta | Nháp, version schema và metadata |
| AuthSession | Session refresh, credentialTag, expiration |
| EvidenceFile | Blob minh chứng dạng base64, SHA-256 id |
| StoreRevision | Revision DB |

### 5.2. Thi LAN — 12 model Prisma

| Model | Vai trò |
|---|---|
| RoomSession | Snapshot single-room legacy |
| StudentAttempt | Bài thi, trạng thái, thời gian |
| AttemptAnswer | Câu trả lời original choice, version |
| StudentPresence | Hiện diện, phiên đăng nhập, thời gian |
| RoomIncident / RoomAudit | Sự cố và audit |
| ResultExport | Kết quả/envelope/checksum |
| CanceledPackage | Snapshot ca hủy legacy |
| AppMeta | Multi-room state `lan-multi-room-v1` đang dùng |
| AuthSession | Session role/bundle/campaign, refreshHash |
| EvidenceFile | Minh chứng content-addressed (codec legacy/normalized) |
| StoreRevision | Revision |

**Cảnh báo kiến trúc:** Prisma schema nhiều bảng không có nghĩa mọi nghiệp vụ multi-room đang ghi trực tiếp các bảng đó. `openMultiRoomStore` đọc/ghi `AppMeta`, giữ `rooms`, `archived`, `accounts`, `pendingPackages` trong JSON; `saveStudent` còn save snapshot lớn. `openLanStore` và delta helper vẫn tồn tại cho tương thích/kiểm thử. Không nhầm trạng thái schema với mức chuẩn hóa runtime.

Phụ lục đính kèm toàn bộ hai schema và danh sách 14 migration SQL (6 Khảo thí + 8 LAN), cùng mô tả transaction và vị trí. Bản PERF-ROLE-07 không đổi schema/migration/lockfile.

### 5.3. Hợp đồng tệp trao đổi

| Định dạng | Actor tạo → nhận | Nội dung và ràng buộc |
|---|---|---|
| `.key` | Khảo thí → Admin | encrypted JSON envelope kind exam-campaign-key, manifest v1; không có đáp án/PIN; validate AES-GCM trước sử dụng |
| `.json` gói | Khảo thí → Chủ tịch | encrypted exam-package envelope chứa bundle/campaign/room/paper/roster/PIN hash |
| `.xlsx` gói | Khảo thí → Chủ tịch | workbook container chứa encrypted envelope; không phải workbook đề thi plaintext |
| `.zip` gói | Khảo thí → Chủ tịch | 1–100 JSON gói, tối đa 40.000.000 byte nén / 45.000.000 byte tổng giải nén / 9.000.000 byte mỗi entry; batch không trộn campaign |
| `.exam` | Chủ tịch → Khảo thí | magic UHSXAM01, IV 12 byte, auth tag 16 byte, dữ liệu deflate trước AES-256-GCM, AAD theo kind; envelope bên trong giữ nguyên checksum |
| `.receipt.json` | Khảo thí → Chủ tịch | exam-receipt envelope, identity và checksum đúng kết quả đã nhập |
| `.xlsx` PIN | Khảo thí → người cấp phát | PIN nhạy cảm; không gửi công khai; vault và hash kiểm tra nhất quán |
| `.docx`/`.xlsx` mẫu, ngân hàng, báo cáo | Khảo thí ↔ tệp văn phòng | parser OOXML local, không chạy macro; báo cáo công khai khác export nội bộ |

CRC32 native của ZIP phát hiện lỗi truyền/nén; **không** dùng CRC32 thay cho AES-GCM authentication. `.key` vẫn là envelope mã hóa với phần mở rộng mới, không phải private key PEM. File `.exam` tải lại có thể khác byte do IV mới; checksum đối soát là envelope đã chốt, không phải hash toàn file .exam.

### 5.4. API và giao diện

API registry gồm **88 route Khảo thí + 57 route LAN = 145**. Không tính socket/static route/Swagger vào tổng REST này. `postgres/routes.mjs` đăng ký, `api-contracts.mjs` mô tả contract, `start.mjs` tạo controller, `dispatch-service.ts` điều phối, hai runtime thực thi. `SOURCE_TRACEABILITY.md` liệt kê từng method/path, role, handler và trạng thái legacy. Các response lỗi dùng HTTP 400/401/403/404/409/413/429/500/503 theo handler; không phải mọi trường hợp đều có schema Swagger cụ thể.

## 6. Yêu cầu phi chức năng (NFR) và tiêu chí kiểm chứng

| ID | Yêu cầu | Hiện trạng và tiêu chí |
|---|---|---|
| NFR-01 | Xác thực, least privilege | JWT/refresh persistent, Argon2id, scrypt tương thích; role/campaign/bundle kiểm server. Chạy full role matrix âm/dương và truy cập chéo, không chỉ UI. |
| NFR-02 | Bí mật và tính toàn vẹn | AES-GCM, SHA-256, PIN vault, no-store/CSP, validate media/ZIP; giữ EXAM_TRANSFER_KEY. Chưa chứng minh quản lý key production hoặc rotate key. |
| NFR-03 | Bảo vệ tải file | Native CRC32, giới hạn ZIP, rate limit POST đắt tiền cả route mới; không throttle student/heartbeat. Chạy test file hỏng, zip vượt giới hạn, request burst. |
| NFR-04 | Hiệu năng import/export | Giảm phép KDF trùng, bounded 4, batch store, level 1, Server-Timing. Mục tiêu đề xuất sau UAT: đo 3 lượt trở lên cùng dataset, tách lần đầu và re-download; kỳ thi 78 SV × 3 môn p95 export <= 10s trên máy mục tiêu nếu khả thi. Mục tiêu chưa được xác nhận; không tự giảm hash để đạt. |
| NFR-05 | Đồng thời 5 phòng | 5 slot, heartbeat, CAS/revision, queue serialize. Cần load 5 phòng × số SV thực tế, lưu đáp án đồng thời, mất kết nối; chưa benchmark đầy đủ. |
| NFR-06 | Toàn vẹn transaction | Không nhập/export batch dở dang; preserve audit, score history, envelope. Mock HTTP pass, cần real DB rollback/lock contention, crash/restart. |
| NFR-07 | Khả năng phục hồi | Session refresh, reconnect, auto-submit, restore state từ PostgreSQL. Chưa chứng nhận RPO/RTO hoặc mất điện; cần backup/restore rehearsal. |
| NFR-08 | Bảo mật truyền tải | TLS tùy chọn LAN; CSP và file allowlist. Cần bắt buộc TLS trong deployment thật, xem lại Swagger/admin token, secret rotation và log. |
| NFR-09 | Dễ vận hành | npm all/dev/studio, port rõ, health endpoint, version badge, docs; giữ DB volumes; kiểm Windows Terminal. |
| NFR-10 | Kiểm thử và truy vết | 12 test scope, CI quality gate, mã feature, file map và API appendix; khi sửa cập nhật FILE_SYSTEM_MAP.md và regression test. |
| NFR-11 | Giao diện đúng role | Badge từ server, canonical route, xác minh phiên trước mở UI; Admin 3 menu; kiểm reload/logout/back/URL chéo; Playwright chưa chạy thật. |
| NFR-12 | Khả năng mở rộng/bảo trì | Tách app/DB có thật; cần chuẩn hóa multi-room persistence, tách domain services và FE mới; không khẳng định scale ngang do shared mutable state. |
| NFR-13 | Privacy | Admin không xem dữ liệu SV, payload LAN bỏ PII không cần; file PIN và kết quả nhạy cảm; backup và logs kiểm quyền. Retention policy production chưa chốt. |

## 7. Tiến độ và kết quả kiểm thử

### 7.1. Lịch sử phát triển được giữ trong FILE_SYSTEM_MAP.md

| Mốc | Nội dung | Mức xác nhận |
|---|---|---|
| AUDIT-BASELINE-01 | Rà source, role policy, checksum, test và CI | Baseline static, một số lỗi cũ |
| RETIRE-PROTOTYPE-02 | Bỏ Prototype và phụ thuộc root, hợp nhất CI | Đã có trong full source |
| SCRIPT-MATRIX-03 | npm all/dev/studio, 12 test scope | Repository tests |
| HOTFIX-CAMPAIGN-ZIP-04 | Sửa ReferenceError papersForRoom, thống nhất xuất riêng/batch | Regression HTTP mock |
| HANDOFF-KEY-05 | Key → Admin → Chủ tịch; nhập ZIP, 5 slot, đóng ca, bàn giao, notify device | HTTP mock trao đổi 2 app |
| ADMIN-KEY-UI-06 | Menu Admin, .key, Next redirect, Studio không mở browser | Static; chưa real browser |
| PERF-ROLE-07 | Tối ưu KDF, ZIP, batch, timing, rate limit, badge/restore và revision | Static/HTTP mock/CPU benchmark lần này |

### 7.2. Kết quả thực thi tại baseline này

| Bộ | Kết quả | Giới hạn |
|---|---:|---|
| Root repository contract | 6/6 | Node 22.16.0 |
| Full static/unit | 254/255 | 1 fail compatibility legacy, HTTP 200 thay vì 404 |
| Frontend Thi LAN static | 23/23 | Không có browser thật |
| Backend scope Khảo thí/LAN | 54/54; 150/150 | Các lần chạy scope trước kiểm tra CRC cuối; scope có shared tests |
| HTTP handoff mock | PASS trong full static | Hai runtime, Prisma giả lập |
| ZIP CPU benchmark | Có số liệu ở TRANSFER_PERFORMANCE_07.md | Không bao gồm Argon2 thật, DB, mạng, queue |
| Real PostgreSQL, migration deploy, Jest đầy đủ, Next build, Playwright, k6, npm audit, GitHub Actions | Chưa xác nhận | Môi trường thiếu Docker/Node 24/dependencies |

Lỗi còn lại: `postgres/tests/compatibility.test.mjs` bao bọc fixture LAN cũ single-room; route không tồn tại trả 200 thay vì 404 do matcher một segment. Không tắt test để báo xanh. Cần kiểm lại tập `LAN_ROOM_CODES`, path contract và cập nhật fixture theo bốn role trước khi chốt full CI.

### 7.3. Bộ tiêu chí UAT bắt buộc trước thi thật

| ID | Kịch bản | Kết quả mong đợi |
|---|---|---|
| UAT-01 | Admin đăng nhập trực tiếp /admin, refresh, back, logout, login role khác | 3 menu kỹ thuật, đúng badge, API role không bị vượt |
| UAT-02 | Key hợp lệ, key sai secret, file bị sửa, key trùng | Chỉ key hợp lệ cấp/giữ đúng Chủ tịch; không tạo account chéo |
| UAT-03 | Campaign 3 môn, 78 SV, 9 phòng, một đề DRAFT | ZIP chỉ chứa gói đủ điều kiện, re-download giữ identity/PIN |
| UAT-04 | Khóa đề môn tiếp theo rồi xuất lại | Xuất thêm gói mới; không khóa sai toàn kỳ |
| UAT-05 | Nhập ZIP 6+ ca nhiều ngày, gói sai campaign, CRC sai, trùng ca | Valid batch staged, invalid batch không ghi một phần |
| UAT-06 | 5 slot hoạt động, gán phòng vật lý trùng | Chặn slot/physicalCode bận; ca chờ vẫn lưu |
| UAT-07 | SV cùng mã ở hai ca, GIAMTHI khác room, Chủ tịch khác kỳ | Session/API không truy cập chéo; thu hồi đúng bundle |
| UAT-08 | Mở ca, lưu answer liên tục, version stale, reconnect | Đáp án/đảo đề đúng, không mất câu đã server xác nhận |
| UAT-09 | Sinh viên báo thiết bị, staff notify | Admin chỉ thấy thông báo staff, không thấy hồ sơ gốc |
| UAT-10 | Gia hạn, hết giờ, đình chỉ, kẹt phiên | Deadline/terminal/actor chính xác, không ảnh hưởng ca khác |
| UAT-11 | Chốt ca còn SV chưa nộp và ca đã kết thúc | Chặn khi còn active; đóng khi đủ, mở slot ca sau |
| UAT-12 | Ca sau cùng phòng chưa nhập, ca khác kỳ đã đăng ký | Chặn release tới khi đủ tất cả expected ca |
| UAT-13 | Xuất .exam, nhập, nhập trùng, receipt sai và đúng | Giữ checksum/envelope, không import trùng, receipt đúng |
| UAT-14 | Điểm initial/appeal, CAS stale, đổi thang | Giữ lịch sử, chỉ ghi khi hợp lệ |
| UAT-15 | Archive khi thiếu kết quả, đủ và qua lịch | Chặn thiếu, lưu trữ an toàn, ngân hàng giữ nguyên |
| UAT-16 | Dừng server, mất kết nối, restart DB và app | Phiên/bài đã lưu phục hồi theo thiết kế; log lỗi, không reset DB |
| UAT-17 | Benchmark first export/re-download + import preview/confirm | Lấy Server-Timing, latency và peak RAM, không giảm security |
| UAT-18 | Docker build, app health, Studio 2 cổng | Đúng revision, không mở browser tự động, không thay dữ liệu |

## 8. Backlog/rủi ro và lộ trình đề xuất

| Ưu tiên | Vấn đề | Công việc cần thực hiện |
|---|---|---|
| P0 trước thi thật | Multi-room AppMeta lưu snapshot lớn | Thiết kế bảng campaign/session/roster/attempt/answer/presence/incident, migration an toàn, transaction nhỏ theo ca; đo tải |
| P0 | Thiếu chứng nhận đồng thời 5 phòng và DB thật | E2E, k6, test mất mạng/điện, backup/restore, latency p95 |
| P0 | Legacy test 200/404 và fixture cũ | Xác định contract path phòng thật, cập nhật fixture đúng 4 role, giữ regression coverage |
| P1 | Lifecycle key/đợt bàn giao | Revoke/reissue có audit; khóa lịch đúng revision; scope release theo đợt, không chặn vô hạn khi phòng dùng ở kỳ xa |
| P1 | Khóa/quyền Giám thị cần chốt | Quyết định có cho phép xử lý thông thường/thu hồi phiên theo phòng hay không; hiện chỉ Chủ tịch được quyết định |
| P1 | UI staff chung còn panel/route timeline/legacy | Playwright role từng menu, loại control không cấp quyền, kiểm direct path/back/reload |
| P1 | Security hardening | Tách admin bearer khỏi signing secret, HTTPS/TLS, bảo vệ Swagger, IP + account throttling, kiểm dependency, secret rotation |
| P1 | Import preview-confirm gửi lại payload lớn | Đo thực tế; nếu cần upload token short-lived, hash, scope, revalidate DB, giới hạn RAM/TTL; không bỏ xác thực batch |
| P1 | Synchronous ZIP và dispatch queue | Tách công việc CPU nặng sang worker/stream với backpressure nếu benchmark chỉ ra cần; tránh giữ queue thi LAN quá lâu |
| P2 | Next.js candidate chưa hoàn thiện | Chuyển FE sau khi nghiệp vụ và DB ổn định; UI chính vẫn JS |
| P2 | Bulk export nhiều kết quả .exam | Thiết kế manifest và receipt nhiều kết quả nếu nghiệp vụ cần |
| P2 | Script legacy / simulator | Đồng bộ toàn bộ flow theo key, campaignId, 4 role và AppMeta; bỏ route deny sau migration/test |

## 9. Quy trình áp dụng, phát triển và kiểm tra

1. Sao lưu Git, .env và DB; dừng app cũ. Apply patch tại repository root, không thêm một tầng thư mục ZIP.
2. Nếu chạy host: `npm run dev` (2 tab) hoặc `npm run all` (4 tab). Nếu Docker apps: `npm run docker:system:up` để build lại image; không dừng/xóa volume. Không đồng thời host và container cùng cổng.
3. Kiểm `Invoke-RestMethod http://localhost:3001/api/health`: sourceRevision phải là PERF-ROLE-07. Kiểm HTTP HTML `/admin` có `active-role-badge` và script version; Ctrl+F5, đăng xuất rồi đăng nhập Admin.
4. Nếu DB đã setup ở baseline cũ, lần này không cần migrate/seed/reset. Nếu là máy mới/thiếu generated Prisma, dùng `npm run setup:system` và `npm run setup:postgres` theo README.
5. `npm run test:repository`, `npm run test:frontend:thi -- --static`, `npm run test:backend:khaothi -- --static`, `npm run test:backend:thi -- --static`, `npm run test -- --static`; sau đó real tests theo môi trường, `npm run test:roles`, `npm run test:exchange`, `npm run test`.
6. Benchmark: `node exam-platform/scripts/benchmark-transfer.mjs` (CPU synthetic). Đo DevTools Network, headers `Server-Timing`, thời gian browser trên cùng dataset, phân biệt KDF lần đầu vs re-download. Không gửi PIN/secret/log dữ liệu SV.
7. Khi đổi code: cập nhật FR liên quan, file map, test-plan, regression tests, kết quả thực tế. Không đánh dấu PASS cho bước chưa chạy.

**Kết luận hiện trạng:** baseline có đủ hai ứng dụng, phần lớn nghiệp vụ đề thi và bàn giao đã hiện diện trong source, nhưng còn các rủi ro persistence, legacy, load và kiểm thử môi trường thật. Tài liệu này là cơ sở để chốt nghiệp vụ và lập kế hoạch phát triển tiếp, không phải xác nhận hệ thống sẵn sàng thi thật.
