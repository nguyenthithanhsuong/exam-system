# Bộ hồ sơ tổ chức phòng thi bằng Excel

Tài liệu có cấu trúc thường gặp trong nhà trường nhưng mọi tên và mã đều hư cấu. Mục tiêu là test quy trình, không đại diện lịch thi hoặc thí sinh thực.

| Quy mô | Sinh viên | Giám thị | Phòng |
|---|---:|---:|---:|
| Nhỏ | 24 | 2 | 1 |
| Trung bình | 78 | 6 | 3 |
| Lớn | 150 | 10 | 5 |

Bộ hồ sơ gồm `mon-hoc-5mon-25cdr.xlsx`, `sinh-vien-*.xlsx`, `giam-thi-*.xlsx`, `phan-phong-*.xlsx`, `tinh-huong-su-co.xlsx`, `quy-trinh-tai-khoan.xlsx`.

Đối với cán bộ vận hành, chạy `npm --prefix exam-platform run seed:operations:preview` trước khi tạo kỳ thi; sau đó `npm --prefix exam-platform run seed:operations:apply`. Lệnh seed tạo file **Excel mã đăng nhập/PIN** riêng trong `exam-platform/outputs/`, đồng thời có một file trạng thái `.json` nội bộ để khôi phục hoặc điều tra nếu chạy dở. Không đặt file chứa PIN vào `examples` hay gửi công khai.

Các file ma trận và ngân hàng câu hỏi nằm trong `../faculty-7500/`.
