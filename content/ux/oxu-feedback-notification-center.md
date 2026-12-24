---
title: Notification center
category: User Feedback
description: Notification center gom các thông báo lại để người dùng xem sau.
updatedAt: 2026-12-24
tags: [OXU, User Feedback, User flow]
status: published
order: 84
series: User Feedback
---

## Tổng quan

Notification center **gom các thông báo lại** để người dùng xem sau. Dùng cho mention, phê duyệt, cập nhật hệ thống và hoạt động.

## Khi nào dùng

### Nên dùng khi

- ✓ Sản phẩm có nhiều sự kiện người dùng cần xem lại sau.
- ✓ Phê duyệt, mention và giao việc.

### Không nên dùng khi

- ✗ Xác nhận một lần: dùng toast.
- ✗ Cảnh báo quan trọng cần xử lý ngay: dùng banner hoặc dialog.

## Luồng các bước

| Bước | Điều gì xảy ra |
| --- | --- |
| 1. Sự kiện mới | Hiện badge chưa đọc trên icon chuông. |
| 2. Mở | Người dùng mở panel. Thông báo được nhóm theo Today / Earlier. |
| 3. Thao tác | Mở một mục để tới trang liên quan, hoặc thao tác ngay tại chỗ (Approve). |
| 4. Quản lý | Đánh dấu đã đọc / chưa đọc, hoặc Mark all as read. |
| 5. Settings | Mở Notification settings để chọn kênh nhận. |

## Edge case

| Edge case | Cách xử lý |
| --- | --- |
| Không có thông báo | Hiện một empty state thân thiện. |
| Quá nhiều thông báo | Gom các mục giống nhau và có bộ lọc. |
| Mục liên quan đã bị xoá | Cho biết mục đó không còn tồn tại. |

## Best practices

### Content

- ✓ Mỗi mục cho biết ai, làm gì, khi nào. ![Nên: Mỗi mục cho biết ai, làm gì, khi nào.](images/notification-center/do-moi-muc-cho-biet-ai-lam.png)
- ✓ Dùng thời gian tương đối. ![Nên: Dùng thời gian tương đối.](images/notification-center/do-dung-thoi-gian-tuong-doi.png)
- ✗ Gửi thông báo cho mọi sự kiện nhỏ. ![Không nên: Gửi thông báo cho mọi sự kiện nhỏ.](images/notification-center/dont-gui-thong-bao-cho-moi-su.png)

### Accessibility

- ✓ Đưa số chưa đọc vào tên truy cập của nút chuông. ![Nên: Đưa số chưa đọc vào tên truy cập của nút chuông.](images/notification-center/do-dua-so-chua-doc-vao-ten.png)
- ✓ Thông báo mới được đọc một cách nhẹ nhàng (polite). ![Nên: Thông báo mới được đọc một cách nhẹ nhàng (polite).](images/notification-center/do-thong-bao-moi-duoc-doc-mot.png)
- ✗ Chỉ dựa vào màu của badge. ![Không nên: Chỉ dựa vào màu của badge.](images/notification-center/dont-chi-dua-vao-mau-cua-badge.png)

### Layout & positioning

- ✓ Desktop mở panel dạng dropdown, mobile mở toàn màn hình. ![Nên: Desktop mở panel dạng dropdown, mobile mở toàn màn hình.](images/notification-center/do-desktop-mo-panel-dang-dropdown-mobile.png)
- ✓ Có link tới trang thông báo đầy đủ. ![Nên: Có link tới trang thông báo đầy đủ.](images/notification-center/do-co-link-toi-trang-thong-bao.png)
- ✗ Để panel che các hành động chính. ![Không nên: Để panel che các hành động chính.](images/notification-center/dont-de-panel-che-cac-hanh-dong.png)

## Pattern liên quan

- [Notification](oxu-feedback-notification.md)
- [Timeline](oxu-data-timeline.md)
- [Empty state](oxu-feedback-empty-state.md)
