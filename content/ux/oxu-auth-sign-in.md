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

- ✓ Nhãn trường rõ ràng: dùng "Email address", không trộn thuật ngữ. ![Nên: Nhãn trường rõ ràng: dùng “Email address”, không trộn thuật ngữ.](images/sign-in/do-nhan-truong-ro-rang-dung-email.png)
- ✓ Placeholder chỉ làm ví dụ, không làm nhãn. ![Nên: Placeholder chỉ làm ví dụ, không làm nhãn.](images/sign-in/do-placeholder-chi-lam-vi-du-khong.png)
- ✓ CTA rõ: "Sign in". ![Nên: CTA rõ: “Sign in”.](images/sign-in/do-cta-ro-sign-in.png)
- ✓ Sign up và Forgot password dễ tìm. ![Nên: Sign up và Forgot password dễ tìm.](images/sign-in/do-sign-up-va-forgot-password-de-content.png)
- ✗ Tiết lộ sai email hay sai mật khẩu. ![Không nên: Tiết lộ sai email hay sai mật khẩu.](images/sign-in/dont-tiet-lo-sai-email-hay-sai.png)
- ✗ Bắt người dùng nhớ đăng nhập bằng email hay username. ![Không nên: Bắt người dùng nhớ đăng nhập bằng email hay username.](images/sign-in/dont-bat-nguoi-dung-nho-dang-nhap.png)
- ✗ Xoá trường email sau khi đăng nhập thất bại. ![Không nên: Xoá trường email sau khi đăng nhập thất bại.](images/sign-in/dont-xoa-truong-email-sau-khi-dang.png)
- ✗ Hiện CAPTCHA cho mọi người (chỉ dùng khi có dấu hiệu rủi ro). ![Không nên: Hiện CAPTCHA cho mọi người (chỉ dùng khi có dấu hiệu rủi ro).](images/sign-in/dont-hien-captcha-cho-moi-nguoi-chi.png)

### Accessibility

- ✓ Gắn nhãn thật cho mọi trường. ![Nên: Gắn nhãn thật cho mọi trường.](images/sign-in/do-gan-nhan-that-cho-moi-truong.png)
- ✓ Bật autofill đáng tin cho email và mật khẩu. ![Nên: Bật autofill đáng tin cho email và mật khẩu.](images/sign-in/do-bat-autofill-dang-tin-cho-email.png)
- ✓ Hiện lỗi với alert role và link tới trường lỗi. ![Nên: Hiện lỗi với alert role và link tới trường lỗi.](images/sign-in/do-hien-loi-voi-alert-role-va.png)
- ✓ Hỗ trợ submit bằng bàn phím, nhãn rõ cho nút hiện/ẩn mật khẩu. ![Nên: Hỗ trợ submit bằng bàn phím, nhãn rõ cho nút hiện/ẩn mật khẩu.](images/sign-in/do-ho-tro-submit-bang-ban-phim.png)
- ✗ Thay nhãn bằng placeholder. ![Không nên: Thay nhãn bằng placeholder.](images/sign-in/dont-thay-nhan-bang-placeholder.png)
- ✗ Vô hiệu hoá Sign in mà không giải thích. ![Không nên: Vô hiệu hoá Sign in mà không giải thích.](images/sign-in/dont-vo-hieu-hoa-sign-in-ma.png)
- ✗ Bỏ trạng thái focus. ![Không nên: Bỏ trạng thái focus.](images/sign-in/dont-bo-trang-thai-focus.png)
- ✗ Tự focus vào trường theo cách gây rối cho trình đọc màn hình. ![Không nên: Tự focus vào trường theo cách gây rối cho trình đọc màn hình.](images/sign-in/dont-tu-focus-vao-truong-theo-cach.png)

### Visual design

