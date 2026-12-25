# Bản đồ chức năng và file — Exam Platform

## Change log — 09/12/2026 — RETIRE-PROTOTYPE-02

Nguồn: repository ZIP `exam-system-source-clean-20261226-005015.zip`. Repository đã flatten: các thư mục ứng dụng (`khao-thi/`, `thi/`, `postgres/`, `frontend/`, `shared/`, `ui/`, `examples/`) nằm trực tiếp ở root. Những mục changelog cũ ghi `exam-platform/` hoặc `../` là đường dẫn lịch sử tại thời điểm thay đổi, không phải đường dẫn hiện tại.

| File / thư mục | Thay đổi |
|---|---|
| `../prototype/` | Loại bỏ 211 file source Prototype, bản ZIP gốc vẫn giữ nguyên. Không xóa database, volume, container hoặc lịch sử Git. |
| `../package.json`, `../package-lock.json` | Root chỉ điều phối Exam Platform, bỏ lệnh Prototype, chuyển `db:up` sang PostgreSQL hai app, giữ alias `dev:all`, `dev:system`, `docker:all:up`, Studio. Thêm test:repository, test:roles, test:ui, dev:plain, install:system. |
| `../scripts/dev-tabs.mjs`, `../scripts/dev.mjs` | Hai launcher chỉ mở Khảo thí/Thi LAN, dùng postgres/launch.mjs, không gọi server legacy; giữ chế độ faculty/testing và tab Status. |
| `../scripts/sync-ports.mjs` | Chỉ đồng bộ cổng 3000/3001; sao lưu cấu hình trước khi ghi. |
| `../scripts/check-all.mjs` | Xóa script điều phối advisory cũ; root check:all chạy repository contract rồi check:system. |
| `../.github/workflows/exam-platform-ci.yml` | Hợp nhất workflow CI, push/PR/manual, kiểm tra source/Jest/Prisma/TS/audit/role/integration/Playwright/Docker/k6/packaging. Không tự deploy. |
| `../.github/workflows/exam-platform-postgres-v2.yml`, `.github/workflows/exam-platform.yml` | Xóa workflow candidate trùng và workflow nested GitHub không thực thi tại repository root. |
| `../tests/repository-contract.test.mjs` | Thêm 3 regression test về cách ly source, npm alias/launcher và CI. |
| `../.gitignore` | Loại bỏ quy tắc reports Prototype; bổ sung quy tắc dữ liệu/credential/build/ZIP. Không untrack hoặc xóa dữ liệu thực tế. |
| `../README.md`, `../HuongDanCaiDat.txt`, `README.md`, `HuongDanCaiDat.txt` | Hướng dẫn root/platform mới; xóa lệnh legacy không tồn tại; kết quả .exam. |
| `scripts/package-delivery.ps1` | Standalone không chứa workflow nested, loại thêm file .exam và tsbuildinfo. |
| `postgres/tests/room-section-ui.test.mjs` | Chỉnh kỳ vọng toolbar 3 nhóm theo HTML/CSS hiện hành (tìm, xuất ZIP, nhập kết quả); không đổi UI. |
| `examples/Mẫu Tài liệu/` | Khôi phục tên thư mục Unicode hợp lệ cho Windows và khớp generate-templates.mjs; giữ nguyên byte của 7 file mẫu. ZIP gốc chứa dấu hỏi không hợp lệ Windows. |
| `frontend/tsconfig.tsbuildinfo` | Xóa cache build, có thể tái sinh. |
| `AUDIT_BASELINE_20261209.md` | Khôi phục báo cáo baseline đã bàn giao trước nhưng thiếu trong ZIP mới. |
| `FILE_SYSTEM_MAP.md` | Bổ sung changelog hiện tại, giữ nguyên nội dung lịch sử. |

Kiểm tra thực thi tại sandbox Node 22.16.0: repository 3/3, source 106/106, PostgreSQL static 80/81 (tổng 189/190); syntax cả 2 app pass; Studio launcher dry-run pass; YAML parse pass. Một test `postgres/tests/compatibility.test.mjs` còn fail tại fixture `lan-contract.fixture.mjs:30` (`/unknown-route` trả 200 thay vì 404). Không skip, không sửa runtime để ép pass. Cần cập nhật mock/kiểm tra route contract theo 4 role. Chưa chạy Node 24.15, DB thực, Docker, PowerShell packaging, Jest, browser, npm audit hoặc GitHub runner. CI chưa xanh; branch protection cần cập nhật required check mới sau khi xác minh trên GitHub. Không sửa migration, compose project name, schema, dữ liệu, runtime 4 role hay UI nghiệp vụ lần này.

## Change log — 09/12/2026 — AUDIT-BASELINE-01

Phạm vi: ZIP standalone, giữ hai app `khao-thi/`, `thi/`. Chi tiết kiến trúc, phân quyền, phát hiện, test và blocker xem `AUDIT_BASELINE_20261209.md`. Không sửa migrations/dữ liệu/volumes. Đây là bản chưa nghiệm thu.

| File | Thay đổi |
|---|---|
| `.github/workflows/exam-platform.yml` | Mới: CI strict, không auto deploy |
| `AUDIT_BASELINE_20261209.md` | Báo cáo kỹ thuật và blocker |
| `FILE_SYSTEM_MAP.md` | Cập nhật changelog |
| `README.md` | Hướng dẫn standalone và .exam |
| `khao-thi/postgres-runtime.mjs` | Giữ envelope gốc khi nhập .exam, xử lý decode lỗi |
| `package.json` | Thêm test:roles |
| `postgres/integration/lan-roles.mjs` | Mới: HTTP integration 5 phòng/2 kỳ thi/4 role |
| `postgres/launch.mjs` | Bỏ tham chiếu Prototype trong thông báo |
| `postgres/run-real-tests.mjs` | Chọn suite --roles trên DB cô lập |
| `postgres/tests/campaign-calendar.test.mjs` | Hiệu chỉnh harness/assertion tương thích source hiện hành; giữ test hành vi |
| `postgres/tests/cutover-contract.test.mjs` | Hiệu chỉnh harness/assertion tương thích source hiện hành; giữ test hành vi |
| `postgres/tests/isolated-load.test.mjs` | Hiệu chỉnh harness/assertion tương thích source hiện hành; giữ test hành vi |
| `postgres/tests/paper-campaign-filter.test.mjs` | Hiệu chỉnh harness/assertion tương thích source hiện hành; giữ test hành vi |
| `postgres/tests/room-section-ui.test.mjs` | Hiệu chỉnh harness/assertion tương thích source hiện hành; giữ test hành vi |
| `scripts/package-delivery.ps1` | Đóng gói map, audit, workflow |
| `tests/docker-isolation-contract.test.mjs` | Hiệu chỉnh harness/assertion tương thích source hiện hành; giữ test hành vi |
| `tests/exam-file.test.mjs` | Mới: tamper/nonce/checksum |
| `tests/lan-role-policy.test.mjs` | Mới: kiểm thử quyền và route coverage |
| `tests/question-import-startup.test.mjs` | Hiệu chỉnh harness/assertion tương thích source hiện hành; giữ test hành vi |
| `tests/uhs-visual-identity.test.mjs` | Hiệu chỉnh harness/assertion tương thích source hiện hành; giữ test hành vi |
| `thi/postgres-runtime.mjs` | Sửa cấp Chair, scope revoke, overview, actor, .exam, gọi policy |
| `thi/role-policy.mjs` | Mới: allowlist RBAC deny-by-default method/path/campaign |

Đã loại khỏi source: `frontend/tsconfig.tsbuildinfo`; thư mục prisma/ rỗng. Hai test sibling repo cha được bỏ; không còn skip. Không tự xóa Prototype ngoài ZIP.

**Kết quả test hiện tại:** 106/106 source; 79/81 static. Hai lỗi còn mở, DB thật/E2E/load/audit chưa chạy. Role policy trong phần changelog và audit ưu tiên hơn mô tả lịch sử bên dưới.

---

## Bản đồ gốc (06/12/2026) — giữ để truy vết


Ngày rà soát gốc: 06/12/2026. Phạm vi lịch sử: source trước khi flatten (không gồm `prototype/`). Các đường dẫn module bên dưới tính tương đối từ repository root hiện tại.

## Kiến trúc cần biết trước

- `khao-thi/` là ứng dụng nghiệp vụ Khảo thí (quản lý môn, câu hỏi, đề, kỳ thi, phòng, bàn giao kết quả), mặc định cổng 3000.
- `thi/` là ứng dụng Thi LAN (nhập gói thi, mở ca, sinh viên làm bài, giám sát và xuất kết quả), mặc định cổng 3001.
- Hai app có runtime nghiệp vụ riêng và hai PostgreSQL riêng; API được NestJS đăng ký động tại `postgres/start.mjs` theo danh sách trong `postgres/routes.mjs`.
- UI đang được phục vụ khi chạy app là `khao-thi/public/*` và `thi/public/*`; mỗi app dùng một `app.js` lớn làm giao diện đơn trang. `frontend/app/*` là Next.js ứng viên/kiểm thử, không phải UI vận hành mặc định theo README/cơ chế backend-first hiện tại.
- Mọi endpoint bên dưới có tiền tố `/api`. `:id`, `:campaignId` là tham số URL. Auth dùng bearer token; endpoint health là ngoại lệ công khai.
- Cột quyền dưới đây thể hiện người dùng chính của chức năng, không phải ma trận phân quyền bảo mật đầy đủ. Thi LAN hiện có bốn role `ADMIN`, `CHAIR`, `PROCTOR`, `STUDENT`; scope kiểm tra tại backend được mô tả ở phần bảo mật.

## 1. Chức năng theo trang / API

