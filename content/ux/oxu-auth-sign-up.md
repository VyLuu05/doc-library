---
title: Sign up
category: Authentication
description: Sign up giúp người dùng B2B tạo tài khoản an toàn, chỉ với những thông tin cần để bắt đầu.
updatedAt: 2026-12-23
tags: [OXU, Authentication, User flow]
status: published
order: 20
series: Authentication
aliases: [oxu-flows-1a-authentication-dang-ky-dang-nhap]
---

## Tổng quan

Sign up giúp người dùng B2B tạo tài khoản an toàn, **chỉ với những thông tin cần để bắt đầu**. Giữ flow nhanh, rõ ràng, ít ma sát, có validation và các lựa chọn đăng nhập đáng tin.

## Khi nào dùng

Dùng Sign up để tạo tài khoản sẵn sàng cho doanh nghiệp và chỉ thu thập thông tin cần để bắt đầu.

### Nên dùng khi

- ✓ App B2B cần tài khoản đã xác minh.
- ✓ Nền tảng thương mại, nơi tài khoản phục vụ đơn hàng và phê duyệt.
- ✓ Sản phẩm SaaS có phân quyền theo vai trò.
- ✓ Cộng đồng cần danh tính để tạo sự tin cậy.

### Không nên dùng khi

- ✗ Nội dung mở, không nên đặt sau bước đăng ký.
- ✗ Thanh toán khách (guest checkout) hoặc giao dịch một lần.
- ✗ Công cụ do admin cấp tài khoản, người dùng không tự đăng ký.
- ✗ Khi đăng ký quá sớm có thể làm giảm tỷ lệ chuyển đổi.

## Luồng các bước

| Bước | Điều gì xảy ra |
| --- | --- |
| 1. Vào | Người dùng mở Create account từ landing page, trang Sign in, hoặc link mời. |
| 2. Nhập thông tin | Nhập **email công việc**, tên và mật khẩu, hoặc chọn **SSO**. |
| 3. Validate | Các trường được kiểm tra **sau khi nhập**. Quy tắc mật khẩu cập nhật trực tiếp. |
| 4. Đồng ý điều khoản | Đồng ý Terms và Privacy Policy (**không tick sẵn**). |
| 5. Tạo tài khoản | Hệ thống tạo tài khoản và gửi **email xác minh**. |
| 6. Xác minh email | Người dùng mở link, tài khoản được kích hoạt. |
| 7. Ra | Người dùng vào Onboarding hoặc workspace đã được mời. |

## Edge case

| Edge case | Cách xử lý |
| --- | --- |
| Email đã được đăng ký | Hiện thông báo trung tính kèm link Sign in và Forgot password. **Không xác nhận** tài khoản tồn tại. |
| Mật khẩu yếu hoặc không hợp lệ | Hiện quy tắc nào chưa đạt, ngay cạnh trường nhập. |
| Không nhận được email xác minh | Cho phép Resend sau 60 giây, và Change email. |
| Link xác minh hết hạn | Giải thích link đã hết hạn và đề nghị gửi link mới. |
| Phát hiện domain dùng SSO | Gợi ý Continue with SSO cho email thuộc domain công ty. |
| Lỗi mạng hoặc server | Giữ toàn bộ dữ liệu đã nhập và hiện Retry. |

## Best practices

### Content

- ✓ Mở đầu bằng giá trị kinh doanh rõ ràng.
- ✓ Chỉ hỏi thông tin thiết yếu.
- ✓ Dùng CTA cụ thể: Create account.
- ✓ Hiện quy tắc mật khẩu ngay từ đầu.
- ✗ Hỏi thông tin không cần thiết.
- ✗ Tách tên thành nhiều trường (dùng một trường tên khi có thể).
- ✗ Dùng CTA mơ hồ như Submit hay Continue.
- ✗ Giấu quy tắc mật khẩu trong đoạn văn dài.

### Accessibility

- ✓ Gắn nhãn cho mọi trường.
- ✓ Hỗ trợ autofill mật khẩu an toàn.
- ✓ Thông báo lỗi validation rõ ràng.
- ✓ Link điều khoản không làm mất dữ liệu đã nhập.
- ✗ Chỉ dựa vào màu sắc.
- ✗ Tự động submit.
- ✗ Dùng CAPTCHA khó tiếp cận.

### Visual design

- ✓ Form gọn và tập trung.
- ✓ Phản hồi độ mạnh mật khẩu rõ ràng.
- ✓ Validation tại chỗ sau khi nhập.
- ✓ Tách SSO khỏi đăng ký bằng email.
- ✗ Hiện mọi nhà cung cấp SSO (chỉ giữ những cái liên quan nhất).
- ✗ Chèn nội dung marketing vào form.
- ✗ Hiện lỗi trước khi người dùng chạm vào trường.

### Mobile & touch

- ✓ Dùng input email phù hợp mobile.
- ✓ Giữ flow trên một màn hình khi có thể.
- ✓ Vùng chạm đủ lớn.
- ✓ Test autofill và trình quản lý mật khẩu.
- ✗ Form nhiều cột trên mobile.
- ✗ Đòi mật khẩu phức tạp gây khó chịu.
- ✗ Mất dữ liệu khi người dùng mở link điều khoản.

### Layout & positioning

- ✓ Căn giữa form với độ rộng tập trung.
- ✓ Luôn hiện Sign in cho người dùng cũ.
- ✓ Đặt SSO gần email, có đường phân cách rõ.
- ✗ Dùng modal (đăng ký cần một trang riêng).
- ✗ Để nội dung marketing đẩy form xuống dưới màn hình đầu.

## Pattern liên quan

- [Sign in](oxu-auth-sign-in.md)
- [Email verification](oxu-auth-email-verification.md)
- [Two-factor authentication (2FA)](oxu-auth-2fa.md)
