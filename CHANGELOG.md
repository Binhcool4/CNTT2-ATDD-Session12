# Changelog

## [0.2.0] - 2026-12-29
### Added
- Tính năng **Huỷ lịch đã đặt**:
  - Service `cancelBooking` (không xoá bản ghi cũ, chỉ cập nhật `status: "cancelled"` và thêm `cancelledAt`).
  - Quy tắc từ chối: lịch không tồn tại (`404`), lịch đã huỷ trước đó (`409`), lịch đã bắt đầu (`409`).
  - API `POST /api/bookings/:id/cancel`.
  - Nút **Huỷ**, nhãn **Đã huỷ**, và thông báo lỗi/thành công trên giao diện.
- Đầy đủ plan, nhật ký giao việc (`docs/delegation-log.md`) và bằng chứng TDD (`docs/evidence/`).

## [0.1.0] - 2026-12-20
### Added
- Xem danh sách lịch đặt phòng.
- Tạo lịch đặt phòng mới.
- Lưu trữ dữ liệu bằng JSON tại `data/bookings.json`.
