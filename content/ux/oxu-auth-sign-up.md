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

- ✓ Mở đầu bằng giá trị kinh doanh rõ ràng. ![Nên: Mở đầu bằng giá trị kinh doanh rõ ràng.](images/sign-up/do-mo-dau-bang-gia-tri-kinh.png)
- ✓ Chỉ hỏi thông tin thiết yếu. ![Nên: Chỉ hỏi thông tin thiết yếu.](images/sign-up/do-chi-hoi-thong-tin-thiet-yeu.png)
- ✓ Dùng CTA cụ thể: Create account. ![Nên: Dùng CTA cụ thể: Create account.](images/sign-up/do-dung-cta-cu-the-create-account.png)
- ✓ Hiện quy tắc mật khẩu ngay từ đầu. ![Nên: Hiện quy tắc mật khẩu ngay từ đầu.](images/sign-up/do-hien-quy-tac-mat-khau-ngay.png)
- ✗ Hỏi thông tin không cần thiết. ![Không nên: Hỏi thông tin không cần thiết.](images/sign-up/dont-hoi-thong-tin-khong-can-thiet.png)
- ✗ Tách tên thành nhiều trường (dùng một trường tên khi có thể). ![Không nên: Tách tên thành nhiều trường (dùng một trường tên khi có thể).](images/sign-up/dont-tach-ten-thanh-nhieu-truong-dung.png)
- ✗ Dùng CTA mơ hồ như Submit hay Continue. ![Không nên: Dùng CTA mơ hồ như Submit hay Continue.](images/sign-up/dont-dung-cta-mo-ho-nhu-submit.png)
- ✗ Giấu quy tắc mật khẩu trong đoạn văn dài. ![Không nên: Giấu quy tắc mật khẩu trong đoạn văn dài.](images/sign-up/dont-giau-quy-tac-mat-khau-trong.png)

### Accessibility

- ✓ Gắn nhãn cho mọi trường. ![Nên: Gắn nhãn cho mọi trường.](images/sign-up/do-gan-nhan-cho-moi-truong.png)
- ✓ Hỗ trợ autofill mật khẩu an toàn. ![Nên: Hỗ trợ autofill mật khẩu an toàn.](images/sign-up/do-ho-tro-autofill-mat-khau-an.png)
- ✓ Thông báo lỗi validation rõ ràng. ![Nên: Thông báo lỗi validation rõ ràng.](images/sign-up/do-thong-bao-loi-validation-ro-rang.png)
- ✓ Link điều khoản không làm mất dữ liệu đã nhập. ![Nên: Link điều khoản không làm mất dữ liệu đã nhập.](images/sign-up/do-link-dieu-khoan-khong-lam-mat.png)
- ✗ Chỉ dựa vào màu sắc. ![Không nên: Chỉ dựa vào màu sắc.](images/sign-up/dont-chi-dua-vao-mau-sac.png)
- ✗ Tự động submit. ![Không nên: Tự động submit.](images/sign-up/dont-tu-dong-submit.png)
- ✗ Dùng CAPTCHA khó tiếp cận. ![Không nên: Dùng CAPTCHA khó tiếp cận.](images/sign-up/dont-dung-captcha-kho-tiep-can.png)

### Visual design

- ✓ Form gọn và tập trung. ![Nên: Form gọn và tập trung.](images/sign-up/do-form-gon-va-tap-trung.png)
- ✓ Phản hồi độ mạnh mật khẩu rõ ràng. ![Nên: Phản hồi độ mạnh mật khẩu rõ ràng.](images/sign-up/do-phan-hoi-do-manh-mat-khau.png)
- ✓ Validation tại chỗ sau khi nhập. ![Nên: Validation tại chỗ sau khi nhập.](images/sign-up/do-validation-tai-cho-sau-khi-nhap.png)
- ✓ Tách SSO khỏi đăng ký bằng email. ![Nên: Tách SSO khỏi đăng ký bằng email.](images/sign-up/do-tach-sso-khoi-dang-ky-bang.png)
- ✗ Hiện mọi nhà cung cấp SSO (chỉ giữ những cái liên quan nhất). ![Không nên: Hiện mọi nhà cung cấp SSO (chỉ giữ những cái liên quan nhất).](images/sign-up/dont-hien-moi-nha-cung-cap-sso.png)
- ✗ Chèn nội dung marketing vào form. ![Không nên: Chèn nội dung marketing vào form.](images/sign-up/dont-chen-noi-dung-marketing-vao-form.png)
- ✗ Hiện lỗi trước khi người dùng chạm vào trường. ![Không nên: Hiện lỗi trước khi người dùng chạm vào trường.](images/sign-up/dont-hien-loi-truoc-khi-nguoi-dung.png)

### Mobile & touch

- ✓ Dùng input email phù hợp mobile. ![Nên: Dùng input email phù hợp mobile.](images/sign-up/do-dung-input-email-phu-hop-mobile.png)
- ✓ Giữ flow trên một màn hình khi có thể. ![Nên: Giữ flow trên một màn hình khi có thể.](images/sign-up/do-giu-flow-tren-mot-man-hinh.png)
- ✓ Vùng chạm đủ lớn. ![Nên: Vùng chạm đủ lớn.](images/sign-up/do-vung-cham-du-lon.png)
- ✓ Test autofill và trình quản lý mật khẩu. ![Nên: Test autofill và trình quản lý mật khẩu.](images/sign-up/do-test-autofill-va-trinh-quan-ly.png)
- ✗ Form nhiều cột trên mobile. ![Không nên: Form nhiều cột trên mobile.](images/sign-up/dont-form-nhieu-cot-tren-mobile.png)
- ✗ Đòi mật khẩu phức tạp gây khó chịu. ![Không nên: Đòi mật khẩu phức tạp gây khó chịu.](images/sign-up/dont-doi-mat-khau-phuc-tap-gay.png)
- ✗ Mất dữ liệu khi người dùng mở link điều khoản. ![Không nên: Mất dữ liệu khi người dùng mở link điều khoản.](images/sign-up/dont-mat-du-lieu-khi-nguoi-dung.png)

### Layout & positioning

- ✓ Căn giữa form với độ rộng tập trung. ![Nên: Căn giữa form với độ rộng tập trung.](images/sign-up/do-can-giua-form-voi-do-rong.png)
- ✓ Luôn hiện Sign in cho người dùng cũ. ![Nên: Luôn hiện Sign in cho người dùng cũ.](images/sign-up/do-luon-hien-sign-in-cho-nguoi.png)
- ✓ Đặt SSO gần email, có đường phân cách rõ. ![Nên: Đặt SSO gần email, có đường phân cách rõ.](images/sign-up/do-dat-sso-gan-email-co-duong.png)
- ✗ Dùng modal (đăng ký cần một trang riêng). ![Không nên: Dùng modal (đăng ký cần một trang riêng).](images/sign-up/dont-dung-modal-dang-ky-can-mot.png)
- ✗ Để nội dung marketing đẩy form xuống dưới màn hình đầu. ![Không nên: Để nội dung marketing đẩy form xuống dưới màn hình đầu.](images/sign-up/dont-de-noi-dung-marketing-day-form.png)

## Pattern liên quan

- [Sign in](oxu-auth-sign-in.md)
- [Email verification](oxu-auth-email-verification.md)
- [Two-factor authentication (2FA)](oxu-auth-2fa.md)
