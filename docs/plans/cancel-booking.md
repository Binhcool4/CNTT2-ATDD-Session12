# Plan: Tính năng Huỷ lịch đã đặt (v0.2)

## 1. Tiêu chí nghiệm thu (Acceptance Criteria)

1. **Huỷ thành công lịch sắp tới (Happy path)**
   - *Làm gì:* Với lịch `bk-101` có trạng thái `booked` và giờ bắt đầu `2026-12-30T10:00:00.000Z` (sau thời điểm hiện tại), người dùng bấm nút **Huỷ** (hoặc gọi `POST /api/bookings/bk-101/cancel`).
   - *Thấy gì:* API trả về `200`, `booking.status === "cancelled"`, có trường `cancelledAt`. Bản ghi **không bị xoá** khỏi `data/bookings.json`. Trên giao diện, nhãn chuyển sang **Đã huỷ** và nút Huỷ không còn hiển thị/bị khoá.

2. **Từ chối huỷ lịch đã huỷ (Rejection 1)**
   - *Làm gì:* Gọi `POST /api/bookings/bk-101/cancel` lần thứ hai sau khi lịch đã chuyển sang `cancelled`.
   - *Thấy gì:* API trả về `409 Conflict` với thông báo `"Lịch đặt phòng này đã được huỷ trước đó."`. Dữ liệu giữ nguyên `cancelledAt` cũ.

3. **Từ chối huỷ lịch đã bắt đầu (Rejection 2)**
   - *Làm gì:* Với lịch `bk-102` có giờ bắt đầu `2026-12-28T08:00:00.000Z` (trước hoặc bằng thời điểm hiện tại), người dùng bấm nút **Huỷ** (hoặc gọi `POST /api/bookings/bk-102/cancel`).
   - *Thấy gì:* API trả về `409 Conflict` với thông báo `"Không thể huỷ lịch đã bắt đầu."`. Trạng thái của `bk-102` vẫn là `booked`.

4. **Từ chối huỷ mã lịch không tồn tại (Rejection 3)**
   - *Làm gì:* Gọi `POST /api/bookings/bk-999/cancel`.
   - *Thấy gì:* API trả về `404 Not Found` với thông báo `"Không tìm thấy lịch đặt phòng."`.

## 2. Cách giữ dữ liệu bản 0.1
- Không xoá hay ghi đè cấu trúc cũ của `data/bookings.json`.
- Các bản ghi cũ từ bản 0.1 (`bk-101`, `bk-102`) chỉ có `status: "booked"` và chưa có `cancelledAt` vẫn đọc, hiển thị và sử dụng bình thường.
- Khi huỷ, chỉ cập nhật `status = "cancelled"` và thêm trường tùy chọn `cancelledAt`.

## 3. Các task làm theo TDD

### Task 1: Service `cancelBooking` — huỷ thành công, không tìm thấy, và đã huỷ
- **Test cần viết (`tests/bookings.test.js`):**
  - Huỷ lịch sắp tới thành công: trạng thái chuyển `cancelled`, có `cancelledAt`, bản ghi vẫn còn trong file JSON.
  - Từ chối huỷ lịch không tồn tại (`404`).
  - Từ chối huỷ lịch đã huỷ trước đó (`409`, giữ nguyên `cancelledAt`).
- **Kiểm tra trên trình duyệt:** Sẽ kiểm tích hợp sau Task 2.

### Task 2: Chặn huỷ lịch đã bắt đầu, thêm API `POST /api/bookings/:id/cancel` và nút Huỷ trên UI
- **Test cần viết (`tests/bookings.test.js`):**
  - Từ chối huỷ lịch đã bắt đầu (`startTime <= now`, trả `409`, trạng thái vẫn `booked`).
- **Kiểm tra trên trình duyệt:**
  - Mở `http://localhost:3000`, thấy đầy đủ dữ liệu cũ `bk-101`, `bk-102`.
  - Bấm Huỷ trên `bk-102` (đã bắt đầu) → thấy thông báo lỗi màu đỏ `"Không thể huỷ lịch đã bắt đầu."`.
  - Bấm Huỷ trên `bk-101` (hoặc lịch mới tạo ở tương lai) → chuyển sang nhãn **Đã huỷ**, thông báo thành công.
  - Tải lại trang → trạng thái **Đã huỷ** vẫn được giữ nguyên.
