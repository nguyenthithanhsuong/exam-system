# Exam System — 3 ứng dụng trong một repository

> **Bản thử nghiệm kiến trúc / pilot. KHÔNG tổ chức kỳ thi chính thức** trước khi có kiểm thử bảo mật, tải, sao lưu/khôi phục, thiết bị và phê duyệt nghiệp vụ. Mô hình đã tách độc lập ở cấp tiến trình + dữ liệu và không cần kết nối giữa Khảo thí và Thi trong lúc thi.

## Cấu trúc

| Ứng dụng | Thư mục | Mục đích | Cổng mặc định | Lưu trữ |
|---|---|---|---|---|
| **Prototype** | `apps/prototype/` (giữ nguyên source ở `apps/web` + `apps/api`) | Thử tính năng: nhiều loại câu, Barem, tự luận, chấm/phúc khảo | 3000 (web), 4000 (API) | PostgreSQL / Prisma |
| **Khảo thí** | `apps/khao-thi/` | Môn–CĐR, ngân hàng câu trắc nghiệm **1 đáp án**, ma trận CĐR × độ khó, chọn câu, đề, kỳ thi, phân phòng, xuất gói và nhận kết quả | 4200 | JSON riêng (`apps/khao-thi/data/`) |
| **Thi** | `apps/thi/` | Máy chủ LAN theo từng phòng: đăng nhập, mở ca bởi Giám thị, sinh viên thi, báo sự cố, cán bộ vận hành cộng giờ, bàn giao và dọn dữ liệu | 4300 | JSON riêng (`apps/thi/data/`) |

Hai ứng dụng mới **không import code, không query DB và không gọi API của Prototype**. App Thi cũng **không gọi API Khảo thí**. Dữ liệu đi qua file được mã hóa bằng AES-256-GCM (cùng `EXAM_TRANSFER_KEY` chỉ chuyển qua kênh an toàn).

**Lưu ý:** Prototype có hai tiến trình web/API nội bộ nên toàn monorepo có **3 ứng dụng nghiệp vụ nhưng 4 tiến trình chạy**. Không đổi tên `apps/web`/`apps/api` để bảo toàn migration, pipeline và các lệnh kiểm thử cũ.

## Yêu cầu môi trường

- **Node.js 24.15+** và npm. App Khảo thí/Thi tự thân chỉ dùng built-in Node.js và có thể chạy Node 20+, nhưng Prototype và các dependencies cũ yêu cầu Node 24.15+ theo `package.json`.
- PostgreSQL/Docker **chỉ cần cho Prototype**. App Khảo thí và Thi không cần PostgreSQL hoặc Docker để khởi động.
- Máy **Khảo thí** có thể là máy độc lập; mỗi phòng có một máy chủ **Thi** kết nối với các máy sinh viên trong LAN. Không cần kết nối Internet trong phiên thi.

## Cài đặt lần đầu — máy phát triển (PowerShell, tại root)

```powershell
node -v
npm ci
node scripts/create-three-app-env.mjs
```

Lệnh cuối tạo `.env.khao-thi.local` và `.env.thi.local` với 3 khóa ngẫu nhiên: `OFFICE_ADMIN_TOKEN`, `ROOM_ADMIN_TOKEN` và `EXAM_TRANSFER_KEY` chung. **Không commit, chia sẻ ảnh hay đẩy hai file này lên Git.** Script từ chối ghi đè cấu hình cũ.

## Chạy độc lập (ba cửa sổ terminal)

### A — Prototype (giữ nguyên dữ liệu/cấu trúc hiện có)

```powershell
npm run db:up
npm run db:migrate:status
# Chỉ với DB local/test, sau khi backup và kiểm tra migration:
npm run db:migrate:deploy
npm run db:generate
npm run dev:prototype
```

- Web `http://localhost:3000` ; Nest API `http://localhost:4000/api/prototype`.
- Có thể chạy riêng `npm run dev:api` và `npm run dev:web`.
- Chỉ dùng `npm run db:seed` trên cơ sở dữ liệu dev/test và khi chấp nhận tác động lên tài khoản demo.

### B — Khảo thí

```powershell
npm run dev:khao-thi
```

- `http://localhost:4200`
- Dán `OFFICE_ADMIN_TOKEN` từ `.env.khao-thi.local` vào ô đăng nhập quản trị.
- Vào **Tổng quan → Tạo bộ dữ liệu demo**, một kỳ thi mẫu sẽ tạo 2 môn/4 CĐR, 36 câu hỏi, ma trận 12 câu, 1 đề đã khóa, 18 sinh viên, 3 phòng, 6 giám thị và 1 cán bộ vận hành. Kỳ thi dự kiến bắt đầu ~5 phút sau seed nhưng **không tự mở**.
- Hệ thống tải về danh sách PIN sử dụng cho testing. Cần bảo vệ file này và xóa sau khi sử dụng.

### C — Thi LAN

```powershell
npm run dev:thi
```

