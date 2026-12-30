# Exam System — cập nhật quy trình 30/12/2026

## Áp dụng patch
- ZIP chỉ chứa file thay đổi so với source sạch 20261230-163203 **đã áp dụng patch ảnh câu hỏi trước đó**. Giải nén tại thư mục gốc có package.json, postgres/, frontend/, khao-thi/, thi/, ui/. Ghi đè đúng đường dẫn. Không xóa source hoặc .env cũ.
- Dừng npm dev/all và app Docker nếu đang chạy. Sao lưu source, cả hai DB và các khóa bí mật hiện dùng; hướng dẫn pg_dump trong docs/QUESTION_MEDIA_UPDATE.md. Không chạy db:clean, docker compose down -v, không reset database.
- Không có migration schema mới; sử dụng archive, JSON, score history và metadata hiện tại. Nếu chưa cài patch ảnh, cài nó trước và làm theo hướng dẫn migration ảnh. Kiểm tra npm --prefix postgres pkg get scripts.media:migrate. Giữ nguyên EXAM_MEDIA_KEY và EXAM_TRANSFER_KEY của cả hai app; không tự sinh khóa mới.
- Nếu máy đã có đầy đủ dependency từ patch trước, không cần cài thêm. Nếu thiếu: npm run install:system (tại thư mục gốc).
- Chạy PowerShell ở thư mục gốc:

```powershell
npm run db:up
npm run build:all
npm run all
# Hoặc npm run dev thay cho npm run all
```

Không chạy cả hai lệnh khởi động cùng lúc, không thay đổi script terminal tab hoặc URL. Nếu dùng container ứng dụng thay vì npm, rebuild ứng dụng theo npm run docker:up; không chạy hai bản chung cổng.

## Các thay đổi và quy tắc
1. Ngân hàng: một cụm nút Full ảnh / 50% ảnh / Popup trên thanh tiêu đề bên ngoài danh sách, không có dropdown từng câu. Soạn đề: một cụm nút tương tự ở phía trên cả hai vùng ma trận/giỏ và danh sách câu hỏi. Hộp xem trước có thanh nút chung đồng bộ với Soạn đề. Chỉ chế độ Popup mới hiện nút mở từng ảnh. Duy trì lựa chọn theo trình duyệt. Khi sửa câu, ảnh luôn hiện để thao tác. Thi LAN có setting riêng, không mở tab mới từ đề sinh viên.
2. Ma trận: ô không có chỉ tiêu hiện N/0 nếu đã chọn; có cả hàng CĐR ngoài ma trận, cảnh báo tên câu trong giỏ và preview. Nháp có thể lưu để điều chỉnh nhưng máy chủ không cho khóa đề sai ma trận, kể cả khi tổng số câu bằng chỉ tiêu.
3. PIN giám thị: thứ tự phòng tự nhiên M1, M2,... M10; trong mỗi phòng ưu tiên giám thị chính; badge xanh. Một người làm nhiều ca trong cùng phòng với cả hai vai trò có badge "Có ca giám thị chính"; chi tiết ghi từng ca. Nếu nhiều phòng, mỗi phòng có một dòng, vẫn là một PIN trên cùng kỳ thi/tài khoản.
4. Ca đã hoàn tất: tự chốt kết quả và chuyển sang ca kế tiếp nếu có. Dữ liệu cũ còn trong archive; PIN và các phiên hợp lệ vẫn đọc được đúng ca. PIN chung cho nhiều ca: đăng nhập đúng PIN sẽ cho chọn ca. Ca đã chốt chỉ xem; sinh viên không được làm lại/sửa đáp án, không nhận đề hoặc đáp án đúng từ API, giám thị không được mở lại hay báo sự cố mới. Sinh viên bị đình chỉ không đăng nhập lại. Khi tất cả ca đủ kết quả và đủ biên nhận Khảo thí, Chủ tịch chọn "Đóng kỳ thi và xóa dữ liệu", nhập CLOSE_CAMPAIGN_<mã kỳ thi>. Thu hồi PIN/phiên và dọn dữ liệu riêng kỳ thi; không xóa kết quả Khảo thí và không ảnh hưởng kỳ thi khác. Không thể đăng ký lại key của kỳ thi đã đóng. Metadata đóng (mã, thời điểm, lý do) được giữ để chống nạp lại; bản sao lưu/WAL cũ không tự bị xóa. Luồng hủy khẩn cấp của Chủ tịch vẫn tồn tại riêng và không đòi đủ biên nhận.
5. Nhập kết quả ZIP: Khảo thí → Gói thi/bàn giao → Nhập kết quả, chọn file ZIP tải từ Thi LAN. Giải nén từng member trong browser, preview và kiểm tra mã hóa/chữ ký từng file trên server; manifest không được dùng làm nguồn tin cậy. Tối đa 300 MB tổng nén/giải nén, tối đa 500 file, 45 MB/member (.xlsx 6 MB). ZIP32 store/deflate chuẩn do hệ thống xuất, không ZIP mã hóa/nested. File hỏng/trùng phòng/sai định danh ở preview: không import file nào. Khi xác nhận, ghi độc lập từng file (không phải transaction toàn ZIP); nếu phát sinh lỗi khi ghi, các file đã nhận được giữ và UI báo lỗi cụ thể. Khi retry chỉ chọn file chưa nhận. Sau đó tải ZIP biên nhận và nạp ở Chủ tịch như trước.
6. Kết quả: nhập MSSV và họ tên đầy đủ, không phân biệt hoa/thường, chuẩn hóa Unicode và khoảng trắng; vẫn yêu cầu dấu đúng. Tra cứu tất cả bài đã nhập, kể cả kỳ thi lưu trữ. Bấm Chi tiết để mở phòng/bài làm và xem câu, ảnh, đáp án, trạng thái, nhật ký. Bảng hiển thị điểm đã chốt/ghi nhận mới nhất; nếu chưa chấm, hiển thị — và số câu đúng/tổng. Chỉ phiên Khảo thí đã xác thực.

