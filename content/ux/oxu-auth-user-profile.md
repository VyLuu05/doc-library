---
title: User profile
category: Authentication
description: User profile thể hiện danh tính, hoạt động và thông tin chính của một người dùng trong một màn hình rõ ràng.
updatedAt: 2026-12-23
tags: [OXU, Authentication, User flow]
status: published
order: 28
series: Authentication
---

## Tổng quan

User profile thể hiện **danh tính, hoạt động và thông tin chính** của một người dùng trong một màn hình rõ ràng. Nó hỗ trợ sự tin cậy, khả năng tự quản lý và kiểm soát quyền riêng tư cho các nhóm B2B.

## Khi nào dùng

Dùng User profile khi nhóm cần một cách rõ ràng, đáng tin để thể hiện danh tính, vai trò, hoạt động và thông tin cá nhân chính của người dùng.

### Nên dùng khi

- ✓ Hồ sơ hướng tới khách hàng, thể hiện danh tính công khai trong cộng đồng, cổng thông tin hoặc mạng lưới đối tác.
- ✓ Trang hồ sơ tự phục vụ, nơi người dùng đã đăng nhập xem và cập nhật thông tin của mình.
- ✓ Hồ sơ thành viên nhóm, giúp đồng nghiệp biết ai phụ trách gì, chuyên môn và lịch rảnh.
- ✓ Hồ sơ tác giả hoặc người đóng góp, tạo uy tín trên blog, tài liệu, marketplace hoặc knowledge base.
- ✓ Màn hình hoạt động và đóng góp, giúp hiểu và tin vào mức độ tham gia của người dùng.

### Không nên dùng khi

- ✗ Control tài khoản nhạy cảm như mật khẩu, MFA, khôi phục truy cập: dùng Account settings.
- ✗ Cấu hình sản phẩm hoặc workspace áp dụng cho nhiều người: dùng App settings.
- ✗ Thẻ danh bạ tĩnh, chỉ cần xem nhanh, không cần tương tác: dùng một card đơn giản.
- ✗ Quản lý người dùng của admin, cần bulk action, phân quyền hoặc kiểm soát: dùng bảng dữ liệu hoặc giao diện admin.

## Best practices

### Content

- ✓ Tên người dùng là H1, đặt lên đầu.
- ✓ Hồ sơ trống thì gợi ý thêm một đoạn giới thiệu ngắn.
- ✓ Số liệu dễ đọc: 1.2k thay vì 1,234.
- ✓ Hiện ngày tham gia để tạo tin cậy.
- ✗ Hiện email khi người dùng chưa đồng ý.
- ✗ Hiện section trống (chỉ hiện khi có dữ liệu).
- ✗ Hiện toàn bộ phần giới thiệu dài mà không có "Show more".

### Accessibility

- ✓ Alt text của avatar có tên người dùng.
- ✓ Tên là H1, các section là H2.
- ✓ Hành động focus được và nhìn thấy được bằng bàn phím.
- ✓ Ngày dùng thẻ `<time>` có `datetime`.
- ✓ Trường chỉnh sửa có nhãn rõ ràng.
- ✗ Chỉ dựa vào avatar mà không có tên dạng chữ.
- ✗ Cho bấm vào số liệu mà không có dấu hiệu bấm được.
- ✗ Tự phát media trong hồ sơ.

### Visual design

- ✓ Một kiểu hình avatar thống nhất cho mọi hồ sơ.
- ✓ Thứ bậc rõ: avatar và tên đi đầu.
- ✓ Tách hành động của chủ hồ sơ và của người xem.
- ✓ Avatar mặc định là chữ viết tắt hoặc icon trung tính.
- ✗ Avatar nhỏ hơn 80px.
- ✗ Thêm các yếu tố tranh giành sự chú ý.
- ✗ Trộn nhiều kiểu avatar.

### Mobile & touch

- ✓ Header mobile xếp dọc avatar, tên và giới thiệu.
- ✓ Hành động chính dùng nút full-width.
- ✓ Mọi control tối thiểu 44×44px.
- ✓ Số liệu gọn, vừa màn hình.
- ✗ Để ảnh bìa đẩy thông tin chính xuống dưới màn hình đầu.
- ✗ Bắt cuộn ngang để xem metadata.

### Layout & positioning

- ✓ Độ rộng trang tập trung, 42–48rem.
- ✓ Gom avatar, tên và hành động ở header để nhận ra nhanh.
- ✓ Tách section bằng khoảng cách hoặc đường kẻ để dễ lướt.
- ✗ Đặt nút sửa xa nội dung nó thay đổi.
- ✗ Dùng nhiều cột làm đứt mạch đọc từ trên xuống.

## Pattern liên quan

- [Account settings](oxu-auth-account-settings.md)
- [Sign up](oxu-auth-sign-up.md)
- [Account deletion](oxu-auth-account-deletion.md)
