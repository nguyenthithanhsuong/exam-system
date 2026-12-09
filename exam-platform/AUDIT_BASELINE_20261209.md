# Exam Platform — Audit baseline 09/12/2026

## Kết luận

**NO-GO cho vận hành thi thật.** Đây là bản hiệu chỉnh baseline trước khi cập nhật nghiệp vụ, không phải release đã nghiệm thu. Phạm vi là ZIP `exam-system-source-clean-20261209-221906.zip`, không có repo cha, lịch sử Git, DB hiện hữu hay `.env`. Không thay đổi migrations, không xóa volume, không chạy seed/apply trên máy người dùng. Các thay đổi code bên dưới đã thực hiện trong bản sao ZIP; cần chạy gate thực tế để xác nhận.

## 1. Tách Prototype an toàn

ZIP đầu vào đã chỉ chứa `exam-platform/`. Không phát hiện import runtime đến thư mục Prototype; test cũ còn kiểm tra compose của sibling và launcher repo cha. Đã bỏ 2 test kiểm tra sibling (đều skipped khi standalone), giữ các assertion cô lập Docker, giữ `.dockerignore` chặn Prototype nếu có. Bỏ thư mục `prisma/` rỗng và cache `frontend/tsconfig.tsbuildinfo`; không đụng `postgres/*/migrations`. Sửa README tham chiếu script retire không tồn tại và package-delivery để giữ map, audit, workflow.

Nếu repo thật vẫn còn Prototype:
1. Commit/tag baseline sạch; tạo branch `chore/exam-platform-baseline`. Backup bằng pg_dump riêng 2 DB và `.env` vào nơi riêng, không commit secret. Kiểm tra `git status`, `git grep -in prototype`, `docker compose ls`, `docker volume ls`.
2. Giải nén bản mới vào thư mục tạm; kiểm tra diff. Chép file thay đổi, **giữ `.env`, data, outputs, migrations, Docker volumes**. Đừng xóa parent repo, đừng dùng `docker system prune`, `docker volume prune` hoặc `down -v` trên môi trường thật.
3. Nếu Prototype thật còn tồn tại, kiểm tra không có parent launcher/workflow/compose/import đang tham chiếu; chuyển source Prototype ra thư mục backup ngoài repo, hoặc `git rm` đúng thư mục Prototype sau khi xác nhận. Giữ DB cũ cho đến khi đối soát. Không thực thi thao tác xóa tự động vì repo cha không có trong ZIP.
4. Nếu `exam-platform/` là root repository: workflow `.github/workflows/exam-platform.yml` dùng trực tiếp. Nếu repo cha chứa thư mục `exam-platform/`, GitHub không đọc workflow lồng; đặt workflow tại `.github/workflows/` repo cha và chỉnh working-directory, cache paths và context build sang `exam-platform/`. Không chép đè workflow cũ chưa rà soát.

## 2. Kiến trúc và nghiệp vụ thực tế

