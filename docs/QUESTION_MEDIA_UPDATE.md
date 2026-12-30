# EXAM SYSTEM — cập nhật ảnh câu hỏi và rà soát bảo mật (30/12/2026)

## 1. Phạm vi và cách áp dụng

Patch dành cho **chính source** `exam-system-source-clean-20261230-163203.zip`. File ZIP changes-only chứa đường dẫn tương đối từ thư mục có `package.json`, `postgres/`, `khao-thi/`, `thi/`, `frontend/`, `ui/`. Không chứa node_modules, build, .env thực, database hoặc Git. Không cần xóa source hay thư mục database. Nếu máy của bạn có thư mục ngoài exam-system và thư mục trong exam-platform, chạy lệnh ở thư mục có các folder kể trên và package.json của source mới; đối chiếu đường dẫn trước khi ghi đè.

1. Dừng hai app (Q hoặc Ctrl+C trong terminal) và các phòng thi; không migration khi phiên thi còn hoạt động.
2. Backup source (Git commit hoặc bản copy) và PostgreSQL. Chạy Docker Desktop. Giữ nguyên các .env đang dùng. Nếu chưa cài dependency, tại thư mục gốc chạy:
   ```powershell
   npm run install:system
   npm run db:up
   npm --prefix postgres run db:generate
   npm run db:migrate
   ```
   Với hệ thống đã cài và có DB, chỉ chạy lệnh cần thiết; **không** chạy setup/seed/clean/reset nếu không có mục đích riêng. Không dùng docker compose down -v. Docker app đang chạy thì dừng riêng app, giữ DB: `docker compose -f postgres/compose.yaml --env-file postgres/.env stop office-app lan-app`.
3. Backup data trước khi thay đổi code. Có thể thực hiện `npm run db:snapshot` bằng source cũ (snapshot chứa dữ liệu nhạy cảm, lưu riêng, không upload). Ngoài ra backup native Docker PostgreSQL (file tạo trong container trước, sau đó copy để tránh PowerShell chuyển mã binary):
   ```powershell
   New-Item -ItemType Directory -Force backup-media | Out-Null
   docker compose -f postgres/compose.yaml --env-file postgres/.env exec -T office-db pg_dump -U exam_office -d exam_office -Fc -f /tmp/office-before-media.dump
   docker compose -f postgres/compose.yaml --env-file postgres/.env exec -T lan-db pg_dump -U exam_lan -d exam_lan -Fc -f /tmp/lan-before-media.dump
   docker compose -f postgres/compose.yaml --env-file postgres/.env cp office-db:/tmp/office-before-media.dump backup-media/office-before-media.dump
   docker compose -f postgres/compose.yaml --env-file postgres/.env cp lan-db:/tmp/lan-before-media.dump backup-media/lan-before-media.dump
   ```
   Kiểm tra exit code và file có dung lượng hợp lý; lưu backup hạn chế quyền truy cập. Bảo quản riêng bản sao các khóa cũ ở nơi an toàn. Sau khi xác nhận backup, xóa file tạm trong container nếu cần.
4. Giải nén patch vào đúng thư mục gốc ở bước 1, đồng ý ghi đè file trùng. Đừng ghi đè .env thực. Không thay đổi frontend URL hay launcher dev-tabs trong patch.

## 2. Mã hóa và migration

**Không cần thêm MinIO/container ảnh hoặc SQL migration mới**: ảnh nằm trong cột JSON hiện có (Question.data, AppMeta bản nháp nhập, các bản chụp đề/phòng/kết quả/LAN pending/archive). Docker đã có volume office_db và lan_db. Lớp lưu trữ mã hóa riêng attachments AES-256-GCM, nonce ngẫu nhiên từng lần ghi, AAD gắn table/khóa chính/đường dẫn JSON. Đọc DB qua lớp runtime sẽ giải mã server-side. Không tạo URL ảnh công khai, không đưa khóa vào frontend. Dữ liệu cũ chưa mã hóa vẫn đọc được trước khi migration. Lớp này không mã hóa toàn bộ đề, metadata hay các tệp sự cố ngoài phạm vi ảnh câu hỏi.