| Trang / màn hình | Directory FE | Tính năng | Tính năng con | API Call (bỏ tiền tố `/api`) | Directory BE | Chung | Khảo thí / Admin | Sinh viên | Admin LAN | Đề xuất thêm? | Note |
|---|---|---|---|---|---|---|---|---|---|---|
| Kiểm tra dịch vụ | `khao-thi/public/index.html`, `thi/public/index.html`; `frontend/app/page.tsx` (ứng viên) | Hệ thống | Kiểm tra app và PostgreSQL | `GET health` | `postgres/start.mjs`, `postgres/dispatch-service.ts` | TRUE | TRUE | TRUE | TRUE | Thêm trang trạng thái DB có giải thích dễ hiểu | Next home gọi `/api/health`; API tách app theo tiến trình. |
| Dashboard Khảo thí | `khao-thi/public/app.js` (view `dashboard`) | Tổng quan | Số liệu và trạng thái vận hành | `GET state`, `summary` | `khao-thi/postgres-runtime.mjs`, `khao-thi/store.mjs` | FALSE | TRUE | FALSE | FALSE | — | URL UI legacy `/dashboard`; kiểm tra view map tại `ui/page-routes.js`. |
| Môn học | `khao-thi/public/app.js` (view `subjects`) | Danh mục môn | Tạo/sửa, nhập/xuất Excel, mẫu nhập | `GET subjects/template.xlsx`, `subjects/export.xlsx`; `POST subjects`, `subjects/import/preview`, `subjects/import/apply` | `khao-thi/subject-xlsx.mjs`, `postgres/routes.mjs` | FALSE | TRUE | FALSE | FALSE | — | Có thể gọi view qua `/subject` tương thích URL cũ. |
| Ngân hàng câu hỏi | `khao-thi/public/app.js` (view `questions`) | Câu hỏi | Tạo/sửa/xóa, nhập Word/Excel, xuất Word/Excel, nhập nháp và duyệt | `GET questions/template.docx`, `questions/export.docx`, `questions/template.xlsx`, `questions/export.xlsx`; `POST questions`, `questions/import/*`, `questions/export.*`; `PATCH/DELETE questions/:id` | `khao-thi/postgres-runtime.mjs`, `shared/exam-file.mjs`, `shared/exchange-xlsx.mjs` | FALSE | TRUE | FALSE | FALSE | — | `questions/import/draft` có GET/POST/PUT/DELETE; import batch có preview/draft/commit tùy luồng. |
| Ma trận đề | `khao-thi/public/app.js` (view `matrices`) | Ma trận | Tạo/sửa/nhân bản/lưu trữ, nhập/xuất Excel | `GET matrices/template.xlsx`, `matrices/export.xlsx`, `matrices`, `POST matrices`, `matrices/import/excel`, `matrices/:id/clone`, `matrices/:id/archive`, `PATCH matrices/:id` | `khao-thi/postgres-runtime.mjs`, `shared/exchange-xlsx.mjs` | FALSE | TRUE | FALSE | FALSE | — | Quy tắc cây câu hỏi nằm ở `ui/question-tree.js`, `ui/question-policy.js`. |
| Kỳ thi | `khao-thi/public/app.js` (view `campaigns`) | Tổ chức kỳ thi | Tạo/sửa, danh sách thí sinh/cán bộ, phòng, PIN, khóa dữ liệu, lưu trữ | `GET campaigns/:id/roster`, `campaigns/:id/public-roster.*`, `POST campaigns`, `campaigns/:id/students`, `campaigns/:id/proctors`, `campaigns/:id/rooms/auto`, `campaigns/:id/rooms/reset`, `campaigns/:id/rooms/:roomId/pins.xlsx`, `campaigns/:id/archive`, `PATCH campaigns/:id` | `khao-thi/postgres-runtime.mjs`, `khao-thi/campaign-model.mjs`, `postgres/dispatch-service.ts` | FALSE | TRUE | FALSE | FALSE | — | Quản lý lịch theo môn/kỳ thi; có API import danh sách và xuất roster. |
| Đề thi / barem | `khao-thi/public/app.js` (view `papers`) | Đề thi | Xem trước, tạo đề từ ma trận, khóa đề | `POST papers/preview`, `papers`, `papers/:id/lock`; `PATCH papers/:id`; `GET papers/:id.docx` | `khao-thi/postgres-runtime.mjs`, `khao-thi/official-word.mjs`, `khao-thi/office-word.mjs` | FALSE | TRUE | FALSE | FALSE | — | Barem và câu hỏi được khóa trước khi phân phòng/bàn giao. |
| Phòng thi và bàn giao | `khao-thi/public/app.js` (view `rooms`, `handoff`) | Điều phối thi | Khóa phòng, khóa theo môn, tạo gói/PIN, tải từng gói hoặc ZIP theo kỳ thi | `POST campaigns/:campaignId/rooms/:roomId/lock`, `campaigns/:campaignId/subjects/:subjectId/rooms/lock`, `campaigns/:campaignId/students/:studentId/reissue-pin`, `GET export/:campaignId/:roomId/preview`, `POST export/:campaignId/:roomId`, `POST campaigns/:campaignId/export.zip`, `credentials/export.xlsx` | `khao-thi/postgres-runtime.mjs`, `postgres/office-codec.mjs`, `postgres/lan-codec.mjs` | FALSE | TRUE | FALSE | TRUE | Thêm sơ đồ trạng thái bàn giao theo phòng | ZIP gồm các JSON envelope độc lập cho phòng đã có roster và đề; mỗi gói giữ bundleId/credential đã phát hành. |
| Nhập roster / danh sách | `khao-thi/public/app.js` (thuộc `campaigns`) | Nhập dữ liệu | Nhập danh sách SV, cán bộ coi thi, ma trận, môn học | `GET students/template.xlsx`, `proctors/template.xlsx`, `subjects/template.xlsx`; `POST roster/import/excel`, `matrices/import/excel`, `subjects/import/*` | `khao-thi/subject-xlsx.mjs`, `shared/office-xlsx.mjs`, `khao-thi/postgres-runtime.mjs` | FALSE | TRUE | FALSE | FALSE | — | Kiểm tra trước khi apply thường có endpoint preview. |
| Kết quả / đối soát | `khao-thi/public/app.js` (view `results`) | Kết quả thi | Nhập kết quả từ LAN, xem báo cáo, công khai điểm/danh sách, xuất Excel/Word, biên nhận | `POST results/import/preview`, `results/import`, `GET reports/:id`, `reports/:id.xlsx`, `reports/:id/public.xlsx`, `reports/:id/public.docx`, `campaigns/:id/roster.xlsx`, `POST results/receipt/recover`, `GET results/receipt/:id` | `khao-thi/receipt-recovery.mjs`, `khao-thi/report-subjects.mjs`, `shared/office-xlsx.mjs`, `postgres/office-codec.mjs` | FALSE | TRUE | FALSE | TRUE | — | Có API xem theo phòng/thí sinh và lịch sử phiên bản điểm. |
| Phiên bản điểm | `khao-thi/public/app.js` (view `results`) | Kiểm soát điểm | Tra cứu và ghi nhận phiên bản/chỉnh sửa điểm | `GET reports/:id/score-versions.xlsx`, `POST reports/:id/rooms/:roomId/students/:studentCode/score-versions` | `khao-thi/score-versions.mjs`, `postgres/khao-thi/schema.prisma` | FALSE | TRUE | FALSE | FALSE | Thể hiện lý do/người thao tác rõ trong báo cáo | Có schema và migration riêng để bảo toàn lịch sử. |
| Sự cố Khảo thí | `khao-thi/public/app.js` (view `incidents`) | Sự cố | Xem sự cố, tải minh chứng | `GET incidents/:id/attachment` | `khao-thi/postgres-runtime.mjs`, `postgres/evidence-storage.mjs` | FALSE | TRUE | FALSE | TRUE | — | Phát sinh/ghi nhận sự cố chủ yếu tại app Thi LAN. |
| Đăng nhập Khảo thí | `khao-thi/public/app.js` | Xác thực | Đăng nhập, refresh token, đăng xuất | `POST auth/login`, `auth/refresh`, `auth/logout` | `khao-thi/office-auth.mjs`, `postgres/auth-session.mjs`, `postgres/persistent-auth.mjs` | FALSE | TRUE | FALSE | FALSE | — | Session lưu DB; không thấy luồng đăng ký tài khoản công khai. |
| Nhập gói thi tại LAN | `thi/public/app.js` (view `admin`) | Nhận bàn giao | Nhập tối đa 5 JSON/XLSX hoặc ZIP một lần, lưu chờ và phân từng gói vào phòng trống | `POST admin/package-batch-preview`, `admin/import-batch`, `GET admin/pending-packages`, `POST admin/assign-package`; luồng cũ `admin/package-preview`, `admin/import` vẫn còn | `thi/postgres-runtime.mjs`, `postgres/multi-room-store.mjs`, `shared/office-xlsx.mjs`, `postgres/lan-codec.mjs` | FALSE | FALSE | FALSE | TRUE | — | Bundle chờ nằm trong AppMeta; Admin hoặc Chủ tịch đúng campaign phân phòng sau. PIN Chủ tịch phát theo campaign lúc nhập; PIN giám thị phát lúc gán phòng. |
| Giám sát phòng thi | `thi/public/app.js` (view `monitor`) | Giám sát | Mở ca, xem tiến độ/kết nối, cộng giờ, thu hồi đăng nhập, dừng/đóng ca | `GET room`, `admin/status`; `POST room/start`, `admin/extend`, `admin/extend-room`, `admin/release-student-login`, `admin/force-stop`, `admin/close`, `admin/cancel-package` | `thi/postgres-runtime.mjs`, `thi/student-exam-domain.mjs`, `postgres/dispatch-service.ts` | FALSE | FALSE | FALSE | TRUE | — | Socket.IO phát `exam:changed`; client cũng polling dự phòng. |
| Sinh viên đăng nhập / vào thi | `thi/public/app.js` (view `student`, `exam`) | Dự thi | Đăng nhập bằng mã + PIN, xem lịch/trạng thái, bắt đầu bài | `POST auth`, `auth/refresh`, `auth/logout`; `GET student/entry`, `student/attempt` | `thi/office-auth.mjs`, `thi/postgres-runtime.mjs`, `thi/student-exam-domain.mjs` | FALSE | FALSE | TRUE | FALSE | — | Sinh viên chỉ vào màn hình làm bài khi ca cho phép. |
| Làm bài | `thi/public/app.js` (view `exam`) | Bài thi | Lưu đáp án, đánh dấu, chuyển câu, heartbeat, nộp bài | `POST student/answer`, `student/mark`, `student/navigate`, `student/heartbeat`, `student/submit` | `thi/student-exam-domain.mjs`, `thi/postgres-runtime.mjs`, `postgres/thi/schema.prisma` | FALSE | FALSE | TRUE | FALSE | — | Lưu đáp án có `expectedVersion` để tránh ghi đè xung đột; server không gửi đáp án đúng. |
| Báo sự cố sinh viên | `thi/public/app.js` (view `student`) | Hỗ trợ khi thi | Gửi/xem phản ánh, xem trạng thái | `GET student/incidents`; `POST student/incidents` | `thi/postgres-runtime.mjs`, `postgres/evidence-storage.mjs` | FALSE | FALSE | TRUE | TRUE | — | Một phần tác vụ xử lý sự cố nằm ở Admin LAN. |
| Sự cố / minh chứng LAN | `thi/public/app.js` (view `incidents`, `incident-actions`) | Quản lý sự cố | Ghi nhận, đính kèm tệp, tiếp nhận/xử lý, đình chỉ | `GET admin/incidents`, `incidents/:id`; `POST admin/incident`, `incidents/status` | `thi/postgres-runtime.mjs`, `postgres/evidence-storage.mjs` | FALSE | FALSE | FALSE | TRUE | — | Có kiểm soát loại/tệp minh chứng và thao tác nhạy cảm cần xác nhận. |
| Nhật ký LAN | `thi/public/app.js` (view `timeline`) | Kiểm toán | Xem audit log thao tác quản trị | `GET admin/audit` | `thi/postgres-runtime.mjs`, `postgres/tables.mjs` | FALSE | FALSE | FALSE | TRUE | — | Route có trong inventory hiện tại; endpoint được giới hạn cho role vận hành phù hợp. |
| Xuất kết quả tại LAN | `thi/public/app.js` (view `results`) | Bàn giao kết quả | Xuất JSON/XLSX, biên nhận, nhập biên nhận Khảo thí | `POST admin/export-results`, `admin/export-results-xlsx`, `admin/receipt`, `admin/receipt-xlsx` | `thi/postgres-runtime.mjs`, `postgres/lan-codec.mjs`, `shared/exchange-xlsx.mjs` | FALSE | FALSE | FALSE | TRUE | — | Kết quả mã hóa/đóng gói trước khi chuyển về Khảo thí. |
| Trợ giúp | `khao-thi/public/app.js`, `thi/public/app.js` (view `help`) | Hướng dẫn | Quy trình thao tác và bàn giao | Không gọi API nghiệp vụ | `khao-thi/public/index.html`, `thi/public/index.html`, `ui/*` | TRUE | TRUE | TRUE | TRUE | — | Nội dung nằm trong UI tĩnh và/hoặc JS, chưa phải trang Next độc lập. |
| Giao diện Next.js thử nghiệm | `frontend/app/*` | UI ứng viên | Home, Khảo thí, Thi LAN, Sinh viên | Dùng cùng `/api/*` qua `frontend/lib/api.ts` | `postgres/frontend-static.mjs`, `postgres/start.mjs` | TRUE | TRUE | TRUE | TRUE | Chỉ định rõ tiêu chí chuyển Next thành UI chính | Gồm `page.tsx`, `office/page.tsx`, `lan/page.tsx`, `student/page.tsx`; đường dẫn UI được phục vụ dưới `/next/`. |

