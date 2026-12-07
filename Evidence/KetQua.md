# Kết quả kiểm thử Lab 8

| Ca | Kết quả trên trình duyệt |
| --- | --- |
| TC-B01 | Trang chủ ở 390 px không tràn ngang. Ba thẻ xếp một cột, chỉ số và bốn gói lấy từ API. |
| TC-B02 | Khi API tắt, hero và thế giới game vẫn hiện. Khu lớp và bảng giá có lỗi và nút Thử lại. |
| TC-B03 | Đăng ký thành công, có mã tài khoản GA. |
| TC-B04 | Player vào trang tài khoản, thanh điều hướng không hiện Quản trị. |
| TC-B05 | Sao chép đúng mã, xác minh bằng cách đọc lại clipboard trong Chromium. Số dư mới là 0 Xu. |
| TC-B06 | Nhập lại sai không gửi request. Sai mật khẩu cũ hiện lỗi từ API. Đổi đúng hiện thông báo thành công. |
| TC-B07 | Mage cấp 1 có HP 90, Công 18, Thủ 4. Hủy xóa giữ dòng, xác nhận thì xóa. |
| TC-B08 | Gói Bạc hiện hướng dẫn DEMO, 50.000 ₫ và nội dung đúng mã tài khoản. Đơn đang chờ khóa nút chọn gói. |
| TC-B09 | Hủy đơn chuyển trạng thái Đã hủy, ẩn hướng dẫn và mở lại nút chọn gói. |
| TC-B10 | Player mở trang quản trị nhận 403 và thấy khung giới hạn quyền. |
| TC-B11 | Admin đăng nhập trong phiên riêng, thấy liên kết Quản trị và đơn đang chờ. |
| TC-B12 | Duyệt Gói Bạc. Player làm mới thấy 525 Xu và trạng thái Đã duyệt. |
| TC-B13 | Hai tab duyệt cùng đơn Gói Đồng. Lần sau nhận 409 và thông báo đơn đã được xử lý. Số dư tăng đúng 200 Xu lên 725 Xu. |
| TC-B14 | Đơn bị từ chối có lý do và số dư giữ 725 Xu. |
| TC-B15 | Admin xóa trả 204. Player tải lại và không thấy nhân vật. |
| TC-B16 | Token sai chuyển về đăng nhập và xóa token, username, role. |
| TC-B17 | Thời gian trên web khớp giờ Việt Nam được chuyển từ thời điểm UTC của API. |

Bản kiểm thử dùng API Lab 7 tại cổng 5087 và Front-End tại cổng 3000. Ảnh bổ sung cho thấy từng bước ở những ca có nhiều hành động.
