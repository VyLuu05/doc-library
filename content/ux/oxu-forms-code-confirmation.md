---
title: Code confirmation
category: Forms
description: Code confirmation xác minh người dùng bằng mã OTP ngắn gửi qua SMS, email hoặc authenticator app.
updatedAt: 2026-12-24
tags: [OXU, Forms, User flow]
status: published
order: 30
series: Forms
aliases: [oxu-flows-2-forms]
---

## Tổng quan

Code confirmation xác minh người dùng bằng **mã OTP ngắn** gửi qua SMS, email hoặc authenticator app. Các ô nhập tách riêng cho từng ký tự giúp người dùng nhập đúng và xác minh nhanh hơn.

## Khi nào dùng

### Nên dùng khi

- ✓ **2FA:** mã SMS hoặc TOTP dùng cùng với mật khẩu.
- ✓ **Xác minh email:** xác nhận quyền sở hữu tài khoản sau khi đăng ký.
- ✓ **Đặt lại mật khẩu:** mã ngắn gửi qua SMS hoặc email để cho phép đặt lại.
- ✓ **Xác nhận giao dịch:** PIN hoặc mã trước các hành động tài chính nhạy cảm.
- ✓ **Mã truy cập:** mã mời hoặc mã quà tặng ngắn để mở khoá nội dung.

### Không nên dùng khi

- ✗ **Mật khẩu dài hoặc passphrase:** dùng trường mật khẩu thường. Ô tách ký tự chỉ dành cho mã ngắn, có cấu trúc.
- ✗ **Nhập chữ tự do:** dùng text field.
- ✗ **Mã không rõ độ dài hoặc độ dài thay đổi:** dùng một input một dòng thường.
- ✗ **Mã dài hơn 8 số:** tải nhận thức tăng mạnh. Cân nhắc text field có che ký tự.

## Best practices

### Content & usability

- ✓ Autofill SMS bằng `autocomplete="one-time-code"`. ![Nên: Autofill SMS bằng autocomplete="one-time-code".](images/code-confirmation/do-autofill-sms-bang-autocomplete-one-time.png)
- ✓ Tự nhảy sang ô tiếp theo sau mỗi số. ![Nên: Tự nhảy sang ô tiếp theo sau mỗi số.](images/code-confirmation/do-tu-nhay-sang-o-tiep-theo.png)
- ✓ Cho dán cả mã. ![Nên: Cho dán cả mã.](images/code-confirmation/do-cho-dan-ca-ma.png)
- ✓ Backspace để lùi lại. ![Nên: Backspace để lùi lại.](images/code-confirmation/do-backspace-de-lui-lai.png)
- ✓ Ô dễ chạm: tối thiểu 44×44px, khuyến nghị 48×48px. ![Nên: Ô dễ chạm: tối thiểu 44×44px, khuyến nghị 48×48px.](images/code-confirmation/do-o-de-cham-toi-thieu-44.png)
- ✓ Hiện Resend sau 30–60 giây. ![Nên: Hiện Resend sau 30–60 giây.](images/code-confirmation/do-hien-resend-sau-30-60-giay.png)
- ✓ Nói rõ mã dài bao nhiêu ký tự. ![Nên: Nói rõ mã dài bao nhiêu ký tự.](images/code-confirmation/do-noi-ro-ma-dai-bao-nhieu.png)
- ✗ Chặn dán hoặc autofill. ![Không nên: Chặn dán hoặc autofill.](images/code-confirmation/dont-chan-dan-hoac-autofill.png)
- ✗ Tự submit trước khi người dùng kịp xem lại. ![Không nên: Tự submit trước khi người dùng kịp xem lại.](images/code-confirmation/dont-tu-submit-truoc-khi-nguoi-dung.png)
- ✗ Dùng `type="number"` cho ô nhập mã. ![Không nên: Dùng type="number" cho ô nhập mã.](images/code-confirmation/dont-dung-type-number-cho-o-nhap.png)
- ✗ Xoá hết các số khi có lỗi. ![Không nên: Xoá hết các số khi có lỗi.](images/code-confirmation/dont-xoa-het-cac-so-khi-co.png)
- ✗ Bắt chờ quá lâu mới cho gửi lại. ![Không nên: Bắt chờ quá lâu mới cho gửi lại.](images/code-confirmation/dont-bat-cho-qua-lau-moi-cho.png)

### Accessibility