| Thành phần | Hiện trạng trong source | Nguồn |
|---|---|---|
| Runtime | Node >=24.15 <25, NestJS 12.6.3; controller đăng ký động, dispatch legacy JS; TypeScript chỉ một phần | postgres/package.json, start.mjs, dispatch-service.ts |
| FE vận hành | HTML/CSS/ES modules vanilla, UI dùng chung assets UHS; Next 16.4.6 / React 19.3.1 / Tailwind 4.3.5 / TS 5.9.3 là frontend ứng viên static export `/next`, không thay thế mặc định | khao-thi/public, thi/public, frontend/package.json, frontend-static.mjs |
| DB | PostgreSQL 16, Prisma 7.10.1, pg; DB Khảo thí :5545, LAN :5546; 6 office migrations, 8 LAN migrations | postgres/compose.yaml, */schema.prisma, migrations |
| Auth | JWT HS256 access 15 phút, refresh xoay vòng, DB AuthSession, Argon2 office password, Scrypt/Argon2 PIN tương thích, admin raw bearer, throttle IP | auth-session.mjs, persistent-auth.mjs, passwords.mjs, login-throttle.mjs |
| Realtime | Socket.IO 4.8.x, thông báo invalidation, client gọi API lại | start.mjs |
| File | Word/Excel/JSON/ZIP; mã hóa AES-256-GCM; kết quả .exam; evidence, giới hạn file | shared/*, secure.mjs, runtime |
| Test | node:test, Jest/Supertest, Playwright, k6; DB test tên exam_test_*, fixture | tests/, postgres/tests, integration, load |
| Deploy | Docker Compose, mạng và volume riêng; port LAN mặc định loopback, cấu hình bind IP, TLS tùy chọn | compose.yaml, Dockerfile, launch.mjs |

Khảo thí: Admin xác thực; quản lý môn/CĐR, ngân hàng câu MCQ 4 lựa chọn một đáp án, độ khó 1–6, import/export Word/Excel, nháp import, ma trận/clone/archive, kỳ thi nhiều môn và lịch riêng, chọn đề ngẫu nhiên hoặc thủ công, khóa đề, roster SV/GT, phân phòng và khóa từng môn, xuất gói/PIN, nhập kết quả, biên nhận, báo cáo/phiên bản điểm, minh chứng, lưu trữ, demo seed/cascade.

Thi LAN: 5 mã phòng cấu hình (M1..M5 mặc định), preview/import nhiều gói, phân gói, cấp tài khoản theo kỳ thi/gói, giám sát kết nối và trạng thái, mở ca, SV chờ/làm bài/đảo câu và lựa chọn/lưu version/đánh dấu/heartbeat/nộp/tự nộp, sự cố/đính kèm/gia hạn/đình chỉ/thu hồi, xuất kết quả/receipt/đóng/hủy/purge. 137 route method/path trong hai app. Không đồng nhất số route với số UC.

## 3. Ma trận quyền sau patch

| Nghiệp vụ | Admin | Chủ tịch | Giám thị | Sinh viên |
|---|---|---|---|---|
| Thiết bị/sự cố thiết bị | Có, toàn hệ thống | Không | Không | Không |
| Import/stage gói | Có | Không | Không | Không |
| Gán gói vào phòng | Có | Chỉ kỳ thi mình | Không | Không |
| Overview kỳ thi | Không | Tối đa 5 phòng nếu cùng kỳ thi | Không | Không |
| Xem roster/tiến độ phòng | Không | Chỉ kỳ thi mình | Chỉ bundle được phân | Không |
| Ghi nhận sự cố | Thiết bị không gắn SV | Trong kỳ thi | Trong bundle | Báo sự cố của chính mình |
| Tiếp nhận/xử lý, mở ca, gia hạn, đình chỉ, thu hồi | Không | Trong kỳ thi | Không (cần chốt nghiệp vụ) | Không |
| Làm bài | Không | Không | Không | Bài của mình theo bundle |
| Xuất kết quả/receipt/đóng ca | Không | Trong kỳ thi | Không | Không |
| Hủy/purge theo xác nhận | Có | Không | Không | Không |

Quyết định bảo thủ: giữ Admin hỗ trợ nhập/gán gói/hủy/purge như luồng hệ thống đang có; không mở quyền GT xử lý quyết định thi trước khi user chốt. GT hiện chỉ ghi nhận sự cố. Nếu muốn GT tự thu hồi phiên hoặc xử lý NEW→ACKNOWLEDGED, cần chính sách phạm vi, UI và test tương ứng. Không coi việc ẩn menu là phân quyền; API allowlist bắt buộc và kiểm tra scope. `X-Exam-Room` không được ưu tiên hơn session.bundleId. Chủ tịch có thể thấy 5 phòng nếu cả 5 thuộc kỳ thi của họ, không phải mọi kỳ thi toàn hệ thống.

## 4. Phát hiện và xử lý

| ID | Mức | Phát hiện | Trạng thái / hướng xử lý |
|---|---|---|---|
| F01 | P0 | `ensureRoleAccounts` dùng `chairCode` chưa khai báo khi tạo tài khoản Chủ tịch, làm lỗi sau stage/import | Sửa thành `newChairCode`; cần test import 5 phòng và retry lỗi giữa bước. |
| F02 | P0 | `authorizeLanRoute` cho CHAIR đi qua đa số route nếu cùng kỳ thi; raw admin bearer trong `asRoomStaff` không tôn trọng roles | Tách `thi/role-policy.mjs` deny-by-default theo method/path; chặn admin-only/unknown; raw bearer vẫn tồn tại nhưng không bypass roles. |
| F03 | P0 | Thu hồi/đình chỉ dùng `revokeWhere({role, code})`, có thể xóa phiên cùng mã SV tại ca khác | Thêm bundleId tại 3 call site; test tích hợp cross-room mới. |
| F04 | P0 | `/chair/overview` trả toàn bộ paper gồm correctIndex; không cần cho giám sát | Chỉ trả title, questionCount, subjects. |
| F05 | P0 | `.exam` lưu plaintext result, Khảo thí seal lại với IV ngẫu nhiên → digestEnvelope khác → receipt LAN sai | `.exam` mới chứa envelope gốc; Khảo thí giữ envelope. Test checksum/đổi khóa/tamper. Trade-off: bọc ciphertext giảm hiệu quả nén, có thể tăng kích thước; cần benchmark và thiết kế version tối ưu sau. `.exam` cũ vẫn đọc được nhưng checksum không thể khôi phục từ plaintext; với ca chưa nhập hãy xuất lại từ LAN bằng bản mới. Ca đã nhập cần đối soát/khôi phục có kiểm soát, không tự sửa DB. |
| F06 | P1 | reporterRole hardcode ADMIN khi GT/CHAIR ghi nhận sự cố | Sửa thành `u.role`, giữ nguyên sự cố thiết bị Admin. |
| F07 | P0 | LAN multi-room lưu toàn bộ rooms/accounts/archived/pending trong một AppMeta JSON `lan-multi-room-v1`; `saveStudent` gọi save toàn snapshot; migration chuẩn hóa AttemptAnswer/StudentPresence vẫn tồn tại nhưng hot path mới không dùng | Chưa sửa schema; rủi ro tải cao, DB bloat, legacy report/simulation/load đọc nhầm bảng. Cần thiết kế migration và benchmark trước triển khai thật. |
| F08 | P0 | Legacy integration/mock/fixture/load/simulation vẫn dùng Admin như quyền phòng, cũ có một room, normalized store; regression gate không còn đồng bộ | Không xóa hay skip test lỗi để làm xanh. Thêm suite thực 4 role riêng; còn phải chuyển toàn bộ fixture cũ sang scope/DB mới và cập nhật thao tác qua Chủ tịch. |
| F09 | P0 | `NODE_ENV=production` bị chặn rõ trong start.mjs; TLS tùy chọn; raw admin token dùng cả PIN và khóa ký | Chưa production-ready. Tách bí mật login/signing, bỏ bearer tĩnh khỏi runtime production sau chuyển tooling; yêu cầu TLS cho LAN thật. |
| F10 | P1 | Access/refresh trong sessionStorage, Swagger công khai, public room metadata; Socket.IO invalidation global không có scope campaign/room | Không phát hiện lộ đáp án qua socket payload (chỉ event), nhưng timing/metadata & XSS exposure cần test; giới hạn docs/public metadata; scope socket; bảo vệ token. |
| F11 | P1 | Stage gói và cấp account ở transaction riêng; import trực tiếp lưu gói trước ensureRoleAccounts | Fix F01 giảm lỗi nhưng không atomic; cần transaction/retry idempotent, test lỗi DB giữa bước. |
| F12 | P1 | IP throttle toàn LAN nếu nhiều người chung IP, queue dispatch 128, serial xử lý chung 5 phòng; socketIdentity refresh store ngoài queue | Cần test 130–300 SV, reconnect, race; đo p95/error rate, tách hot path theo room/bundle; không tuyên bố chịu tải. |
| F13 | P1 | Dependency security chưa audit trực tiếp; package locks có phiên bản cụ thể, không suy diễn CVE | CI thêm audit high/critical; chưa có kết quả npm audit. |
| F14 | P1 | `.exam` decode lỗi có thể trả 500 thay 400 | Catch ở đường import .exam; malformed/wrong key trả 400. |
| F15 | P1 | Một số regex/VM test lỗi vì whitespace/quote format mới, brand wrap | Hiệu chỉnh harness không đổi giao diện. 2 test còn đỏ nêu ở mục 5. |
| F16 | P1 | Ký tự tiếng Việt lỗi encoding khi chọn phòng ngoài cấu hình | Sửa thông báo. |

## 5. Bằng chứng kiểm thử

Môi trường sandbox Node 22.16.0, npm 10.9.2, không có Docker và chưa cài dependency. Node của dự án yêu cầu 24.15+. Chạy được các test built-in và mock, không chạy được DB thật, npm audit, Jest/Supertest, browser/Next build, k6, Docker, GitHub Actions. Không ghi Pass cho những gate chưa chạy.

| Gate | Trước | Sau |
|---|---:|---:|
| Root source tests | 18 pass / 3 fail / 1 skipped | 106 pass / 0 fail / 0 skip |
| PostgreSQL static tests | 67 pass / 14 fail / 1 skipped | 79 pass / 2 fail / 0 skip |
| Tổng | 85/104 pass | 185/187 pass |

85 test mới (83 role policy, 2 .exam); các test bị bỏ là 2 test sibling repo vốn skip. `tests/lan-role-policy.test.mjs` kiểm tra allow/deny, campaign scope, route inventory; `tests/exam-file.test.mjs` kiểm tra roundtrip, nonce, sai key, sửa byte, sai kind, checksum. Đây không phải E2E.

Hai static test còn FAIL:
- `postgres/tests/compatibility.test.mjs`: mock workflow cũ thất bại tại assertion HTTP 200 thay vì 404 của route cũ, tiếp theo còn dùng Admin toàn năng/single room. Cần chuyển fixture theo mô hình mới; không nên skip.
- `postgres/tests/room-section-ui.test.mjs`: `handoff is a flat eight-column table...` đã qua assertion dữ liệu/bộ lọc nhưng CSS `.package-toolbar` kỳ vọng 2 cột tỷ lệ 1:3 trong khi code dùng 3 cột. Chốt UI mong muốn trước khi sửa assertion hoặc layout.

Suite `postgres/integration/lan-roles.mjs` thêm test HTTP thật trên 5 phòng/2 kỳ thi/4 role, cross-campaign, header override và thu hồi đúng bundle. Chưa chạy vì thiếu môi trường. `test:roles` gọi runner với DB riêng. Legacy test:real/browser/simulation/k6 còn cần cập nhật, không bảo đảm xanh.

## 6. CI và hướng dẫn kiểm tra trên máy bạn

Workflow GitHub Actions mới: Ubuntu 24.04, Node 24.15.0, npm ci 3 package, tạo env ngẫu nhiên, PostgreSQL Compose, Prisma migrate/validate/typecheck, source/static/Jest, FE build, dependency audit, test:roles, integration+Playwright, Docker build, cleanup chỉ runner CI. Không deploy production; không dùng secret/data thật. Gate failure giữ job đỏ.

PowerShell, tại root exam-platform; **dùng DB/test copy, không chạy khi thi thật**:

```powershell
npm ci
npm --prefix postgres ci
npm --prefix frontend ci
npm run setup
npm --prefix postgres run setup:env
npm run db:up
npm --prefix postgres run db:generate
npm run db:migrate
npm run test:source
npm --prefix postgres run test:static
npm --prefix postgres run test:jest
npm run test:roles
npm --prefix postgres run db:validate
npm --prefix postgres run typecheck:backend
npm --prefix frontend run typecheck
npm --prefix frontend run build
npm audit --audit-level=high
npm --prefix postgres audit --omit=dev --audit-level=high
npm --prefix frontend audit --omit=dev --audit-level=high
npx --no-install playwright-core install chromium
npm --prefix postgres run test:real -- --browser --next-browser
```

Không chạy `down -v` trên môi trường thật. Không chạy seed/apply/clean/purge khi có phòng thi thật. Sử dụng Excel để kiểm thử tay trên dữ liệu demo. Chốt release chỉ khi 0 P0 mở, static/DB/role/E2E/load pass, bảo mật và backup/restore được xác nhận. Lưu ý file `.exam` mới phải được xuất lại trước import nếu còn dùng bản cũ.
