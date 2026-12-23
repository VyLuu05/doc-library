---
title: Two-factor authentication (2FA)
category: Authentication
description: 2FA thêm một lớp xác minh để bảo vệ tài khoản doanh nghiệp, ngoài mật khẩu.
updatedAt: 2026-12-23
tags: [OXU, Authentication, User flow]
status: published
order: 23
series: Authentication
---

## Tổng quan

2FA thêm một **lớp xác minh** để bảo vệ tài khoản doanh nghiệp, ngoài mật khẩu. Flow này bao gồm cả việc cài đặt và xác minh khi đăng nhập, với các bước rõ ràng, đáng tin.

## Khi nào dùng

Dùng Two-factor authentication (2FA) để thêm lớp xác minh cho truy cập doanh nghiệp có rủi ro cao.

### Nên dùng khi

- ✓ Nền tảng tài chính, ngân hàng, thanh toán.
- ✓ Dashboard admin và tài khoản có đặc quyền.
- ✓ Quy trình y tế, pháp lý và dữ liệu nhạy cảm khác.
- ✓ Nền tảng cho developer có quyền truy cập hạ tầng hoặc code.

### Không nên dùng khi

- ✗ Rủi ro thấp và ma sát thêm vào lớn hơn giá trị bảo mật.
- ✗ Người dùng ít quen công nghệ, sản phẩm cần người dùng phổ thông chấp nhận, hoặc môi trường thiết bị dùng chung: dùng phương án khác.

## Luồng các bước

| Bước | Điều gì xảy ra |
| --- | --- |
| 1. Bắt đầu cài đặt | Người dùng mở Security settings và chọn Enable 2FA. |
| 2. Xác thực lại | Người dùng xác nhận mật khẩu. |
| 3. Chọn phương thức | Authenticator app, SMS hoặc security key. |
| 4. Kết nối | Quét QR code hoặc nhập key thủ công. |
| 5. Xác minh | Nhập mã 6 số để xác nhận cài đặt. |
| 6. Lưu backup code | Hệ thống hiện backup code, người dùng sao chép hoặc tải về. |
| 7. Dùng khi đăng nhập | Các lần đăng nhập sau, nhập mã sau mật khẩu. |

## Edge case

| Edge case | Cách xử lý |
| --- | --- |
| Sai mã | Hiện lỗi, giữ trường nhập, cho thử lại. Khoá sau nhiều lần sai liên tiếp. |
| Mất thiết bị | Cho đăng nhập bằng backup code, rồi nhắc cài lại 2FA. |
| Không có backup code | Đề nghị khôi phục tài khoản qua bộ phận hỗ trợ hoặc admin. |
| Lệch đồng hồ (TOTP) | Chấp nhận một khoảng thời gian nhỏ, gợi ý đồng bộ giờ thiết bị. |

## Best practices

### Content

- ✓ Giải thích các phương thức 2FA bằng ngôn ngữ kinh doanh rõ ràng.
- ✓ Có cách cài thủ công khi không quét được QR.
- ✓ Mã và lựa chọn backup dễ tìm, dễ sao chép, dễ lưu.
- ✗ Dùng biệt ngữ bảo mật (hãy dùng ngôn ngữ đơn giản, đáng tin).
- ✗ Để backup code khó tìm trong settings.
- ✗ Gộp mã xác minh và backup code vào một trường.

### Accessibility

- ✓ Input dạng số và autofill mã một lần.
- ✓ Có alt text cho QR và cách nhập thủ công.
- ✓ Thông báo lỗi rõ cho công nghệ hỗ trợ.
- ✗ Chỉ có cách cài bằng QR.
- ✗ Tạo áp lực thời gian không cần thiết.
- ✗ Chỉ dựa vào màu để phản hồi.

### Visual design

- ✓ QR code nổi bật và quét được.
- ✓ Ô nhập mã dùng font monospace, cỡ lớn.
- ✓ Phân biệt rõ bước cài đặt và bước xác minh.
- ✗ Thu nhỏ QR dưới kích thước quét được.
- ✗ Thêm nội dung không liên quan vào màn hình xác minh.
- ✗ Hiện backup code dạng ảnh không sao chép được.

### Mobile & touch

- ✓ Tự focus vào trường nhập mã.
- ✓ Bật autofill SMS bằng `autocomplete="one-time-code"`.
- ✓ QR quét được trên mobile.
- ✓ Ô nhập mã căn giữa, dễ chạm.
- ✗ Bắt cài TOTP thủ công khi có thể quét QR.
- ✗ Ô nhập 6 số chật chội.

### Layout & positioning

- ✓ Form rộng khoảng 24rem, tập trung.
- ✓ Đặt lối vào backup code ngay dưới phần xác minh.
- ✓ Dẫn cài đặt theo một luồng tuyến tính rõ ràng.
- ✗ Tách bước quét QR và bước xác minh sang hai trang.
- ✗ Giấu backup code sau nhiều lần bấm.

## Pattern liên quan

- [Sign in](oxu-auth-sign-in.md)
- [Account settings](oxu-auth-account-settings.md)
- [Password reset](oxu-auth-password-reset.md)
