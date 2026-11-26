# Bài tập 35b - Đồng hồ đếm ngược

## Chức năng
- Đếm ngược từ 10 phút, hiển thị MM:SS.
- Có nút Bắt đầu, Tạm dừng và Đặt lại.
- Đồng hồ nhấp nháy cảnh báo khi còn dưới 1 phút.
- Khi hết giờ, hiển thị modal thông báo.
- Giao diện responsive.

## Logic xử lý
1. `startTimer()` tạo thời điểm kết thúc (`deadline`) rồi chạy `setInterval`.
2. Mỗi lần `tick()` chạy, tính thời gian còn lại bằng `deadline - Date.now()` và cập nhật MM:SS. Cách này hạn chế sai lệch vì `setInterval` có thể bị trình duyệt trì hoãn.
3. Khi còn dưới 60 giây, JavaScript thêm class `warning`; CSS thực hiện animation.
4. Khi thời gian về 0, `finishTimer()` gọi `clearInterval()` và mở modal.
5. `pauseTimer()` và `resetTimer()` đều dừng interval trước khi thay đổi trạng thái. Hàm `stopInterval()` kiểm tra ID để tránh nhiều interval chạy đồng thời.
6. Sự kiện `pagehide` dọn interval khi người dùng rời trang.

## Domain / Hosting / đồng bộ thời gian
Website tĩnh trên Netlify vẫn chạy bộ đếm ở trình duyệt, không cần máy chủ riêng. Bản này dùng `Date.now()` của thiết bị người dùng. Nếu cần thời gian thống nhất giữa nhiều thiết bị hoặc tiếp tục đúng sau khi tải lại trang, máy chủ nên cung cấp thời gian chuẩn và deadline UTC; trình duyệt tính thời gian còn lại dựa trên deadline đó. Không nên chỉ dựa vào việc giảm biến mỗi giây ở phía client.

## Deploy Netlify
1. Tạo repository GitHub mới, ví dụ `bai-tap-35b`.
2. Upload `index.html`, thư mục `css`, thư mục `js` và `README.md` vào thư mục gốc.
3. Netlify > Add new project > Import from Git > GitHub > chọn repository.
4. Build command để trống; Publish directory nhập `.`.
5. Deploy và mở URL Netlify để kiểm tra.