- Trên máy server phòng: `http://localhost:4300`, hoặc `http://<IP-LAN-MAY-PHONG>:4300` từ máy sinh viên.
- App này **không cần khởi động Khảo thí** trong thời gian thi. Nhận một file gói của đúng một phòng và giữ dữ liệu trên máy server phòng.
- Trong `.env.thi.local`, đặt `THI_HOST=0.0.0.0` để máy cùng LAN truy cập. Chỉ mở cổng 4300 trong VLAN thi riêng; **không mở ra Internet**.
- HTTP không mã hóa PIN trên đường truyền. Để dùng ngoài lab cô lập, cần cấu hình TLS `THI_TLS_CERT` và `THI_TLS_KEY` trỏ tới certificate/key PEM, cùng mô hình xác thực thiết bị được quản trị.

## Luồng thao tác Khảo thí → Thi → Khảo thí

1. Tạo **môn học và Chuẩn đầu ra** của từng môn, nhập **câu hỏi trắc nghiệm một đáp án** có CĐR và mức độ khó.
2. Tạo kỳ thi; dựng **ma trận** theo `môn × CĐR × độ khó × số câu`. Xem đề được gợi ý hoặc chọn câu thủ công. **Lưu nháp → Khóa đề**.
3. Nhập sinh viên bằng nội dung **CSV được xuất từ Excel** (mã, tên, lớp, email), phân giám thị, cấp cán bộ vận hành và **chia phòng đều**; mỗi phòng gắn mã phòng vật lý.
4. Trong **Xuất / nhận dữ liệu thi**, tải gói `exam-*.json` **cho từng phòng**. Chuyển gói và khóa giải mã sang máy chủ LAN qua kênh an toàn; import tại tab **Nhận gói** của app Thi bằng `ROOM_ADMIN_TOKEN`.
5. Sinh viên/giám thị/cán bộ vận hành đăng nhập bằng mã + PIN đã phát. Giám thị xác nhận phòng ổn định và **bấm Bắt đầu thi**; sinh viên làm/nộp; giám thị báo sự cố (có minh chứng); cán bộ vận hành mới được cộng giờ có lý do.
6. Khi mọi sinh viên đã nộp hoặc hết hạn, quản trị app Thi **Xuất kết quả**; chuyển `ket-qua-*.json` về Khảo thí. Khảo thí **Nhận kết quả** và trả về tệp `xac-nhan-*.json`.
7. Nhập biên nhận vào app Thi, sau đó mới được **Xóa dữ liệu phòng** bằng xác nhận `PURGE_<MÃ_PHÒNG>`.

**Kết quả:** lưu đúng/sai từng câu, số câu đúng/sai và tổng câu. **Không tự quy đổi điểm 10** vì transcript chưa chốt công thức. Không chuyển ngược sang điểm do Prototype tự luận tính.

## Chạy trên hai máy khác nhau

1. Trên máy Khảo thí, giữ `.env.khao-thi.local` và dữ liệu riêng.
2. Trên mỗi máy chủ Thi, sao chép **chỉ thư mục `apps/thi`** và tạo cấu hình môi trường tại chỗ. Đưa vào máy đó **cùng `EXAM_TRANSFER_KEY`** qua kênh bảo mật; tạo **một `ROOM_ADMIN_TOKEN` riêng** cho máy đó. Không chia sẻ mã quản trị Khảo thí.
3. Chạy trên máy LAN: `node --env-file=.env.thi.local apps/thi/server.mjs` từ root tương ứng (hoặc `node --env-file=<đường-dẫn-file> <đường-dẫn-server>`).
4. Chỉ chuyển qua gói mã hóa khi phát đề và nhận kết quả. Không kết nối hai cơ sở dữ liệu hay hệ thống qua Internet.

## Test tự động tích hợp (không cần database)

```powershell
npm run test:three-apps
```

Bài test dựng hai server độc lập trên cổng ngẫu nhiên, kiểm tra khóa mã hóa, quyền, mở phòng, làm bài, báo sự cố có file, nhập kết quả, nhận biên nhận và xóa dữ liệu.

## Phân biệt bản pilot và yêu cầu triển khai thật

Bản này là **MVP thử nghiệm**. Cần hoàn thiện trước khi thi chính thức: lưu trữ giao dịch và backup (JSON hiện chưa phù hợp vận hành nhiều phòng quy mô lớn), xác thực tập trung/thiết bị, TLS/PKI, bảo vệ dữ liệu tại ổ đĩa, mô phỏng mất điện/đứt mạng, nhập `.xlsx` trực tiếp, giao diện báo cáo phân tích sâu, khảo sát tốc độ, HA và đánh giá bảo mật. Sau `PURGE`, dữ liệu bị xóa khỏi **trạng thái ứng dụng**, nhưng đây **không phải xóa vật lý an toàn** khỏi SSD, snapshot, backup hay hệ điều hành.

Các ghi chú được phân biệt chi tiết ở [docs/THREE_APP_ARCHITECTURE.md](docs/THREE_APP_ARCHITECTURE.md), [docs/TRANSFER_CONTRACT_V1.md](docs/TRANSFER_CONTRACT_V1.md), [docs/THREE_APP_QA.md](docs/THREE_APP_QA.md). Nội dung README Prototype nguyên bản: [docs/README_PROTOTYPE_LEGACY.md](docs/README_PROTOTYPE_LEGACY.md).