## 2. Bản đồ thư mục và vai trò file

### Thư mục gốc repository `exam-system/`

| File / thư mục | Vai trò |
|---|---|
| `README.md` | Kiến trúc, quy trình khởi động, dữ liệu, bàn giao và lưu ý môi trường. |
| `HuongDanCaiDat.txt` | Hướng dẫn cài đặt cho người dùng/vận hành. |
| `package.json` / `package-lock.json` | Lệnh tổng cấp (dev, DB, seed, test, Docker) và khóa phiên bản dependency. |
| `compose.yaml`, `.dockerignore`, `.gitignore` | Điều phối Docker ở root (nếu dùng), loại trừ build/context và quy tắc Git. |
| `frontend/` | Next.js UI ứng viên và client gọi API. |
| `postgres/` | NestJS API, kết nối PostgreSQL, persistence, schema/migration, Docker, test và kiểm thử tải. |
| `khao-thi/` | Nghiệp vụ/UI/backend runtime Khảo thí. |
| `thi/` | Nghiệp vụ/UI/backend runtime Thi LAN. |
| `shared/` | Tiện ích nghiệp vụ và bảo vệ dùng chung giữa hai ứng dụng. |
| `ui/` | Hệ thống thiết kế, quy tắc điều hướng/ngày/cây câu hỏi và tài sản nhận diện. |
| `scripts/` | Thiết lập môi trường, dữ liệu mẫu, tạo template, mô phỏng, đóng gói và chuyển đổi. |
| `tests/` | Kiểm tra source/contract/giao diện và tính cô lập môi trường. |
| `examples/` | Mẫu Word/Excel, dữ liệu giả lập phục vụ nhập liệu/demo. Các file theo từng môn là fixture, không phải mã chạy. |
| `prisma/` | Thư mục Prisma cấp root; hiện không có file được `rg --files` liệt kê. Schema thực tế ở `postgres/{khao-thi,thi}/`. |
| `data/` | Có `exam-platform-studio.db`; tên cho thấy file SQLite phục vụ công cụ Studio/di sản, không phải PostgreSQL runtime theo README. Cần xác minh nguồn trước khi xóa. |
| `outputs/ui-verified/` | Ảnh chụp và `report.json` sinh từ quy trình xác minh UI; artifact, không phải runtime. |

### `frontend/` (Next.js ứng viên)

| File | Vai trò |
|---|---|
| `app/page.tsx` | Trang chọn ứng dụng sau khi gọi health. |
| `app/layout.tsx`, `app/globals.css` | Khung HTML chung và stylesheet. |
| `app/office/page.tsx` | Giao diện Khảo thí thử nghiệm: môn, câu hỏi, ma trận, kỳ thi, đề, phòng và kết quả. |
| `app/lan/page.tsx` | Giao diện Admin LAN: nhập gói, giám sát, sự cố, audit và bàn giao. |
| `app/student/page.tsx` | Giao diện sinh viên: vào thi, làm bài, lưu đáp án, heartbeat, sự cố. |
| `components/common.tsx` | Thành phần dùng chung: login, portal/session, thông báo, bảng, form và khung trang. |
| `components/imports.tsx` | Thành phần phục vụ nhập dữ liệu. |
| `lib/api.ts` | Fetch client, session/refresh token, bearer auth, upload/download file. |
| `lib/office.ts` | Kiểu/helper nghiệp vụ phía Khảo thí. |
| `package.json`, `package-lock.json` | Dependency Next và script frontend. |
| `next.config.ts`, `postcss.config.mjs`, `tsconfig.json`, `next-env.d.ts` | Cấu hình Next, PostCSS, TypeScript và kiểu môi trường. |

### `postgres/` (API, persistence và vận hành)

| File / nhóm | Vai trò |
|---|---|
| `start.mjs` | Khởi tạo NestJS, route/controller động, Swagger, static UI, Socket.IO và health. |
| `launch.mjs` | Kiểm tra Node/port/generated Prisma client rồi khởi chạy đúng app. |
| `routes.mjs` | Inventory method + path API cho hai app; nguồn contract route chính. |
| `dispatch-service.ts` | Chuyển tiếp yêu cầu HTTP sang runtime Khảo thí hoặc Thi LAN và đồng bộ persistence. |
| `api-contracts.mjs` | OpenAPI schemas cho auth, lịch kỳ thi, và các request nhạy cảm. |
| `frontend-static.mjs` | Phục vụ bản build Next/đường dẫn UI ứng viên. |
| `client.mjs`, `stores.mjs`, `tables.mjs` | Khởi tạo Prisma client, kho/repository và ánh xạ dữ liệu/bảng. |
| `db-readiness.mjs`, `db-integrity*.mjs`, `db-operations.mjs`, `inspect-db.mjs`, `wait-for-db.mjs` | Chờ DB, kiểm tra toàn vẹn, snapshot/seed/clean/inspect và thao tác DB. |
| `auth-session.mjs`, `persistent-auth.mjs`, `passwords.mjs` | Session bền vững, quản lý xác thực và hash mật khẩu. |
| `office-codec.mjs`, `lan-codec.mjs` | Mã hóa/giải mã gói thi, kết quả và dữ liệu bàn giao. |
| `evidence-storage.mjs` | Lưu và truy xuất tệp chứng cứ sự cố. |
| `archive-policy.mjs`, `campaign-subject-codec.mjs` | Chính sách lưu trữ và mã hóa/chuẩn hóa lịch thi theo môn. |
| `dispatch-service.ts` | Cầu nối runtime legacy với PostgreSQL/NestJS; giữ luồng nghiệp vụ hiện có. |
| `compose.yaml`, `Dockerfile`, `.env.example`, `setup-env.mjs` | DB/app containers, image và cấu hình môi trường mẫu/tạo mới. |
| `schema.prisma` trong `khao-thi/`, `thi/` | Mô hình dữ liệu độc lập cho hai PostgreSQL. `prisma.config.ts` cấu hình CLI mỗi DB. |
| `migrations/*/migration.sql` | Thay đổi schema theo phiên bản; `migration_lock.toml` khóa provider. |
| `run-real-tests.mjs`, `integration/*`, `tests/*` | Bộ test DB/API/browser/contract/cutover và fixtures. |
| `load/*` | Kịch bản k6 và dữ liệu riêng cho load test; `isolated.compose.yaml` tạo môi trường test cô lập. |
| `package.json`, `package-lock.json`, `tsconfig.backend.json`, `jest*.cjs` | Lệnh backend, dependency, cấu hình typecheck và Jest. |
| `simulate-lan.mjs`, `seed-office-admin.mjs`, `rehearse-upgrade.mjs` | Mô phỏng LAN, tạo admin có xác nhận và diễn tập nâng cấp. |

### `khao-thi/` và `thi/` (UI/runtime theo ứng dụng)

| File / nhóm | Vai trò |
|---|---|
| `public/index.html` | HTML shell, tải CSS/JS và gắn giao diện app. |
| `public/app.js` | UI đơn trang và event/API flows của ứng dụng. Đây là FE vận hành chính hiện tại. |
| `public/styles.css`, `public/icons.svg`, `public/favicon.svg` | Kiểu dáng, icon và favicon. |
| `postgres-runtime.mjs` | Adapter nghiệp vụ nối mã ứng dụng với PostgreSQL repository; runtime được `postgres/start.mjs` import theo app. |
| `io.mjs` | Đọc/ghi file, dữ liệu nhị phân/định dạng nghiệp vụ và tiện ích I/O. |
| `secure.mjs` | Mã hóa, giải mã, ký hoặc xác minh dữ liệu nhạy cảm/bàn giao (tùy app). |
| `package.json`, `.env.example`, `README.md` | Metadata/lệnh, cấu hình mẫu và ghi chú riêng từng app. |
| `khao-thi/store.mjs` | Kho nghiệp vụ phía Khảo thí và tích hợp persistence. |
| `khao-thi/office-auth.mjs` | Đăng nhập/quản trị Khảo thí. |
| `khao-thi/subject-xlsx.mjs` | Đọc/ghi workbook danh mục môn. |
| `khao-thi/score-versions.mjs` | Quản lý phiên bản/lịch sử điểm. |
| `khao-thi/report-subjects.mjs` | Chuẩn hóa tổng hợp báo cáo theo môn. |
| `khao-thi/receipt-recovery.mjs` | Khôi phục/đối soát biên nhận kết quả bàn giao. |
| `khao-thi/campaign-model.mjs` | Quy tắc và mô hình kỳ thi. |
| `khao-thi/official-word.mjs`, `office-word.mjs` | Sinh tài liệu Word chính thức/vận hành. |
| `thi/student-exam-domain.mjs` | Quy tắc domain bài thi sinh viên (attempt, đáp án, trạng thái, thời gian). |
| `shared/*.mjs` | `exam-file`: xử lý file đề; `office-xlsx`/`exchange-xlsx`: Excel; `attempt-detail`: chi tiết lượt thi; `login-throttle`: giới hạn thử đăng nhập; `request-limits`: giới hạn request; `ui-static`: phục vụ UI tĩnh. |

### `ui/`

| File | Vai trò |
|---|---|
| `tokens.css` | Biến màu, khoảng cách và token thiết kế. |
| `design-system.css`, `components.css`, `components.js` | Quy tắc và thành phần UI dùng chung. |
| `page-routes.js` | Ánh xạ view ↔ URL, kiểm soát view theo vai trò cho UI legacy. |
| `question-tree.js`, `question-policy.js` | Cây/chính sách phân loại câu hỏi và kiểm tra quy tắc đề. |
| `local-date.js` | Định dạng và xử lý ngày giờ theo múi giờ địa phương. |
| `icons.svg`, `app-icon.svg`, `assets/*` | Icon, logo trường, font Inter và thông tin nguồn/license. |

### `scripts/`, `tests/`, `examples/`

| Nhóm file | Vai trò |
|---|---|
| `scripts/setup-env.mjs`, `transfer.mjs`, `run-bounded.mjs`, `package-delivery.ps1` | Chuẩn bị môi trường, chuyển dữ liệu, chạy tiến trình có giới hạn và đóng gói bàn giao. |
| `scripts/generate-*.mjs`, `faculty-7500-fixtures.mjs` | Tạo template/fixture/dataset giả lập đa dạng, khoa lớn và dữ liệu vận hành. |
| `scripts/seed-*.mjs`, `demo-office.mjs` | Xem trước/áp dụng/kiểm tra dữ liệu demo, ví dụ, lịch sử; apply thường yêu cầu cờ xác nhận. |
| `tests/*.test.mjs` | Test source về UI identity, route map, request limit, import, word header, format và Docker contract. |
| `postgres/tests/*` | Test static, persistence, auth, lịch kỳ thi, integrity, import/export, migrations, browser và isolated load. |
| `examples/Mẫu Tài liệu/*` | File mẫu import/export cho người vận hành. |
| `examples/Mock Data/*` | Workbook, ma trận, sinh viên/cán bộ, câu hỏi giả lập dùng demo/kiểm tra import; không phải dữ liệu production. |

#### Danh mục test và migration có tên cụ thể

