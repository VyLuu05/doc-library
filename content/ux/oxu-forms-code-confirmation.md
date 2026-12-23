---
title: Code confirmation
category: Forms
description: Code confirmation xác minh người dùng bằng mã OTP ngắn gửi qua SMS, email hoặc authenticator app.
updatedAt: 2026-12-23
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

- ✓ Autofill SMS bằng `autocomplete="one-time-code"`.
- ✓ Tự nhảy sang ô tiếp theo sau mỗi số.
- ✓ Cho dán cả mã.
- ✓ Backspace để lùi lại.
- ✓ Ô dễ chạm: tối thiểu 44×44px, khuyến nghị 48×48px.
- ✓ Hiện Resend sau 30–60 giây.
- ✓ Nói rõ mã dài bao nhiêu ký tự.
- ✗ Chặn dán hoặc autofill.
- ✗ Tự submit trước khi người dùng kịp xem lại.
- ✗ Dùng `type="number"` cho ô nhập mã.
- ✗ Xoá hết các số khi có lỗi.
- ✗ Bắt chờ quá lâu mới cho gửi lại.

### Accessibility

- ✓ Gom các ô bằng `fieldset` và `legend`.
- ✓ Gắn `aria-label` cho từng ô.
- ✓ Thông báo lỗi bằng `aria-live`.
- ✓ Báo tiến độ trong live region.
- ✓ Hỗ trợ autofill OTP.
- ✓ Focus bàn phím di chuyển dễ đoán.
- ✗ Ẩn ô nhập bằng `aria-hidden`.
- ✗ Chỉ dùng focus để thể hiện tiến độ.
- ✗ Chặn di chuyển bằng Tab.
- ✗ Giữ chặt focus.

### Visual design

- ✓ Viền ô rõ ràng.
- ✓ Trạng thái focus đậm.
- ✓ Đánh dấu ô đã điền.
- ✓ Các ô đều nhau và thẳng hàng.
- ✓ Thêm dấu ngăn nhóm cho mã dài.
- ✗ Thu nhỏ vùng chạm.
- ✗ Chỉ dựa vào màu.
- ✗ Để các ô cách nhau quá xa.

### Layout & positioning

- ✓ Trên mobile, nhóm ô căn giữa, dễ bấm bằng ngón cái.
- ✓ Helper text (thông tin nơi nhận mã) đặt dưới các ô.
- ✓ Lỗi hiện ngay dưới nhóm ô.
- ✓ Resend đặt gần helper text hoặc lỗi.
- ✗ Kéo giãn nhóm ô trên layout rộng.
- ✗ Đặt nhãn xa các ô nhập.

## Pattern liên quan

- [oxu-auth-2fa](oxu-auth-2fa.md)
- [oxu-auth-email-verification](oxu-auth-email-verification.md)
- [Tag input](oxu-forms-tag-input.md)
