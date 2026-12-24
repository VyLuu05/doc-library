---
title: User profile
category: Authentication
description: User profile thể hiện danh tính, hoạt động và thông tin chính của một người dùng trong một màn hình rõ ràng.
updatedAt: 2026-12-24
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

- ✓ Tên người dùng là H1, đặt lên đầu. ![Nên: Tên người dùng là H1, đặt lên đầu.](images/user-profile/do-ten-nguoi-dung-la-h1-dat.png)
- ✓ Hồ sơ trống thì gợi ý thêm một đoạn giới thiệu ngắn. ![Nên: Hồ sơ trống thì gợi ý thêm một đoạn giới thiệu ngắn.](images/user-profile/do-ho-so-trong-thi-goi-y.png)
- ✓ Số liệu dễ đọc: 1.2k thay vì 1,234. ![Nên: Số liệu dễ đọc: 1.2k thay vì 1,234.](images/user-profile/do-so-lieu-de-doc-1-2k.png)
- ✓ Hiện ngày tham gia để tạo tin cậy. ![Nên: Hiện ngày tham gia để tạo tin cậy.](images/user-profile/do-hien-ngay-tham-gia-de-tao.png)
- ✗ Hiện email khi người dùng chưa đồng ý. ![Không nên: Hiện email khi người dùng chưa đồng ý.](images/user-profile/dont-hien-email-khi-nguoi-dung-chua.png)
- ✗ Hiện section trống (chỉ hiện khi có dữ liệu). ![Không nên: Hiện section trống (chỉ hiện khi có dữ liệu).](images/user-profile/dont-hien-section-trong-chi-hien-khi.png)
- ✗ Hiện toàn bộ phần giới thiệu dài mà không có "Show more". ![Không nên: Hiện toàn bộ phần giới thiệu dài mà không có "Show more".](images/user-profile/dont-hien-toan-bo-phan-gioi-thieu.png)

### Accessibility

- ✓ Alt text của avatar có tên người dùng. ![Nên: Alt text của avatar có tên người dùng.](images/user-profile/do-alt-text-cua-avatar-co-ten.png)
- ✓ Tên là H1, các section là H2. ![Nên: Tên là H1, các section là H2.](images/user-profile/do-ten-la-h1-cac-section-la.png)
- ✓ Hành động focus được và nhìn thấy được bằng bàn phím. ![Nên: Hành động focus được và nhìn thấy được bằng bàn phím.](images/user-profile/do-hanh-dong-focus-duoc-va-nhin.png)
- ✓ Ngày dùng thẻ `<time>` có `datetime`. ![Nên: Ngày dùng thẻ <time> có datetime.](images/user-profile/do-ngay-dung-the-time-co-datetime.png)
- ✓ Trường chỉnh sửa có nhãn rõ ràng. ![Nên: Trường chỉnh sửa có nhãn rõ ràng.](images/user-profile/do-truong-chinh-sua-co-nhan-ro.png)
- ✗ Chỉ dựa vào avatar mà không có tên dạng chữ. ![Không nên: Chỉ dựa vào avatar mà không có tên dạng chữ.](images/user-profile/dont-chi-dua-vao-avatar-ma-khong.png)
- ✗ Cho bấm vào số liệu mà không có dấu hiệu bấm được. ![Không nên: Cho bấm vào số liệu mà không có dấu hiệu bấm được.](images/user-profile/dont-cho-bam-vao-so-lieu-ma.png)
- ✗ Tự phát media trong hồ sơ. ![Không nên: Tự phát media trong hồ sơ.](images/user-profile/dont-tu-phat-media-trong-ho-so.png)

### Visual design