| File / pattern | Vai trò |
|---|---|
| `tests/uhs-visual-identity.test.mjs` | Kiểm tra tài sản/nhận diện UHS. |
| `tests/request-limits.test.mjs` | Kiểm tra giới hạn request. |
| `tests/question-import-startup.test.mjs` | Kiểm tra khởi động và luồng import câu hỏi. |
| `tests/process-cleanup.mjs` | Tiện ích dọn tiến trình cho kiểm thử. |
| `tests/page-routes.test.mjs` | Kiểm tra ánh xạ URL/view và role. |
| `tests/official-word-header.test.mjs`, `tests/mcmix-pro-format.test.mjs` | Kiểm tra định dạng Word chính thức và format McMIX Pro. |
| `tests/docker-isolation-contract.test.mjs`, `tests/docker-build-ownership.test.mjs` | Đảm bảo test/build Docker không tác động nhầm môi trường. |
| `tests/campaign-office-migration.test.mjs` | Kiểm tra contract migration dữ liệu kỳ thi Khảo thí. |
| `postgres/tests/auth-session.test.mjs`, `persistent-auth.test.mjs` | Session/auth và persistence. |
| `postgres/tests/attempt-detail.test.mjs`, `student-exam-domain.test.mjs`, `student-delta.test.mjs` | Chi tiết lượt thi, quy tắc bài thi và cập nhật đáp án sinh viên. |
| `postgres/tests/repository.test.mjs`, `revision-cache.test.mjs`, `db-integrity.test.mjs` | Repository, cache revision và ràng buộc toàn vẹn DB. |
| `postgres/tests/campaign-calendar.test.mjs`, `paper-campaign-filter.test.mjs`, `paper-editor-followup.test.mjs`, `room-section-ui.test.mjs` | Lịch thi, lọc đề theo kỳ thi, chỉnh sửa đề và UI phân khu phòng. |
| `postgres/tests/report-subjects.test.mjs`, `receipt-recovery.test.mjs`, `evidence-storage.test.mjs` | Báo cáo môn, phục hồi biên nhận và file minh chứng. |
| `postgres/tests/server-ready.test.mjs`, `frontend-static.test.mjs`, `next-static.test.mjs` | Khởi động server và phục vụ UI legacy/Next. |
| `postgres/tests/cutover-contract.test.mjs`, `compatibility.test.mjs`, `docker-command.test.mjs` | Contract chuyển PostgreSQL, tương thích và lệnh Docker. |
| `postgres/tests/isolated-load.test.mjs`, `ui-qa-policy.test.mjs` | Cô lập load test và chính sách QA UI. |
| `postgres/tests/fixtures/lan-contract.fixture.mjs` | Fixture contract dữ liệu LAN dùng trong test. |
| `postgres/{khao-thi,thi}/migrations/*/migration.sql` | Migration schema theo timestamp; tên migration mô tả initial, auth sessions, evidence files, revision indexes, lịch môn, score version integrity, chuẩn hóa đáp án, answer versions và transaction cập nhật delta. |
| `postgres/{khao-thi,thi}/migrations/migration_lock.toml` | Ghim provider migration Prisma cho mỗi database. |

Các fixture có nhiều file `.xlsx`, `.docx` và ảnh được gom theo thư mục môn/mẫu thay vì lặp từng binary trong bảng: tên file chủ yếu mô tả môn, chương, mức độ hoặc biến thể số lượng phòng/danh sách. Đây là dữ liệu ví dụ để thử import/export.

## 3. API theo nhóm

Inventory đầy đủ method/path nằm tại `postgres/routes.mjs`; bảng phần 1 đã gom endpoint theo màn hình. Nhóm Khảo thí gồm `health`, `state`, `ui-drafts`, `questions`, `matrices`, `subjects`, `campaigns`, `papers`, `export`, `credentials`, `results`, `reports`, `incidents`, `demo`, `auth`, secure Excel exchange. Nhóm Thi LAN gồm auth, `me`, `room`, `student/*`, `admin/*`, incident và health. Tài liệu OpenAPI được dựng từ route inventory lúc server khởi động.

## 4. Điểm cần kiểm tra / đề xuất

1. **Đối chiếu API UI:** tiếp tục giữ đồng bộ route registry `postgres/routes.mjs` với API calls trong UI; đây là nguồn để đăng ký route runtime và dựng OpenAPI.
2. **README nói bản PostgreSQL/NestJS chưa được chứng nhận production:** không nên hiểu bảng chức năng là xác nhận sẵn sàng triển khai thực tế.
3. **Root `data/exam-platform-studio.db`:** nằm cạnh hai PostgreSQL runtime; cần xác định có còn được dùng bởi Prisma Studio/legacy tooling trước khi loại bỏ.
4. **Không có đăng ký tài khoản công khai:** thấy login/refresh/logout; tài khoản quản trị tạo bởi seed có xác nhận, sinh viên xác thực bằng mã + PIN trong gói thi.
5. **Artifacts và dependency:** `outputs/ui-verified/*`, `package-lock.json`, các file mẫu và migrations là đầu ra/khóa phiên bản/dữ liệu mẫu/schema history; không phải trang hay module nghiệp vụ trực tiếp.

# 5. Bản đồ kiến trúc và luồng dữ liệu

## Luồng khởi động và xử lý request

```text
npm run dev:khao-thi / npm run dev:thi
  -> postgres/launch.mjs (đọc env, kiểm tra Node/port)
  -> postgres/start.mjs (NestJS, route registry, OpenAPI, Socket.IO)
  -> postgres/routes.mjs + postgres/dispatch-service.ts
  -> runtime nghiệp vụ riêng của app
  -> postgres/client.mjs / stores.mjs / tables.mjs
  -> PostgreSQL riêng của app
  -> static SPA từ khao-thi/public hoặc thi/public
```

- Khảo thí và Thi LAN chạy tiến trình, runtime và database riêng; không dùng chung schema database. Cấu hình compose nằm ở `postgres/compose.yaml`, root `compose.yaml` include cấu hình này.
- Mặc định API/UI Khảo thí ở cổng 3000, Thi LAN ở 3001. PostgreSQL dev tương ứng ở 5545 và 5546; Prisma Studio ở 5555 và 5556. Có thể thay bằng biến môi trường, không ghi giá trị bí mật vào bản đồ.
- `postgres/routes.mjs` là danh sách method/path được đăng ký. `dispatch-service.ts` chuyển request sang handler của đúng runtime. `api-contracts.mjs` và Swagger/OpenAPI mô tả contract; đây không phải nơi xử lý nghiệp vụ.
- `postgres/frontend-static.mjs` phục vụ giao diện tĩnh của từng app. Nest/Express không chạy Next.js làm giao diện mặc định.
- `postgres/launch.mjs` yêu cầu Node `>=24.15.0 <25`; `postgres/start.mjs` từ chối `NODE_ENV=production` do cấu hình hiện tại chưa được chứng nhận triển khai production.

## Quy tắc phân lớp

| Lớp | Vị trí | Trách nhiệm |
|---|---|---|
| Giao diện đang dùng | `khao-thi/public/`, `thi/public/`, `ui/` | HTML/CSS/JS SPA; điều hướng, biểu mẫu và gọi API. |
| Giao diện ứng viên | `frontend/` | Next.js static export tại `/next/`; thử nghiệm/candidate, chưa thay SPA mặc định. |
| Route/API | `postgres/start.mjs`, `routes.mjs`, `dispatch-service.ts`, `api-contracts.mjs` | Khởi tạo HTTP, đăng ký route, chuyển request và công bố contract. |
| Nghiệp vụ | `khao-thi/*.mjs`, `thi/*.mjs` | Quy tắc môn/kỳ thi/kết quả và phiên thi/đáp án/giám sát. |
| Lưu trữ | `postgres/*store*`, `client.mjs`, `tables.mjs`, hai Prisma schema | Repository, cache/revision, ràng buộc và truy cập PostgreSQL. |
| Tệp và giao nhận | `shared/*`, `postgres/*codec*`, `evidence-storage.mjs` | Kiểm tra nội dung, định dạng workbook, mã hóa container, lưu minh chứng. |

### Luồng dữ liệu nghiệp vụ chính

1. Khảo thí nhập môn, câu hỏi, ma trận, kỳ thi và roster; các API kiểm tra dữ liệu rồi lưu vào PostgreSQL Khảo thí.
2. Khảo thí phân sinh viên/giám thị/phòng, tạo đề và khóa dữ liệu. Có thể xuất riêng từng bundle hoặc ZIP các bundle đủ điều kiện của một kỳ thi; mỗi bundle vẫn được mã hóa theo contract hiện có.
3. Admin LAN nhập tối đa năm bundle cùng lúc (các JSON/XLSX được chọn hoặc một ZIP) vào danh sách chờ. Admin hoặc Chủ tịch của đúng campaign phân mỗi bundle vào một slot rỗng; account Chair được cấp theo campaign lúc nhập, còn PIN Proctor được cấp sau khi gán phòng.
4. Sinh viên đăng nhập bằng mã/PIN, làm bài; câu trả lời và trạng thái phiên được lưu tại database Thi LAN. Giám thị theo dõi phòng và ghi nhận sự cố theo quyền được cấp.
5. Thi LAN xuất kết quả. File kết quả `.exam` là container nén và mã hóa; Khảo thí giải mã/kiểm tra trước khi nhập và đưa vào quy trình đối soát, báo cáo, biên nhận.

### `frontend/` không phải app runtime chính

`frontend/next.config.ts` cấu hình export tĩnh, `basePath: /next`, `trailingSlash` và ảnh unoptimized. `frontend/app/` có trang home, `office`, `lan`, `student`; `frontend/lib/api.ts` là client API. Dùng Next để phát triển/thử nghiệm UI; chạy app tiêu chuẩn vẫn phục vụ `khao-thi/public/*` hoặc `thi/public/*`.

# 6. Data dictionary PostgreSQL

Hai schema đặt tại `postgres/khao-thi/schema.prisma` và `postgres/thi/schema.prisma`. Prisma model mô tả các cột quan trọng để truy vấn/toàn vẹn; nhiều trường nghiệp vụ lồng nhau vẫn nằm trong cột `data` dạng JSON string. Vì vậy không phải mọi thuộc tính hiển thị trên UI đều là cột riêng.

## Database Khảo thí

