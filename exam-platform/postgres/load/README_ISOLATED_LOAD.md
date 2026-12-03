# Nghiệm thu tiếp theo — 03/12/2026

Baseline: standalone clean source của đợt stack audit 02/12, cộng hotfix Browser Summary, Room Drawer Gutter và Docker Build & Server Readiness. Hai Docker image đã build thành công theo log thực tế. Không ghi đè package.json/lockfile hiện tại (đã có vá ws), Dockerfile, migration, cấu hình hoặc FE. Không cần build lại để chạy các lệnh dưới đây; nếu image chưa tồn tại hoặc source runtime đã đổi, phải build image tương ứng trước.

## 1. Nghiệm thu Docker runtime hiện có

Chỉ khi không có ca thi đang diễn ra. Tắt app Node trên host nếu đang chiếm 3000/3001; không dừng PostgreSQL. Từ exam-platform:

```powershell
cd postgres
docker compose --profile apps up -d --no-build --wait --wait-timeout 300
if ($LASTEXITCODE -ne 0) { throw 'Docker startup failed' }
cd ..
npm run docker:status
Invoke-RestMethod http://localhost:3000/api/health
Invoke-RestMethod http://localhost:3001/api/health
npm run test:load
```

`test:load` chỉ đọc health LAN, 10 VU × 30 giây. Script sửa để xác minh đúng app, ok và PostgreSQL; không ghi bài thi. Các app phải trả ok=true, app=khao-thi/thi, database=postgresql. Nếu host app đang chạy, dừng đúng process đó trước; không kill toàn bộ node.exe hoặc dừng GreenPlus.

## 2. Load test làm bài an toàn, không dùng dữ liệu thật

Từ exam-platform:

```powershell
node postgres/load/run-isolated.mjs --students=6 --questions=10
# Nếu PASS cả k6 và DB verification, tăng tải:
node postgres/load/run-isolated.mjs --students=30 --questions=40
# Chỉ chạy mức tiếp theo nếu mức 30 PASS, máy đủ tài nguyên:
node postgres/load/run-isolated.mjs --students=60 --questions=40
```

Runner tạo project ngẫu nhiên exam-load-<16 hex>, PostgreSQL 16, app Thi LAN từ image đã build `exam-platform-postgres-candidate-lan-app:latest`, một fixture runner và k6 0.58.0. Không publish port, không mount volume DB hiện hành, không đọc file .env của app hay PIN thật. Dùng mạng Compose riêng và volume load_data mang prefix project riêng. Sinh mã/PIN giả và Argon2 hash, tạo gói thi mã hóa tổng hợp tương thích contract, preview/import qua API thật, mở ca; mỗi VU đăng nhập riêng, nhận đề hoán vị, ghi từng đáp án, heartbeat định kỳ, đọc lại và nộp. Sau k6, truy vấn PostgreSQL kiểm tra đúng số bài, trạng thái SUBMITTED, từng lựa chọn gốc sau hoán vị; xuất gói kết quả và đối chiếu từng lựa chọn với DB. Không coi HTTP 200 đơn thuần là PASS. Không chạy cũ `npm run test:load:exam` trên phòng thi thật: lệnh đó dựa vào cờ DEMO_ONLY do người chạy cung cấp, có ghi đáp án. Runner mới không cần credentials.json. Dữ liệu test bị xóa khi runner kết thúc (kể cả thất bại bình thường), chỉ đúng project test ngẫu nhiên; nếu mất điện/kill cứng cần kiểm tra label project cụ thể được in ở đầu log, không prune toàn bộ Docker.

Ngưỡng nghiệm thu thử nghiệm (chưa phải SLA): HTTP error <1%; checks 100%; p95 toàn bộ và lưu đáp án <1500 ms; p95 login <5000 ms; đúng số sinh viên nộp. Max 60 SV, 60 câu, mỗi lượt tối đa 12 phút, đề 30 phút. Pacing 1–3s/câu, không đại diện đầy đủ hành vi thi thật. Phòng thi tổng hợp được tạo trực tiếp bằng contract gói thi (không đo tốc độ Khảo thí tạo đề hoặc xuất gói), chưa đo nhiều phòng đồng thời, LAN Wi-Fi, TLS, restart giữa bài hoặc lỗi mạng. Không tăng threshold chỉ để PASS. Nếu lỗi, giữ log và phân tích endpoint/DB trước khi chạy mức lớn hơn. Không chạy đồng thời nhiều benchmark hoặc workload GreenPlus nặng khi cần số đo so sánh.

