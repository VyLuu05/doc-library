---
title: Focus
category: UI Foundation
description: Focus ring thống nhất cho mọi thành phần tương tác: màu, độ dày, khoảng cách và cách hiển thị trong OXU.
updatedAt: 2026-12-31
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

- ✓ Chỉ hiện ring khi focus bằng **bàn phím**, không hiện khi click chuột. ![Nên: Chỉ hiện ring khi focus bằng bàn phím, không hiện khi click chuột.](images/focus/do-chi-hien-ring-khi-focus-bang.png)
- ✗ Bỏ outline focus mà không có cách thể hiện thay thế. ![Không nên: Bỏ outline focus mà không có cách thể hiện thay thế.](images/focus/dont-bo-outline-focus-ma-khong-co.png)

### Ô nhập chữ

- ✓ Đổi viền sang Blue 500 **và** hiện ring. ![Nên: Đổi viền sang Blue 500 và hiện ring.](images/focus/do-doi-vien-sang-blue-500-va.png)
- ✗ Chỉ dựa vào màu viền để thể hiện focus. ![Không nên: Chỉ dựa vào màu viền để thể hiện focus.](images/focus/dont-chi-dua-vao-mau-vien-de.png)

### Nền tối

- ✓ Trên nền tối hoặc nền xanh, dùng ring màu **trắng**. ![Nên: Trên nền tối hoặc nền xanh, dùng ring màu trắng.](images/focus/do-tren-nen-toi-hoac-nen-xanh.png)

## Pattern liên quan

- [Border](oxu-ui-border.md)
- [Color](oxu-ui-color.md)
- [Motion](oxu-ui-motion.md)
