---
title: Badge
category: Data display
description: Badge có ba loại simple, semantic và multi-input, cùng notification badge nhỏ và lớn, với quy tắc khoảng cách và vị trí.
updatedAt: 2026-12-23
tags: [OXU, UI Components, Data display]
status: published
order: 161
series: Data display
---

## Tổng quan

Badge trong OXU Ecosystem có ba loại:

- **Simple badge** hiện metadata như danh mục, trạng thái hoặc thuộc tính. Không tương tác và có thể kèm icon.
- **Semantic badge** truyền tải success, warning, error, information hoặc tip. Không tương tác và mặc định dùng icon hệ thống.
- **Multi-input badge** hỗ trợ lọc. Người dùng bỏ badge bằng icon “X”.

## Biến thể

Notification badge có hai cỡ:

| Biến thể | Cách dùng |
| --- | --- |
| Small badge | Một chấm đơn giản báo có thông báo chưa đọc. |
| Large badge | Chứa một nhãn, thường là số đếm (ví dụ số mục mới). |

## Trạng thái

| Trạng thái | Mô tả |
| --- | --- |
| Default | Simple và semantic badge chỉ có trạng thái này. |
| Hover | Chỉ multi-input badge: con trỏ đang ở trên badge. |
| Focused | Chỉ multi-input badge: focus ring nhìn thấy được khi tới bằng bàn phím. |
| Disabled | Chỉ multi-input badge: không bỏ được badge. |

## Cách dùng

| Chủ đề | Cách dùng |
| --- | --- |
| Chung | Dùng badge tiết chế để giảm nhiễu thị giác trong luồng B2B. |
| Khoảng cách | 8 px giữa các large badge, 4–8 px giữa các small badge. |
| Vị trí | Đặt badge cách tiêu đề 16 px phía trên và canh theo tiêu đề. Không dùng overline cùng với badge. |
| Card | Trong nhóm card, hoặc dùng badge trên mọi card, hoặc canh chiều cao card cho đều để bố cục cân đối. |

## Best practices

### Nội dung

- ✓ Dùng badge để hỗ trợ nội dung chính, không thay thế nó.
- ✓ Chọn icon phù hợp và giữ chữ trong badge rõ ràng, ngắn gọn.
- ✓ Dùng semantic badge để thể hiện trạng thái.
- ✓ Cắt nhãn badge khi cần.
- ✗ Để badge bị cắt mất hoặc va chạm với thành phần khác.

### Vị trí

- ✓ Đảo vị trí badge cho ngôn ngữ viết từ phải sang trái.
- ✓ Khi icon có badge đi kèm chữ hoặc thành phần khác phía sau, đặt large badge ở mép cuối.
- ✗ Di chuyển badge tuỳ ý hoặc đặt badge đè lên icon; badge có vị trí cố định.
- ✗ Dùng large badge khi nó có thể đè lên thành phần phía sau; đặt ở mép cuối hoặc dùng small badge.

### Màu

- ✓ Dùng màu badge mặc định.
- ✗ Dùng màu tuỳ chỉnh cho khung và chữ của badge. Nếu bắt buộc, đảm bảo tương phản ít nhất 3:1.

### Accessibility

- ✓ Không chỉ dựa vào màu; semantic badge có icon và chữ.
- ✓ Đạt tương phản WCAG 2.1 AA: 4.5:1 cho chữ, 3:1 cho icon và đường viền.
- ✓ Với notification badge, đặt nhãn truy cập được cho phần tử cha, như “Messages, 3 unread”.
- ✓ Hành động bỏ (“X”) trên multi-input badge cần tên truy cập được, như “Remove filter: Active”.

## Pattern liên quan

- [Tags](oxu-comp-tags.md)
- [Chips](oxu-comp-chips.md)
- [Notification center](oxu-feedback-notification-center.md)