- Giữ nguyên `EXAM_TRANSFER_KEY` hiện có ở `khao-thi/.env` và `thi/.env`. Cần giống nhau để chuyển .exam.
- Khuyến nghị dùng khóa riêng, **trước migration lần đầu**: chạy lệnh sau một lần trong PowerShell rồi lưu cùng giá trị vào hai file .env:
  ```powershell
  $mediaKey = node -e "process.stdout.write(require('node:crypto').randomBytes(32).toString('hex'))"
  # Mở khao-thi/.env và thi/.env bằng editor; thêm EXAM_MEDIA_KEY=<giá trị mediaKey>
  # In trong terminal riêng nếu cần copy; không gửi khóa qua chat/Git.
  $mediaKey
  Remove-Variable mediaKey
  ```
  Không có EXAM_MEDIA_KEY thì dùng EXAM_TRANSFER_KEY với miền dẫn xuất khóa khác. Không tự đổi từ fallback sang key mới sau khi đã mã hóa, không rotate hoặc regenerate key cũ: hiện chưa có chức năng re-key. Migration và app cần đọc đúng env tương ứng. Nếu đã từng áp dụng patch này và đã có ảnh mã hóa, giữ đúng khóa ban đầu.
- Dừng cả hai app. Đảm bảo DB đã up và Prisma client đã generate. Chạy preview cho mỗi DB rồi apply. Preview chỉ đọc/kiểm tra, apply CAS chống thay đổi đồng thời, không reset:
  ```powershell
  npm --prefix postgres run media:migrate -- --app=khao-thi --preview
  npm --prefix postgres run media:migrate -- --app=thi --preview
  npm --prefix postgres run media:migrate -- --app=khao-thi --apply --confirm=ENCRYPT_QUESTION_MEDIA
  npm --prefix postgres run media:migrate -- --app=thi --apply --confirm=ENCRYPT_QUESTION_MEDIA
  npm --prefix postgres run media:migrate -- --app=khao-thi --preview
  npm --prefix postgres run media:migrate -- --app=thi --preview
  ```
  Mong đợi cuối cùng total: 0. Nếu key sai hoặc ảnh cũ hỏng/không phù hợp giới hạn mới, script dừng; không tự xóa/ghi đè dữ liệu. Kiểm tra và khôi phục backup nếu cần. PostgreSQL WAL, backup trước migration và lịch sử lưu trữ cũ có thể vẫn chứa plaintext, phải bảo vệ/chính sách retention; không tuyên bố xóa vật lý mọi bản cũ.
- Sau khi migrate:
  ```powershell
  npm run build:all
  npm run dev
  # hoặc npm run all nếu muốn cả các tab Studio
  ```
  Nếu chạy cả app trong Docker: `npm run docker:up` (rebuild image). Không vừa chạy container app vừa chạy npm dev trên cùng 3000/3001. Truy cập localhost:3000 và localhost:3001 như hiện tại. Build lại frontend bắt buộc nếu dùng bản static export. Patch không đụng các script dev/all; nếu trước đó có launcher khác hoặc URL /next/, cần xử lý riêng theo source tại máy.

## 3. Sử dụng

