---
title: Focus
category: UI Foundation
description: Focus ring thống nhất cho mọi thành phần tương tác: màu, độ dày, khoảng cách và cách hiển thị trong OXU.
updatedAt: 2026-12-23
tags: [OXU, UI Foundation]
status: published
order: 15
series: UI Foundation
---

## Tổng quan

Mọi thành phần tương tác đều hiện **focus ring nhìn thấy được** khi được tới bằng bàn phím, đúng như yêu cầu trong phần UI Components (Button, Avatar, Badge, Breadcrumbs và các component khác).

## Thông số focus ring

| Thuộc tính | Giá trị | Hướng dẫn |
| --- | --- | --- |
| Màu | `#026EEE` Blue 500 | Nổi bật trên nền trắng và nền Gray 1200. |
| Độ dày | 2 px | Giống nhau trên mọi component. |
| Offset | 2 px | Khoảng hở giữa thành phần và ring, để ring vẫn thấy được trên nút màu xanh. |
| Hình dạng | Theo thành phần | Thành phần bo góc thì ring cũng bo góc. |

## Best practices

### Khi nào hiện ring

- ✓ Chỉ hiện ring khi focus bằng **bàn phím**, không hiện khi click chuột.
- ✗ Bỏ outline focus mà không có cách thể hiện thay thế.

### Ô nhập chữ

- ✓ Đổi viền sang Blue 500 **và** hiện ring.
- ✗ Chỉ dựa vào màu viền để thể hiện focus.

### Nền tối

- ✓ Trên nền tối hoặc nền xanh, dùng ring màu **trắng**.

## Pattern liên quan

- [Border](oxu-ui-border.md)
- [Color](oxu-ui-color.md)
- [Motion](oxu-ui-motion.md)
