---
title: Motion
category: UI Foundation
description: Tốc độ, easing và quy tắc chuyển động ngắn, tinh tế, có mục đích trong OXU.
updatedAt: 2026-12-23
tags: [OXU, UI Foundation]
status: published
order: 17
series: UI Foundation
---

## Tổng quan

Motion giải thích sự thay đổi: thành phần đến từ đâu và đi về đâu. Giữ chuyển động **ngắn**, **tinh tế** và **có mục đích**.

Lưu ý: Confluence ghi rằng Figma chưa có thông số motion. Hai bảng bên dưới là giá trị trên trang Confluence.

## Tốc độ

| Tốc độ | Giá trị | Dùng cho |
| --- | --- | --- |
| Instant | 0 ms | Reduced motion; đổi trạng thái không có animation. |
| Fast | 100 ms | Hover, nhấn, đổi màu và độ mờ. |
| Base | 200 ms | Dropdown, tooltip, toggle, checkbox, accordion. |
| Slow | 300 ms | Drawer, modal, message (toast) xuất hiện. |
| Slower | 400 ms | Thay đổi bố cục lớn và chuyển trang. |

## Easing

| Easing | Giá trị | Dùng cho |
| --- | --- | --- |
| Standard | `cubic-bezier(0.2, 0, 0, 1)` | Thành phần di chuyển hoặc đổi kích thước trên màn hình. |
| Enter | `cubic-bezier(0, 0, 0, 1)` | Thành phần xuất hiện (bắt đầu nhanh, kết thúc chậm). |
| Exit | `cubic-bezier(0.3, 0, 1, 1)` | Thành phần rời đi (bắt đầu chậm, kết thúc nhanh); dùng thời lượng ngắn hơn enter. |
| Linear | `linear` | Chỉ cho progress bar và loading spinner. |

## Best practices

### Animation

- ✓ Animate độ mờ và vị trí/tỉ lệ.
- ✓ Animation thoát dài khoảng 70% thời lượng animation vào.
- ✗ Animate chiều rộng và chiều cao.

### Nội dung

- ✗ Animate nội dung người dùng cần đọc.
- ✗ Tự chạy chuyển động không tạm dừng được (Countdown, Carousel trong phần Components).

### Reduced motion

- ✓ Tôn trọng cài đặt giảm chuyển động của thiết bị: thay chuyển động bằng hiệu ứng mờ dần hoặc không animation (hiệu ứng sóng của Skeleton Loader).

### Loading

- ✓ Chỉ hiện chỉ báo loading sau 300 ms, để thao tác nhanh không chớp spinner.

## Pattern liên quan

- [Focus](oxu-ui-focus.md)
- [Elevation và shadow](oxu-ui-elevation.md)
- [AI loading states](oxu-ai-loading-states.md)
