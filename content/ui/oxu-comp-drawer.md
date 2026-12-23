---
title: Drawer
category: Overlays
description: Drawer (side panel) trượt vào từ mép phải để hiện chi tiết hoặc form mà không rời trang hiện tại.
updatedAt: 2026-12-23
tags: [OXU, UI Components, Overlays]
status: published
order: 151
series: Overlays
---

## Tổng quan

Drawer (side panel) trượt vào từ mép phải màn hình để hiện chi tiết hoặc form mà không rời trang hiện tại. Người dùng vẫn thấy trang phía sau.

Dùng drawer khi người dùng cần ngữ cảnh từ trang phía sau. Với quyết định ngắn, dùng Modal. Với việc dài, nhiều bước, dùng trang đầy đủ.

## Biến thể

| Biến thể | Cách dùng |
| --- | --- |
| Detail drawer | Hiện chi tiết của hàng hoặc mục đã chọn, với các hành động trên header. Dùng để xem lại một mục mà vẫn thấy danh sách. |
| Form drawer | Chứa form ngắn với Save và Cancel ở footer dính. Dùng cho việc tạo và sửa với tối đa khoảng 10 trường. |
| Kích thước | Medium (khoảng 480 px) cho chi tiết và form ngắn; Large (khoảng 720 px) cho nội dung phức tạp. Trên mobile, drawer dùng toàn chiều rộng. |

## Trạng thái

| Trạng thái | Mô tả |
| --- | --- |
| Closed | Không hiện. |
| Opening / closing | Trượt vào từ bên phải; trang phía sau bị phủ overlay tối. |
| Open | Focus chuyển tới tiêu đề drawer hoặc trường đầu tiên. |
| Loading | Hiện skeleton loader khi nội dung đang tải. |
| Unsaved changes | Khi đóng, hỏi Discard changes hoặc Keep editing. |

## Cách dùng

Header có tiêu đề và nút đóng; footer chứa các hành động chính.

## Best practices

### Hành vi

- ✓ Chỉ mở một drawer mỗi lúc.
- ✓ Đóng drawer bằng Esc và nút đóng.
- ✗ Mở drawer từ một drawer khác.

### Bố cục

- ✓ Đặt hành động chính ở footer, canh phải.
- ✗ Đưa luồng dài nhiều bước vào drawer.

### Accessibility

- ✓ Dùng role dialog với tên truy cập được lấy từ tiêu đề drawer.
- ✓ Chuyển focus vào drawer khi mở và trả về trigger khi đóng.
- ✓ Giữ focus bàn phím bên trong drawer khi đang mở.
- ✓ Esc đóng drawer (sau khi kiểm tra thay đổi chưa lưu).

## Pattern liên quan

- [Modal](oxu-comp-modal.md)
- [Bottom sheet](oxu-content-bottom-sheet.md)
- [Data table](oxu-data-data-table.md)
