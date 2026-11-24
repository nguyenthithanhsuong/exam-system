# Lịch thi học kỳ mẫu, danh sách sinh viên / giám thị

Có năm tình huống lịch thi trong các học kỳ 2025–2026 và 2026–2027. **Lịch, tên và danh sách đều hư cấu**, không khẳng định kỳ thi có thật hoặc sinh viên đã nộp bài.

Mỗi tình huống có 3 file Excel:
- `*-students.xlsx`: Mã sinh viên, Họ tên, Lớp;
- `*-proctors.xlsx`: Mã giám thị, Họ tên;
- `*-rooms.xlsx`: Mã phòng, Phòng máy, Mã sinh viên.

File `manifest.json` chỉ dành cho script tự động, không cần mở khi thao tác bằng giao diện.

```powershell
npm --prefix exam-platform run seed:historical:preview
npm --prefix exam-platform run seed:historical:apply
npm --prefix exam-platform run seed:historical:verify
```

Khi seed bằng CLI, hệ thống sinh PIN ngẫu nhiên. Script tạo một file Excel riêng trong `exam-platform/outputs/`; file trạng thái JSON chỉ dành cho kỹ thuật viên, không phải mẫu cho giảng viên.
