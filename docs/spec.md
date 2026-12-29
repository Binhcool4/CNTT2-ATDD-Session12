# Spec: Ứng dụng Đặt phòng họp

## Bản 0.1
Người dùng có thể:
- Xem danh sách các lịch đặt phòng hiện có.
- Tạo lịch đặt phòng mới với: tên phòng (`roomName`), người đặt (`bookedBy`), thời gian bắt đầu (`startTime`), thời gian kết thúc (`endTime`).
- Dữ liệu được lưu bền vững trong tệp `data/bookings.json`.

## Định dạng dữ liệu bản 0.1
Mỗi bản ghi đặt phòng:
```json
{
  "id": "bk-101",
  "roomName": "Phòng A",
  "bookedBy": "Nguyễn An",
  "startTime": "2026-12-30T10:00:00.000Z",
  "endTime": "2026-12-30T11:00:00.000Z",
  "status": "booked",
  "createdAt": "2026-12-20T08:00:00.000Z"
}
```
