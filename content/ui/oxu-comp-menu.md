---
title: Menu
category: Navigation components
description: Menu hiện danh sách hành động trong một lớp tạm thời, mở từ button, icon More actions hoặc click chuột phải.
updatedAt: 2026-12-23
tags: [OXU, UI Components, Navigation]
status: published
order: 131
series: Navigation components
---

## Tổng quan

Menu hiện danh sách hành động trong một lớp tạm thời, mở từ một button, icon button (⋯ more actions) hoặc click chuột phải. Dùng Dropdown để **chọn một giá trị**; dùng menu để **chạy một hành động**.

## Biến thể

| Biến thể | Cách dùng |
| --- | --- |
| Action menu | Danh sách hành động mở từ button hoặc icon More actions, ví dụ trong một hàng bảng. |
| Menu with groups | Các hành động liên quan được nhóm lại và ngăn bằng divider; hành động phá huỷ đặt cuối, màu đỏ. |
| Menu with icons or shortcuts | Mục có thể có icon 16 px ở đầu và phím tắt ở cuối. |
| Nested menu | Một mục mở submenu. Tối đa một cấp lồng. |
| Context menu | Mở bằng click chuột phải lên một mục, như một file trong Drive. Luôn cung cấp cùng các hành động ở nơi khác. |

## Trạng thái

| Trạng thái | Mô tả |
| --- | --- |
| Closed | Chỉ thấy trigger. |
| Open | Menu hiện cạnh trigger và nằm trong viewport. |
| Item hover / focused | Nền mục dùng màu hover; mục đang focus có chỉ báo focus nhìn thấy được. |
| Item disabled | Mục bị làm xám; thêm tooltip giải thích lý do khi có thể. |
| Destructive item | Chữ và icon màu đỏ, ví dụ Delete. |

## Cách dùng

- Giữ menu ngắn (tối đa khoảng 7 mục) và sắp xếp theo tần suất dùng.
- Đặt nhãn mục bằng động từ: Rename, Duplicate, Delete.

## Best practices

### Hành vi

- ✓ Đóng menu sau khi chọn một mục.
- ✓ Thêm tooltip cho trigger chỉ có icon.
- ✗ Lồng quá một cấp.

### Thứ tự

- ✓ Đặt hành động phá huỷ ở cuối, sau một divider.
- ✗ Giấu cách duy nhất để làm một việc quan trọng trong menu.

### Accessibility

- ✓ Dùng role `menu` và `menuitem`; trigger cho biết menu đang mở hay đóng.
- ✓ Phím mũi tên di chuyển giữa các mục, Enter chạy hành động, Esc đóng menu và trả focus về trigger.
- ✓ Gõ một chữ cái sẽ chuyển tới mục tiếp theo bắt đầu bằng chữ cái đó.

## Pattern liên quan

- [Dropdown](oxu-comp-dropdown.md)
- [Popover](oxu-content-popover.md)
- [Button](oxu-comp-button.md)
