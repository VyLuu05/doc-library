---
title: Contact button
category: Actions
description: Contact button là nút nổi (FAB) ở góc dưới phải, mở menu các lựa chọn liên hệ theo ngữ cảnh.
updatedAt: 2026-12-24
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

- ✓ Chỉ dùng một FAB mỗi trang. ![Nên: Chỉ dùng một FAB mỗi trang.](images/contact-button/do-chi-dung-mot-fab-moi-trang.png)
- ✗ Đặt nhiều hơn một floating action button trên cùng một màn hình. ![Không nên: Đặt nhiều hơn một floating action button trên cùng một màn hình.](images/contact-button/dont-dat-nhieu-hon-mot-floating-action.png)
- ✗ Dùng contact button khi footer đã có phần liên hệ. ![Không nên: Dùng contact button khi footer đã có phần liên hệ.](images/contact-button/dont-dung-contact-button-khi-footer-da.png)

### Kích thước

- ✓ Dùng độ rộng định sẵn cho menu liên hệ. ![Nên: Dùng độ rộng định sẵn cho menu liên hệ.](images/contact-button/do-dung-do-rong-dinh-san-cho.png)
- ✓ Trên mobile, mở menu toàn chiều rộng và toàn chiều cao, phủ lên CTA. ![Nên: Trên mobile, mở menu toàn chiều rộng và toàn chiều cao, phủ lên CTA.](images/contact-button/do-tren-mobile-mo-menu-toan-chieu.png)
- ✓ Đặt chiều cao menu theo số lựa chọn liên hệ. ![Nên: Đặt chiều cao menu theo số lựa chọn liên hệ.](images/contact-button/do-dat-chieu-cao-menu-theo-so.png)
- ✗ Đổi độ rộng của button hoặc menu; chúng đã được tối ưu cho từng viewport. Chỉ chiều cao button co giãn theo nội dung. ![Không nên: Đổi độ rộng của button hoặc menu; chúng đã được tối ưu cho từng viewport. Chỉ chiều cao button co giãn theo nội dung.](images/contact-button/dont-doi-do-rong-cua-button-hoac.png)

### Accessibility

- ✓ FAB cần tên truy cập được, như “Contact us”. ![Nên: FAB cần tên truy cập được, như “Contact us”.](images/contact-button/do-fab-can-ten-truy-cap-duoc.png)
- ✓ Chuyển focus vào menu khi menu mở và trả focus về button khi đóng; đóng bằng Esc. ![Nên: Chuyển focus vào menu khi menu mở và trả focus về button khi đóng; đóng bằng Esc.](images/contact-button/do-chuyen-focus-vao-menu-khi-menu.png)
- ✓ Dùng được hoàn toàn bằng bàn phím (Tab để tới, Enter hoặc Space để kích hoạt) với focus ring nhìn thấy được. ![Nên: Dùng được hoàn toàn bằng bàn phím (Tab để tới, Enter hoặc Space để kích hoạt) với focus ring nhìn thấy được.](images/contact-button/do-dung-duoc-hoan-toan-bang-ban.png)

## Pattern liên quan

- [Button](oxu-comp-button.md)
- [Popover](oxu-content-popover.md)
- [Bottom sheet](oxu-content-bottom-sheet.md)
