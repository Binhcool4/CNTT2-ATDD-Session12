# Hướng dẫn triển khai & quay lại (docs/deploy.md)

## Chạy ở máy (local)
```bash
npm test
npm run build
npm start
```
Mở `http://localhost:3000`.

## Triển khai bản 0.2
1. Đảm bảo git sạch (`git status`).
2. Chạy `npm test` và `npm run build` đều pass.
3. Gắn tag `v0.2` cho đúng commit phát hành:
   ```bash
   git tag v0.2
   git push origin main --tags
   ```
4. Triển khai mã nguồn từ tag `v0.2` lên máy chủ/nền tảng hosting (Node.js >= 20).

## Cách quay lại bản 0.1 (rollback)
Nếu bản 0.2 gặp sự cố:
```bash
git checkout v0.1
npm start
```
Dữ liệu trong `data/bookings.json` vẫn tương thích ngược với bản 0.1 vì bản 0.2 không xoá bản ghi cũ, chỉ bổ sung trạng thái `cancelled` và trường `cancelledAt` (tùy chọn).
