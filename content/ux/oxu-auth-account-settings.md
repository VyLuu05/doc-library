---
title: Account settings
category: Authentication
description: Account settings là một nơi duy nhất để người dùng quản lý bảo mật, thông báo và dữ liệu cá nhân.
updatedAt: 2026-12-23
tags: [OXU, Authentication, User flow]
status: published
order: 24
series: Authentication
aliases: [oxu-flows-1b-authentication-tai-khoan-phien]
---

## Tổng quan

Account settings là **một nơi duy nhất** để người dùng quản lý bảo mật, thông báo và dữ liệu cá nhân. Gom các control liên quan vào nhóm, xác nhận hành động phá huỷ, phản hồi rõ khi lưu, và **yêu cầu xác thực lại** cho các thay đổi nhạy cảm.

## Khi nào dùng

Dùng Account settings khi người dùng cần quản lý bảo mật, tuỳ chọn và quyền truy cập tài khoản.

### Nên dùng khi

- ✓ Đổi email, mật khẩu hoặc 2FA.
- ✓ Quản lý thông báo, quyền riêng tư và chia sẻ dữ liệu.
- ✓ Quản lý ứng dụng đã kết nối, đăng nhập qua mạng xã hội, hoặc xoá tài khoản.

### Không nên dùng khi

- ✗ Nội dung hồ sơ công khai: dùng User profile.
- ✗ Settings toàn ứng dụng: dùng trang admin.
- ✗ Cài đặt ban đầu và điều khiển workspace: dùng onboarding hoặc settings của project.

## Luồng các bước

| Bước | Điều gì xảy ra |
| --- | --- |
| 1. Vào | Người dùng mở Account settings từ avatar menu. |
| 2. Chọn nhóm | Chọn một nhóm: Profile, Security, Notifications, Privacy. |
| 3. Sửa | Thay đổi một setting. Section hiện trạng thái có thay đổi chưa lưu. |
| 4. Xác thực lại (thay đổi nhạy cảm) | Khi đổi email, mật khẩu hoặc 2FA, người dùng xác nhận mật khẩu. |
| 5. Lưu | Hệ thống lưu và phản hồi thành công. Với thay đổi nhạy cảm, gửi thêm email. |

## Edge case

| Edge case | Cách xử lý |
| --- | --- |
| Rời trang khi còn thay đổi chưa lưu | Hỏi Save hay Discard trước khi rời. |
| Đổi email | **Giữ email cũ hoạt động** cho đến khi email mới được xác minh. |
| Lưu thất bại | Giữ nguyên phần đã sửa và hiện Retry. |
| Setting do admin quản lý | Hiện ở dạng chỉ đọc và giải thích ai quản lý. |

## Best practices

### Content

- ✓ Nhóm settings theo chủ đề: Profile, Security, Notifications, Privacy, Connected apps.
- ✓ Giải thích tác dụng của mỗi setting trong một dòng ngắn.
- ✓ Hiện giá trị hiện tại của mọi setting.
- ✗ Trộn settings bảo mật với nội dung hồ sơ.
- ✗ Dùng nhãn mơ hồ như "Other settings".
- ✗ Giấu chức năng xoá tài khoản mà không giải thích hậu quả.

### Security

- ✓ Yêu cầu xác thực lại trước khi đổi email, mật khẩu hoặc 2FA.
- ✓ Xác nhận thay đổi nhạy cảm qua email.
- ✓ Hiện các phiên đang hoạt động và cho phép đăng xuất khỏi chúng.
- ✗ Đổi email hoặc mật khẩu mà không xác minh.
- ✗ Xoá tài khoản không có bước xác nhận.
- ✗ Mặc định hiện đầy đủ thông tin bí mật như recovery code.

### Accessibility

- ✓ Gắn mọi control với một nhãn nhìn thấy được.
- ✓ Thông báo kết quả lưu bằng live region.
- ✓ Cấu trúc heading rõ ràng cho từng nhóm.
- ✗ Chỉ dùng màu để thể hiện bật/tắt.
- ✗ Tự động lưu mà không có phản hồi.
- ✗ Giữ chặt focus trong dialog xác nhận.

### Visual design

- ✓ Tách các nhóm bằng tiêu đề section rõ ràng.
- ✓ Đặt hành động phá huỷ trong danger zone riêng.
- ✓ Trạng thái đã lưu / chưa lưu rõ ràng.
- ✗ Style hành động phá huỷ giống hành động chính.
- ✗ Trộn toggle lưu ngay và nút Save trong cùng một section.

### Layout & positioning

- ✓ Desktop dùng side navigation cho các nhóm, mobile dùng danh sách.
- ✓ Đặt nút Save gần section nó áp dụng.
- ✓ Độ rộng nội dung tập trung (42–48rem).
- ✗ Dồn mọi settings vào một trang dài không có anchor.
- ✗ Giấu nút Save dưới màn hình đầu.

## Pattern liên quan

- [User profile](oxu-auth-user-profile.md)
- [Two-factor authentication (2FA)](oxu-auth-2fa.md)
- [Account deletion](oxu-auth-account-deletion.md)
