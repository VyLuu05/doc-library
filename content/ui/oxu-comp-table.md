---
title: Table
category: Data display
description: Table sắp xếp dữ liệu thành hàng và cột để lướt, so sánh và thao tác trên bản ghi; cách chính để quản lý danh sách trong OXU.
updatedAt: 2026-12-23
tags: [OXU, UI Components, Data display]
status: published
order: 166
series: Data display
---

## Tổng quan

Table sắp xếp dữ liệu thành hàng và cột để người dùng lướt, so sánh và thao tác trên các bản ghi như thành viên, key, file và hoá đơn.

Trong OXU, table là cách chính để quản lý danh sách. Table thường nằm dưới thanh công cụ (tìm kiếm, bộ lọc, chuyển view) và trên Pagination.

## Biến thể

| Biến thể | Cách dùng |
| --- | --- |
| Default | Hàng header, các hàng dữ liệu và hành động hàng tuỳ chọn ở cuối. Dùng cho hầu hết danh sách. |
| Selectable | Cột checkbox để chọn hàng. Checkbox header chọn tất cả hàng trên trang. Dùng khi người dùng thao tác trên nhiều hàng cùng lúc. |
| Expandable | Chevron mở thêm chi tiết bên dưới hàng. Dùng khi mỗi hàng có chi tiết phụ. |
| Density | Default (hàng khoảng 56 px) và Compact (hàng khoảng 40 px) cho view nhiều dữ liệu. Cho người dùng đổi mật độ trong cài đặt table. |
| Card view | Cùng dữ liệu hiện dạng card (chuyển list/grid trên thanh công cụ). Dùng khi mục mang tính hình ảnh, như file hoặc ứng dụng. |

## Trạng thái

| Trạng thái | Mô tả |
| --- | --- |
| Default | Các hàng dữ liệu. |
| Hover | Hàng dưới con trỏ dùng nền hover, với hàng tương tác. |
| Selected | Hàng đã chọn dùng nền hover xanh và checkbox được tick. Thanh bulk action hiện số đã chọn và các hành động có thể làm. |
| Sorted | Header của cột đang sắp xếp hiện mũi tên tăng hoặc giảm. |
| Disabled row | Mục không hoạt động (ví dụ key bị vô hiệu) dùng chữ xám; nhãn trạng thái giải thích lý do. |
| Loading | Dùng skeleton loader khớp với bố cục table. |
| Empty | Dùng Empty state: first use, no results hoặc error. |
| Error | Nếu không tải được dữ liệu, hiện lỗi ngay trong thân table kèm Try again. |

## Cách dùng

| Chủ đề | Cách dùng | Chi tiết |
| --- | --- | --- |
| Cột | Đặt cột quan trọng nhất (thường là tên) đầu tiên. Canh trái chữ, canh phải số và số tiền (USD). Giữ tiêu đề cột ngắn, viết sentence case. Đặt trạng thái trong cột riêng với nhãn và màu. | Cho người dùng ẩn, hiện và đổi độ rộng cột trong table nhiều dữ liệu. Giữ hàng header luôn hiện khi cuộn. |
| Sắp xếp và lọc | Cho phép sắp xếp các cột chính; có thứ tự mặc định (ví dụ Last updated, mới nhất trước). Đặt tìm kiếm và bộ lọc trên table, và hiện bộ lọc đang áp dụng kèm Clear all. | Giữ thứ tự sắp xếp, bộ lọc và trang khi người dùng quay lại danh sách. |
| Hành động hàng | Hiện tối đa 2 hành động thường dùng dạng icon button; phần còn lại cho vào menu More actions. Click vào hàng sẽ mở mục (trang hoặc Drawer). | Đặt hành động phá huỷ cuối menu và xác nhận bằng Modal. |
| Bulk action | Chỉ hiện thanh bulk action khi có hàng được chọn. Nói rõ số mục đã chọn và cho Select all [n] trên mọi trang. | Xác nhận bulk action phá huỷ và báo kết quả bằng Toast (“12 members removed.”). |
| Phân trang | Dùng Pagination có bộ chọn số mục mỗi trang (10, 25, 50, 100). Hiện tổng số: “1–25 of 248”. | Chỉ dùng Load more cho feed, không dùng cho table quản trị. |

## Best practices

### Hàng và ô

- ✓ Giữ chiều cao hàng nhất quán.
- ✓ Hiện đầy đủ giá trị trong tooltip khi chữ bị cắt.
- ✗ Trộn kích thước ô trong cùng một hàng hoặc cột.

### Dữ liệu

- ✗ Đưa vào dữ liệu người dùng không cần.
- ✗ Cắt thông tin quan trọng như tên hoặc số tiền.

### Accessibility

- ✓ Dùng markup table thật với ô header và caption hoặc tên truy cập được.
- ✓ Thông báo trạng thái sắp xếp trên header sắp xếp được.
- ✓ Checkbox có nhãn như “Select [row name]”; thông báo số hàng đã chọn.
- ✓ Hành động hàng tới được bằng bàn phím; icon button có tên truy cập được.
- ✗ Chỉ dựa vào màu để thể hiện trạng thái hàng.

## Pattern liên quan

- [Data table](oxu-data-data-table.md)
- [Pagination](oxu-comp-pagination.md)
- [Filter](oxu-comp-filter.md)