| Model / bảng | Khóa và dữ liệu chính | Quan hệ / mục đích |
|---|---|---|
| `Subject` | `id`, `code`, `name`, `data` | Danh mục môn; cha của `Question`, liên kết với kỳ thi qua `CampaignSubject`. |
| `Question` | `id`, `subjectId`, `outcomeCode`, `difficulty`, `type`, `stem`, `version`, `data` | Câu hỏi; thuộc môn, index theo môn và outcome/độ khó. Nội dung mở rộng/đính kèm nằm trong `data`. |
| `ExamMatrix` | `id`, `code`, `name`, `archivedAt`, `data` | Ma trận đề; câu trúc đầy đủ được lưu trong snapshot `data`. |
| `Campaign` | `id`, `code`, `name`, `plannedStart`, `durationMinutes`, `exportedAt`, `data` | Kỳ thi; gốc của môn, thí sinh, giám thị, phòng và đề. |
| `CampaignSubject` | `id`, `campaignId`, `subjectId`, `position`, `schedulePosition`, `plannedStart`, `durationMinutes`, `metadata` | Môn/đợt trong kỳ thi; duy nhất theo cặp kỳ thi+môn; dùng để lưu thứ tự/lịch. |
| `Student` | `id`, `campaignId`, `code`, `name`, `className`, `data` | Thí sinh thuộc kỳ thi; mã duy nhất trong một kỳ thi. Credential/PIN không được ghi thành plaintext trong tài liệu này. |
| `Proctor` | `id`, `campaignId`, `code`, `name`, `data` | Giám thị thuộc kỳ thi; phân phòng qua `RoomProctor`. |
| `CampaignOperator` | `id`, `campaignId`, `code`, `name`, `data` | Người vận hành/chủ tịch được gắn với kỳ thi. |
| `ExamRoom` | `id`, `campaignId`, `code`, `physicalCode`, `lockedAt`, `data` | Phòng logic trong kỳ thi; lưu mã phòng thi thực tế riêng. |
| `RoomStudent` | `id`, `roomId`, `campaignId`, `studentCode`, `position` | Phân thí sinh vào phòng; unique theo phòng+mã SV; FK kiểm tra cùng kỳ thi. |
| `RoomProctor` | `id`, `roomId`, `campaignId`, `proctorCode`, `position` | Phân giám thị vào phòng; unique theo phòng+mã giám thị; FK kiểm tra cùng kỳ thi. |
| `ExamPaper` | `id`, `campaignId`, `title`, `status`, `data` | Đề/đáp án/barem theo kỳ thi; index kỳ thi+trạng thái. |
| `ResultImport` | `id`, `campaignId`, `roomId`, `exportId`, `receivedAt`, `data` | Lần nhập kết quả từ LAN; gắn versions và tra cứu theo kỳ thi/phòng/export. |
| `ResultVersion` | `id`, `resultImportId`, `studentCode`, `version`, `scoreHundredths`, `maxScoreHundredths`, `kind`, `reason`, `actor`, `createdAt` | Lịch sử điểm có phiên bản; duy nhất theo lần nhập+thí sinh+version, giữ lý do và người thao tác. |
| `AuditLog` | `id`, `at`, `action`, `data` | Nhật ký thao tác Khảo thí. |
| `AuthSession` | `id`, `code`, `role`, `bundleId`, `expiresAt`, `refreshHash`, `credentialTag` | Refresh session; chỉ lưu hash/tag, có index hạn phiên và role+mã. |
| `EvidenceFile` | `id`, `base64`, `byteLength` | Nội dung minh chứng dạng content-addressed. |
| `AppMeta` | `key`, `value` | Metadata/cấu hình ứng dụng được lưu trong DB. |
| `StoreRevision` | `id`, `revision` | Bộ đếm revision dùng đồng bộ cache, tăng bởi trigger DB. |

Các FK phòng/thí sinh/giám thị có cascade/restrict rõ ràng; `RoomStudent`/`RoomProctor` ngăn phân công chéo kỳ thi. Dùng API nghiệp vụ để ghi dữ liệu thay vì sửa trực tiếp cột snapshot.

## Database Thi LAN

| Model / bảng | Khóa và dữ liệu chính | Mục đích |
|---|---|---|
| `RoomSession` | `id`, `bundleId`, `campaignId`, `roomCode`, `startedAt`, `data` | Schema compatibility cho snapshot phiên phòng kiểu cũ; không phải nơi lưu multi-room snapshot mới. |
| `StudentAttempt` | `id`, `status`, `enteredAt`, `submittedAt`, `data` | Lượt làm bài và snapshot câu hỏi/trạng thái; liên kết `AttemptAnswer`. |
| `AttemptAnswer` | `id`, `attemptId`, `questionId`, `choice`, `version` | Đáp án theo câu hỏi; unique attempt+câu hỏi, `choice` là index gốc không phụ thuộc thứ tự xáo trộn. |
| `StudentPresence` | `id`, cờ presence/login, timestamp, visibility, login hash/bundle/expiry | Trạng thái kết nối/đăng nhập theo thí sinh. |
| `RoomIncident` | `id`, `at`, `category`, `studentCode`, `reportedBy`, `data` | Sự cố trong phòng và dữ liệu chi tiết. |
| `RoomAudit` | `id`, `at`, `action`, `data` | Audit log thao tác Thi LAN. |
| `ResultExport` | `id`, `exportId`, `createdAt`, `checksum`, `data` | Bản xuất kết quả và checksum phục vụ đối soát. |
| `CanceledPackage` | `id`, `bundleId`, `campaignId`, `roomCode`, `canceledAt`, `reason`, counts, `data` | Snapshot có thể khôi phục của gói đã hủy; có dữ liệu nhạy cảm, bảo vệ DB và backup. |
| `AuthSession` | `id`, `code`, `role`, `bundleId`, `campaignId`, `expiresAt`, `refreshHash`, `credentialTag` | Phiên đăng nhập; campaign scope được thêm cho Chair. |
| `EvidenceFile` | `id`, `base64`, `byteLength` | Minh chứng đính kèm sự cố. |
| `AppMeta` | `key`, `value` | Lưu `lan-multi-room-v1`: snapshot và role accounts của các phòng cấu hình. Đây là persistence multi-room hiện tại. |
| `StoreRevision` | `id`, `revision` | Revision DB để vô hiệu hóa cache. |

Room snapshots được tổ chức trong `AppMeta` theo cấu hình `LAN_ROOM_CODES` (mặc định M1–M5); schema `RoomSession` đơn lẻ là compatibility model, không nên hiểu nhầm nó là một bảng cho từng phòng. `CanceledPackage.data`, snapshot `AppMeta`, PIN/account records và evidence đều cần được xem là dữ liệu nhạy cảm.

# 7. Lịch sử migrations và ảnh hưởng

Migrations là lịch sử schema Prisma của mỗi DB, tại `postgres/{khao-thi,thi}/migrations/<timestamp>_<name>/migration.sql`. `npm run pg:prepare` gọi generate rồi `prisma migrate deploy` cho cả hai schema. Không xóa migration đã áp dụng và không sửa trực tiếp DB đang có dữ liệu để xử lý lỗi generate.

| Migration | Ứng dụng | Ảnh hưởng theo tên/DDL |
|---|---|---|
| `20261127000000_initial` | Cả hai | Tạo bảng nghiệp vụ ban đầu và quan hệ chính. |
| `20261127010000_auth_sessions` | Cả hai | Tạo bảng session refresh độc lập với snapshot nghiệp vụ. |
| `20261127020000_evidence_files` | Cả hai | Tạo lưu trữ file minh chứng trong PostgreSQL. |
| `20261202000000_store_revision_indexes` | Cả hai | Revision triggers/bảng và index cho truy vấn store. |
| `20261203000000_assignment_integrity_score_versions` | Khảo thí | Ràng buộc phân phòng cùng kỳ thi và bảng version điểm. |
| `20261203010000_campaign_subject_schedule` | Khảo thí | Trường/thứ tự lịch theo môn trong kỳ thi. |
| `20261202010000_normalize_attempt_answers` | Thi LAN | Chuẩn hóa câu trả lời khỏi snapshot lượt thi vào `AttemptAnswer`. |
| `20261203000000_answer_versions_presence` | Thi LAN | Version đáp án và trạng thái hiện diện/đăng nhập thí sinh. |
| `20261203020000_student_delta_transaction` | Thi LAN | Hỗ trợ cập nhật đáp án dạng delta trong transaction. |
| `20261206000000_session_campaign_scope` | Thi LAN | Thêm `campaignId` vào session để giới hạn quyền Chair theo kỳ thi. |

Tên migration gợi ý ý định; SQL trong thư mục migration mới là nguồn quyết định chính xác về cột/index/trigger. Các migration revision/integrity đặc biệt quan trọng với kết quả và concurrency.

# 8. Cấu hình, quyền và biên bảo mật

- Mẫu cấu hình nằm ở `.env.example`, `khao-thi/.env.example`, `thi/.env.example`, `postgres/.env.example`. Script `scripts/setup-env.mjs`/`postgres/setup-env.mjs` chỉ tạo file còn thiếu, không ghi đè `.env` hiện hữu.
- Mỗi app cần URL DB riêng. Key transfer phải khớp giữa hai app; giữ key, PIN, refresh token và secret ngoài Git/log/chụp màn hình. Không chép giá trị `.env` vào tài liệu hoặc issue.
- LAN có bốn role: `ADMIN` (thiết bị/sự cố hệ thống và nhập gói), `CHAIR` (được cấp theo kỳ thi, theo dõi/điều hành trong phạm vi kỳ thi), `PROCTOR` (phòng/bundle được phân; giám sát và ghi nhận sự cố), `STUDENT` (bài thi của chính mình). Đây là scope thực thi backend, UI chỉ giúp điều hướng.
- Tài khoản Chủ tịch được tạo một lần theo `campaignId`, lưu trong `AppMeta.accounts.chairs`, PIN được seal; bundle cùng campaign dùng chung account đó. Batch import trả code/PIN cho Admin lưu và chuyển riêng. Endpoint `/chair/overview` chỉ trả phòng và gói chờ thuộc campaign trong session; `/chair/assign-package` kiểm tra lại campaign ở backend.
- Bundle nhập hàng loạt được lưu ở `AppMeta.pendingPackages`; chưa gắn phòng thi cho tới thao tác phân phòng. Admin có thể gán bất kỳ bundle nào vào slot rỗng; Chair chỉ gán bundle của kỳ thi mình. Gán phòng chuyển bundle atomically khỏi danh sách chờ vào một trong năm room slots. PIN giám thị chỉ được tạo khi bundle đã gán slot.
- `/` là lobby công khai chỉ công bố tổng quan phòng; `/login` dành cho global Admin/Chair; `/admin` và `/chutich` là màn hình chung tương ứng; `/<room>` là login theo phòng, `/<room>/giamthi` và `/<room>/sinhvien` cố định vai trò login. Mã phòng lấy từ `LAN_ROOM_CODES`.
- Lobby Thi LAN hiển thị danh sách phòng dạng nút/card gọn, kèm kỳ thi, môn và trạng thái. Chọn phòng mở bước chọn Giảng viên/Sinh viên; sau đó URL role cố định mở lại form mã/PIN hiện có. Nút “Đăng nhập với vai trò khác” ở góc trên lobby mở `/login`, nơi chọn “Đăng nhập hệ thống” hoặc “Chủ tịch”; không dùng dropdown role.
- `X-Exam-Room` từ browser chỉ là gợi ý định tuyến. Backend xác minh bearer session, campaign/bundle và phân công SV/giám thị ở từng request; đừng dùng header/UI làm bằng chứng phân quyền.
- PIN được cấp theo gói/đợt và scope; không có luồng đăng ký tài khoản công khai. Admin hệ thống được seed theo lệnh tường minh. Không dùng tài khoản hướng dẫn/reference làm tài khoản thật.
- `shared/exam-media.mjs` chỉ nhận PNG/JPEG/GIF/WebP/PDF, tối đa 5 file/câu, 3 MB/file, 5 MB tổng và xác minh signature. Thi LAN xác thực lại trước khi hiển thị; SVG/HTML không nằm trong allowlist.
- `.exam` dùng DEFLATE raw + AES-256-GCM và header/magic riêng; kind được ràng buộc trong authenticated data để phân biệt loại file. Kết quả dùng luồng `.exam` với `EXAM_TRANSFER_KEY`; không đổi đuôi JSON thủ công. Gói đề vào LAN vẫn theo contract package hiện có, không khẳng định mọi bundle đã chuyển sang `.exam`.

# 9. Scripts, kiểm tra và dữ liệu tham khảo

