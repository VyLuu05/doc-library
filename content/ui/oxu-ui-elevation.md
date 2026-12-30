---
title: Elevation và shadow
category: UI Foundation
description: Các cấp elevation từ phẳng tới top, thang shadow xs–3xl và cách dùng shadow tiết chế trong OXU.
updatedAt: 2026-12-30
tags: [OXU, UI Foundation]
status: published
order: 13
series: UI Foundation
---

## Tổng quan

**Elevation** cho biết một bề mặt nằm cao bao nhiêu so với trang. Bề mặt càng cao, **shadow** càng đậm. Giữ phần lớn UI phẳng; chỉ dùng elevation cho bề mặt nổi trên nội dung.

## Các cấp elevation

| Cấp | Bề mặt | Shadow |
| --- | --- | --- |
| 0 – Flat | Nền trang, card filled và outlined, hàng bảng | Không có (dùng viền 1 px thay thế) |
| 1 – Raised | Card elevated khi đứng yên, header bảng dính (sticky) | Shadow sm |
| 2 – Hover | Card đang hover hoặc đang kéo | Shadow md |
| 3 – Floating | Dropdown, popover, tooltip | Shadow lg |
| 4 – Panel | Drawer và side panel | Shadow xl |
| 5 – Modal | Modal | Shadow 2xl |
| 6 – Top | Message (toast) và cảnh báo cấp cao nhất | Shadow 3xl |

Các loại card (Elevated, Filled, Outlined) theo component Card trong phần UI Components.

## Thang shadow

Mọi shadow đều màu đen (`#000000`), không có spread. Effect style trong Figma: `Shadow/xs` tới `Shadow/3xl`.

| Tên | Style Figma | X Y Blur Spread, màu |
| --- | --- | --- |
| xs | `Shadow/xs` | 0 1 2 0, đen 4% |
| sm | `Shadow/sm` | 0 2 6 0, đen 8% |
| md | `Shadow/md` | 0 3 12 0, đen 13% |
| lg | `Shadow/lg` | 0 4 16 0, đen 13% |
| xl | `Shadow/xl` | 0 5 20 0, đen 13% |
| 2xl | `Shadow/2xl` | 0 6 24 0, đen 13% |
| 3xl | `Shadow/3xl` | 0 7 28 0, đen 13% |

## Best practices

### Nhất quán

- ✓ Dùng cùng một cấp elevation cho cùng một loại bề mặt trên mọi sản phẩm OXU. ![Nên: Dùng cùng một cấp elevation cho cùng một loại bề mặt trên mọi sản phẩm OXU.](images/elevation/do-dung-cung-mot-cap-elevation-cho.png)
- ✓ Kết hợp shadow với viền 1 px trên bề mặt trắng đặt trên nền trắng để cạnh vẫn rõ. ![Nên: Kết hợp shadow với viền 1 px trên bề mặt trắng đặt trên nền trắng để cạnh vẫn rõ.](images/elevation/do-ket-hop-shadow-voi-vien-1.png)

### Tiết chế

- ✗ Chồng nhiều shadow hoặc dùng shadow có màu. ![Không nên: Chồng nhiều shadow hoặc dùng shadow có màu.](images/elevation/dont-chong-nhieu-shadow-hoac-dung-shadow.png)
- ✗ Dùng cùng lúc shadow và nền gradient trên một thành phần nhỏ. ![Không nên: Dùng cùng lúc shadow và nền gradient trên một thành phần nhỏ.](images/elevation/dont-dung-cung-luc-shadow-va-nen.png)

## Pattern liên quan

- [Border](oxu-ui-border.md)
- [Overlay](oxu-ui-overlay.md)
- [Motion](oxu-ui-motion.md)
