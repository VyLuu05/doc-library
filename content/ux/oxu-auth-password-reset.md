---
title: Password reset
category: Authentication
description: Password reset giúp người dùng doanh nghiệp lấy lại quyền truy cập an toàn qua một flow khôi phục rõ ràng, có xác minh.
updatedAt: 2026-12-23
tags: [OXU, Authentication, User flow]
status: published
order: 22
series: Authentication
---

## Tổng quan

Password reset giúp người dùng doanh nghiệp **lấy lại quyền truy cập an toàn** qua một flow khôi phục rõ ràng, có xác minh. Cân bằng giữa bảo mật và tốc độ: xác nhận yêu cầu, gửi link đặt lại có thời hạn, và hướng dẫn đặt mật khẩu mới.

## Khi nào dùng

Dùng Password reset để khôi phục quyền truy cập an toàn cho người dùng doanh nghiệp.

### Nên dùng khi

- ✓ Quên mật khẩu nên không đăng nhập được.
- ✓ Rủi ro bảo mật đòi hỏi đổi mật khẩu.
- ✓ Chính sách admin yêu cầu đặt lại.
- ✓ Hoạt động đáng ngờ kích hoạt khôi phục tài khoản.

### Không nên dùng khi

- ✗ Đăng nhập không mật khẩu (passwordless) thay cho khôi phục mật khẩu.
- ✗ Chỉ có đăng nhập qua mạng xã hội.
- ✗ Môi trường chỉ dùng SSO, mật khẩu do identity provider quản lý.
- ✗ Thông tin đăng nhập tạm thời do admin cấp.

## Luồng các bước

| Bước | Điều gì xảy ra |
| --- | --- |
| 1. Yêu cầu | Người dùng chọn Forgot password và nhập email. |
| 2. Xác nhận | Hệ thống hiện xác nhận **trung tính** ("If an account exists, we sent a link"). |
| 3. Email | Người dùng nhận link đặt lại **có thời hạn, dùng một lần**. |
| 4. Đặt mật khẩu | Đặt mật khẩu mới đạt các quy tắc. |
| 5. Hoàn tất | Hệ thống **đăng xuất các phiên khác** và gửi email xác nhận. |
| 6. Ra | Người dùng được đăng nhập, hoặc quay về Sign in. |

## Edge case

| Edge case | Cách xử lý |
| --- | --- |
| Link hết hạn hoặc đã dùng | Giải thích lý do và đề nghị yêu cầu link mới. |
| Mật khẩu mới trùng mật khẩu cũ | Giải thích mật khẩu mới phải khác. |
| Không nhận được email | Hướng dẫn kiểm tra thư mục spam, và nút Resend có giới hạn số lần. |
| Tài khoản chỉ dùng SSO | Giải thích mật khẩu do identity provider của công ty quản lý. |

## Best practices

### Content

- ✓ Thông báo trung tính cho mọi yêu cầu đặt lại.
- ✓ Ghi rõ thời hạn link trong email.
- ✓ Hướng dẫn kiểm tra spam ở màn hình xác nhận.
- ✓ Cho phép gửi lại email có kiểm soát.
- ✗ Tiết lộ trạng thái tài khoản.
- ✗ Hiện token thô trong URL nhìn thấy được.
- ✗ Cho gửi lại không giới hạn.
- ✗ Kết thúc phiên đang dùng quá sớm.

### Accessibility

- ✓ Gắn nhãn cho mọi input.
- ✓ Thông báo lỗi theo cách truy cập được.
- ✓ Dùng đúng giá trị autocomplete.
- ✓ Hỗ trợ đầy đủ bàn phím.
- ✓ Thứ bậc heading rõ ràng.
- ✗ Dùng CAPTCHA có giới hạn thời gian.
- ✗ Chỉ dựa vào màu để báo lỗi.
- ✗ Tự động submit form đặt lại.

### Visual design

- ✓ Layout card nhất quán qua các bước.
- ✓ Hiện tiến độ các bước rõ ràng.
- ✓ Mỗi CTA dễ bấm.
- ✓ Phản hồi thành công rõ ràng.
- ✗ Phá vỡ sự nhất quán với màn hình đăng nhập.
- ✗ Giấu thông tin thời hạn trong chữ nhỏ.

### Mobile & touch

- ✓ Bàn phím email trên mobile.
- ✓ Link đặt lại mở tốt trên mobile.
- ✓ CTA trong email dễ bấm.
- ✗ Làm hỏng deep link bảo mật.
- ✗ Bắt cài app mới được đặt lại mật khẩu.

### Layout & positioning

- ✓ Căn giữa các bước với độ rộng tập trung.
- ✓ Luôn hiện Back to sign in.
- ✓ Hiện quy tắc mật khẩu cạnh trường nhập.
- ✗ Tách các trường mật khẩu sang nhiều trang.
- ✗ Giấu quy tắc mật khẩu cho đến khi có lỗi.

## Pattern liên quan

- [Sign in](oxu-auth-sign-in.md)
- [Email verification](oxu-auth-email-verification.md)
- [Account settings](oxu-auth-account-settings.md)