| Lệnh | Mục đích |
|---|---|
| `npm run dev:khao-thi` / `npm run dev:thi` | Chạy từng API/UI app qua launch wrapper. |
| `npm run pg:prepare` | Tạo env nếu thiếu, cài dependency postgres, bật DB, generate Prisma client, migrate. |
| `npm run db:up` / `db:down` | Bật/tắt hai DB development. |
| `npm run check` | Source tests, validate Prisma/typecheck và các nhóm kiểm tra postgres. |
| `npm run seed:admin:apply` | Tạo tài khoản admin Khảo thí có cờ xác nhận. Đây không phải tài khoản Chủ tịch LAN. |
| `npm run seed:preview` / `seed:apply` và các lệnh `seed:*` | Xem trước/áp dụng dữ liệu demo; các lệnh apply yêu cầu confirm. |
| `npm run studio:khao-thi` / `studio:thi` | Mở Prisma Studio riêng cho từng DB. |

- Mã test gốc: `tests/*.test.mjs`; backend tests: `postgres/tests/`; `postgres/integration/` và `postgres/load/` dành cho kiểm thử tích hợp/tải. Xem lệnh package scripts trước khi chạy vì một số nhóm cần DB/Docker.
- `examples/Mẫu Tài liệu/` và `examples/Mock Data/` là template, workbook, đề và roster minh họa. `BM-01`, hướng dẫn UMP và tài liệu QTI người dùng cung cấp là tài liệu tham khảo quy trình/format; nội dung trong đó không tự động trở thành yêu cầu phần mềm, tài khoản hay dữ liệu seed.
- `outputs/` chứa artifact đầu ra; `data/` có thể chứa dữ liệu/tooling cũ. Không coi chúng là nguồn schema/runtime nếu README/code không dẫn chiếu.

# 10. Giới hạn và quy trình cập nhật bản đồ

- Chưa có importer ZIP QTI đầy đủ; hiện hỗ trợ question attachments với allowlist nói trên.
- Giao diện vận hành chính vẫn là SPA legacy; Next static là candidate.
- `data` JSON snapshot giúp giữ cấu trúc nghiệp vụ phong phú nhưng đòi hỏi mọi ghi quan trọng đi qua domain/API để duy trì invariant và revision.
- README đánh dấu hệ thống PostgreSQL/NestJS là dev/candidate, chưa chứng nhận production. Không diễn giải các tính năng được liệt kê ở đây thành xác nhận production-ready.
- Khi đổi route, role scope, Prisma schema/migration, định dạng giao nhận, biến cấu hình hay script setup, cập nhật phần tương ứng trong file này; ghi rõ đâu là runtime thực tế, đâu là candidate/reference.

# 11. Phạm vi tài liệu tham khảo người dùng cung cấp

BM-01, hướng dẫn sử dụng UMP và tài liệu giới thiệu QTI là nguồn tham khảo về trường dữ liệu roster, quy trình vận hành và cấu trúc nội dung/câu hỏi. Chúng không tự tạo thêm yêu cầu ngoài phần người dùng đã nêu, cũng không phải nguồn tài khoản/secret để dùng thử. Hiện câu hỏi có thể đính kèm ảnh/PDF theo allowlist; importer ZIP QTI đầy đủ chưa được triển khai.


## SCRIPT-MATRIX-03 — 2026-12-09

Baseline: `Exam_System_No_Prototype_Full.zip` (không Prototype).

### Phạm vi và quyết định
- Root `all` = 4 tab nội bộ (2 dev + 2 Studio); `dev` = 2 dev; `studio` = 2 Studio. Lệnh riêng `dev:khaothi`, `dev:thi`, `studio:khaothi`, `studio:thi` gọi đúng npm dev/studio của app. Giữ alias cũ, bỏ predev hook và tab STATUS. Non-TTY dùng log riêng theo nhãn, không mở cửa sổ khác. Không tự seed, migrate, hoặc xóa DB/volume.
- Test matrix 12 lệnh theo scope FE/BE/DB × all/Khảo thí/Thi LAN. Inventory tường minh, không bỏ test cũ, kiểm tra file mới chưa phân loại. Shared module chạy trong từng scope; full chạy static mỗi file đúng một lần; API + browser dùng chung fixture khi chạy full. Next/Nest build/typecheck dùng chung package. Cross legacy chỉ chạy scope cả hai app, không ép test một app khởi động cả hai. `--plan` xem kế hoạch, `--static` chỉ chạy static/unit. Runner chạy các nhóm tiếp theo nếu một nhóm fail và trả exit code nonzero.
- Real tests: `--app=khaothi|thi`, `--database-only`, `--scoped`, `--roles`, `--exchange`. DB local cổng 5545/5546, tên ngẫu nhiên `exam_test_*`, chạy migration và dọn đúng DB tạm trong finally; không ghi DB nghiệp vụ thật. Test Office API/login/seed/refresh/logout, Playwright UI Office; test LAN 5 phòng + 4 role, Playwright login/logout theo từng role; thêm test trao đổi gói thi và `.exam`/biên nhận theo mô hình 4 role. Legacy cross flow vẫn là gate chưa được hiện đại hóa hoàn toàn.
- CI dùng `npm run test` giống local, giữ audits, Docker smoke, load, integrity, delivery. Tăng timeout từ 60 lên 90 phút vì bổ sung integration.
- Không sửa source runtime/UI nghiệp vụ, dependencies hoặc lockfiles, schema hay migrations. Không thay đổi cổng và cấu hình DB.

### Kết quả kiểm tra thực tế
Node 22.16.0; không có Docker và dependencies runtime dự án. 6/6 repository tests pass. Static/unit toàn hệ thống 191 pass/192; 1 fail ở mock `postgres/tests/compatibility.test.mjs` (URL `/unknown-route` trong LAN hiện là room route nên 200 thay vì 404). 10/12 scope static pass, `test` và `test:backend` cùng fail một test đó, không bỏ gate. Các scope có FE LAN tăng thêm 5 static tests. `test:frontend` 35/35, `test:frontend:thi` 17/17, `test:thi` 155/155, `test:khaothi` 88/88, `test:database` 32/32. Plan launcher kiểm tra 4/2/2 và 12 test command. Chưa chạy thực tế Windows tab/Studio, Nest/Prisma/Jest/Chromium, exchange/roles, migration integration, CI; cần kiểm tra trên Node 24.15+ và PostgreSQL. Legacy flow còn giả định single-room/Admin toàn quyền, giữ để báo lỗi thay vì coi là PASS.

### File thêm / sửa
- `.github/workflows/exam-platform-ci.yml` — sửa
- `HuongDanCaiDat.txt` — sửa
- `README.md` — sửa
- `exam-platform/FILE_SYSTEM_MAP.md` — sửa
- `exam-platform/HuongDanCaiDat.txt` — sửa
- `exam-platform/README.md` — sửa
- `exam-platform/khao-thi/package.json` — sửa
- `exam-platform/package.json` — sửa
- `exam-platform/postgres/integration/browser-smoke.mjs` — sửa
- `exam-platform/postgres/integration/exchange-roles.mjs` — thêm
- `exam-platform/postgres/integration/lan-role-browser.mjs` — thêm
- `exam-platform/postgres/integration/lan-roles.mjs` — sửa
- `exam-platform/postgres/integration/scoped-app.mjs` — thêm
- `exam-platform/postgres/package.json` — sửa
- `exam-platform/postgres/run-real-tests.mjs` — sửa
- `exam-platform/scripts/run-tests.mjs` — thêm
- `exam-platform/scripts/test-plan.mjs` — thêm
- `exam-platform/tests/lan-role-ui.test.mjs` — thêm
- `exam-platform/thi/package.json` — sửa
- `package.json` — sửa
- `scripts/dev-tabs.mjs` — sửa
- `scripts/dev.mjs` — sửa
- `scripts/service-plan.mjs` — thêm
- `tests/repository-contract.test.mjs` — sửa

### File xóa
- `scripts/install-prisma-studio-hooks.cjs` — hook/launcher Studio cũ, thay bằng launcher chung.
- `scripts/start-prisma-studios.cjs` — hook/launcher Studio cũ, thay bằng launcher chung.
- `scripts/wait-start-studio.cjs` — hook/launcher Studio cũ, thay bằng launcher chung.

### Áp dụng
Giải nén changes-only ở repository root đã loại Prototype, xóa đúng 3 file trong DELETE_MANIFEST.txt (không xóa DB). Nếu dùng full, giải nén vào thư mục mới, không copy đè mù vào source đang có. Cài dependencies theo lockfile; chạy `npm run test:repository`, `npm run all -- --plan`, `npm run test -- --static`, sau đó `npm run test` trên môi trường đầy đủ.

## HOTFIX-CAMPAIGN-ZIP-04 — 2026-12-10

Baseline: `Exam_System_Script_Matrix_Full.zip`. Fix report: `ReferenceError: papersForRoom is not defined` at `khao-thi/postgres-runtime.mjs:3082` when exporting all packages for a campaign.

- `khao-thi/postgres-runtime.mjs` — sửa. POST `/api/campaigns/:campaignId/export.zip` gọi helper backend thay vì `papersForRoom` chỉ có ở frontend. API xuất từng phòng dùng lại cùng `exportRoomPackage`, giữ nguyên route, cấu trúc encrypted JSON, bundleId/PIN và audit.
- `khao-thi/campaign-export.mjs` — thêm. Chọn gói đã phát hành hoặc phòng có SV, đúng hai giám thị, đề đúng môn được khóa và lịch môn phù hợp; không chọn nhầm đề nháp hoặc phòng chưa gán đề duy nhất. Gói đã phát hành phải qua kiểm tra integrity cũ. Nếu không có phòng đủ điều kiện: HTTP 409. Giữ giới hạn 100 gói/100 MB nội dung JSON. Stage trên bản sao kỳ thi và audit tạm, tạo ZIP trước khi persist một lần; nếu lỗi không công bố các thay đổi dở dang trong bộ nhớ. Nếu DB từ chối ghi, phục hồi state/audit trong bộ nhớ, giữ transaction/CAS cũ. Không đổi schema hay khóa mã hóa.
- `khao-thi/public/app.js` — sửa. Dropdown và xác nhận ZIP chỉ tính phòng đủ điều kiện; thông báo số phòng dự kiến bỏ qua, gói cũ tải lại. Không sửa layout và không thay đổi lựa chọn đề của các màn hình khác.
- `tests/campaign-export.test.mjs` — thêm 8 unit/regression tests: eligibility, draft/ambiguous/incomplete, room code trùng, retry, lỗi room, giới hạn, lỗi persist, route wiring.
- `postgres/tests/campaign-export-http.test.mjs` — thêm 1 HTTP regression test chạy runtime thật với fake Prisma ở thư mục tạm; kiểm tra 401/409, môn A khóa/B nháp, sau đó khóa B, ZIP đủ hai gói, tải lại giữ envelope/metadata và không nhân đôi bản ghi.
- `postgres/integration/scoped-app.mjs` — sửa. Bổ sung HTTP integration trên DB PostgreSQL cô lập: xuất lẻ rồi batch, ZIP đầy đủ, tải lại, metadata không nhân đôi. Đã syntax-check; chưa chạy real DB.
- `scripts/test-plan.mjs` — sửa. Phân loại hai file test mới vào backend:khaothi, tự động tham gia `test:khaothi`, `test:backend`, `test` và CI. Không đổi package.json, CI workflow, lockfiles, migrations, cấu hình DB/Docker hay source Thi LAN.

Kết quả chạy Node 22.16.0: 8/8 unit mới + 1/1 HTTP mock mới; `npm run test:repository` 6/6; `npm run test:backend:khaothi -- --static` 47/47; `npm run test:khaothi -- --static` 97/97; `npm run test -- --static` 200/201, còn lỗi legacy `compatibility.test.mjs` (/unknown-route LAN 200 thay vì 404) từ baseline; không tắt gate. Chưa chạy NestJS/PostgreSQL thật, Playwright hoặc CI trên Node 24.15+ do sandbox thiếu Docker/dependencies. Áp dụng changes-only tại repository root và restart Khảo thí; không xóa file, không reset DB, không seed lại dữ liệu. Kiểm tra thủ công với kỳ thi hiện tại và chạy `npm run test:backend:khaothi` trên môi trường DB test riêng.

