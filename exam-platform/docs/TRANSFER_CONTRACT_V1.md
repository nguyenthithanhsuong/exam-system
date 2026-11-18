# Hợp đồng trao đổi offline — exam-transfer-v1

## Envelope

File JSON mã hóa sử dụng cấu trúc:

```json
{
  "format": "exam-transfer-v1",
  "kind": "exam-package",
  "iv": "base64-IV-12-bytes",
  "ciphertext": "base64-AES-256-GCM-data",
  "tag": "base64-auth-tag-16-bytes"
}
```

- `kind`: `exam-package`, `exam-result` hoặc `exam-receipt`. Mỗi kind có AAD khác nhau, tránh hoán đổi loại gói.
- Khóa: `SHA256("exam-offline-transfer-v1\\0" + EXAM_TRANSFER_KEY)` với secret có entropy cao. Generator cung cấp key 48 byte ngẫu nhiên.
- `exam-package`: phiên bản, mã bundle, kỳ thi, giảng viên phụ trách, phòng logic/vật lý, đề đã khóa (CLO/độ khó/câu/4 đáp án), danh sách SV và giám thị đã băm PIN, cán bộ vận hành.
- `exam-result`: bundle/room/campaign id, mã xuất, thời điểm mở thi, đáp án mỗi sinh viên, tình trạng, thời gian cộng giờ, sự cố, minh chứng, audit.
- `exam-receipt`: được Khảo thí phát hành sau khi xác thực gói kết quả, chứa exportId, bundleId, roomId, campaignId, checksum của **toàn bộ envelope kết quả** và thời điểm nhận.

## Quy tắc bàn giao

1. Khảo thí chỉ xuất được khi đề **LOCKED**, phòng có sinh viên, giám thị và cán bộ vận hành.
2. Khảo thí ghi exportId/bundleId khi xuất một phòng; không xuất lần hai cùng một phòng sau khi đã bàn giao.
3. Thi chỉ nhập một package, kiểm tra tính toàn vẹn; không chấp nhận package mới khi đã có ca thi.
4. Thi chỉ xuất kết quả khi toàn bộ sinh viên đã nộp hoặc hết hạn; sau xuất, chỉ còn nhận biên nhận và dọn dữ liệu.
5. Khảo thí kiểm tra bundleId, danh sách SV, tập câu hỏi và câu trả lời, chặn kết quả nhập lại. Quy đổi điểm không được thực hiện tự động.
6. Thi chỉ dọn khi import đúng receipt có checksum bằng envelope đã xuất, thêm xác nhận `PURGE_<ROOM_CODE>`.

## Lưu ý bảo mật

Mã hóa file **không đồng nghĩa** mã hóa toàn bộ kết nối HTTP hay mã hóa database cục bộ. PIN sinh viên cần kênh cấp phát riêng; khóa `EXAM_TRANSFER_KEY` không đưa vào file xuất. Không dùng mật khẩu mặc định. Bắt buộc kiểm thử TLS, sao lưu, khôi phục, kiểm soát cổng truy cập và hành vi ứng dụng trước khi tổ chức thi thật.
