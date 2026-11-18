# LAB dữ liệu kỳ thi — nhiều phiên, nhiều phòng và sự cố

## Công dụng

Một entry point duy nhất: `node scripts/demo-exam-lab.mjs`.

- Tạo **kỳ thi thử nghiệm riêng**, 2 môn, 1 đề đã khóa (mỗi môn có trắc nghiệm và tự luận), nhiều phiên thi theo giờ **tương đối với lúc seed**, nhiều phòng vật lý, phân giám thị chính (1 người/phòng), đăng ký sinh viên theo phòng.
- Tự tạo **tài khoản sinh viên và giám thị test** theo mã `run-id` (không sửa hoặc xóa người dùng có sẵn), không cần import roster 50 sinh viên.
- Sự cố tại các phiên **đã bắt đầu**: nhiều loại, mức độ, trạng thái `NEW`, `REVIEWING`, `RESOLVED` và lịch sử xử lý mẫu. Phiên tương lai không có sự cố giả. Tại Dashboard và Quản lý sự cố, dùng các dữ liệu này để kiểm tra biểu đồ, lọc và cảnh báo.
- Khi seed, **KHÔNG tạo bài làm, đáp án hoặc điểm số**. Kết quả bài làm chỉ có sau khi sinh viên sử dụng API / UI thật, hoặc khi server tự đánh dấu vắng thi cho phiên đã quá giờ.
- Có preview read-only, xác nhận bắt buộc, chạy lặp lại an toàn bằng mã duy nhất, và cleanup theo đúng `run-id`. Không dùng `prisma migrate reset` hoặc xóa volume database để dọn.

## Điều kiện trước khi chạy

Node.js 24 theo `package.json`, `npm ci`, backend Prisma đã generate và migrations đã áp dụng trong **database local/test**; Docker PostgreSQL đang chạy. File `.env` ở **root repository** có `DATABASE_URL` trỏ PostgreSQL localhost, không phải database thật. Có dữ liệu nền được tạo trước bằng `npm run db:seed` (KT, các role, lớp DEMO01). Seed nền có thể reset mật khẩu demo hiện hữu, vì vậy chỉ chạy trên DB thử nghiệm.

```powershell
npm run db:up
npm run db:migrate:status
npm run db:generate
# Nếu chưa có dữ liệu nền (chỉ trên local/test):
npm run db:seed
```

**KHÔNG** tự động chạy migrations: nếu pending, kiểm tra đúng database trước khi tự áp dụng trên môi trường test. API có thể đang chạy (`npm run dev:api`) để giám sát ngay trên UI. Script kết nối PostgreSQL localhost (không gọi API), nên backend không bắt buộc để tạo dữ liệu.

## Quy trình giống Autopilot

**1. Xem danh sách kỳ thi LAB đã có:**

```powershell
node scripts/demo-exam-lab.mjs --list-campaigns
```

**2. Kiểm tra cấu hình, không ghi database:**

```powershell
node scripts/demo-exam-lab.mjs --run-id=lab1311 --rooms=4 --students=24 --incidents=3 "--offsets=-1500,-90,-5,45" --minutes=30 --questions=5
```

**3. Seed thật, dùng cùng tham số bước 2:**

```powershell
node scripts/demo-exam-lab.mjs --run-id=lab1311 --rooms=4 --students=24 --incidents=3 "--offsets=-1500,-90,-5,45" --minutes=30 --questions=5 --apply --confirm=SEED_LAB1311 --output=lab1311.json
```

Sau khi tạo, kết quả trả `campaignId`, mã kỳ thi `QTLAB1311`, mã phòng, thời gian các phiên, mã sự cố theo trạng thái và email ví dụ. File `lab1311.json` chỉ lưu **manifest** không chứa mật khẩu / token. Không ghi đè manifest đã có. Trường hợp commit DB thành công nhưng ghi manifest lỗi, chạy `--list-campaigns` hoặc `--cleanup` theo `run-id`, không tạo lại bằng cùng mã.

### Ý nghĩa thời gian

Các `--offsets` là **phút tính từ lúc thực sự chạy `--apply`**, theo giờ tức thời. Múi giờ hiển thị: `Asia/Ho_Chi_Minh`.

| Offset | Ý nghĩa với thời lượng 30 phút |
|---|---|
| `-1500` | Bắt đầu 25 giờ trước; phiên lịch sử ngày trước |
| `-90` | Bắt đầu 90 phút trước; phiên kết thúc gần đây |
| `-5` | Bắt đầu 5 phút trước; phòng đang thi và còn ~25 phút |
| `45` | Bắt đầu sau 45 phút; phiên sắp diễn ra |