- ✓ Một kiểu hình avatar thống nhất cho mọi hồ sơ. ![Nên: Một kiểu hình avatar thống nhất cho mọi hồ sơ.](images/user-profile/do-mot-kieu-hinh-avatar-thong-nhat.png)
- ✓ Thứ bậc rõ: avatar và tên đi đầu. ![Nên: Thứ bậc rõ: avatar và tên đi đầu.](images/user-profile/do-thu-bac-ro-avatar-va-ten.png)
- ✓ Tách hành động của chủ hồ sơ và của người xem. ![Nên: Tách hành động của chủ hồ sơ và của người xem.](images/user-profile/do-tach-hanh-dong-cua-chu-ho.png)
- ✓ Avatar mặc định là chữ viết tắt hoặc icon trung tính. ![Nên: Avatar mặc định là chữ viết tắt hoặc icon trung tính.](images/user-profile/do-avatar-mac-dinh-la-chu-viet.png)
- ✗ Avatar nhỏ hơn 80px. ![Không nên: Avatar nhỏ hơn 80px.](images/user-profile/dont-avatar-nho-hon-80px.png)
- ✗ Thêm các yếu tố tranh giành sự chú ý. ![Không nên: Thêm các yếu tố tranh giành sự chú ý.](images/user-profile/dont-them-cac-yeu-to-tranh-gianh.png)
- ✗ Trộn nhiều kiểu avatar. ![Không nên: Trộn nhiều kiểu avatar.](images/user-profile/dont-tron-nhieu-kieu-avatar.png)

### Mobile & touch

- ✓ Header mobile xếp dọc avatar, tên và giới thiệu. ![Nên: Header mobile xếp dọc avatar, tên và giới thiệu.](images/user-profile/do-header-mobile-xep-doc-avatar-ten.png)
- ✓ Hành động chính dùng nút full-width. ![Nên: Hành động chính dùng nút full-width.](images/user-profile/do-hanh-dong-chinh-dung-nut-full.png)
- ✓ Mọi control tối thiểu 44×44px. ![Nên: Mọi control tối thiểu 44×44px.](images/user-profile/do-moi-control-toi-thieu-44-44px.png)
- ✓ Số liệu gọn, vừa màn hình. ![Nên: Số liệu gọn, vừa màn hình.](images/user-profile/do-so-lieu-gon-vua-man-hinh.png)
- ✗ Để ảnh bìa đẩy thông tin chính xuống dưới màn hình đầu. ![Không nên: Để ảnh bìa đẩy thông tin chính xuống dưới màn hình đầu.](images/user-profile/dont-de-anh-bia-day-thong-tin.png)
- ✗ Bắt cuộn ngang để xem metadata. ![Không nên: Bắt cuộn ngang để xem metadata.](images/user-profile/dont-bat-cuon-ngang-de-xem-metadata.png)

### Layout & positioning

- ✓ Độ rộng trang tập trung, 42–48rem. ![Nên: Độ rộng trang tập trung, 42–48rem.](images/user-profile/do-do-rong-trang-tap-trung-42.png)
- ✓ Gom avatar, tên và hành động ở header để nhận ra nhanh. ![Nên: Gom avatar, tên và hành động ở header để nhận ra nhanh.](images/user-profile/do-gom-avatar-ten-va-hanh-dong.png)
- ✓ Tách section bằng khoảng cách hoặc đường kẻ để dễ lướt. ![Nên: Tách section bằng khoảng cách hoặc đường kẻ để dễ lướt.](images/user-profile/do-tach-section-bang-khoang-cach-hoac.png)
- ✗ Đặt nút sửa xa nội dung nó thay đổi. ![Không nên: Đặt nút sửa xa nội dung nó thay đổi.](images/user-profile/dont-dat-nut-sua-xa-noi-dung.png)
- ✗ Dùng nhiều cột làm đứt mạch đọc từ trên xuống. ![Không nên: Dùng nhiều cột làm đứt mạch đọc từ trên xuống.](images/user-profile/dont-dung-nhieu-cot-lam-dut-mach.png)

## Pattern liên quan

- [Account settings](oxu-auth-account-settings.md)
- [Sign up](oxu-auth-sign-up.md)
- [Account deletion](oxu-auth-account-deletion.md)
