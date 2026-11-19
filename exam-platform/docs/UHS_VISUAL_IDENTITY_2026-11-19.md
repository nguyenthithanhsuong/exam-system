# Giao diện khảo thí UHS (đề xuất cho prototype nội bộ)

## Trường và nguồn xác thực

- UHS: Trường Đại học Khoa học Sức khỏe, ĐHQG-HCM – https://www.uhsvnu.edu.vn/
- Bài giới thiệu bộ nhận diện UHS: https://en.uhsvnu.edu.vn/tin-tuc/brand-identity-of-the-university-of-health-sciences-uhs/
- Phòng Khảo thí và Đảm bảo chất lượng: https://khaothidbcl.uhsvnu.edu.vn/
- UEH (Đại học Kinh tế TP.HCM) là đơn vị khác. Không sử dụng logo/màu UEH như logo/màu chính thức của UHS.

## Phạm vi

- Khảo thí + Thi LAN: đổi cách hiển thị thương hiệu, bố cục login, icon/favicons, palette, sidebar, header, bảng, buttons và focus.
- Giữ nguyên IDs/form bindings/API và vai trò, Prototype không thay đổi.
- Mọi asset hoạt động offline/LAN: không fetch font/logo/CDN từ ngoài.
- `favicon.svg` là **biểu trưng ứng dụng nội bộ do nhóm tự thiết kế**, KHÔNG phải logo chính thức của trường; dùng tên UHS mang tính xác định đơn vị/đối tượng triển khai. Khi sử dụng chính thức, nên xin file logo và hướng dẫn sử dụng từ Phòng Truyền thông UHS rồi thay hai `favicon.svg` đúng quy định.
- Navy `#242e6d` và xanh lục `#008c57` là màu giao diện được chọn gần với tinh thần nhận diện công bố, **không phải mã HEX brandbook được xác minh**.
- Dòng “Bản thử nghiệm” giúp tránh nhầm cổng demo với hệ thống nghiệp vụ chính thức.

## Nghiệm thu thủ công

1. Kiểm tra login hai hệ thống trên desktop (1440px) và mobile (390px), font và contrast.
2. Khảo thí: sidebar, Tổng quan, Môn/CĐR, Ngân hàng, Ma trận, Kỳ thi, Soạn đề, Phân phòng, Xuất/nhập, Kết quả và Trợ giúp.
3. Thi LAN: student/proctor/operator/admin, đăng nhập, thanh menu, màn hình sự cố, kiểm thử LAN offline.
4. Sau khi áp dụng, chạy `npm run check:system`; với Node local chạy `npm run dev:system` hoặc `npm run dev:faculty` / `npm run dev:testing`; với Docker phải rebuild bằng `npm run docker:system:up`.
