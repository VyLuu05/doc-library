---
title: Quicklinks
category: Navigation components
description: Quicklinks là lối tắt tới các trang liên quan, với giới hạn nhãn, số link mỗi hàng và style theo nền.
updatedAt: 2026-12-23
tags: [OXU, UI Components, Navigation]
status: published
order: 136
series: Navigation components
---

## Tổng quan

Quicklinks cung cấp lối tắt tới các trang liên quan khác, giúp người dùng truy cập nhanh các trang, nội dung và hành động liên quan.

## Biến thể

| Biến thể | Cách dùng |
| --- | --- |
| Gray | Dùng trên nền trắng. |
| White | Dùng trên nền xám. |

## Trạng thái

| Trạng thái | Mô tả |
| --- | --- |
| Default | Trạng thái đứng yên. |
| Hover | Hiện khi con trỏ ở trên thành phần. |
| Focused | Hiện focus ring nhìn thấy được khi tới bằng bàn phím. |

## Best practices

### Nhãn và icon

- ✓ Giữ nhãn tối đa 15 ký tự.
- ✓ Luôn kèm icon rõ nghĩa, liên quan.
- ✗ Dùng icon không nhãn; nhãn làm hành động rõ ràng và dễ nhớ.

### Bố cục

- ✓ Dùng 3–5 quicklink mỗi hàng; thêm hàng khi cần nhiều hơn 5 link.
- ✓ Giữ mọi mục cùng chiều cao khi có nhãn xuống hai dòng.
- ✗ Hiện quá 4 quicklink trên mobile; ưu tiên những link quan trọng nhất.

### Hình thức

- ✓ Chọn style theo nền: gray trên nền trắng, white trên nền xám.
- ✗ Đổi màu, cỡ chữ hoặc shadow đã được duyệt.

### Accessibility

- ✓ Mỗi quicklink cần nhãn chữ nhìn thấy được; ẩn icon trang trí khỏi trình đọc màn hình.
- ✓ Dùng được hoàn toàn bằng bàn phím (Tab để tới, Enter hoặc Space để kích hoạt) với focus ring nhìn thấy được.
- ✓ Vùng chạm tối thiểu 44 × 44 px.

## Pattern liên quan

- [Navigation Bar](oxu-comp-navigation-bar.md)
- [Dashboard layout](oxu-data-dashboard-layout.md)
- [Icons](oxu-ui-icons.md)
