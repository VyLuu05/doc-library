---
title: Menu
category: Navigation components
description: Menu hiện danh sách hành động trong một lớp tạm thời, mở từ button, icon More actions hoặc click chuột phải.
updatedAt: 2026-12-25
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

- ✓ Đóng menu sau khi chọn một mục. ![Nên: Đóng menu sau khi chọn một mục.](images/menu/do-dong-menu-sau-khi-chon-mot.png)
- ✓ Thêm tooltip cho trigger chỉ có icon. ![Nên: Thêm tooltip cho trigger chỉ có icon.](images/menu/do-them-tooltip-cho-trigger-chi-co.png)
- ✗ Lồng quá một cấp. ![Không nên: Lồng quá một cấp.](images/menu/dont-long-qua-mot-cap.png)

### Thứ tự

- ✓ Đặt hành động phá huỷ ở cuối, sau một divider. ![Nên: Đặt hành động phá huỷ ở cuối, sau một divider.](images/menu/do-dat-hanh-dong-pha-huy-o.png)
- ✗ Giấu cách duy nhất để làm một việc quan trọng trong menu. ![Không nên: Giấu cách duy nhất để làm một việc quan trọng trong menu.](images/menu/dont-giau-cach-duy-nhat-de-lam.png)

### Accessibility

- ✓ Dùng role `menu` và `menuitem`; trigger cho biết menu đang mở hay đóng. ![Nên: Dùng role menu và menuitem; trigger cho biết menu đang mở hay đóng.](images/menu/do-dung-role-menu-va-menuitem-trigger.png)
- ✓ Phím mũi tên di chuyển giữa các mục, Enter chạy hành động, Esc đóng menu và trả focus về trigger. ![Nên: Phím mũi tên di chuyển giữa các mục, Enter chạy hành động, Esc đóng menu và trả focus về trigger.](images/menu/do-phim-mui-ten-di-chuyen-giua.png)
- ✓ Gõ một chữ cái sẽ chuyển tới mục tiếp theo bắt đầu bằng chữ cái đó. ![Nên: Gõ một chữ cái sẽ chuyển tới mục tiếp theo bắt đầu bằng chữ cái đó.](images/menu/do-go-mot-chu-cai-se-chuyen.png)

## Pattern liên quan

- [Dropdown](oxu-comp-dropdown.md)
- [Popover](oxu-content-popover.md)
- [Button](oxu-comp-button.md)
