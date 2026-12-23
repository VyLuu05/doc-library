---
title: Navigation Bar
category: Navigation components
description: Navigation Bar nằm ở header, giúp người dùng định hướng và di chuyển giữa các khu vực chính của sản phẩm.
updatedAt: 2026-12-23
tags: [OXU, UI Components, Navigation]
status: published
order: 132
series: Navigation components
---

## Tổng quan

Navigation bar giúp người dùng định hướng và di chuyển giữa các khu vực chính của sản phẩm. Thanh nằm trong header của trang và thích ứng theo từng kênh hoặc ứng dụng, giúp người dùng tìm thông tin nhanh và hiểu mình đang ở đâu.

Design system định nghĩa cấu trúc, hành vi và các vùng nội dung chung trên mọi nền tảng và sản phẩm. Hãy coi component Figma là hướng dẫn linh hoạt, không phải UI cuối cùng. Navigation bar có ba phần cốt lõi; nội dung của từng phần được điều chỉnh theo nền tảng hoặc sản phẩm.

## Biến thể

| Biến thể | Cách dùng |
| --- | --- |
| Vertical items | Cho cửa sổ nhỏ gọn, như mobile. |
| Horizontal items | Cho cửa sổ trung bình, như tablet. |

## Trạng thái

| Trạng thái | Mô tả |
| --- | --- |
| Default | Mục chưa được chọn. |
| Hover | Con trỏ đang ở trên mục. |
| Focused | Focus ring nhìn thấy được. |
| Active | Mục của trang hoặc section hiện tại. |
| Expanded | Mục có submenu đang mở. |

## Best practices

### Nội dung

- ✓ Bắt đầu từ template của design system, rồi điều chỉnh link và nội dung cho từng portal hoặc sản phẩm.
- ✓ Đánh dấu mục mở submenu bằng chevron.
- ✗ Dùng nhãn điều hướng dài quá hai dòng.
- ✗ Bỏ nhãn khỏi các mục điều hướng.

### Số mục

- ✗ Dùng quá năm mục trong navigation bar.
- ✗ Dùng navigation bar cho ít hơn ba trang đích; hãy dùng Tabs.
- ✗ Thay đổi tập mục của kênh giữa các trang.

### Accessibility

- ✓ Bọc trong phần tử `nav` có nhãn.
- ✓ Đánh dấu mục hiện tại bằng `aria-current="page"`.
- ✓ Submenu phải mở và đóng được bằng bàn phím và thông báo trạng thái mở rộng.
- ✓ Dùng được hoàn toàn bằng bàn phím (Tab để tới, Enter hoặc Space để kích hoạt) với focus ring nhìn thấy được.

## Pattern liên quan

- [Side navigation](oxu-comp-side-navigation.md)
- [Hamburger menu](oxu-nav-hamburger-menu.md)
- [Megamenu](oxu-nav-megamenu.md)
