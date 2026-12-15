# Exam System — Exam Platform

Repository chỉ còn sản phẩm Exam Platform (Khảo thí + Thi LAN). Root chứa CLI điều phối và GitHub Actions; không đổi vị trí `exam-platform/` để giữ tương thích đường dẫn cũ. Prototype đã được rút khỏi source, không xóa database hoặc Docker volume nào.

```
exam-system/
├── .github/workflows/exam-platform-ci.yml
├── package.json / package-lock.json
├── scripts/                         # launcher, Studio, đồng bộ port
├── tests/repository-contract.test.mjs
└── exam-platform/
    ├── khao-thi/                     # Khảo thí
    ├── thi/                          # Thi LAN
    ├── postgres/                     # NestJS, Prisma, PostgreSQL, Socket.IO
    ├── frontend/                     # Next.js export tùy chọn
    ├── shared/ · ui/ · examples/ · scripts/ · tests/
    ├── FILE_SYSTEM_MAP.md
    └── AUDIT_BASELINE_20261209.md
```

## Cài đặt / cập nhật

Node 24.15+ (<25), Docker Desktop + Compose. Chạy ở **repository root** (thư mục chứa file này):

```powershell
node -v
docker compose version
npm ci
npm run setup:system
npm run setup:postgres
npm --prefix exam-platform ci
```

`setup:system` không ghi đè `.env` hiện có; `setup:postgres` cài backend, khởi động hai DB và deploy migrations. Nếu cập nhật hệ thống đang có dữ liệu: dừng app/Studio, sao lưu cả hai DB và `.env` hiện hữu, giữ nguyên Compose project name, không reset/seed lại. Tạo admin Khảo thí lần đầu chỉ khi chưa có tài khoản: `npm run seed:system:admin:apply`.

## Chạy và kiểm tra (repository root)

| Lệnh | Chức năng |
|---|---|
| `npm run all` | 4 tab: Dev Khảo thí, Dev Thi LAN, Studio Khảo thí, Studio Thi LAN |
| `npm run dev` | 2 tab: Dev Khảo thí, Dev Thi LAN |
| `npm run studio` | 2 tab: Studio Khảo thí, Studio Thi LAN |
| `npm run dev:khaothi` / `npm run dev:thi` | Chạy riêng ứng dụng tương ứng |
| `npm run studio:khaothi` / `npm run studio:thi` | Chạy riêng Prisma Studio |
| `npm run dev:plain` | Log hai app trong terminal không có TTY |
| `npm run docker:system:up` / `npm run docker:system:down` | Docker app, không xóa volumes |
| `npm run db:status` / `npm run db:inspect` | Kiểm tra DB |

Tab là tab nội bộ của launcher trong cùng terminal (không tạo cửa sổ Windows Terminal khác). Phím 1–4, Tab, ←/→ chuyển tab; R khởi động lại, X dừng tab, S kiểm tra HTTP, Q/Ctrl+C dừng launcher. Không còn tab STATUS riêng hoặc predev tự mở Studio. Không tự khởi động/reset database hay seed. Alias cũ `dev:all`, `dev:system`, `dev:faculty`, `dev:testing`, `dev:khao-thi`, `studio:khao-thi` vẫn dùng được.

### Test matrix

| Phạm vi | Cả hai app | Khảo thí | Thi LAN |
|---|---|---|---|
| FE + BE + DB | `npm run test` | `npm run test:khaothi` | `npm run test:thi` |
| Frontend | `npm run test:frontend` | `npm run test:frontend:khaothi` | `npm run test:frontend:thi` |
| Backend | `npm run test:backend` | `npm run test:backend:khaothi` | `npm run test:backend:thi` |
| Database | `npm run test:database` | `npm run test:database:khaothi` | `npm run test:database:thi` |

Chuẩn bị đầy đủ (Node 24.15+, Docker/DB local, dependency lockfiles, Prisma generated client, Chromium):

```powershell
npm ci
npm run setup:system
npm run setup:postgres
npm --prefix exam-platform ci
npm --prefix exam-platform/frontend ci
npm --prefix exam-platform exec -- playwright-core install chromium
npm run test:repository
npm run test
```

