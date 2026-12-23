---
title: Email verification
category: Authentication
description: Email verification xác nhận người dùng sở hữu email họ đã dùng để đăng ký.
updatedAt: 2026-12-23
tags: [OXU, Authentication, User flow]
status: published
order: 25
series: Authentication
---

## Tổng quan

Email verification xác nhận người dùng **sở hữu email** họ đã dùng để đăng ký. Dùng sau khi đăng ký và khi người dùng đổi email.

## Khi nào dùng

### Nên dùng khi

- ✓ Sau khi đăng ký, trước khi cho truy cập đầy đủ.
- ✓ Khi người dùng đổi email.
- ✓ Trước các hành động nhạy cảm cần một địa chỉ liên lạc đã xác nhận.

### Không nên dùng khi

- ✗ Tài khoản SSO, nơi identity provider đã xác minh email.
- ✗ Tài khoản do admin tạo với domain công ty đã được xác minh.

## Luồng các bước

| Bước | Điều gì xảy ra |
| --- | --- |
| 1. Kích hoạt | Hệ thống gửi email xác minh sau khi đăng ký hoặc đổi email. |
| 2. Màn hình chờ | App hiện Check your inbox, kèm địa chỉ email. |
| 3. Mở link | Người dùng chọn link dùng một lần (hoặc nhập mã). |
| 4. Xác nhận | Hệ thống xác minh và báo thành công. |
| 5. Ra | Tiếp tục vào Onboarding, hoặc quay lại settings. |

## Edge case

| Edge case | Cách xử lý |
| --- | --- |
| Không nhận được email | Cho phép Resend (có giới hạn) và Change email. |
| Link hết hạn | Giải thích và đề nghị gửi link mới. |
| Mở link trên thiết bị khác | Vẫn xác minh, và hiện thông báo mời quay lại thiết bị ban đầu. |
| Nhập sai email | Cho sửa email ngay trên màn hình chờ. |

## Best practices

### Content

- ✓ Hiện địa chỉ email đã gửi link tới.
- ✓ Nói rõ thời hạn của link.
- ✓ Hướng dẫn kiểm tra thư mục spam.
- ✗ Giấu cách đổi email.
- ✗ Cho gửi lại không giới hạn.

### Accessibility

- ✓ Thông báo gửi lại thành công bằng live region.
- ✓ Ô nhập mã hỗ trợ autofill mã một lần.
- ✗ Chỉ dùng màu để thể hiện trạng thái.

### Layout & positioning

- ✓ Dùng card căn giữa, giống màn hình đăng nhập.
- ✓ Đặt Resend và Change email gần thông báo.
- ✗ Chặn toàn bộ app mà không có cách đăng xuất.

## Pattern liên quan

- [Sign up](oxu-auth-sign-up.md)
- [Account settings](oxu-auth-account-settings.md)
- [Password reset](oxu-auth-password-reset.md)