- ✓ Căn giữa form, nhiều khoảng trắng. ![Nên: Căn giữa form, nhiều khoảng trắng.](images/sign-in/do-can-giua-form-nhieu-khoang-trang.png)
- ✓ Dùng card gọn gàng. ![Nên: Dùng card gọn gàng.](images/sign-in/do-dung-card-gon-gang.png)
- ✓ Tách đăng nhập chính khỏi SSO. ![Nên: Tách đăng nhập chính khỏi SSO.](images/sign-in/do-tach-dang-nhap-chinh-khoi-sso.png)
- ✓ Trạng thái loading rõ ràng khi đang xác thực. ![Nên: Trạng thái loading rõ ràng khi đang xác thực.](images/sign-in/do-trang-thai-loading-ro-rang-khi.png)
- ✗ Nhồi thêm trường hoặc nội dung. ![Không nên: Nhồi thêm trường hoặc nội dung.](images/sign-in/dont-nhoi-them-truong-hoac-noi-dung.png)
- ✗ Hiện quá nhiều lựa chọn phụ. ![Không nên: Hiện quá nhiều lựa chọn phụ.](images/sign-in/dont-hien-qua-nhieu-lua-chon-phu.png)
- ✗ Dùng màu đỏ cho bất cứ thứ gì không phải lỗi validation thật. ![Không nên: Dùng màu đỏ cho bất cứ thứ gì không phải lỗi validation thật.](images/sign-in/dont-dung-mau-do-cho-bat-cu.png)

### Mobile & touch

- ✓ Bàn phím email và autofill để đăng nhập nhanh. ![Nên: Bàn phím email và autofill để đăng nhập nhanh.](images/sign-in/do-ban-phim-email-va-autofill-de.png)
- ✓ Vùng chạm rõ, dễ bấm. ![Nên: Vùng chạm rõ, dễ bấm.](images/sign-in/do-vung-cham-ro-de-bam.png)
- ✓ Form ngắn trên màn hình nhỏ. ![Nên: Form ngắn trên màn hình nhỏ.](images/sign-in/do-form-ngan-tren-man-hinh-nho.png)
- ✗ Đẩy form đăng nhập xuống dưới màn hình đầu. ![Không nên: Đẩy form đăng nhập xuống dưới màn hình đầu.](images/sign-in/dont-day-form-dang-nhap-xuong-duoi.png)
- ✗ Form nhiều cột trên mobile. ![Không nên: Form nhiều cột trên mobile.](images/sign-in/dont-form-nhieu-cot-tren-mobile.png)
- ✗ Dựa vào trạng thái hover. ![Không nên: Dựa vào trạng thái hover.](images/sign-in/dont-dua-vao-trang-thai-hover.png)

### Layout & positioning

- ✓ Căn giữa form trên một trang riêng. ![Nên: Căn giữa form trên một trang riêng.](images/sign-in/do-can-giua-form-tren-mot-trang.png)
- ✓ Sign up và Forgot password dễ tìm. ![Nên: Sign up và Forgot password dễ tìm.](images/sign-in/do-sign-up-va-forgot-password-de.png)
- ✓ Tách đăng nhập SSO bằng đường phân cách rõ. ![Nên: Tách đăng nhập SSO bằng đường phân cách rõ.](images/sign-in/do-tach-dang-nhap-sso-bang-duong.png)
- ✗ Giấu đăng nhập trong nội dung phụ. ![Không nên: Giấu đăng nhập trong nội dung phụ.](images/sign-in/dont-giau-dang-nhap-trong-noi-dung.png)
- ✗ Tách các trường sang nhiều màn hình mà không có lý do rõ. ![Không nên: Tách các trường sang nhiều màn hình mà không có lý do rõ.](images/sign-in/dont-tach-cac-truong-sang-nhieu-man.png)

## Pattern liên quan

- [Sign up](oxu-auth-sign-up.md)
- [Password reset](oxu-auth-password-reset.md)
- [Two-factor authentication (2FA)](oxu-auth-2fa.md)
