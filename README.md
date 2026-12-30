# Bếp Sáng: web đặt đồ ăn sáng

- `/` : thực đơn, khách chọn món và đặt
- `/admin` : thêm, sửa, xoá món, xem đơn, tạo mã QR

## Đưa lên Vercel
1. Giải nén, đẩy thư mục lên một repo GitHub.
2. Vercel > Add New > Project > chọn repo (Framework: Other, không cần build).
3. Trong project: Storage > thêm **Redis** hoặc **Upstash Redis** (Marketplace) và Connect vào project.
4. Settings > Environment Variables: thêm `ADMIN_PASSWORD` (viết không dấu, đủ dài).
5. Deployments > Redeploy.
6. Mở `https://<ten-mien>/admin`, thêm món, rồi tải ảnh QR để in.

Tạo QR từ tên miền chính thức (production), không dùng link preview.

## Chạy trên máy
    npx vercel link
    npx vercel env pull
    npx vercel dev

## Đổi tên quán
Sửa chữ "Bếp Sáng" trong `index.html` và `admin.html`; đổi màu ở đầu `style.css`.