## 3. Kiểm tra database chỉ đọc

```powershell
node postgres/db-integrity.mjs
npm run db:inspect
```

Chỉ kết nối hai DB local exam_office:5545 và exam_lan:5546 từ postgres/.env hoặc env hiện có. Transaction read-only repeatable read, statement timeout 15s, chỉ in count. FAIL/BLOCKED trả mã 1; REVIEW cần rà soát thủ công, INFO là số liệu, không tự sửa. Không cần migration/seed/reset. Không gửi dump/PIN/secret.

## 4. Nghiệm thu readiness và source patch

```powershell
node --test postgres/tests/server-ready.test.mjs postgres/tests/isolated-load.test.mjs postgres/tests/db-integrity.test.mjs
npm --prefix postgres run test:real
```

Không bắt buộc chạy lại cả check/UI chỉ vì thêm script test độc lập. Lần chạy test:real cần xác nhận readiness hotfix trên Windows/PG thật. CI sạch vẫn phải kiểm toàn bộ gate.

## 5. CI/CD

Bản ZIP monorepo cũ (main(3)) có workflow .github/workflows/exam-platform-ci.yml gọi check:legacy, test:ui:legacy, test SQLite và yêu cầu khao-thi/server.mjs, thi/server.mjs trong gói giao. Các file/lệnh này đã bị retire. Không thể xác nhận workflow đang dùng có còn lỗi đó vì ZIP mới nhất chỉ chứa exam-platform. Không overwrite workflow gốc từ snapshot cũ. Cần lấy workflow hiện tại, root package.json, scripts/dev-tabs.mjs để cập nhật mà không làm mất required-check names hoặc Prototype advisory. Khi cập nhật, gate PostgreSQL chạy setup, pg:prepare, audit high, check, Playwright; gate Docker build, health cả hai app, smoke k6 và có thể thêm bước sau (trên runner sạch):

```yaml
- name: Isolated LAN exam load and persisted answers
  working-directory: exam-platform
  run: node postgres/load/run-isolated.mjs --students=6 --questions=10
```

Bước này phải chạy sau khi image LAN đã build; mức 30/60 nên chạy manual workflow để không làm nặng mỗi PR. Delivery phải kiểm postgres/start.mjs, Dockerfile, compose, package locks, migration và source runtime hiện hành; không yêu cầu SQLite server. Chưa nghiệm thu CI GitHub thật.

## 6. Các phát hiện còn lại

- `office-codec.mjs`: `data.audits.slice(-1000)` cắt log cũ khi lưu, chưa bảo toàn audit lịch sử lâu dài; cần stable event IDs và append-only migration, kiểm thử archive/cascade trước khi áp dụng.
- `RoomStudent`/`RoomProctor` có FK riêng tới room và student/proctor nhưng chưa ràng buộc cùng campaign; diagnostic mới kiểm sai lệch hiện có trước khi thêm composite FK.
- `Question`, `Campaign`, `ExamMatrix`, `ExamPaper`, `RoomSession`, `ResultImport` còn JSON text; snapshot gói/đề khóa cần bất biến, không xóa để chuẩn hóa. Ưu tiên CĐR, lịch môn, ô ma trận, liên kết đề-câu, kết quả mỗi SV. EvidenceFile base64 có overhead, có thể chuyển bytea trong migration riêng. Không có bằng chứng cần reseed database hiện tại.
- Shared-state repository và dispatch queue còn tuần tự hóa request; encode/decode toàn bộ trạng thái theo request, đặc biệt nhật ký. Dùng benchmark trước/sau để quyết định repository theo từng nghiệp vụ, giữ atomicity và đáp án đúng. Chưa đo hiệu năng thực tế.
- TLS LAN, database least privilege, quản trị credential và NestJS domain services còn outstanding. Frontend Next.js/React/Tailwind vẫn chưa chuyển đổi theo backend-first. Image hiện cài dev dependencies (tsx/Prisma CLI đang cần ở runtime), chưa multi-stage; không prune mù.

Kiểm thử tại môi trường xử lý Node 22.16: 60 PASS, 0 FAIL, 2 SKIP (thiếu monorepo root/prototype). Đã kiểm syntax và phân tích YAML. Không có Docker/PostgreSQL/k6/Node24 tại đây, chưa xác nhận runtime fixture và SQL diagnostic trên DB thật. Không coi các kết quả static là nghiệm thu hiệu năng.