- Word: file .docx đúng mẫu McMIX-Pro, 4 lựa chọn A–D, gạch chân đáp án đúng, CĐR/độ khó như cũ. Chèn ảnh inline bằng Insert → Pictures → This Device **ngay dưới nội dung và trước A**, mỗi câu có tối đa 5 ảnh/tệp, 3 MiB/tệp, 5 MiB tổng. PNG/JPEG/GIF/WebP; tối đa 8192 px mỗi chiều và 32 MP. Chỉ ảnh nhúng nội bộ; không ảnh URL, VML, OLE, SVG hoặc ảnh nằm trong phương án. Với mẫu Word nhãn cũ, ảnh phải là đoạn riêng sau Nội dung. Word >8 MB cần chia file. Thử file `examples/Question_Images_Sample.docx` (3 câu: ảnh xanh, ảnh đỏ, không ảnh); có sẵn môn LTP101/CH01 hoặc sửa mã môn/CĐR cho phù hợp. Import preview cho thấy đúng ảnh trước khi lưu ngân hàng. Bản nháp nhập tối đa 35 MB JSON; lưu từng đợt.
- Tạo/sửa: chọn ảnh trong form, xem thử, xóa từng ảnh và chọn ảnh thay thế; bấm lưu câu hỏi mới commit. Tệp mới chưa lưu sẽ mất nếu reload/hủy; ảnh đã lưu vẫn được giữ khi phục hồi bản nháp chữ. Câu được tham chiếu vào đề không cho chỉnh sửa theo chính sách cũ; cần tạo câu mới nếu muốn thay ảnh và không thay lịch sử đề. Legacy PDF được giữ như tệp tải, không nhúng vào Word.
- Xem: danh sách ngân hàng, chi tiết, preview nhập, chọn/duyệt đề, chi tiết kết quả và sinh viên LAN. Chọn full (theo chiều rộng vùng nội dung), 50%, hoặc chỉ nút xem ảnh; chế độ áp dụng cho các ảnh trên trang hiện tại. Popup trên Khảo thí có nút mở riêng tab. Thi LAN mở popup trong cùng tab để tránh tự gây cảnh báo chuyển tab. Không hứa chặn người dùng được phép xem chụp màn hình.
- Xuất Word ngân hàng và đề thi: nhúng ảnh đúng vị trí, giữ tỉ lệ; export nhóm được chia nhỏ theo số câu/dung lượng. Excel chỉ bảo toàn chữ, đáp án; giao diện cảnh báo trước khi xuất. Word không hỗ trợ PDF nhúng; nếu có PDF cũ, xuất Word sẽ báo rõ và giữ nguyên dữ liệu.
- Chuyển đề: xuất một phòng tạo file nhị phân .exam; xuất cả kỳ thi tạo ZIP chứa .exam. AES-GCM outer .exam bao bọc envelope AES-GCM cũ, giữ checksum nội bộ và bản chụp câu/ảnh. Thi LAN nhận .exam, JSON cũ, XLSX cũ và ZIP gồm JSON/.exam. Gói đã phát hành giữ mã/PIN/đề gốc; tải lại không tạo đề mới. Mỗi gói mới tối đa 6.5 MB JSON nội dung chưa seal (ảnh nhiều cần giảm kích thước/số câu); mỗi member tối đa 9 MB, ZIP tối đa 40 MB, tối đa 100 gói. Không tự resize ảnh khi nhập để giữ chi tiết đề; người dùng có thể nén trước. CLI send-package cũng nhận .exam; ưu tiên chuyển file offline qua USB bảo mật.
- Kết quả: .exam kết quả và biên nhận giữ cơ chế cũ; Khảo thí đối chiếu với snapshot đề đã phát hành và có ảnh trong màn chi tiết câu trả lời. Không đưa correctIndex vào response câu hỏi sinh viên.

## 4. Checklist testing trên máy Windows

