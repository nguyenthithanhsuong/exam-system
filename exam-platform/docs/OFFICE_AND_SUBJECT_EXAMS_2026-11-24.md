# Hướng dẫn chuyển sang Word/Excel và kỳ thi nhiều môn

## Phân cấp nghiệp vụ mới

**Kỳ thi → các môn thi → một đề riêng / môn → một lịch bắt đầu và thời lượng / môn → phòng thi (gán đúng đề trước khi xuất)**.

Ví dụ: Kỳ thi học kỳ có LTP101 (08:00, 45 phút) và CSDL201 (13:30, 75 phút). Mỗi môn có ma trận riêng, chỉ sinh câu từ câu hỏi thuộc môn đó. Hai phòng được gán hai đề tương ứng; gói của phòng nhận đúng thời gian và thời lượng.

## Thao tác của giảng viên

1. Môn học/CĐR: **Nhập Excel** hoặc tải mẫu.
2. Ngân hàng câu hỏi: **Tải mẫu Word hoặc Excel**, điền đủ bốn phương án và đáp án A–D, chọn file, **xem trước**, rồi xác nhận.
3. Ma trận đề thi: mỗi môn có mẫu barem riêng; **nhập/xuất Excel**, mọi ô có câu hỏi cần ít nhất 5 câu.
4. Tạo kỳ thi: chọn một hoặc nhiều môn; bên dưới lựa chọn hiện bảng **Giờ bắt đầu / Số phút từng môn**.
5. Soạn đề thi: chọn một môn và ma trận của môn đó. Không tạo đề chứa nhiều môn; một môn chỉ có một đề trong kỳ.
6. Phân phòng: nhập danh sách sinh viên, giám thị bằng Excel. PIN mới cấp được tải Excel riêng một lần; hãy lưu an toàn. Chọn đề cho từng phòng, khóa và xuất gói.
7. Xuất/nhận: dùng tệp mã hóa `.goithi` sang Thi LAN, `.ketqua` từ Thi LAN, `.biennhan` chiều ngược lại. Không mở và sửa các tệp này bằng Word hay Excel; tên file được đổi khỏi `.json` để tránh người dùng hiểu nhầm.
8. Báo cáo kết quả, danh sách theo phòng, đề in: dùng Excel và Word.

## Quy tắc tương thích dữ liệu cũ

- SQLite của hai ứng dụng **không xóa hoặc đặt lại**; chưa thay đổi schema vật lý.
- Khi khởi động, những kỳ thi cũ chưa có `subjectExams` sẽ nhận lịch mặc định từ `plannedStart` và `durationMinutes` cũ cho từng môn.
- Đề **nháp** có ma trận nhiều môn được tách thành các đề theo từng môn, và bỏ gán phòng chưa khóa để cán bộ chọn lại đúng đề.
- Đề nhiều môn **đã khóa hoặc đã xuất gói** được giữ lại nguyên trạng với cờ lịch sử; hệ thống không phát hành lại loại đề đó và không tự tạo bộ đề mới đè lên. Cán bộ phải xử lý thủ công các hồ sơ cũ này; gói LAN đã phát hành vẫn được giữ để đối soát.
- Không đổi mã các môn `DEMO-*` đã từng được seed vào SQLite: đây là những bản ghi cũ, được giữ an toàn. Bộ example mới dùng mã `LTP101`, `CSDL201`, `CTDL201`, `MMT301`, `CNPM301`. Nếu muốn làm sạch dữ liệu cũ, **chỉ sử dụng quy trình snapshot/clean/seed với xác nhận rõ**, không chạy script mới vào dữ liệu thật mà chưa sao lưu.

## Giới hạn

- Word `.docx` hiện hỗ trợ mẫu **câu hỏi văn bản thuần có nhãn**, không nhập hình ảnh, công thức Office, bảng hoặc track changes trong nội dung câu hỏi. Excel `.xlsx` hỗ trợ bảng dữ liệu với tiêu đề chính xác; các file xlsx phức tạp có biểu đồ, macro hoặc công thức chưa nằm trong phạm vi import.
- Một lần nhập câu hỏi tối đa 300 câu, theo thiết kế API. Xuất Word ngân hàng câu hỏi hiện giới hạn 300 câu đầu; toàn bộ ngân hàng có thể xuất Excel.
- Dữ liệu trong thư mục `examples` chỉ để thử nghiệm, tên hợp lý nhưng hoàn toàn giả lập và nhãn độ khó chưa được chuẩn hóa.
- Không chuyển gói thi mã hóa nội bộ sang Word/Excel vì sẽ làm mất tính toàn vẹn và có nguy cơ lộ đề/đáp án.
