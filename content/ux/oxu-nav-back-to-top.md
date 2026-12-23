---
title: Back to top
category: Navigation
description: Back to top giúp người dùng quay lại đầu trang nhanh sau khi đọc nội dung dài hoặc liên tục.
updatedAt: 2026-12-23
tags: [OXU, Navigation, User flow]
status: published
order: 40
series: Navigation
aliases: [oxu-flows-3-navigation]
---

## Tổng quan

Back to top giúp người dùng **quay lại đầu trang nhanh** sau khi đọc nội dung dài hoặc liên tục. Đặt nút nổi ở **góc dưới bên phải**, cố định một vị trí, để điều hướng dễ hơn và giảm ma sát.

## Khi nào dùng

Dùng Back to top để giảm công cuộn trên trang dài và giúp người dùng không bị lạc.

### Nên dùng khi

- ✓ Trang nhiều nội dung, cuộn sâu.
- ✓ Cần quay nhanh về header hoặc menu điều hướng.
- ✓ Trang tài liệu, blog hoặc trang danh mục.

### Không nên dùng khi

- ✗ Trang ngắn, ít cuộn.
- ✗ Đã có sticky navigation để quay lại.
- ✗ Độ dài trang không gây khó khăn khi cuộn.

## Best practices

### Content

- ✓ Dùng mũi tên lên rõ ràng.
- ✓ Chỉ hiện nút sau khi đã cuộn một đoạn đáng kể. Ẩn nút khi ở gần đầu trang.
- ✓ Thêm nhãn truy cập được, như `aria-label="Back to top"`, khi không có chữ.
- ✗ Luôn hiện nút trên trang ngắn.
- ✗ Dùng icon hoặc nhãn mơ hồ.
- ✗ Để nút nổi đè lên control khác.
- ✗ Chỉ dựa vào màu để thể hiện trạng thái.

### Accessibility

- ✓ Hỗ trợ bàn phím với Enter và Space.
- ✓ Độ tương phản màu cao.
- ✓ Có `aria-label` rõ ràng hoặc chữ hiển thị.
- ✓ Giữ focus hợp lý sau khi cuộn.
- ✗ Dùng animation phức tạp hoặc tương tác ẩn.
- ✗ Đè lên các phần giao diện quan trọng.
- ✗ Bỏ trạng thái focus.

### Visual design

- ✓ Icon hoặc nhãn dễ nhận ra.
- ✓ Style thống nhất với design system.
- ✓ Có trạng thái hover và focus rõ ràng.
- ✓ Vị trí cố định ở góc dưới bên phải.
- ✗ Che nội dung chính.
- ✗ Vùng chạm nhỏ hơn 44×44px.
- ✗ Dùng icon khó hiểu thay cho mũi tên lên.

### Mobile & touch

- ✓ Vùng chạm 44×44px.
- ✓ Đặt trong vùng ngón cái dễ với tới.
- ✓ Không đè lên navigation hoặc nút chat.
- ✓ Chừa khoảng cách an toàn với mép màn hình.
- ✗ Đặt ở góc khó với trên màn hình lớn.
- ✗ Dựa vào hover trên mobile.
- ✗ Nhồi nhiều icon nổi ở phần dưới màn hình.

### Layout & positioning

- ✓ Cố định nút theo viewport khi người dùng cuộn.
- ✓ Khoảng cách với mép nhất quán để căn chỉnh gọn gàng.
- ✓ Không đè lên sticky footer hoặc widget chat.
- ✗ Để nút xê dịch khi cuộn.
- ✗ Gắn nút vào nội dung có thể bị cuộn khuất.

## Pattern liên quan

- [Load more](oxu-nav-load-more.md)
- [Sidebar](oxu-nav-sidebar.md)
- [Hamburger menu](oxu-nav-hamburger-menu.md)
