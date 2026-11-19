# Ví dụ của sản phẩm Khảo thí / Thi

Các file `.csv` chỉ là **dữ liệu hư cấu**; mẫu thao tác trong app Khảo thí sử dụng ô nhập nhiều dòng CSV, có thể sao chép nội dung không bao gồm header.

- `students.demo.csv`: `Mã SV,Họ tên,Lớp,Email` (bốn cột, không header).
- `proctors.demo.csv`: `Mã giám thị,Họ tên` (hai cột, không header).
- `matrix.demo.csv`: `Mã môn,CĐR,Độ khó,Số câu`, bỏ dòng bắt đầu `#`.

Mã môn/CĐR phải tồn tại trong app trước khi sử dụng ma trận. Dùng nút `Tạo bộ dữ liệu demo` hoặc lệnh seed ở `../README.md` để có bộ dữ liệu đầy đủ có thể xuất gói.

**Không để danh sách sinh viên thật, PIN hoặc file gói thi vào thư mục examples hoặc commit Git.** Gói thi được tải xuống sau khi xuất, kết quả và biên nhận được trao đổi ngoài mạng LAN bằng kênh kiểm soát.

- `questions.demo.json`: import câu hỏi trắc nghiệm một đáp án, sau khi tạo môn và CĐR khớp `subjectCode/outcomeCode`.
