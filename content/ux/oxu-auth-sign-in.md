---
title: Sign in
category: Authentication
description: Sign in giúp người dùng doanh nghiệp truy cập an toàn vào công cụ và nội dung được bảo vệ.
updatedAt: 2026-12-23
tags: [OXU, Authentication, User flow]
status: published
order: 21
series: Authentication
---

## Tổng quan

Sign in giúp người dùng doanh nghiệp truy cập an toàn vào công cụ và nội dung được bảo vệ. Giữ flow **an toàn, nhanh, ít ma sát**, với lối khôi phục rõ ràng và các lựa chọn đăng nhập đáng tin.

## Khi nào dùng

Dùng Sign in để xác minh người dùng quay lại và cấp quyền truy cập an toàn vào công cụ doanh nghiệp.

### Nên dùng khi

- ✓ App bảo mật cần xác minh truy cập.
- ✓ Nền tảng SaaS có tính năng gắn với tài khoản.
- ✓ Cổng thương mại cho đơn hàng, thanh toán và thông tin đã lưu.
- ✓ Công cụ admin có phân quyền theo vai trò.

### Không nên dùng khi

- ✗ Nội dung mở, hoạt động tốt hơn khi không cần đăng nhập.
- ✗ Việc làm một lần, nơi đăng nhập chỉ thêm ma sát.
- ✗ Thiết bị dùng chung, nơi khó quản lý phiên đăng nhập.

## Luồng các bước

| Bước | Điều gì xảy ra |
| --- | --- |
| 1. Vào | Người dùng mở Sign in trực tiếp, hoặc bị chuyển hướng từ một trang được bảo vệ. |
| 2. Định danh | Nhập email. Domain dùng SSO được chuyển sang identity provider. |
| 3. Xác thực | Nhập mật khẩu (hoặc dùng SSO / passkey). |
| 4. Xác minh (nếu bật) | Hoàn tất 2FA. |
| 5. Ra | Quay lại trang đã yêu cầu, hoặc vào dashboard. |

## Edge case

| Edge case | Cách xử lý |
| --- | --- |
| Sai email hoặc mật khẩu | Hiện một lỗi trung tính ("Email or password is incorrect"). Giữ lại email. |
| Thử sai quá nhiều lần | Tạm khoá đăng nhập, nói rõ bao lâu, và gợi ý Reset password. |
| Tài khoản chưa xác minh | Đề nghị gửi lại email xác minh. |
| Tài khoản bị admin vô hiệu hoá | Giải thích tài khoản đã bị vô hiệu hoá và cần liên hệ ai. |
| Hết phiên khi đang ở trang được bảo vệ | Sau khi đăng nhập, đưa người dùng về đúng trang đó, kèm dữ liệu của họ. |

## Best practices

### Content

- ✓ Nhãn trường rõ ràng: dùng "Email address", không trộn thuật ngữ.
- ✓ Placeholder chỉ làm ví dụ, không làm nhãn.
- ✓ CTA rõ: "Sign in".
- ✓ Sign up và Forgot password dễ tìm.
- ✗ Tiết lộ sai email hay sai mật khẩu.
- ✗ Bắt người dùng nhớ đăng nhập bằng email hay username.
- ✗ Xoá trường email sau khi đăng nhập thất bại.
- ✗ Hiện CAPTCHA cho mọi người (chỉ dùng khi có dấu hiệu rủi ro).

### Accessibility

- ✓ Gắn nhãn thật cho mọi trường.
- ✓ Bật autofill đáng tin cho email và mật khẩu.
- ✓ Hiện lỗi với alert role và link tới trường lỗi.
- ✓ Hỗ trợ submit bằng bàn phím, nhãn rõ cho nút hiện/ẩn mật khẩu.
- ✗ Thay nhãn bằng placeholder.
- ✗ Vô hiệu hoá Sign in mà không giải thích.
- ✗ Bỏ trạng thái focus.
- ✗ Tự focus vào trường theo cách gây rối cho trình đọc màn hình.

### Visual design

- ✓ Căn giữa form, nhiều khoảng trắng.
- ✓ Dùng card gọn gàng.
- ✓ Tách đăng nhập chính khỏi SSO.
- ✓ Trạng thái loading rõ ràng khi đang xác thực.
- ✗ Nhồi thêm trường hoặc nội dung.
- ✗ Hiện quá nhiều lựa chọn phụ.
- ✗ Dùng màu đỏ cho bất cứ thứ gì không phải lỗi validation thật.

### Mobile & touch

- ✓ Bàn phím email và autofill để đăng nhập nhanh.
- ✓ Vùng chạm rõ, dễ bấm.
- ✓ Form ngắn trên màn hình nhỏ.
- ✗ Đẩy form đăng nhập xuống dưới màn hình đầu.
- ✗ Form nhiều cột trên mobile.
- ✗ Dựa vào trạng thái hover.

### Layout & positioning

- ✓ Căn giữa form trên một trang riêng.
- ✓ Sign up và Forgot password dễ tìm.
- ✓ Tách đăng nhập SSO bằng đường phân cách rõ.
- ✗ Giấu đăng nhập trong nội dung phụ.
- ✗ Tách các trường sang nhiều màn hình mà không có lý do rõ.

## Pattern liên quan

- [Sign up](oxu-auth-sign-up.md)
- [Password reset](oxu-auth-password-reset.md)
- [Two-factor authentication (2FA)](oxu-auth-2fa.md)
