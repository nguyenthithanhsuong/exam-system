# Exam Platform — trạng thái sau đợt tiếp tục 03/12/2026

Phạm vi: hai ứng dụng Khảo thí/Thi LAN độc lập, MCQ single 4 lựa chọn, admin và SV, không tự luận, lịch riêng từng môn, giờ thực tế mở ca, admin LAN bù giờ. Không áp dụng lại các yêu cầu V3.0 đã bị thay thế. Không thay thế package.json, lockfile, .env, migration cũ. Chưa áp dụng migration thật.

| Task | Trạng thái code | Phần còn lại / bằng chứng |
|---|---|---|
| 01 Queue | Một phần | Giảm encode, đọc revision nhanh; vẫn dùng queue toàn cục. Tách giao dịch và trạng thái dùng chung trước khi bỏ queue. |
| 02 Lưu đáp án | Đã triển khai | Delta đúng câu được sửa; cần PostgreSQL/k6 thật. |
| 03 Version đáp án | Đã triển khai | Version và retry; cần kiểm tra đồng thời thật. |
| 04 Submit | Một phần | Cho phép đọc lại kết quả sau refresh đúng phiên; kiểm tra mất response, restart và retry thật. |
| 05 Hết giờ | Một phần | Maintenance và nhắc còn 15 phút; kiểm tra deadline dưới tải. |
| 06 P1001 | Một phần | Readiness retry; cần Docker thật. |
| 07 Kết quả ngay | Đã triển khai | Tổng số câu đúng; không trả key từng câu. |
| 08 Phúc khảo | Một phần | Ghi phiên bản, xem và xuất lịch sử; chưa hoàn chỉnh quy trình chốt/phát hành. |
| 09 Lịch sử điểm | Đã triển khai | Điểm ghi nhận hiện hành trên báo cáo nội bộ; giữ điểm gốc. |
| 10 Audit | Đã triển khai | Bỏ cap 1000; cần kiểm tra lịch sử thật. |
| 11 Chuẩn hóa DB | Một phần | Presence, AttemptAnswer, ResultVersion, CampaignSubject; còn nhiều payload tương thích. |
| 12 Constraints | Đã triển khai một phần | Các constraint phân phòng và version của patch trước; migration mới chưa chạy thật. |
| 13 NestJS | Một phần | Compatibility runtime còn lớn; cần module/service/repository thực sự. |
| 14 DTO/Guard | Một phần | Cần toàn bộ API và quyền truy cập. |
| 15 Swagger | Một phần | Cần mô tả đầy đủ schema và lỗi. |
| 16 Socket.IO | Một phần | Đã thêm invalidation cho sinh viên, kiểm tra session/bundle, fallback HTTP; cần runtime test. |
| 17 Docker | Đã triển khai code | Multi-stage trước đó; chưa build image mới. |
| 18 Chế độ chạy | Một phần | Preflight, chưa tích hợp launcher root hiện hành. |
| 19 Next.js | Chưa | Không dùng wrapper để giả lập migration. |
| 20 React | Chưa | Chuyển component và state thực sự. |
| 21 TS frontend | Chưa | Typecheck nghiêm túc. |
| 22 Tailwind | Chưa | Giữ UI/UX và hành vi. |
| 23 CI/CD | Một phần | Workflow ứng viên; cần hợp nhất với required workflow thực tế. |
| 24 Functional tests | Một phần | 77 source/mock tests: 75 PASS, 2 SKIP; chưa thực thi đầy đủ checklist. |
| 25 Release | Một phần | Script nghiệm thu tập trung + backup/restore rehearsal; chưa chạy trên Windows/Docker/PG thật; UAT chưa chạy. |

Migration chưa chạy (kể từ lần user chạy DB trước hai đợt patch):
- Khảo thí: 20261203000000_assignment_integrity_score_versions
- Khảo thí: 20261203010000_campaign_subject_schedule
- Thi LAN: 20261203000000_answer_versions_presence

Script scripts/verify-release.ps1 là bản chuẩn bị, không phải release gate cuối. -Deploy hiện bị khóa chủ động cho tới khi các phần còn thiếu và gate frontend được triển khai. Không chạy script lúc này. Khi chạy chế độ xác minh sau này, app thường sẽ được dừng và không tự bật lại nếu fail. Rehearsal dùng backup và DB tạm, kiểm tra số hàng và integrity, không phải so sánh byte-for-byte toàn bộ dữ liệu. Không auto-reset hoặc auto-restore DB thật. Không bỏ qua gate k6 hoặc giảm threshold để có PASS.

Môi trường kiểm tra: Node 22.16, không có Docker daemon, PostgreSQL thật, k6, PowerShell hay đầy đủ dependencies; npm registry không truy cập được. Không kiểm chứng được Prisma validate/migration, browser, socket thật hoặc hiệu năng. 2 SKIP là kiểm tra root launcher/prototype không có trong snapshot standalone. Source tái lập từ ZIP và các patch, không phải working tree live.
