# Nhật ký giao việc: bản 0.2

| Task | Lời giao (tóm tắt) | Agent làm gì | Tôi kiểm bằng cách | Chỗ agent làm lệch, tôi xử lý | Commit |
|---|---|---|---|---|---|
| Plan | Đọc `AGENTS.md` và code v0.1, lập `docs/plans/cancel-booking.md` gồm 2 task TDD, cách giữ dữ liệu cũ, chưa viết code. | Viết plan với 4 tiêu chí nghiệm thu (3 trường hợp từ chối) và 2 vòng TDD. | Đọc plan, xác nhận đủ ví dụ cụ thể và chưa có thay đổi trong `src/`. | Không có. | `4e45d8d` |
| Task 1 (Đỏ) | Chỉ viết test cho `cancelBooking` (huỷ thành công, không tìm thấy, đã huỷ), chạy `npm test`, dừng lại. | Thêm 3 test vào `tests/bookings.test.js`, lưu log vào `docs/evidence/red-1.txt`. | Xem log: trượt do `SyntaxError: ... does not provide an export named 'cancelBooking'`. | Đạt yêu cầu (chưa sửa `src/`). | `7fad2a9` |
| Task 1 (Xanh) | Viết code để test Task 1 qua, không sửa file test, chạy `npm test`. | Thêm `cancelBooking` trong `src/booking-service.js`, lưu `docs/evidence/green-1.txt`. | Chạy `npm test` (5/5 pass) và `git diff tests/` trống. | Không có. | `2f6a8b5` |
| Task 2 (Đỏ) | Chỉ viết test từ chối huỷ lịch đã bắt đầu, chạy `npm test`, dừng lại. | Thêm 1 test vào `tests/bookings.test.js`, lưu `docs/evidence/red-2.txt`. | Xem log: 5 pass, 1 fail (`Missing expected exception.`). | Đạt yêu cầu. | `1c3236a` |
| Task 2 (Xanh) | Thêm quy tắc chặn huỷ lịch đã bắt đầu, thêm API `POST /api/bookings/:id/cancel` và nút Huỷ trên UI, không sửa test. | Cập nhật `src/booking-service.js`, `src/server.js`, `public/index.html`, lưu `docs/evidence/green-2.txt`. | Chạy `npm test` (6/6 pass) và `git diff tests/` trống. | Không có. | `1794abe` |
| Thử bỏ quy tắc | Tạm bỏ quy tắc `"Không thể huỷ lịch đã bắt đầu"`, chạy `npm test`, khôi phục bằng `git restore`. | Tạm xoá điều kiện `startTime <= now`, thấy test thứ 6 trượt, khôi phục sạch bằng `git restore`. | Kiểm tra `git status -s` trống sau khi khôi phục. | Không có. | *(không commit)* |
