---
title: Contact button
category: Actions
description: Contact button là nút nổi (FAB) ở góc dưới phải, mở menu các lựa chọn liên hệ theo ngữ cảnh.
updatedAt: 2026-12-23
tags: [OXU, UI Components, Actions]
status: published
order: 101
series: Actions
---

## Tổng quan

Contact button hiện các lựa chọn liên hệ mà người dùng có trong ngữ cảnh hiện tại. Đây là **floating action button (FAB)** cố định ở góc dưới bên phải, mở một menu không chặn (non-modal) với các lựa chọn liên hệ theo ngữ cảnh.

## Biến thể

Component này chỉ có một biến thể mặc định.

## Trạng thái

| Trạng thái | Mô tả |
| --- | --- |
| Default (đóng) | FAB hiện ở góc dưới bên phải. |
| Hover / Focused | Style hover và focus ring nhìn thấy được. |
| Open | Menu liên hệ đang mở. Trên mobile, menu mở toàn màn hình. |

## Cách dùng

- Giữ nội dung trang vẫn dùng được khi menu đang mở, vì các lựa chọn liên hệ không phải việc quan trọng.
- Khoảng cách từ mép dưới viewport: Desktop 40 px, Tablet 24 px, Mobile 16 px.
- Trên mobile, menu mở toàn màn hình. Trên desktop và tablet, đặt menu cách contact button 20 px phía trên và cách mép phải 24 px.

## Best practices

### Số lượng

- ✓ Chỉ dùng một FAB mỗi trang.
- ✗ Đặt nhiều hơn một floating action button trên cùng một màn hình.
- ✗ Dùng contact button khi footer đã có phần liên hệ.

### Kích thước

- ✓ Dùng độ rộng định sẵn cho menu liên hệ.
- ✓ Trên mobile, mở menu toàn chiều rộng và toàn chiều cao, phủ lên CTA.
- ✓ Đặt chiều cao menu theo số lựa chọn liên hệ.
- ✗ Đổi độ rộng của button hoặc menu; chúng đã được tối ưu cho từng viewport. Chỉ chiều cao button co giãn theo nội dung.

### Accessibility

- ✓ FAB cần tên truy cập được, như “Contact us”.
- ✓ Chuyển focus vào menu khi menu mở và trả focus về button khi đóng; đóng bằng Esc.
- ✓ Dùng được hoàn toàn bằng bàn phím (Tab để tới, Enter hoặc Space để kích hoạt) với focus ring nhìn thấy được.

## Pattern liên quan

- [Button](oxu-comp-button.md)
- [Popover](oxu-content-popover.md)
- [Bottom sheet](oxu-content-bottom-sheet.md)