| ID | Kịch bản | Kết quả mong đợi |
|---|---|---|
| T01 | Import Word 3 câu mẫu | Ảnh xanh đúng câu 1, đỏ đúng câu 2, câu 3 không có ảnh; đáp án A/B/C |
| T02 | Word ảnh inline ngay sau stem, nhiều ảnh; file có ảnh đặt sau lựa chọn A | Đúng mapping; trường hợp placement sai bị từ chối |
| T03 | Import Word ảnh liên kết Internet, SVG giả PNG, file >8 MB | Từ chối, không hiển thị/tải URL ngoài |
| T04 | Tạo câu 2 ảnh, reload sau lưu, sửa xóa ảnh 1 và thêm ảnh 3, save, restart | Ảnh đúng, thứ tự đúng, không nhân đôi; ảnh cũ được thay |
| T05 | 6 ảnh, ảnh >3 MiB, tổng >5 MiB, pixel >8192/32MP | Từ chối rõ ràng; DB cũ không bị sửa |
| T06 | Hai câu chữ giống nhưng ảnh khác; ảnh & chữ giống | Không báo trùng tuyệt đối khi ảnh khác; trùng chính xác bị chặn |
| T07 | Chuyển full/50%/popup trong ngân hàng và preview | Hiện đúng trên tất cả ảnh của trang; tab mới chỉ Khảo thí |
| T08 | Xuất Word, import lại vào DB thử nghiệm | Ảnh còn nguyên, đúng thứ tự, không mất đáp án |
| T09 | Chọn câu ảnh vào đề thủ công/tự động, khóa đề, xuất Word | Ảnh xuất đúng; câu đã tham chiếu không cho sửa |
| T10 | Xuất .exam một phòng; chuyển file sang LAN cùng transfer key, preview/import | Đúng gói/đề/phòng/ảnh; preview không tự mở thi |
| T11 | Xuất ZIP chiến dịch, nhập vào LAN; thử JSON cũ | Tất cả member .exam/JSON hợp lệ đọc được; đúng môn/phòng |
| T12 | Thay 1 byte trong .exam (trên bản COPY), import sai EXAM_TRANSFER_KEY | Bị từ chối, không tạo phòng/gói mồ côi; khôi phục đúng env |
| T13 | Sinh viên login đúng phòng, bắt đầu thi, chọn/đổi câu, mở popup, lưu đáp án | Ảnh hiện giữa stem/options, không lộ đáp án đúng; popup không chuyển tab |
| T14 | Sinh viên phòng khác, chưa login, sai token gọi API câu hỏi | 401/403 hoặc chỉ nhận dữ liệu được cấp quyền; không truy cập ảnh phòng khác |
| T15 | Nộp bài, xuất kết quả, import kết quả về Khảo thí | Điểm đúng theo bản chụp, kết quả có ảnh, receipt khớp |
| T16 | Prisma Studio/SQL xem Question.data, AppMeta, LAN pending/archive sau migration | attachments là format question-media-aes-gcm-v1 với ciphertext; không phải mảng base64 plaintext |
| T17 | Restart app/DB/container không xóa volume | Ảnh còn nguyên; preview migration total 0 |
| T18 | Thử sai EXAM_MEDIA_KEY trên môi trường test riêng | Giải mã lỗi rõ ràng, không âm thầm bỏ ảnh; quay về đúng khóa |
| T19 | Gói quá lớn và export lại gói cũ | Báo lỗi trước khi xuất mới thành công; tải lại giữ bundleId và PIN |
| T20 | Thử từ máy sinh viên thật, mất kết nối rồi tiếp tục | Không ảnh hưởng xác thực/lưu đáp án; đánh giá thời gian tải ảnh |
| T21 | Kiểm thử trình duyệt/DB thật, tải đồng thời nhiều máy với đề nhiều ảnh | Kiểm tra RAM/latency và giới hạn request; không dùng production data cho load test |

Lệnh:
```powershell
node --test tests/question-media.test.mjs
npm run test:static
npm --prefix frontend run typecheck
npm --prefix postgres run typecheck:backend
npm run build:all
npm run test:security
npm run test:cross
```
Các lệnh real test sử dụng cấu hình/fixture của repository; đọc README trước, không chạy thử ghi dữ liệu vào DB đang tổ chức thi. Nếu test thiếu dependencies thì npm run install:system. Test static là dependency-free, không thay thế real PostgreSQL/NestJS/browser.

