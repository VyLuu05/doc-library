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

- ✓ Giải thích các phương thức 2FA bằng ngôn ngữ kinh doanh rõ ràng. ![Nên: Giải thích các phương thức 2FA bằng ngôn ngữ kinh doanh rõ ràng.](images/2fa/do-giai-thich-cac-phuong-thuc-2fa.png)
- ✓ Có cách cài thủ công khi không quét được QR. ![Nên: Có cách cài thủ công khi không quét được QR.](images/2fa/do-co-cach-cai-thu-cong-khi.png)
- ✓ Mã và lựa chọn backup dễ tìm, dễ sao chép, dễ lưu. ![Nên: Mã và lựa chọn backup dễ tìm, dễ sao chép, dễ lưu.](images/2fa/do-ma-va-lua-chon-backup-de.png)
- ✗ Dùng biệt ngữ bảo mật (hãy dùng ngôn ngữ đơn giản, đáng tin). ![Không nên: Dùng biệt ngữ bảo mật (hãy dùng ngôn ngữ đơn giản, đáng tin).](images/2fa/dont-dung-biet-ngu-bao-mat-hay.png)
- ✗ Để backup code khó tìm trong settings. ![Không nên: Để backup code khó tìm trong settings.](images/2fa/dont-de-backup-code-kho-tim-trong.png)
- ✗ Gộp mã xác minh và backup code vào một trường. ![Không nên: Gộp mã xác minh và backup code vào một trường.](images/2fa/dont-gop-ma-xac-minh-va-backup.png)

### Accessibility

- ✓ Input dạng số và autofill mã một lần. ![Nên: Input dạng số và autofill mã một lần.](images/2fa/do-input-dang-so-va-autofill-ma.png)
- ✓ Có alt text cho QR và cách nhập thủ công. ![Nên: Có alt text cho QR và cách nhập thủ công.](images/2fa/do-co-alt-text-cho-qr-va.png)
- ✓ Thông báo lỗi rõ cho công nghệ hỗ trợ. ![Nên: Thông báo lỗi rõ cho công nghệ hỗ trợ.](images/2fa/do-thong-bao-loi-ro-cho-cong.png)
- ✗ Chỉ có cách cài bằng QR. ![Không nên: Chỉ có cách cài bằng QR.](images/2fa/dont-chi-co-cach-cai-bang-qr.png)
- ✗ Tạo áp lực thời gian không cần thiết. ![Không nên: Tạo áp lực thời gian không cần thiết.](images/2fa/dont-tao-ap-luc-thoi-gian-khong.png)
- ✗ Chỉ dựa vào màu để phản hồi. ![Không nên: Chỉ dựa vào màu để phản hồi.](images/2fa/dont-chi-dua-vao-mau-de-phan.png)

### Visual design

- ✓ QR code nổi bật và quét được. ![Nên: QR code nổi bật và quét được.](images/2fa/do-qr-code-noi-bat-va-quet.png)
- ✓ Ô nhập mã dùng font monospace, cỡ lớn. ![Nên: Ô nhập mã dùng font monospace, cỡ lớn.](images/2fa/do-o-nhap-ma-dung-font-monospace.png)
- ✓ Phân biệt rõ bước cài đặt và bước xác minh. ![Nên: Phân biệt rõ bước cài đặt và bước xác minh.](images/2fa/do-phan-biet-ro-buoc-cai-dat.png)
- ✗ Thu nhỏ QR dưới kích thước quét được. ![Không nên: Thu nhỏ QR dưới kích thước quét được.](images/2fa/dont-thu-nho-qr-duoi-kich-thuoc.png)
- ✗ Thêm nội dung không liên quan vào màn hình xác minh. ![Không nên: Thêm nội dung không liên quan vào màn hình xác minh.](images/2fa/dont-them-noi-dung-khong-lien-quan.png)
- ✗ Hiện backup code dạng ảnh không sao chép được. ![Không nên: Hiện backup code dạng ảnh không sao chép được.](images/2fa/dont-hien-backup-code-dang-anh-khong.png)

### Mobile & touch

- ✓ Tự focus vào trường nhập mã. ![Nên: Tự focus vào trường nhập mã.](images/2fa/do-tu-focus-vao-truong-nhap-ma.png)
- ✓ Bật autofill SMS bằng `autocomplete="one-time-code"`. ![Nên: Bật autofill SMS bằng autocomplete=“one-time-code”.](images/2fa/do-bat-autofill-sms-bang-autocomplete-one.png)
- ✓ QR quét được trên mobile. ![Nên: QR quét được trên mobile.](images/2fa/do-qr-quet-duoc-tren-mobile.png)
- ✓ Ô nhập mã căn giữa, dễ chạm. ![Nên: Ô nhập mã căn giữa, dễ chạm.](images/2fa/do-o-nhap-ma-can-giua-de.png)
- ✗ Bắt cài TOTP thủ công khi có thể quét QR. ![Không nên: Bắt cài TOTP thủ công khi có thể quét QR.](images/2fa/dont-bat-cai-totp-thu-cong-khi.png)
- ✗ Ô nhập 6 số chật chội. ![Không nên: Ô nhập 6 số chật chội.](images/2fa/dont-o-nhap-6-so-chat-choi.png)

### Layout & positioning

- ✓ Form rộng khoảng 24rem, tập trung. ![Nên: Form rộng khoảng 24rem, tập trung.](images/2fa/do-form-rong-khoang-24rem-tap-trung.png)
- ✓ Đặt lối vào backup code ngay dưới phần xác minh. ![Nên: Đặt lối vào backup code ngay dưới phần xác minh.](images/2fa/do-dat-loi-vao-backup-code-ngay.png)
- ✓ Dẫn cài đặt theo một luồng tuyến tính rõ ràng. ![Nên: Dẫn cài đặt theo một luồng tuyến tính rõ ràng.](images/2fa/do-dan-cai-dat-theo-mot-luong.png)
- ✗ Tách bước quét QR và bước xác minh sang hai trang. ![Không nên: Tách bước quét QR và bước xác minh sang hai trang.](images/2fa/dont-tach-buoc-quet-qr-va-buoc.png)
- ✗ Giấu backup code sau nhiều lần bấm. ![Không nên: Giấu backup code sau nhiều lần bấm.](images/2fa/dont-giau-backup-code-sau-nhieu-lan.png)

## Pattern liên quan

- [Sign in](oxu-auth-sign-in.md)
- [Account settings](oxu-auth-account-settings.md)
- [Password reset](oxu-auth-password-reset.md)
