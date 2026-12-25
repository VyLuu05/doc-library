---
title: Navigation Bar
category: Navigation components
description: Navigation Bar nằm ở header, giúp người dùng định hướng và di chuyển giữa các khu vực chính của sản phẩm.
updatedAt: 2026-12-25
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

- ✓ Bắt đầu từ template của design system, rồi điều chỉnh link và nội dung cho từng portal hoặc sản phẩm. ![Nên: Bắt đầu từ template của design system, rồi điều chỉnh link và nội dung cho từng portal hoặc sản phẩm.](images/navigation-bar/do-bat-dau-tu-template-cua-design.png)
- ✓ Đánh dấu mục mở submenu bằng chevron. ![Nên: Đánh dấu mục mở submenu bằng chevron.](images/navigation-bar/do-danh-dau-muc-mo-submenu-bang.png)
- ✗ Dùng nhãn điều hướng dài quá hai dòng. ![Không nên: Dùng nhãn điều hướng dài quá hai dòng.](images/navigation-bar/dont-dung-nhan-dieu-huong-dai-qua.png)
- ✗ Bỏ nhãn khỏi các mục điều hướng. ![Không nên: Bỏ nhãn khỏi các mục điều hướng.](images/navigation-bar/dont-bo-nhan-khoi-cac-muc-dieu.png)

### Số mục

- ✗ Dùng quá năm mục trong navigation bar. ![Không nên: Dùng quá năm mục trong navigation bar.](images/navigation-bar/dont-dung-qua-nam-muc-trong-navigation.png)
- ✗ Dùng navigation bar cho ít hơn ba trang đích; hãy dùng Tabs. ![Không nên: Dùng navigation bar cho ít hơn ba trang đích; hãy dùng Tabs.](images/navigation-bar/dont-dung-navigation-bar-cho-it-hon.png)
- ✗ Thay đổi tập mục của kênh giữa các trang. ![Không nên: Thay đổi tập mục của kênh giữa các trang.](images/navigation-bar/dont-thay-doi-tap-muc-cua-kenh.png)

### Accessibility

- ✓ Bọc trong phần tử `nav` có nhãn. ![Nên: Bọc trong phần tử nav có nhãn.](images/navigation-bar/do-boc-trong-phan-tu-nav-co.png)
- ✓ Đánh dấu mục hiện tại bằng `aria-current="page"`. ![Nên: Đánh dấu mục hiện tại bằng aria-current="page".](images/navigation-bar/do-danh-dau-muc-hien-tai-bang.png)
- ✓ Submenu phải mở và đóng được bằng bàn phím và thông báo trạng thái mở rộng. ![Nên: Submenu phải mở và đóng được bằng bàn phím và thông báo trạng thái mở rộng.](images/navigation-bar/do-submenu-phai-mo-va-dong-duoc.png)
- ✓ Dùng được hoàn toàn bằng bàn phím (Tab để tới, Enter hoặc Space để kích hoạt) với focus ring nhìn thấy được. ![Nên: Dùng được hoàn toàn bằng bàn phím (Tab để tới, Enter hoặc Space để kích hoạt) với focus ring nhìn thấy được.](images/navigation-bar/do-dung-duoc-hoan-toan-bang-ban.png)

## Pattern liên quan

- [Side navigation](oxu-comp-side-navigation.md)
- [Hamburger menu](oxu-nav-hamburger-menu.md)
- [Megamenu](oxu-nav-megamenu.md)