- `-- --plan` in kế hoạch, không chạy test; `-- --static` chỉ test không cần DB/browser thật; không được coi là full PASS.
- Frontend: static UI, TypeScript, Next build chung, Playwright trên app được chọn. Backend: source/domain/auth, Jest, Nest HTTP thật, 4 role. Database: Prisma validate, repository/CAS, migration/backfill/constraints thực trên DB tạm. Các module dùng chung có thể kiểm tra cả hai app trong scope riêng. Build và typecheck Next/Nest là package chung, không tách giả tạo.
- `npm run test:exchange` chạy riêng luồng mới xuất gói / nhập 5-room LAN / Chủ tịch / nộp bài / xuất `.exam` / biên nhận. `npm run test:cross` giữ integration cũ để kiểm tra hồi quy, còn cần cập nhật fixture single-room. `npm run test:roles` chạy quyền LAN; `npm run test:ui` tương đương FE; `npm run test:static` toàn bộ static; `npm run check:all` repository + full test.
- `test` chạy mọi nhóm kể cả khi một nhóm lỗi, tổng hợp exit code khác 0. Không tự chạy tải k6 hoặc audit mạng trong test; CI giữ các gate audit/Docker/k6 độc lập.
- DB tích hợp tạo `exam_test_office_*`, `exam_test_lan_*` ngẫu nhiên trên localhost 5545/5546, xóa đúng DB đã tạo trong finally. Không seed/clean/reset DB thật. Dùng tài khoản DB local có quyền CREATE DATABASE. FE scoped dùng Nest + PostgreSQL làm fixture, không phải chỉ lint.
- Legacy mock `compatibility.test.mjs` còn lỗi 200 != 404 vì URL một segment LAN nay là room route. Real legacy flow còn dùng role/fixture cũ; không bỏ khỏi gate, cần cập nhật tiếp khi chạy integration thực tế. Xem FILE_SYSTEM_MAP.md.

| Dịch vụ | Địa chỉ |
|---|---|
| Khảo thí | http://localhost:3000 |
| Thi LAN | http://localhost:3001 |
| PostgreSQL Khảo thí | 127.0.0.1:5545 (exam_office) |
| PostgreSQL Thi LAN | 127.0.0.1:5546 (exam_lan) |
| Studio Khảo thí | http://localhost:5555 |
| Studio Thi LAN | http://localhost:5556 |

`npm run db:up` nay chỉ khởi động hai database Exam Platform; `npm run docker:all:up` là alias của `docker:system:up`. Không còn lệnh `*:prototype`. Các lệnh seed chỉ chạy khi chủ động yêu cầu; không nằm trong startup.

Nếu cần kiểm tra Next.js đang phát triển, chạy `npm --prefix exam-platform/frontend ci` rồi `npm --prefix exam-platform/frontend run build`. UI hiện hành vẫn do NestJS phục vụ. Xem `exam-platform/HuongDanCaiDat.txt`.

## CI và bàn giao

Một workflow root chạy push/PR/manual: kiểm tra cấu trúc, source, Prisma, TypeScript, Jest, npm audit, 4 role, PostgreSQL integration/Playwright, Docker, k6 và đóng gói standalone. Không deploy tự động. Check mới là `Required - Exam Platform validation` và `Required - clean handover package and independent setup`; cần cập nhật branch protection sau khi workflow chạy và kiểm tra các required check cũ. Không tắt gate còn lỗi chỉ để merge.

ZIP full repository dùng để tiếp tục phát triển; `exam-platform/scripts/package-delivery.ps1` chỉ tạo gói standalone cho vận hành (không mang CI root). Giữ source gốc đã sao lưu ngoài repo. Không dùng `docker system prune`, `docker volume prune` hoặc `docker compose down -v` để dọn Prototype. Dữ liệu cũ không bị động tới.

Baseline chưa nghiệm thu thi thật. Xem `exam-platform/FILE_SYSTEM_MAP.md` và báo cáo audit để biết các blocker.

### Cổng Admin Thi LAN và key kỳ thi

- `http://localhost:3001/admin`: đăng ký key kỳ thi (`.key`), tổng quan thiết bị, thông báo thiết bị từ Chủ tịch/Giám thị. Chủ tịch vào `/chutich` để nhập và điều hành gói thi. `/next/lan/` chuyển hướng về `/admin`.
- Khảo thí xuất file `key-<ma-ky-thi>.key` (AES-256-GCM envelope hiện hữu, không chứa key bí mật trao đổi). Nếu đã xuất `.examkey.json`, xuất lại từ Khảo thí; không cần sửa DB.
- `npm run studio:khaothi`, `npm run studio:thi`, `npm run studio`, `npm run all` khởi động Studio nhưng không tự mở tab trình duyệt. Truy cập `http://localhost:5555` hoặc `http://localhost:5556` thủ công.
