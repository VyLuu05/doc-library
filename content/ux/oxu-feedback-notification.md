---
title: Notification
category: User Feedback
description: Notification đưa phản hồi hệ thống đúng lúc mà không làm gián đoạn công việc của người dùng.
updatedAt: 2026-12-24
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

- ✓ Chọn loại theo mức độ nghiêm trọng: success, info, warning, error. ![Nên: Chọn loại theo mức độ nghiêm trọng: success, info, warning, error.](images/notification/do-chon-loai-theo-muc-do-nghiem.png)
- ✓ Thông báo ngắn, nói rõ chuyện gì đã xảy ra. ![Nên: Thông báo ngắn, nói rõ chuyện gì đã xảy ra.](images/notification/do-thong-bao-ngan-noi-ro-chuyen.png)
- ✓ Có Undo hoặc Retry khi có thể. ![Nên: Có Undo hoặc Retry khi có thể.](images/notification/do-co-undo-hoac-retry-khi-co.png)
- ✗ Dùng một thông báo chung chung cho mọi sự kiện. ![Không nên: Dùng một thông báo chung chung cho mọi sự kiện.](images/notification/dont-dung-mot-thong-bao-chung-chung.png)
- ✗ Dùng mã lỗi kỹ thuật mà không giải thích. ![Không nên: Dùng mã lỗi kỹ thuật mà không giải thích.](images/notification/dont-dung-ma-loi-ky-thuat-ma.png)
- ✗ Tự đóng thông báo lỗi. ![Không nên: Tự đóng thông báo lỗi.](images/notification/dont-tu-dong-thong-bao-loi.png)

### Accessibility

- ✓ Dùng `role="status"` cho toast và `role="alert"` cho lỗi. ![Nên: Dùng role="status" cho toast và role="alert" cho lỗi.](images/notification/do-dung-role-status-cho-toast-va.png)
- ✓ Cho người dùng đủ thời gian đọc (ít nhất 5 giây). ![Nên: Cho người dùng đủ thời gian đọc (ít nhất 5 giây).](images/notification/do-cho-nguoi-dung-du-thoi-gian.png)
- ✓ Hành động trong toast dùng được bằng bàn phím. ![Nên: Hành động trong toast dùng được bằng bàn phím.](images/notification/do-hanh-dong-trong-toast-dung-duoc.png)
- ✗ Chuyển focus tới toast không quan trọng. ![Không nên: Chuyển focus tới toast không quan trọng.](images/notification/dont-chuyen-focus-toi-toast-khong-quan.png)
- ✗ Chỉ dùng màu để thể hiện mức độ nghiêm trọng. ![Không nên: Chỉ dùng màu để thể hiện mức độ nghiêm trọng.](images/notification/dont-chi-dung-mau-de-the-hien.png)

### Visual design

- ✓ Mỗi loại có icon và màu tương ứng. ![Nên: Mỗi loại có icon và màu tương ứng.](images/notification/do-moi-loai-co-icon-va-mau.png)
- ✓ Mỗi lúc chỉ hiện một toast, hoặc xếp chồng tối đa ba. ![Nên: Mỗi lúc chỉ hiện một toast, hoặc xếp chồng tối đa ba.](images/notification/do-moi-luc-chi-hien-mot-toast.png)
- ✗ Chồng banner, toast và dialog tranh giành nhau. ![Không nên: Chồng banner, toast và dialog tranh giành nhau.](images/notification/dont-chong-banner-toast-va-dialog-tranh.png)
- ✗ Animation gây mất tập trung. ![Không nên: Animation gây mất tập trung.](images/notification/dont-animation-gay-mat-tap-trung.png)

### Layout & positioning

- ✓ Toast ở một góc cố định (desktop: dưới hoặc trên bên phải; mobile: phía dưới). ![Nên: Toast ở một góc cố định (desktop: dưới hoặc trên bên phải; mobile: phía dưới).](images/notification/do-toast-o-mot-goc-co-dinh.png)
- ✓ Thông báo inline đặt gần phần giao diện liên quan. ![Nên: Thông báo inline đặt gần phần giao diện liên quan.](images/notification/do-thong-bao-inline-dat-gan-phan.png)
- ✗ Che hành động chính hoặc điều hướng. ![Không nên: Che hành động chính hoặc điều hướng.](images/notification/dont-che-hanh-dong-chinh-hoac-dieu.png)
- ✗ Làm layout trang xê dịch khi toast xuất hiện. ![Không nên: Làm layout trang xê dịch khi toast xuất hiện.](images/notification/dont-lam-layout-trang-xe-dich-khi.png)

## Pattern liên quan

- [Notification center](oxu-feedback-notification-center.md)
- [Popup (modal dialog)](oxu-content-popup.md)
- [UX Patterns](oxu-ux-patterns.md)
