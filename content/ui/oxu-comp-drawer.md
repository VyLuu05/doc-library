---
title: Drawer
category: Overlays
description: Drawer (side panel) trượt vào từ mép phải để hiện chi tiết hoặc form mà không rời trang hiện tại.
updatedAt: 2026-12-25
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

- ✓ Chỉ mở một drawer mỗi lúc. ![Nên: Chỉ mở một drawer mỗi lúc.](images/drawer/do-chi-mo-mot-drawer-moi-luc.png)
- ✓ Đóng drawer bằng Esc và nút đóng. ![Nên: Đóng drawer bằng Esc và nút đóng.](images/drawer/do-dong-drawer-bang-esc-va-nut.png)
- ✗ Mở drawer từ một drawer khác. ![Không nên: Mở drawer từ một drawer khác.](images/drawer/dont-mo-drawer-tu-mot-drawer-khac.png)

### Bố cục

- ✓ Đặt hành động chính ở footer, canh phải. ![Nên: Đặt hành động chính ở footer, canh phải.](images/drawer/do-dat-hanh-dong-chinh-o-footer.png)
- ✗ Đưa luồng dài nhiều bước vào drawer. ![Không nên: Đưa luồng dài nhiều bước vào drawer.](images/drawer/dont-dua-luong-dai-nhieu-buoc-vao.png)

### Accessibility

- ✓ Dùng role dialog với tên truy cập được lấy từ tiêu đề drawer. ![Nên: Dùng role dialog với tên truy cập được lấy từ tiêu đề drawer.](images/drawer/do-dung-role-dialog-voi-ten-truy.png)
- ✓ Chuyển focus vào drawer khi mở và trả về trigger khi đóng. ![Nên: Chuyển focus vào drawer khi mở và trả về trigger khi đóng.](images/drawer/do-chuyen-focus-vao-drawer-khi-mo.png)
- ✓ Giữ focus bàn phím bên trong drawer khi đang mở. ![Nên: Giữ focus bàn phím bên trong drawer khi đang mở.](images/drawer/do-giu-focus-ban-phim-ben-trong.png)
- ✓ Esc đóng drawer (sau khi kiểm tra thay đổi chưa lưu). ![Nên: Esc đóng drawer (sau khi kiểm tra thay đổi chưa lưu).](images/drawer/do-esc-dong-drawer-sau-khi-kiem.png)

## Pattern liên quan

- [Modal](oxu-comp-modal.md)
- [Bottom sheet](oxu-content-bottom-sheet.md)
- [Data table](oxu-data-data-table.md)
