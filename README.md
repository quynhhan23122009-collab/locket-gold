# Locket Gold — website tĩnh GitHub Pages

## Tệp
- `index.html`: cửa hàng/landing page.
- `style.css`: giao diện responsive.
- `app.js`: menu, chọn gói, ghi nhận yêu cầu demo.
- `admin.html`: trang quản trị demo cục bộ.

## Chạy thử
Mở `index.html` trong trình duyệt. Mở `admin.html` trên cùng trình duyệt để xem yêu cầu được lưu.

## Đưa lên GitHub Pages
1. Tạo repository GitHub, ví dụ `locket-gold`.
2. Tải tất cả tệp trong thư mục này lên thư mục gốc repository.
3. Vào Settings → Pages.
4. Ở Build and deployment chọn Deploy from a branch.
5. Chọn branch `main`, folder `/ (root)`, nhấn Save.
6. Chờ GitHub cấp URL dạng `https://TEN-USER.github.io/locket-gold/`.

## DNS tên miền riêng
Trong repository, vào Settings → Pages → Custom domain, nhập tên miền của bạn và Save. Sau đó cấu hình DNS tại nơi mua tên miền.

Ví dụ cho tên miền gốc `example.com`:
- A @ → 185.199.108.153
- A @ → 185.199.109.153
- A @ → 185.199.110.153
- A @ → 185.199.111.153
- AAAA @ → 2606:50c0:8000::153
- AAAA @ → 2606:50c0:8001::153
- AAAA @ → 2606:50c0:8002::153
- AAAA @ → 2606:50c0:8003::153
- CNAME www → TEN-USER.github.io

Thay `example.com` bằng tên miền của bạn và `TEN-USER` bằng username GitHub. Không tạo CNAME `www` trỏ đến địa chỉ IP. Nếu nhà cung cấp DNS có proxy/CDN, ban đầu nên để DNS only để GitHub xác minh ổn định. Chờ DNS lan truyền, bật Enforce HTTPS trong Settings → Pages khi tùy chọn xuất hiện. GitHub Pages có thể yêu cầu xác minh tên miền trong phần Settings → Pages.

## Giới hạn quan trọng — đọc trước khi dùng thật
GitHub Pages chỉ host nội dung tĩnh. `admin.html` và đơn yêu cầu đang dùng `localStorage`: dữ liệu chỉ nằm trong trình duyệt của người gửi, không được gửi về chủ shop và không đồng bộ giữa khách hàng/thiết bị. Đây chỉ là bản demo giao diện, KHÔNG phải quản trị đơn hàng thực tế, không có đăng nhập admin an toàn, không có thanh toán.

Muốn dùng thật cần backend/API + cơ sở dữ liệu + xác thực quản trị + chống spam + chính sách bảo mật. Không lưu mật khẩu, OTP, mã khôi phục hoặc thông tin đăng nhập Locket. Chỉ cung cấp dịch vụ có quyền phân phối hợp pháp; website độc lập, không đại diện Locket.
