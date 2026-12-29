# Bảng kiểm bản 0.2 (lưu thành docs/evidence/verification.md)

Link chạy: `http://localhost:3000` (local — chưa deploy lên mạng)
Commit gắn tag v0.2: *(cập nhật ở commit release ngay sau)*

## Đỏ rồi xanh

| Task | Test trượt lúc đỏ (tên, lý do) | Kết quả lúc xanh | `git diff` tệp test trống? |
|---|---|---|---|
| Task 1 | `tests/bookings.test.js` (`does not provide an export named 'cancelBooking'`) — lưu ở `docs/evidence/red-1.txt` | 5/5 pass — lưu ở `docs/evidence/green-1.txt` | Có (trống) |
| Task 2 | `cancelBooking rejects when booking has already started` (`Missing expected exception.`) — lưu ở `docs/evidence/red-2.txt` | 6/6 pass — lưu ở `docs/evidence/green-2.txt` | Có (trống) |

## Thử bỏ quy tắc

| Quy tắc tạm bỏ | Test nào trượt | Đã khôi phục? |
|---|---|---|
| Không thể huỷ lịch đã bắt đầu (`startTime <= now`) | `cancelBooking rejects when booking has already started` | Có (`git restore src/booking-service.js`) |

## Thử trên trình duyệt

| Tiêu chí | Ở máy | Trên mạng |
|---|---|---|
| Xem danh sách dữ liệu v0.1 (`bk-101`, `bk-102`) | Chờ tự bấm kiểm trên `http://localhost:3000` | Chưa deploy |
| Huỷ lịch sắp tới (`bk-101`) → nhãn **Đã huỷ**, vẫn còn trong `data/bookings.json` | Chờ tự bấm kiểm trên `http://localhost:3000` | Chưa deploy |
| Từ chối huỷ lịch đã bắt đầu (`bk-102`) → báo lỗi đỏ | Chờ tự bấm kiểm trên `http://localhost:3000` | Chưa deploy |
| Từ chối huỷ lịch đã huỷ lần 2 / mã không tồn tại (`bk-999`) | Đã kiểm bằng unit test (`npm test`) | Chưa deploy |

## Dữ liệu từ bản 0.1
Hai bản ghi `bk-101` (sắp tới) và `bk-102` (đã bắt đầu) trong `data/bookings.json` vẫn giữ nguyên định dạng gốc từ bản 0.1, đọc và hiển thị bình thường ở bản 0.2.

## Cách quay lại bản 0.1
```bash
git checkout v0.1
npm start
```
Dữ liệu trong `data/bookings.json` vẫn tương thích ngược với bản 0.1.
