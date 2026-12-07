# GAM106 · Lab 8 Front-End Lĩnh Vân

Lab 8 sử dụng Next.js App Router, JavaScript và CSS thuần. Web đọc lớp nhân vật và giá gói từ API Lab 7, quản lý tài khoản, nhân vật và đơn nạp giả lập.

## Chạy local

1. Chạy Back-End Lab 7 và MySQL theo README trong gói Lab 7. Trang Swagger tại `http://localhost:5087/swagger` theo cách chạy đã kiểm thử. Profile mặc định của API có thể dùng cổng 5080.
2. Cài Node.js từ 20.9 trở lên. Mở PowerShell trong thư mục Front-End.

```powershell
npm ci
Copy-Item .env.example .env.local
npm run dev
```

3. Mở `http://localhost:3000`. Nếu Swagger dùng cổng khác, đổi `NEXT_PUBLIC_API_URL` trong `.env.local` rồi chạy lại Next.js. API chỉ cho phép origin `http://localhost:3000`.
4. Đăng ký để có tài khoản Player. Để duyệt đơn, dùng tài khoản SeedAdmin đã cấu hình trong Lab 7 tại một phiên trình duyệt khác.

```powershell
npm run lint
npm run build
```

## Các trang

| Trang | Chức năng |
| --- | --- |
| `/` | Trang giới thiệu, chỉ số từng lớp và bảng giá từ API |
| `/dang-nhap` | Đăng ký, hiển thị mã tài khoản, chuyển trang theo vai trò sau đăng nhập |
| `/tai-khoan` | Thông tin tài khoản, số dư, sao chép mã, đổi mật khẩu, tạo và xóa nhân vật |
| `/nap-tien` | Tạo hoặc hủy đơn demo, xem hướng dẫn và lịch sử |
| `/quan-tri` | Admin lọc, duyệt/từ chối đơn, xem tài khoản và xóa nhân vật |
| `/nguon-anh` | Tác giả, giấy phép và liên kết gốc của các ảnh |

`lib/api.js` là nơi duy nhất gọi `fetch`. `lib/format.js` định dạng tiền, Xu và thời gian theo múi giờ Việt Nam. `lib/bank-demo.js` chứa thông tin chuyển khoản minh họa. **Không chuyển tiền thật.**

## Bằng chứng

Xem ảnh trình duyệt và kết quả 17 ca trong [Evidence](Evidence/).
