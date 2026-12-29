# AGENTS.md

## Tổng quan
Ứng dụng **Đặt phòng họp** (Room Booking App) chạy bằng Node.js (ES modules, không phụ thuộc package ngoài).

## Lệnh thường dùng
- Chạy ứng dụng: `npm start` (mặc định `http://localhost:3000`)
- Chạy test: `npm test` (`node --test tests/*.test.js`)
- Kiểm tra build: `npm run build`

## Quy tắc làm việc
1. **Plan trước, code sau:** Mọi tính năng mới đều cần plan trong `docs/plans/<ten-tinh-nang>.md` và được commit trước khi viết code.
2. **TDD nghiêm ngặt:**
   - Giai đoạn **Đỏ**: chỉ viết test, không sửa code sản phẩm. Lưu log vào `docs/evidence/red-<số>.txt`.
   - Giai đoạn **Xanh**: chỉ viết code sản phẩm, **không sửa file test**. Kiểm tra `git diff tests/` trống. Lưu log vào `docs/evidence/green-<số>.txt`.
3. **Bảo toàn dữ liệu cũ:** Không xoá dữ liệu trong `data/bookings.json`; các bản ghi từ bản 0.1 phải tiếp tục đọc và hiển thị bình thường.
4. **Quy ước tên:** Tên file, hàm, biến dùng tiếng Anh có nghĩa. Giao diện và tài liệu viết bằng tiếng Việt.
5. **Bảo mật:** Không đưa khóa, mật khẩu, token vào repo, log hay ảnh chụp.
