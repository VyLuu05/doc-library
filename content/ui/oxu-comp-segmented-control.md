---
title: Segmented Control
category: Actions
description: Segmented Control cho phép chuyển giữa các view thay thế của cùng một nội dung, với 2–5 lựa chọn ngang hàng.
updatedAt: 2026-12-23
tags: [OXU, UI Components, Actions]
status: published
order: 102
series: Actions
---

## Tổng quan

Segmented Control cho phép người dùng chuyển giữa các view thay thế của những nội dung liên quan chặt chẽ với nhau. Control nhóm **2–5 lựa chọn ngang hàng**, mỗi lúc chỉ một segment được chọn.

## Biến thể

Component này chỉ có một biến thể mặc định.

## Trạng thái

| Trạng thái | Mô tả |
| --- | --- |
| Default | Segment chưa được chọn. |
| Hover / Focused | Style hover và focus ring nhìn thấy được. |
| Active | Segment đang được chọn. |
| Disabled | Segment không khả dụng. |

## Best practices

### Lựa chọn

- ✓ Chỉ giữ một segment được chọn mỗi lúc.
- ✓ Dùng cho các view liên quan chặt chẽ của cùng một nội dung.
- ✓ Giữ độ dài nhãn tương đương nhau.
- ✗ Cho phép nhiều segment được chọn cùng lúc.
- ✗ Dùng quá 5 segment; trên mobile dùng ít hơn.

### Dùng đúng component

- ✗ Dùng để điều hướng giữa các section không liên quan; hãy dùng Tabs.
- ✗ Dùng thay cho radio button trong form.

### Accessibility

- ✓ Thông báo segment đang chọn (`aria-pressed` hoặc `aria-selected`).
- ✓ Phím mũi tên di chuyển giữa các segment.
- ✓ Dùng được hoàn toàn bằng bàn phím (Tab để tới, Enter hoặc Space để kích hoạt) với focus ring nhìn thấy được.

## Pattern liên quan

- [Button](oxu-comp-button.md)
- [Contact button](oxu-comp-contact-button.md)
- [Dashboard layout](oxu-data-dashboard-layout.md)
