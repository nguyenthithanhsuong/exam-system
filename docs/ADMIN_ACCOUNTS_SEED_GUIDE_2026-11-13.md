# Admin Accounts UI và seed kỳ thi — 13/11/2026

## Phạm vi changes-only

- `apps/web/src/app/screens/AdminAccounts.tsx`: giao diện riêng cho Admin, dropdown chọn vai trò khi tạo mới, form chỉ mở khi cần; bộ lọc tab trạng thái/vai trò, tìm kiếm không dấu, chọn sắp xếp, bảng phân trang, sửa thông tin và phân quyền tại dòng đang chọn.
- `apps/web/src/app/account-list-utils.ts`: tìm kiếm bao gồm mã vai trò, bên cạnh họ tên, email, username và số điện thoại.
- `tests/account-list-utils.test.mjs`: kiểm thử tìm kiếm không dấu, kết hợp trạng thái/vai trò, nhiều vai trò và sắp xếp.

Bản vá không chỉnh backend, Prisma, migration hay cấu trúc database. API tạo tài khoản demo (`POST /accounts/demo`) vẫn chỉ chạy khi `NODE_ENV` **không** phải `production`, yêu cầu đăng nhập vai trò `ADM`. Không sử dụng form demo làm quy trình cấp tài khoản thật trong production.

## Chạy và kiểm tra giao diện

Từ root repository trong PowerShell:

```powershell
npm run typecheck:web
npm run lint:web
npm run build:web
npm run dev
```

Đăng nhập bằng tài khoản Admin đã seed, mở `/admin/accounts`. Kiểm tra việc chọn một vai trò trong dropdown mở form; sau khi tạo, tài khoản hiển thị trong bảng; kiểm tra tab Tất cả / Hoạt động / Đã khóa, vai trò, tìm kiếm, sắp xếp, số dòng, sửa thông tin, lưu quyền, khóa/mở khóa. Kiểm tra ở màn hình hẹp để xác nhận bảng cuộn ngang được.

## Seed kỳ thi nhiều phiên trên local/dev

**Chỉ làm trên database dev/test; không chạy trên production hoặc database có dữ liệu thật.** Phải có `DATABASE_URL` trỏ đúng DB test trong root `.env`. Không chạy `prisma migrate reset` hoặc `docker compose down -v` để dọn dữ liệu demo.

```powershell
npm run db:up
npm run db:migrate:status
npm run db:generate
npm run db:seed
$env:ALLOW_EXAM_TEST_SEED = "1"
npm run db:seed:scenarios -- --run-id=uit1311 "--offsets=-1500,-90,-5,60" --minutes=30 --questions=6 --students=2 --rooms=2
```

Trước lần đầu tiên, nếu `db:migrate:status` báo còn migration pending, kiểm tra lại DB đích rồi áp dụng migration cho **dev/test** bằng `npm run db:migrate:deploy`, sau đó `npm run db:generate`. Nếu tài khoản demo đã tồn tại, `npm run db:seed` có thể cập nhật mật khẩu của chúng theo `DEMO_PASSWORD`; cân nhắc tác động trước khi chạy lại.

- `--run-id=uit1311`: nhãn riêng cho lần test, từ 3 đến 18 ký tự `[a-z0-9-]`. Tạo kỳ thi mã `QTUIT1311`.
- `"--offsets=-1500,-90,-5,60"`: bốn phiên bắt đầu tương đối so với thời điểm chạy, đơn vị **phút** (đã xong hôm trước, đã xong gần đây, đang diễn ra, sắp bắt đầu); việc hiển thị trong ngày tùy múi giờ GMT+7 và thời điểm chạy.
- `--minutes=30`: mỗi phiên kéo dài 30 phút.
- `--questions=6`: **6 câu/môn**, hai môn, tổng 12 câu trong đề.
- `--students=2`, `--rooms=2`: dùng tối đa hai sinh viên seed có sẵn, hai phòng test. Mỗi phiên phân sinh viên theo phòng.
- Script từ chối tạo lịch chồng nhau ở cùng phòng, chạy trùng `run-id`, hoặc khi thiếu tài khoản Khảo thí/sinh viên phù hợp.

Để tạo một lượt test mới, thay `uit1311` bằng một `run-id` khác; không được tạo hai lần với cùng mã khi chưa dọn.

## Xem trước và dọn đúng dữ liệu test

```powershell
# Xem trước: không xóa gì
npm run db:cleanup:scenarios -- --run-id=uit1311

# Chỉ khi đã kiểm tra preview và đúng database dev/test:
npm run db:cleanup:scenarios -- --run-id=uit1311 --apply

# Gỡ cờ cho phiên terminal hiện tại
Remove-Item Env:\ALLOW_EXAM_TEST_SEED
```

Nếu đã tạo **bài làm** từ kỳ thi test, cleanup mặc định sẽ **từ chối** để bảo vệ bài làm. Nếu thực sự muốn xóa vĩnh viễn toàn bộ bài làm, câu trả lời, kết quả chấm thuộc đúng `run-id` trên **database chỉ để test**, xem trước rồi chủ động chạy:

```powershell
npm run db:cleanup:scenarios -- --run-id=uit1311 --apply --purge-attempts
```

**Không thêm `--purge-attempts` nếu bạn muốn giữ bài làm hoặc kết quả.** Script cleanup chỉ nhắm vào tài nguyên gắn marker `QTUIT1311`; script **không** xóa bộ tài khoản cơ sở do `npm run db:seed` tạo ra. Khả năng cleanup sau khi thực hiện nhiều luồng có thêm quan hệ khác cần được kiểm chứng bằng database thật.

## Trạng thái QA

- PASS: parser TypeScript/TSX cho hai file chỉnh sửa.
- PASS: 3/3 test mới cho tìm kiếm/lọc/sắp xếp (Node chạy với `--experimental-strip-types`).
- PASS: 3/3 test cũ cho phân loại phiên theo ngày Việt Nam.
- Chưa chạy: `npm run lint:web`, `npm run typecheck:web`, `npm run build:web`, E2E hoặc seed/cleanup trên PostgreSQL thật trong môi trường này (dependencies npm chưa cài đầy đủ; npm offline báo thiếu cache).