## Checklist nghiệm thu thủ công
| ID | Thao tác | Mong đợi |
|---|---|---|
| IMG-01 | Bank có ít nhất 3 câu ảnh; chuyển full/50%/popup, reload | Một setting, toàn bộ ảnh đổi đồng thời, lưu mode, popup mở đúng ảnh |
| IMG-02 | Soạn đề chọn câu ảnh; đổi mode, mở giỏ và xem trước | Nguồn/giỏ/preview cùng mode; bank không đổi; chỉnh ở preview có hiệu lực ngược lại |
| IMG-03 | Sửa câu hỏi khi chế độ popup; thay ảnh, lưu và xem lại | Luôn thấy ảnh editor; sửa/xóa đúng |
| MAT-01 | Ma trận CĐR1 M1=2; chọn một câu CĐR1 M1 và một CĐR2 M2 | CĐR2 M2 hiện 1/0, cảnh báo trong giỏ và preview, không khóa dù tổng 2 |
| MAT-02 | Chọn đúng chỉ tiêu; bỏ câu lỗi, đổi ma trận, lưu nháp rồi mở lại | Cảnh báo cập nhật theo chọn; khóa chỉ khi khớp |
| PIN-01 | Cùng phòng có phụ tên A, chính tên Z, nhiều phòng M2/M10 | Chính ở trên phụ, badge rõ, thứ tự phòng tự nhiên |
| PIN-02 | Giám thị chính ca A, phụ ca B trong cùng phòng | Badge hỗn hợp, detail đúng từng ca, PIN giống nhau |
| LAN-01 | SV nộp bài hết; ca tự chốt, đăng xuất rồi đăng nhập SV/giám thị | Vẫn đăng nhập xem trạng thái/kết quả cũ, không làm lại |
| LAN-02 | Phòng có ca kế tiếp, cùng PIN; chọn ca cũ rồi ca hiện tại | Chọn ca sau PIN; hồ sơ cũ và mới không lẫn; ca mới vẫn mở/làm bình thường |
| LAN-03 | Gọi API bằng token ca cũ để trả lời, mở phòng, ghi sự cố; kiểm tra SV đình chỉ | Từ chối ghi dữ liệu, không nhận đề hay đáp án đúng, đình chỉ không đăng nhập lại |
| LAN-04 | Khởi động lại máy chủ trước khi Chủ tịch đóng kỳ thi | Archive và quyền đăng nhập lại còn nguyên |
| ZIP-01 | Tải ZIP kết quả đủ 2+ ca từ Chủ tịch, nhập tại Khảo thí | Preview đúng từng phòng/môn; nhập xong có đủ bài và nhận ZIP biên nhận |
| ZIP-02 | ZIP bị hỏng, sai khóa, trùng phòng/ca, file lạ, quá giới hạn | Lỗi cụ thể, không ghi khi preview hỏng |
| CLOSE-01 | Thử đóng khi chưa đủ kết quả/biên nhận; thử đóng bằng giám thị/Admin | Từ chối |
| CLOSE-02 | Nạp đủ ZIP biên nhận, Chủ tịch nhập đúng mã đóng | PIN/phiên cũ không còn hiệu lực; dữ liệu Khảo thí còn; kỳ thi khác không bị ảnh hưởng |
| CLOSE-03 | Admin thử đăng ký lại key kỳ thi đã đóng | Từ chối |
| RES-01 | Tra MSSV + họ tên đúng, có kết quả nhiều môn/kỳ thi và đã lưu trữ | Danh sách đầy đủ, điểm và Chi tiết đúng; ảnh đúng |
| RES-02 | Sai MSSV hoặc sai tên, dùng phiên hết hạn | Không có bản ghi hoặc bị từ chối quyền truy cập |

## Kiểm thử tự động
```powershell
node --test tests/followup-workflow.test.mjs tests/proctor-credential-sort.test.mjs tests/lan-role-ui.test.mjs postgres/tests/multi-room-normalized.test.mjs postgres/tests/campaign-export-http.test.mjs
npm run test:static
npm run test:frontend
npm run test:exchange
```

Các bài kiểm thử HTTP trong patch dùng mock Prisma; không thay thế kiểm thử PostgreSQL thật và trình duyệt trên máy Windows. Không khẳng định đã kiểm thử Docker/build Next.js tại máy người dùng. Bộ static sau hotfix thanh nút ảnh: 344/349 test đạt; 5 test baseline chưa đạt (launcher/React parity/login initialization và fixture quyền mở phòng cũ), không thuộc thay đổi này. Không sử dụng dữ liệu/PIN thật trong fixture.

## Hotfix thanh nút hiển thị ảnh
Áp dụng sau ZIP Followup Workflow ChangesOnly. Chỉ ghi đè 5 file của hotfix, không cần migration hay cài dependency mới. Build lại frontend bằng `npm run build:all`, sau đó `npm run all` hoặc `npm run dev`. Ctrl+F5 để tránh frontend cũ. Kiểm thử tập trung `node --test tests/followup-workflow.test.mjs tests/question-media.test.mjs`: 13/13 đạt, bao gồm đồng bộ mode giữa giỏ, preview và câu mới được render. Chưa chạy trình duyệt thật.