## HANDOFF-KEY-05 — 2026-12-10

Baseline: `Exam_System_Script_Matrix_Full.zip` + `Exam_System_Hotfix_Campaign_ZIP_Changes_Only.zip`. Chi tiết quyết định nghiệp vụ, giới hạn, checklist và blocker: `HANDOFF_KEY_05.md`.

| File | Thay đổi |
|---|---|
| `shared/campaign-handoff.mjs` | Mới: contract key, đối chiếu scope ca, phát hiện trùng, điều kiện bàn giao theo phòng vật lý, lọc thiết bị. |
| `khao-thi/postgres-runtime.mjs` | Xuất key kỳ thi, khóa manifest sau khi cấp key, giữ export ZIP/gói cũ và .exam/receipt. |
| `khao-thi/public/index.html`, `khao-thi/public/app.js` | Nút xuất key và chọn kỳ có ca để cấp key trước khi khóa đề. |
| `thi/postgres-runtime.mjs` | Admin đăng ký key; Chủ tịch preview/import batch/assign, kết quả archive và receipt; staff notify-device; chốt ca nội bộ; chặn xuất trước khi đủ ca; scope danh tính; tối giản lobby. |
| `thi/role-policy.mjs` | Admin chỉ key + đọc hệ thống/thiết bị; deny route import/assign/purge/incident legacy; Chair scope campaign, staff scope ca. |
| `postgres/multi-room-store.mjs` | Lưu manifest trong accounts AppMeta, dedup cả archive, gán phòng và credentials một lần lưu, khóa trùng phòng vật lý, resultRecords/releaseArchived/acknowledgeArchived và lọc thiết bị kể cả archive. |
| `postgres/routes.mjs` | Đăng ký API key, Chair batch/results/receipt, staff notify. |
| `postgres/start.mjs` | Không gửi invalidation chung cho Admin Thi LAN; UI dùng feed kỹ thuật. |
| `shared/office-xlsx.mjs` | Reject tên mục ZIP trùng hoặc đường dẫn bất thường. |
| `thi/public/index.html`, `thi/public/app.js` | Admin cấp Chair; Chair import/assign/close/download/receipt trong overview; notify thiết bị; không auto chuyển Admin sang sự cố thi. |
| `ui/page-routes.js` | Giới hạn direct-link theo role. |
| `tests/campaign-handoff.test.mjs` | Mới: 5 unit test contract. |
| `tests/lan-role-policy.test.mjs`, `tests/page-routes.test.mjs` | Cập nhật ma trận quyền và route contract. |
| `postgres/tests/campaign-export-http.test.mjs` | Mở rộng HTTP mock cả 2 runtime, 2 ca chung phòng, ZIP 6 gói, role và receipt. |
| `postgres/integration/lan-roles.mjs`, `postgres/integration/exchange-roles.mjs` | Cập nhật integration thật theo key → Admin register → Chair import/assign. |
| `scripts/test-plan.mjs` | Đăng ký unit mới và HTTP handoff test dùng chung cả hai app, CI tự nhận từ npm test. |
| `HANDOFF_KEY_05.md`, `FILE_SYSTEM_MAP.md` | Tài liệu cập nhật, giới hạn và checklist. |

Không thêm/xóa migration, schema, dependencies, Docker volumes. Không xóa file. Chưa rehaul normalized PostgreSQL persistence. Full static còn một lỗi baseline legacy, real DB và browser chưa chạy; xem HANDOFF_KEY_05.md.

Kiểm chứng cuối (Node 22.16.0): repository 6/6; static/unit 240/241; HTTP mock handoff cả hai runtime pass, một lỗi routing legacy còn nguyên. Bổ sung HTTP 400 cho gói/biên nhận không hợp lệ và phân biệt finalized/exported khi đóng ca. Không xác nhận full CI hoặc real PostgreSQL.

## ADMIN-KEY-UI-06 — 2026-12-10

Mục tiêu: Admin có giao diện quản trị kỹ thuật riêng; bỏ controls quản lý gói/điều hành/kết quả cũ. Key xuất `.key`, vẫn dùng AES-256-GCM và xác thực loại `exam-campaign-key`; không thay đổi API contract hay DB. Studio giữ port 5555/5556, không tự mở trình duyệt.

| File (từ repository root) | Thay đổi |
|---|---|
| `exam-platform/thi/public/index.html` | Admin chỉ có đăng ký key, thiết bị, thông báo kỹ thuật; loại bỏ panel legacy. |
| `exam-platform/thi/public/app.js` | Sidebar/brand/header theo role; điều hướng Admin an toàn; loại bỏ handlers legacy; `.key` file validation, thông báo thiết bị. |
| `exam-platform/ui/page-routes.js` | Cho Admin ba view riêng, cấm điều hướng nghiệp vụ thi. |
| `exam-platform/khao-thi/public/app.js` | Download ciphertext envelope với đuôi `.key` và MIME octet-stream. |
| `exam-platform/khao-thi/public/index.html` | Nhãn xuất key `.key`. |
| `exam-platform/postgres/package.json` | Hai lệnh Studio thêm `--browser none`. |
| `exam-platform/postgres/frontend-static.mjs` | Redirect `/next/lan/` cũ về `/admin` kể cả build cũ. |
| `exam-platform/frontend/app/lan/page.tsx` | Candidate Next Admin cũ thay bằng entry chuyển hướng. |
| `exam-platform/tests/lan-role-ui.test.mjs` | Regression Admin navigation, key extension, Studio. |
| `exam-platform/postgres/tests/next-static.test.mjs` | Kiểm thử redirect cổng cũ. |
| `exam-platform/postgres/integration/lan-role-browser.mjs` | Kiểm tra browser Admin, file sai, menu thiết bị, refresh và Chủ tịch. |
| `exam-platform/postgres/integration/next-browser.mjs` | Smoke test tương thích redirect Admin. |
| `README.md`, `HuongDanCaiDat.txt` | Hướng dẫn cổng Admin, key, Studio. |

Không migration, không thêm dependency, không xóa file. Key cũ vẫn có cùng cấu trúc envelope ở API; UI mới chỉ nhận `.key`, khuyến nghị xuất lại. Test repository 6/6; static/unit 244/245 (lỗi routing legacy 200/404 có từ trước); focused 17/17, gồm handoff HTTP mock DB. Browser test chưa xác nhận do Chromium bị chặn điều hướng; PostgreSQL/Nest/Next build/Studio trên môi trường thật chưa chạy.


## PERF-ROLE-07 — 2026-12-10

Tối ưu import/export, badge role đã xác thực, revision kiểm tra triển khai, SRS as-built và phụ lục truy vết. Xem `TRANSFER_PERFORMANCE_07.md` và `SRS_AS_BUILT.md`.

**File thêm/sửa so với HANDOFF-KEY-05 + ADMIN-KEY-UI-06:**

- `exam-platform/FILE_SYSTEM_MAP.md` — sửa
- `exam-platform/SOURCE_TRACEABILITY.md` — thêm
- `exam-platform/SRS_AS_BUILT.md` — thêm
- `exam-platform/TRANSFER_PERFORMANCE_07.md` — thêm
- `exam-platform/khao-thi/campaign-export.mjs` — sửa
- `exam-platform/khao-thi/postgres-runtime.mjs` — sửa
- `exam-platform/khao-thi/public/app.js` — sửa
- `exam-platform/khao-thi/room-pins.mjs` — thêm
- `exam-platform/khao-thi/subject-xlsx.mjs` — sửa
- `exam-platform/postgres/dispatch-service.ts` — sửa
- `exam-platform/postgres/integration/lan-role-browser.mjs` — sửa
- `exam-platform/postgres/tests/campaign-export-http.test.mjs` — sửa
- `exam-platform/scripts/benchmark-transfer.mjs` — thêm
- `exam-platform/scripts/test-plan.mjs` — sửa
- `exam-platform/shared/exam-file.mjs` — sửa
- `exam-platform/shared/office-xlsx.mjs` — sửa
- `exam-platform/shared/request-limits.mjs` — sửa
- `exam-platform/tests/lan-role-ui.test.mjs` — sửa
- `exam-platform/tests/request-limits.test.mjs` — sửa
- `exam-platform/tests/room-pins.test.mjs` — thêm
- `exam-platform/thi/postgres-runtime.mjs` — sửa
- `exam-platform/thi/public/app.js` — sửa
- `exam-platform/thi/public/index.html` — sửa
- `exam-platform/thi/public/styles.css` — sửa
- `exam-platform/ui/page-routes.js` — sửa

Không xóa file, không đổi schema/migration/dependency lockfile. Full static 254/255; repository 6/6, HTTP handoff mock pass; một lỗi routing legacy còn lại. Benchmark chỉ CPU. Chưa xác nhận PostgreSQL thật, browser, Docker, CI. Bản Changes Only tích lũy từ SCRIPT-MATRIX-03.

## FINAL-QA-08 — 2026-12-10 — Rà soát cuối trước khi cập nhật nghiệp vụ

**Baseline:** `Exam_System_Perf_Role_Full.zip` (PERF-ROLE-07). Patch lần này chỉ chứa diff so với baseline đó; không phải patch tích lũy từ SCRIPT-MATRIX-03. Các mục lịch sử phía trên được giữ nguyên; kết quả kiểm thử dưới đây thay thế kết quả 254/255 của phiên bản trước.

### 1. Phạm vi file thay đổi (repository root)

| File | Thay đổi và lý do |
|---|---|
| `exam-platform/khao-thi/postgres-runtime.mjs` | Xử lý lỗi xác thực envelope kết quả cũ tại preview/import, trả HTTP 400 thay vì 500 khi file sai loại hoặc bị sửa. |
| `exam-platform/thi/postgres-runtime.mjs` | Chỉ phục vụ trang phòng nếu mã phòng thuộc cấu hình LAN; URL không tồn tại trả 404. Chuẩn bị file kết quả trước khi đánh dấu đã bàn giao. Health revision `FINAL-QA-08`. |
| `exam-platform/postgres/dispatch-service.ts` | Health revision `FINAL-QA-08` cho NestJS. |
| `exam-platform/postgres/multi-room-store.mjs` | `releaseArchived` tạo binary thành công trước khi persist `internalOnly=false`; tải lại không ghi metadata vô ích; bổ sung tùy chọn không khởi tạo/chuyển phòng khi mở store để đọc dữ liệu giả lập. |
| `exam-platform/postgres/simulate-lan.mjs` | Dùng multi-room store thực tế thay cho single-room; chọn đúng ca đang thi bằng `--room=M1` nếu có nhiều phòng, preview không tự khởi tạo/chuyển dữ liệu. Giữ guard môi trường và xác nhận apply. |
| `exam-platform/shared/office-xlsx.mjs` | Kiểm tra EOCD, số entry, danh mục ZIP, đối chiếu local/central header, tên trùng/path nguy hiểm, giới hạn kích thước, CRC, phương thức nén; từ chối ZIP split hoặc encrypted entry không hỗ trợ. Giữ ZIP stored/deflate và data descriptor hợp lệ. |
| `exam-platform/postgres/integration/flow.mjs` | Đồng bộ fixture PostgreSQL thật với key → Chair → stage/assign → chốt → `.exam` → receipt. Kiểm tra snapshot AppMeta hiện là nguồn dữ liệu LAN, giữ kiểm tra chứng cứ PostgreSQL Khảo thí, session restart, Socket.IO, Jest, browser. Chưa chạy trên PostgreSQL thật. |
| `exam-platform/postgres/tests/compatibility.test.mjs` | Adapter mock thu hồi session theo role và bundle đúng chính sách. |
| `exam-platform/postgres/tests/fixtures/lan-contract.fixture.mjs` | Đồng bộ workflow cũ với Chair và 5 phòng; giữ các kiểm tra nghiệp vụ, đáp án, điểm, sự cố, phúc khảo, dữ liệu giả lập và trao đổi kết quả. |
| `exam-platform/postgres/tests/campaign-export-http.test.mjs` | Tăng coverage ZIP/XLSX, key giả, batch lỗi không ghi dở dang, 6 ca/5 slot, phạm vi kỳ thi, điều kiện chốt, `.exam` lỗi và biên nhận lỗi. |
| `exam-platform/tests/campaign-export.test.mjs` | Kiểm thử cấu trúc ZIP và điều kiện phát hành. |
| `exam-platform/tests/exam-file.test.mjs` | Round-trip mã hóa chéo hai app, nonce, sai key, sai kind, tag/IV/ciphertext bị sửa, checksum kết quả. |
| `exam-platform/tests/room-pins.test.mjs` | Kiểm tra CRC lỗi thật và local/central metadata sai; giữ kiểm tra PIN và ZIP nhanh. |
| `exam-platform/tests/lan-role-ui.test.mjs` | Đồng bộ expected health revision; cache version asset giao diện vẫn là PERF-ROLE-07 vì không sửa UI lần này. |
| `exam-platform/FILE_SYSTEM_MAP.md` | Cập nhật bản đồ, lịch sử, bằng chứng kiểm thử, giới hạn và hướng nghiệm thu. |