Dùng các khoảng cách đủ lớn để **không chồng phiên**, do cùng phòng vật lý/giám thị được tái sử dụng qua các phiên. Khoảng offset tối đa ±7 ngày; số phiên tối đa 12; mỗi phiên dài 10–180 phút; số phòng 1–10; sinh viên 1–200 nhưng không ít hơn số phòng; mỗi môn 2–20 câu; sự cố trên mỗi phòng mỗi phiên đã bắt đầu 0–8. 

Mỗi phòng có giám thị riêng và sinh viên được phân đều. Script tạo tài khoản test mới thay vì lấy ngẫu nhiên tài khoản của kỳ thi thật.

### Đăng nhập để kiểm tra Giám thị/Sinh viên

Ví dụ seed `lab1311`:

- Giám thị phòng 1: `lab.lab1311.gt01@example.test`
- Sinh viên đầu tiên: `lab.lab1311.sv001@example.test`
- Mật khẩu: biến môi trường `DEMO_OPERATIONS_PASSWORD`, nếu không có thì `DEMO_PASSWORD`, cuối cùng mặc định `password` (chỉ local/test).
- Tài khoản Khảo thí: dùng tài khoản nền của bạn (script không reset mật khẩu của họ).

Không sử dụng email hoặc mật khẩu demo trong môi trường thật. Không chia sẻ manifest nếu có thông tin bạn không muốn công khai.

## Dọn dữ liệu — cũng chỉ dùng một script

Nên **tắt backend (`Ctrl+C` ở terminal `npm run dev:api`) trước khi cleanup** để bộ quét kết quả vắng thi không tạo thêm bài trong lúc xóa. Không cần tắt PostgreSQL.

**4. Xem trước toàn bộ phạm vi xóa, không ghi DB:**

```powershell
node scripts/demo-exam-lab.mjs --cleanup --run-id=lab1311
```

**5. Xóa thật với xác nhận riêng:**

```powershell
node scripts/demo-exam-lab.mjs --cleanup --run-id=lab1311 --apply --confirm=DELETE_LAB1311
```

Nếu server đã tự ghi nhận **vắng thi** ở các phiên quá hạn, hoặc bạn đã có bài làm, cleanup mặc định sẽ từ chối vì số attempt lớn hơn 0. Chỉ trên database test có backup, nếu chấp nhận xóa **vĩnh viễn tất cả bài làm, đáp án và kết quả thuộc đúng kỳ thi LAB đó**, thêm:

```powershell
node scripts/demo-exam-lab.mjs --cleanup --run-id=lab1311 --apply --confirm=DELETE_LAB1311 --purge-attempts
```

Xóa bao gồm: kỳ thi, phiên, đề, môn, câu hỏi, phòng vật lý, phân công, danh sách dự thi, sự cố, tài khoản test được script tạo; dữ liệu khác giữ nguyên. Nếu tài khoản/đối tượng test bị liên kết với kỳ thi bên ngoài, ràng buộc FK có thể chặn cleanup để tránh xóa sai. Một cleanup thành công chạy trong transaction, không hỗ trợ hoàn tác; hãy kiểm tra đúng database và `run-id`.

## Lưu ý nghiệp vụ và kiểm thử

1. **Chỉ seed dữ liệu vận hành**. Không giả lập kết nối Mbps, tiến độ làm bài, hoặc điểm thi: những chỉ số này cần API/attempt thật.
2. Có thể dùng script Autopilot cũ cho kỳ thi được cấu hình riêng, nhưng Autopilot yêu cầu **50 email và đúng 1 đăng ký/kỳ thi**. LAB đa phiên gán mỗi sinh viên vào nhiều phiên nên **không tương thích trực tiếp** với `demo-exam-autopilot.mjs` hiện tại.
3. Nếu chạy khi API đang hoạt động, backend sẽ tự đóng phòng hết hạn và tạo attempt vắng thi. Cleanup cần `--purge-attempts` như hướng dẫn.
4. Script từ chối `NODE_ENV=production` và `DATABASE_URL` không phải PostgreSQL localhost. Nếu localhost là một tunnel đến DB thật, **không chạy** vì script không thể tự phát hiện tunnel đó.
5. Script có thể tạo hàng trăm bản ghi. Chạy trên dev/test, không chạy trên dữ liệu cá nhân thật.

## QA

- Kiểm tra syntax của wrapper Node và 2 script TypeScript bằng transpiler.
- Có test smoke CLI: `node tests/demo-exam-lab-cli.test.mjs` (không cần database).
- **Chưa kiểm chứng thực thi Prisma, migration, seed/cleanup và giao diện bằng PostgreSQL thật trong môi trường xuất ZIP.** Test end-to-end phải thực hiện trên local dev sau khi áp dụng bản vá.
