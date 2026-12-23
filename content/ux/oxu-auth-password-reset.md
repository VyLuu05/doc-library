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

- ✓ Thông báo trung tính cho mọi yêu cầu đặt lại. ![Nên: Thông báo trung tính cho mọi yêu cầu đặt lại.](images/password-reset/do-thong-bao-trung-tinh-cho-moi.png)
- ✓ Ghi rõ thời hạn link trong email. ![Nên: Ghi rõ thời hạn link trong email.](images/password-reset/do-ghi-ro-thoi-han-link-trong.png)
- ✓ Hướng dẫn kiểm tra spam ở màn hình xác nhận. ![Nên: Hướng dẫn kiểm tra spam ở màn hình xác nhận.](images/password-reset/do-huong-dan-kiem-tra-spam-o.png)
- ✓ Cho phép gửi lại email có kiểm soát. ![Nên: Cho phép gửi lại email có kiểm soát.](images/password-reset/do-cho-phep-gui-lai-email-co.png)
- ✗ Tiết lộ trạng thái tài khoản. ![Không nên: Tiết lộ trạng thái tài khoản.](images/password-reset/dont-tiet-lo-trang-thai-tai-khoan.png)
- ✗ Hiện token thô trong URL nhìn thấy được. ![Không nên: Hiện token thô trong URL nhìn thấy được.](images/password-reset/dont-hien-token-tho-trong-url-nhin.png)
- ✗ Cho gửi lại không giới hạn. ![Không nên: Cho gửi lại không giới hạn.](images/password-reset/dont-cho-gui-lai-khong-gioi-han.png)
- ✗ Kết thúc phiên đang dùng quá sớm. ![Không nên: Kết thúc phiên đang dùng quá sớm.](images/password-reset/dont-ket-thuc-phien-dang-dung-qua.png)

### Accessibility

- ✓ Gắn nhãn cho mọi input. ![Nên: Gắn nhãn cho mọi input.](images/password-reset/do-gan-nhan-cho-moi-input.png)
- ✓ Thông báo lỗi theo cách truy cập được. ![Nên: Thông báo lỗi theo cách truy cập được.](images/password-reset/do-thong-bao-loi-theo-cach-truy.png)
- ✓ Dùng đúng giá trị autocomplete. ![Nên: Dùng đúng giá trị autocomplete.](images/password-reset/do-dung-dung-gia-tri-autocomplete.png)
- ✓ Hỗ trợ đầy đủ bàn phím. ![Nên: Hỗ trợ đầy đủ bàn phím.](images/password-reset/do-ho-tro-day-du-ban-phim.png)
- ✓ Thứ bậc heading rõ ràng. ![Nên: Thứ bậc heading rõ ràng.](images/password-reset/do-thu-bac-heading-ro-rang.png)
- ✗ Dùng CAPTCHA có giới hạn thời gian. ![Không nên: Dùng CAPTCHA có giới hạn thời gian.](images/password-reset/dont-dung-captcha-co-gioi-han-thoi.png)
- ✗ Chỉ dựa vào màu để báo lỗi. ![Không nên: Chỉ dựa vào màu để báo lỗi.](images/password-reset/dont-chi-dua-vao-mau-de-bao.png)
- ✗ Tự động submit form đặt lại. ![Không nên: Tự động submit form đặt lại.](images/password-reset/dont-tu-dong-submit-form-dat-lai.png)

### Visual design

- ✓ Layout card nhất quán qua các bước. ![Nên: Layout card nhất quán qua các bước.](images/password-reset/do-layout-card-nhat-quan-qua-cac.png)
- ✓ Hiện tiến độ các bước rõ ràng. ![Nên: Hiện tiến độ các bước rõ ràng.](images/password-reset/do-hien-tien-do-cac-buoc-ro.png)
- ✓ Mỗi CTA dễ bấm. ![Nên: Mỗi CTA dễ bấm.](images/password-reset/do-moi-cta-de-bam.png)
- ✓ Phản hồi thành công rõ ràng. ![Nên: Phản hồi thành công rõ ràng.](images/password-reset/do-phan-hoi-thanh-cong-ro-rang.png)
- ✗ Phá vỡ sự nhất quán với màn hình đăng nhập. ![Không nên: Phá vỡ sự nhất quán với màn hình đăng nhập.](images/password-reset/dont-pha-vo-su-nhat-quan-voi.png)
- ✗ Giấu thông tin thời hạn trong chữ nhỏ. ![Không nên: Giấu thông tin thời hạn trong chữ nhỏ.](images/password-reset/dont-giau-thong-tin-thoi-han-trong.png)

### Mobile & touch

- ✓ Bàn phím email trên mobile. ![Nên: Bàn phím email trên mobile.](images/password-reset/do-ban-phim-email-tren-mobile.png)
- ✓ Link đặt lại mở tốt trên mobile. ![Nên: Link đặt lại mở tốt trên mobile.](images/password-reset/do-link-dat-lai-mo-tot-tren.png)
- ✓ CTA trong email dễ bấm. ![Nên: CTA trong email dễ bấm.](images/password-reset/do-cta-trong-email-de-bam.png)
- ✗ Làm hỏng deep link bảo mật. ![Không nên: Làm hỏng deep link bảo mật.](images/password-reset/dont-lam-hong-deep-link-bao-mat.png)
- ✗ Bắt cài app mới được đặt lại mật khẩu. ![Không nên: Bắt cài app mới được đặt lại mật khẩu.](images/password-reset/dont-bat-cai-app-moi-duoc-dat.png)

### Layout & positioning

- ✓ Căn giữa các bước với độ rộng tập trung. ![Nên: Căn giữa các bước với độ rộng tập trung.](images/password-reset/do-can-giua-cac-buoc-voi-do.png)
- ✓ Luôn hiện Back to sign in. ![Nên: Luôn hiện Back to sign in.](images/password-reset/do-luon-hien-back-to-sign-in.png)
- ✓ Hiện quy tắc mật khẩu cạnh trường nhập. ![Nên: Hiện quy tắc mật khẩu cạnh trường nhập.](images/password-reset/do-hien-quy-tac-mat-khau-canh.png)
- ✗ Tách các trường mật khẩu sang nhiều trang. ![Không nên: Tách các trường mật khẩu sang nhiều trang.](images/password-reset/dont-tach-cac-truong-mat-khau-sang.png)
- ✗ Giấu quy tắc mật khẩu cho đến khi có lỗi. ![Không nên: Giấu quy tắc mật khẩu cho đến khi có lỗi.](images/password-reset/dont-giau-quy-tac-mat-khau-cho.png)

## Pattern liên quan

- [Sign in](oxu-auth-sign-in.md)
- [Email verification](oxu-auth-email-verification.md)
- [Account settings](oxu-auth-account-settings.md)
