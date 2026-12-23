---
title: Notification
category: User Feedback
description: Notification đưa phản hồi hệ thống đúng lúc mà không làm gián đoạn công việc của người dùng.
updatedAt: 2026-12-23
tags: [OXU, User Feedback, User flow]
status: published
order: 82
series: User Feedback
---

## Tổng quan

Notification đưa **phản hồi hệ thống đúng lúc** mà không làm gián đoạn công việc của người dùng. Dùng cho thông báo thành công, lỗi hoặc khôi phục, giúp người dùng tiếp tục làm việc.

## Khi nào dùng

### Nên dùng khi

- ✓ Toast thành công và lỗi.
- ✓ Cảnh báo và banner hệ thống.
- ✓ Gợi ý Undo và Retry sau một hành động.

### Không nên dùng khi

- ✗ Quyết định quan trọng cần xác nhận: dùng Popup.
- ✗ Trạng thái cố định của trang: dùng Banner.
- ✗ Sự kiện rất nhỏ, không cần phản hồi.

## Best practices

### Content

- ✓ Chọn loại theo mức độ nghiêm trọng: success, info, warning, error.
- ✓ Thông báo ngắn, nói rõ chuyện gì đã xảy ra.
- ✓ Có Undo hoặc Retry khi có thể.
- ✗ Dùng một thông báo chung chung cho mọi sự kiện.
- ✗ Dùng mã lỗi kỹ thuật mà không giải thích.
- ✗ Tự đóng thông báo lỗi.

### Accessibility

- ✓ Dùng `role="status"` cho toast và `role="alert"` cho lỗi.
- ✓ Cho người dùng đủ thời gian đọc (ít nhất 5 giây).
- ✓ Hành động trong toast dùng được bằng bàn phím.
- ✗ Chuyển focus tới toast không quan trọng.
- ✗ Chỉ dùng màu để thể hiện mức độ nghiêm trọng.

### Visual design

- ✓ Mỗi loại có icon và màu tương ứng.
- ✓ Mỗi lúc chỉ hiện một toast, hoặc xếp chồng tối đa ba.
- ✗ Chồng banner, toast và dialog tranh giành nhau.
- ✗ Animation gây mất tập trung.

### Layout & positioning

- ✓ Toast ở một góc cố định (desktop: dưới hoặc trên bên phải; mobile: phía dưới).
- ✓ Thông báo inline đặt gần phần giao diện liên quan.
- ✗ Che hành động chính hoặc điều hướng.
- ✗ Làm layout trang xê dịch khi toast xuất hiện.

## Pattern liên quan

- [Notification center](oxu-feedback-notification-center.md)
- [Popup (modal dialog)](oxu-content-popup.md)
- [UX Patterns](oxu-ux-patterns.md)