## 5. Kết quả rà soát và giới hạn

**Đã sửa:** parser Word bỏ ảnh, validation ảnh phía server (MIME/signature/base64/byte/pixel bounds), DTD/VML/OLE/ảnh liên kết không được truy xuất, raw base64 cũ nội suy template có nguy cơ chèn thuộc tính HTML (thay bằng allowlist/escape), PATCH trước đó 3 MB trong khi hỗ trợ 5 MiB file, duplicate signature bỏ qua ảnh, bản nháp nhập có thể tăng vô hạn theo tổng bytes, không có xóa/thay ảnh, export quá lớn không tương thích giới hạn import LAN, .exam package trước đó chưa đi xuyên UI, JSON ảnh plaintext ở lớp persistence. Bảo vệ bản chụp lịch sử và định dạng gói cũ. Đồng thời sửa logic rollback của công cụ DB maintenance để so sánh với dữ liệu thực đã mã hóa khi một DB đã commit.

**Rà soát source:** ZIP chỉ có .env.example chứ không có .env thực; Docker ignore .env, data, outputs; hai DB Docker có volume riêng và port 5545/5546 buộc loopback; route student response loại correctIndex; JSON API no-store/nosniff; CSP cho ảnh data/blob và chặn object; gói transfer AES-GCM có authentication. Đây là nhận xét qua source, không phải xác nhận cấu hình máy đang chạy.
**Rủi ro còn lại:** LAN HTTP không mã hóa token/ảnh trên đường truyền (dùng HTTPS với chứng chỉ tin cậy hoặc mạng cô lập đáng tin); khóa và backup bị lộ thì ảnh có thể bị đọc; user có quyền xem có thể lưu/ghi màn hình; image header validation không phải antivirus/decoder sandbox; PDF legacy có thể chứa nội dung nguy hiểm khi mở ngoài app. Payload ảnh base64 làm tăng dung lượng, cache runtime giữ plaintext trong tiến trình, bank API hiện tải nhiều dữ liệu, không phù hợp bank nhiều nghìn ảnh mà chưa load-test; tương lai nên tách blob/bảng media và endpoint phân trang có xác thực nếu lưu lượng tăng. Mở tab mới chỉ staff; browser và OS có thể lưu cache/ảnh đã tải. Không làm cơ chế rotate key/re-key. Không xóa WAL/backup cũ.
**Test tại môi trường hiện có:** Node 24.24.0, không Docker, không node_modules/real browser/Prisma. Test mới 4/4 PASS (Word roundtrip, multi-DB row encryption + wrong key/AAD, binary package integrity, validation/XSS/duplicate); test static toàn repo 334 PASS / 5 FAIL trên 339 (source nguyên gốc 330 PASS / 5 FAIL trên 335). 5 lỗi baseline: mock LAN workflow 403 thay vì 200, contract dev script PostgreSQL, dev-tabs plan shape, Office React ID parity (ID receipt recovery đã có), test thứ tự khôi phục login. Không hạ điều kiện auth để làm test 403 pass; không đổi launcher cho patch ảnh, các vấn đề baseline cần xử lý theo workflow thật. Không chạy npm audit/dependency vulnerability scan hoặc pentest vì phụ thuộc/Docker/network thực không có; chạy kiểm thử T01–T21 trước vận hành. Không tuyên bố hệ thống 100% an toàn hoặc E2E PASS.

## 6. Khôi phục

Nếu chưa migrate và chỉ lỗi UI: dừng app, khôi phục source backup, build lại frontend. Nếu đã migrate: bản code cũ không hiểu field ciphertext; không downgrade trực tiếp với DB đã mã hóa. Khôi phục source **và** DB backup trước migration bằng pg_restore theo quy trình của quản trị viên (mất thay đổi sau backup; backup state mới trước), giữ khóa cũ. Nếu chỉ sai khóa, khôi phục đúng key và thử lại, không reset DB.