- ✓ Gom các ô bằng `fieldset` và `legend`. ![Nên: Gom các ô bằng fieldset và legend.](images/code-confirmation/do-gom-cac-o-bang-fieldset-va.png)
- ✓ Gắn `aria-label` cho từng ô. ![Nên: Gắn aria-label cho từng ô.](images/code-confirmation/do-gan-aria-label-cho-tung-o.png)
- ✓ Thông báo lỗi bằng `aria-live`. ![Nên: Thông báo lỗi bằng aria-live.](images/code-confirmation/do-thong-bao-loi-bang-aria-live.png)
- ✓ Báo tiến độ trong live region. ![Nên: Báo tiến độ trong live region.](images/code-confirmation/do-bao-tien-do-trong-live-region.png)
- ✓ Hỗ trợ autofill OTP. ![Nên: Hỗ trợ autofill OTP.](images/code-confirmation/do-ho-tro-autofill-otp.png)
- ✓ Focus bàn phím di chuyển dễ đoán. ![Nên: Focus bàn phím di chuyển dễ đoán.](images/code-confirmation/do-focus-ban-phim-di-chuyen-de.png)
- ✗ Ẩn ô nhập bằng `aria-hidden`. ![Không nên: Ẩn ô nhập bằng aria-hidden.](images/code-confirmation/dont-an-o-nhap-bang-aria-hidden.png)
- ✗ Chỉ dùng focus để thể hiện tiến độ. ![Không nên: Chỉ dùng focus để thể hiện tiến độ.](images/code-confirmation/dont-chi-dung-focus-de-the-hien.png)
- ✗ Chặn di chuyển bằng Tab. ![Không nên: Chặn di chuyển bằng Tab.](images/code-confirmation/dont-chan-di-chuyen-bang-tab.png)
- ✗ Giữ chặt focus. ![Không nên: Giữ chặt focus.](images/code-confirmation/dont-giu-chat-focus.png)

### Visual design

- ✓ Viền ô rõ ràng. ![Nên: Viền ô rõ ràng.](images/code-confirmation/do-vien-o-ro-rang.png)
- ✓ Trạng thái focus đậm. ![Nên: Trạng thái focus đậm.](images/code-confirmation/do-trang-thai-focus-dam.png)
- ✓ Đánh dấu ô đã điền. ![Nên: Đánh dấu ô đã điền.](images/code-confirmation/do-danh-dau-o-da-dien.png)
- ✓ Các ô đều nhau và thẳng hàng. ![Nên: Các ô đều nhau và thẳng hàng.](images/code-confirmation/do-cac-o-deu-nhau-va-thang.png)
- ✓ Thêm dấu ngăn nhóm cho mã dài. ![Nên: Thêm dấu ngăn nhóm cho mã dài.](images/code-confirmation/do-them-dau-ngan-nhom-cho-ma.png)
- ✗ Thu nhỏ vùng chạm. ![Không nên: Thu nhỏ vùng chạm.](images/code-confirmation/dont-thu-nho-vung-cham.png)
- ✗ Chỉ dựa vào màu. ![Không nên: Chỉ dựa vào màu.](images/code-confirmation/dont-chi-dua-vao-mau.png)
- ✗ Để các ô cách nhau quá xa. ![Không nên: Để các ô cách nhau quá xa.](images/code-confirmation/dont-de-cac-o-cach-nhau-qua.png)

### Layout & positioning

- ✓ Trên mobile, nhóm ô căn giữa, dễ bấm bằng ngón cái. ![Nên: Trên mobile, nhóm ô căn giữa, dễ bấm bằng ngón cái.](images/code-confirmation/do-tren-mobile-nhom-o-can-giua.png)
- ✓ Helper text (thông tin nơi nhận mã) đặt dưới các ô. ![Nên: Helper text (thông tin nơi nhận mã) đặt dưới các ô.](images/code-confirmation/do-helper-text-thong-tin-noi-nhan.png)
- ✓ Lỗi hiện ngay dưới nhóm ô. ![Nên: Lỗi hiện ngay dưới nhóm ô.](images/code-confirmation/do-loi-hien-ngay-duoi-nhom-o.png)
- ✓ Resend đặt gần helper text hoặc lỗi. ![Nên: Resend đặt gần helper text hoặc lỗi.](images/code-confirmation/do-resend-dat-gan-helper-text-hoac.png)
- ✗ Kéo giãn nhóm ô trên layout rộng. ![Không nên: Kéo giãn nhóm ô trên layout rộng.](images/code-confirmation/dont-keo-gian-nhom-o-tren-layout.png)
- ✗ Đặt nhãn xa các ô nhập. ![Không nên: Đặt nhãn xa các ô nhập.](images/code-confirmation/dont-dat-nhan-xa-cac-o-nhap.png)

## Pattern liên quan

- [oxu-auth-2fa](oxu-auth-2fa.md)
- [oxu-auth-email-verification](oxu-auth-email-verification.md)
- [Tag input](oxu-forms-tag-input.md)
