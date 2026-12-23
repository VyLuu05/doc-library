---
title: List
category: Data display
description: List là nhóm nội dung liên quan xếp dọc, bắt đầu bằng bullet, số, chữ cái, icon hoặc không có gì.
updatedAt: 2026-12-23
tags: [OXU, UI Components, Data display]
status: published
order: 165
series: Data display
---

## Tổng quan

List là một nhóm nội dung liên quan xếp dọc. Mỗi mục có thể bắt đầu bằng bullet, số, chữ cái, icon hoặc không có gì. List nhóm chữ, icon và hành động thành nội dung rõ ràng, dễ lướt; dùng để trình bày hoặc chọn các mục riêng lẻ như màu, sản phẩm hoặc lựa chọn.

## Biến thể

| Biến thể | Cách dùng |
| --- | --- |
| Bulleted / numbered / lettered | Cho danh sách chữ; dùng số khi thứ tự quan trọng. |
| Icon list | Mỗi mục bắt đầu bằng một icon. |
| Plain list | Các mục không có ký hiệu đầu dòng. |

## Trạng thái

| Trạng thái | Mô tả |
| --- | --- |
| Default | Các mục tĩnh. |
| Hover / Focused / Selected | Mục tương tác có style hover, focus ring nhìn thấy được và trạng thái đã chọn. |

## Best practices

### Nhất quán

- ✓ Đặt hình ảnh, chữ chính và hành động ở cùng vị trí trong mọi mục.
- ✓ Dùng ngữ pháp nhất quán giữa các mục.
- ✗ Trộn các loại list (ví dụ bullet và số) trong một danh sách.

### Thứ tự

- ✓ Sắp xếp mục hợp lý, ví dụ theo mức ưu tiên, thời gian hoặc bảng chữ cái.

### Accessibility

- ✓ Dùng markup danh sách đúng ngữ nghĩa (`ul` hoặc `ol`).
- ✓ Mục tương tác phải dùng được bằng bàn phím với focus ring nhìn thấy được.

## Pattern liên quan

- [Table](oxu-comp-table.md)
- [Divider](oxu-comp-divider.md)
- [Card](oxu-comp-card.md)
