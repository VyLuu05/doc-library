---
title: Toggle
category: Form controls
description: Toggle là công tắc bật/tắt cho cài đặt có hiệu lực ngay, chọn giữa hai trạng thái đối lập.
updatedAt: 2026-12-23
tags: [OXU, UI Components, Form controls]
status: published
order: 112
series: Form controls
---

## Tổng quan

Toggle là công tắc bật/tắt cho phép người dùng chọn giữa hai trạng thái đối lập. Dùng toggle cho cài đặt **có hiệu lực ngay**, như bật quyền truy cập công khai, khi hành động giống như một công tắc vật lý.

## Biến thể

Component này chỉ có một biến thể mặc định.

## Trạng thái

| Trạng thái | Mô tả |
| --- | --- |
| Off | Cài đặt đang tắt. |
| On | Cài đặt đang bật. |
| Hover / Focused | Style hover và focus ring nhìn thấy được. |
| Disabled | Toggle không khả dụng. |

## Cách dùng

| Chủ đề | Cách dùng |
| --- | --- |
| Vùng click | Chỉ công tắc là tương tác được, nhãn thì không. Giữ chiều cao 44 px trên mọi viewport để có vùng chạm thoải mái. |
| Phân biệt On/Off | Trạng thái On và Off được thể hiện bằng cả icon và màu, không chỉ màu, để hỗ trợ người dùng có nhu cầu khác nhau về thể chất, nhận thức hay môi trường. |

## Best practices

### Hành vi

- ✓ Áp dụng thay đổi ngay khi gạt toggle.
- ✓ Xác nhận thay đổi bằng phản hồi thị giác rõ ràng, như trạng thái On/Off hoặc một thông báo ngắn.

### Nhãn

- ✓ Viết nhãn rõ ràng mô tả toggle điều khiển cái gì khi đang bật.
- ✗ Dùng câu hỏi hoặc cách nói phủ định trong nhãn toggle.
- ✗ Dùng nhãn đánh lừa người dùng vào hành động hoặc sự đồng ý không mong muốn.
- ✗ Thêm chữ “On”/“Off”; toggle đã tự thể hiện trạng thái.

### Hình thức

- ✗ Đổi màu hoặc icon của toggle.

### Accessibility

- ✓ Dùng `role="switch"` với `aria-checked`.
- ✓ Trạng thái On/Off thể hiện bằng icon và màu, không chỉ màu.
- ✓ Dùng được hoàn toàn bằng bàn phím (Tab để tới, Enter hoặc Space để kích hoạt) với focus ring nhìn thấy được.

## Pattern liên quan

- [Checkbox](oxu-comp-checkbox.md)
- [Segmented Control](oxu-comp-segmented-control.md)
- [Account settings](oxu-auth-account-settings.md)
