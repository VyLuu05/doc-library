---
title: Overlay
category: UI Foundation
description: Lớp phủ phía sau modal, trên hình ảnh, cho trạng thái hover và tooltip trong OXU.
updatedAt: 2026-12-31
tags: [OXU, UI Foundation]
status: published
order: 16
series: UI Foundation
---

## Tổng quan

Overlay nằm trên nội dung để tập trung sự chú ý (phía sau modal) hoặc để chữ vẫn dễ đọc trên hình ảnh.

## Các loại overlay

| Overlay | Giá trị | Dùng cho |
| --- | --- | --- |
| Nền modal | Đen 50% | Phía sau modal và drawer. Click vào chỉ đóng modal không quan trọng. |
| Hình ảnh – yên | Đen 20% | Chữ trên hình ít chi tiết (Slim Hero, stage teaser trong phần Components). |
| Hình ảnh – rối | Đen 50% | Chữ trên hình nhiều chi tiết. |
| Hover | `#F6F9FD`, `#E8F2FF`, `#E6E6E6` | Trạng thái hover của hàng, mục menu và mục danh sách (xem Color). |
| Tooltip | `#0B0809` Dark | Nền tooltip với chữ trắng. |

Hai mức overlay 20% và 50% trên hình ảnh lấy từ phần UI Components.

## Best practices

### Modal

- ✓ Dùng overlay đen 50% phía sau modal và drawer. ![Nên: Dùng overlay đen 50% phía sau modal và drawer.](images/overlay/do-dung-overlay-den-50-phia-sau.png)
- ✗ Cho click vào overlay đóng modal quan trọng. ![Không nên: Cho click vào overlay đóng modal quan trọng.](images/overlay/dont-cho-click-vao-overlay-dong-modal.png)

### Hình ảnh

- ✓ Chọn 20% cho hình yên, 50% cho hình rối, để chữ trên hình luôn dễ đọc. ![Nên: Chọn 20% cho hình yên, 50% cho hình rối, để chữ trên hình luôn dễ đọc.](images/overlay/do-chon-20-cho-hinh-yen-50.png)

## Pattern liên quan

- [Elevation và shadow](oxu-ui-elevation.md)
- [Color](oxu-ui-color.md)
- [Popup](oxu-content-popup.md)