Không thêm/xóa file runtime, không đổi schema Prisma, migration, dependencies, lockfile, Compose, FE UI hoặc workflow CI. Không reset, seed hoặc ghi vào database nghiệp vụ của người dùng. Fixture chạy trong thư mục tạm.

### 2. Kết quả kiểm thử cuối thực tế

Môi trường chạy: Node.js 22.16.0, npm 10.9.2; không có Docker, PostgreSQL/psql và dependencies dự án đầy đủ. Hai bộ HTTP chạy server runtime thực tế nhưng thay Prisma, persistent auth và Argon2 bằng adapter kiểm thử (scrypt thay Argon2), **không phải** NestJS/PostgreSQL thật.

| Lệnh tại repository root | PASS / tổng | FAIL | Kết quả |
|---|---:|---:|---|
| `npm run test:repository` | 6/6 | 0 | PASS |
| `npm run test:static` | 257/257 | 0 | PASS |
| `npm run test:khaothi -- --static` | 108/108 | 0 | PASS |
| `npm run test:thi -- --static` | 204/204 | 0 | PASS |
| `npm run test:frontend -- --static` | 41/41 | 0 | PASS |
| `npm run test:backend -- --static` | 184/184 | 0 | PASS |
| `npm run test:database -- --static` | 32/32 | 0 | PASS |
| `npm run test:frontend:khaothi -- --static` | 31/31 | 0 | PASS |
| `npm run test:frontend:thi -- --static` | 23/23 | 0 | PASS |
| `npm run test:backend:khaothi -- --static` | 57/57 | 0 | PASS |
| `npm run test:backend:thi -- --static` | 151/151 | 0 | PASS |
| `npm run test:database:khaothi -- --static` | 20/20 | 0 | PASS |
| `npm run test:database:thi -- --static` | 30/30 | 0 | PASS |
| Đọc cấu trúc ZIP của toàn bộ mẫu `.xlsx`/`.docx` trong `examples/` | 181/181 | 0 | PASS (parser, không phải kiểm thử đầy đủ mọi dữ liệu nghiệp vụ trong file) |
| `npm run test` (không `--static`) | — | — | BLOCKED: runner yêu cầu Node.js 24.15+ (major 24) |

Các scope trùng test; không cộng số lượng. Full static 257/257 gồm cả 2 bài HTTP runtime mock DB. Repository 6/6 riêng. Không skip/disable test lỗi trước đây. Test legacy `compatibility.test.mjs` đã pass sau khi sửa URL và fixture, giữ kiểm tra nghiệp vụ. Full suite, Next build/typecheck, Jest/Supertest, PostgreSQL transaction/migration thật, Playwright, Docker, CI runner, k6 chưa được xác nhận. Đây là QA code trong timebox, không phải chứng nhận an toàn thi thật.

### 3. Khảo thí và Thi LAN — kết nối và nghiệp vụ

Hai app dùng hai PostgreSQL độc lập (`exam_office`/`exam_lan`), không đồng bộ trực tiếp qua DB/network. Trao đổi offline bằng file xác thực/mã hóa; phải provision cùng một `EXAM_TRANSFER_KEY` đủ entropy, dài tối thiểu 32 ký tự, ở hai môi trường. Kiểm thử dùng secret ngẫu nhiên, không đọc/đối chiếu `.env` trên máy người dùng.

| Kịch bản thực tế trong test | Kết quả |
|---|---|
| Khảo thí chuẩn bị đề, khóa phòng, xuất PIN và gói; môn nháp không xuất; xuất lại giữ bundle/PIN/envelope | PASS |
| Khảo thí xuất key kỳ thi; Admin đăng ký; Chair đăng nhập; đăng ký lại giữ tài khoản | PASS |
| Admin bị cấm nhập/điều hành; Chủ tịch đúng kỳ thi được preview/import; preview không ghi gói | PASS |
| ZIP thực từ Office nhập LAN, batch trộn valid/tampered bị từ chối toàn bộ; nhập XLSX gói tiếp theo | PASS |
| Nhập nhiều ngày/6 ca thuộc một kỳ thi, gán 5 phòng hoạt động, ca thứ 6 chờ; không ghi đè phòng bận; cấm Chair truy cập phòng kỳ thi khác | PASS (HTTP tuần tự, không phải load test đồng thời) |
| Sinh viên đăng nhập, chống đăng nhập trùng, nhận đề đảo thứ tự, lưu đáp án phiên bản, đánh dấu, heartbeat, thu hồi phiên/gia hạn và nộp bài | PASS trong bộ hồi quy mock |
| Sự cố sinh viên không tự gửi Admin; giám thị thông báo thiết bị có dữ liệu đã giới hạn; role sai bị từ chối | PASS |
| Chặn đóng ca khi còn SV chưa kết thúc; chốt nội bộ để giải phóng slot; chặn bàn giao khi ca sau chưa nhập/chưa hoàn thành | PASS |
| Chủ tịch xuất `.exam`, Office preview/import, chấm điểm và phúc khảo, minh chứng; duplicate result bị từ chối | PASS |
| Office cấp receipt; receipt bị sửa không đánh dấu nhận; đúng checksum mới xác nhận; gói đã lưu trữ không được nhập lại | PASS |
| URL phòng không có trong cấu hình | PASS: 404 |

### 4. Kết luận bảo mật định dạng file

- `.key`: JSON envelope có phần mở rộng `.key`, `kind=exam-campaign-key`; payload danh sách ca và metadata kỳ thi được AES-256-GCM mã hóa, IV ngẫu nhiên 12 byte, authentication tag 16 byte, AAD ràng buộc loại file. Không phải văn bản thuần; extension/MIME không phải cơ chế bảo mật. Khảo thí seal → LAN unseal và chiều ngược lại đã thử bằng key ngẫu nhiên; sai key/sai kind/IV/tag/ciphertext bị sửa đều bị từ chối. API còn tương thích envelope cũ có cùng cấu trúc; UI yêu cầu `.key`.
- ZIP: container không tự mã hóa toàn bộ; mỗi gói JSON bên trong là envelope AES-GCM. Tên file và kích thước có thể quan sát được. CRC32 phát hiện lỗi dữ liệu, không thay thế authentication tag. ZIP header bất nhất, duplicate/path sai, size abuse, file thành phần bị sửa: từ chối. XLSX wrapper cũng chứa encrypted envelope, không phải cơ chế mã hóa riêng.
- `.exam`: binary `UHSXAM01`, nén raw deflate trước lớp AES-256-GCM với key dẫn xuất theo domain riêng, IV 12 byte, tag 16 byte, AAD `UHS-EXAM-1:<kind>`; payload giữ envelope kết quả gốc để bảo toàn checksum phục vụ receipt. Round-trip, sai key, sai kind, cắt file và sửa byte được kiểm thử. Không đổi format, không đổi thuật toán, không hạ độ mạnh bảo mật.
- Receipt: xác thực envelope `exam-receipt` và khớp `bundleId`, `campaignId`, `roomId`, `exportId`, checksum; test receipt bị sửa và receipt hợp lệ đã chạy.
- Giới hạn: AES-GCM dùng secret đối xứng; người nắm shared secret có thể tạo envelope hợp lệ. Đây không phải chữ ký số bất đối xứng hay non-repudiation; không thể cam kết chỉ hai ứng dụng đọc được nếu secret bị lộ. Không gửi secret qua chat/log; dùng key ngẫu nhiên đủ mạnh, bảo vệ .env và quyền truy cập máy chủ.

### 5. Rủi ro chưa được nghiệm thu / quyết định giữ nguyên

- P0: Chưa có bằng chứng load test 5 phòng thật, concurrent autosave, restart/crash và transaction PostgreSQL. LAN vẫn lưu snapshot `AppMeta` nên contention/ghi dữ liệu lớn còn là rủi ro; không chuyển schema trong hotfix.
- P1: TLS chưa bắt buộc, một số cấu hình token quản trị liên quan đến secret; cần hardening triển khai và dependency audit trên Node 24. Không tuyên bố không còn lỗ hổng.
- P1: Điều kiện bàn giao theo phòng vật lý trên các kỳ thi đã đăng ký key có thể chặn kỳ thi khác ngày/tháng. Cần chốt mô hình đợt bàn giao và hủy/đổi lịch/key; không tự mở rộng chính sách lần này.
- P1: Preview/confirm còn khả năng tải/parse ZIP hai lần, ZIP xử lý đồng bộ; PERF-ROLE-07 tối ưu vẫn được giữ. Chưa đo thời gian xuất ZIP end-to-end trên máy thật.
- P1: Real integration fixture đã chỉnh nhưng chưa chạy; những fixture browser/legacy khác cần kiểm chứng khi chạy full CI. SRS/traceability gốc là snapshot PERF-ROLE-07; map này là delta mới nhất.

### 6. Áp dụng và nghiệm thu trên máy thực

Dừng app, giải nén `Exam_System_Final_QA_Changes_Only.zip` tại repository root đã áp dụng PERF-ROLE-07, ghi đè file. Không cần migration/npm ci lại nếu dependencies đã đầy đủ; nếu app chạy trong Docker, build lại image app (giữ volumes). Khởi động lại, kiểm tra:

```powershell
Invoke-RestMethod http://localhost:3001/api/health | Select-Object app, sourceRevision
npm run test:repository
npm run test:static
```

Expected health: `FINAL-QA-08`. Sau khi chạy Node 24.15+ và PostgreSQL Docker cùng dependencies đã chuẩn bị, chạy `npm run test` (full), kiểm tra CI/Docker/k6 và thử UAT 5 phòng trước khi thi thật. `npm run simulate:lan:preview -- --room=M1 --scenario=full` đọc ca đang thi; chỉ dùng apply có xác nhận trên dữ liệu demo, không dùng trên ca thi thật. Không cần xóa/reset dữ liệu để xác minh.

**Commit đề xuất:** `feat(exam-platform): harden secure exam exchange and finalize cross-app regression coverage`
