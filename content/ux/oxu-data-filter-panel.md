---
title: Filter panel
category: Data Display
description: Filter panel giúp người dùng B2B thu hẹp tập dữ liệu lớn, luôn thấy các bộ lọc đang bật, và tinh chỉnh kết quả một cách tự tin.
updatedAt: 2026-12-23
tags: [OXU, Data Display, User flow]
status: published
order: 52
series: Data Display
---

## Tổng quan

Filter panel giúp người dùng B2B **thu hẹp tập dữ liệu lớn**, luôn thấy các bộ lọc đang bật, và tinh chỉnh kết quả một cách tự tin. Dùng khi nhóm cần tìm nhanh, lọc danh mục rõ ràng và lối thoát dễ đoán.

## Khi nào dùng

### Nên dùng khi

- ✓ Tìm kiếm và lọc danh mục.
- ✓ Giới hạn phạm vi phân tích.
- ✓ Thu hẹp bảng và danh sách.

### Không nên dùng khi

- ✗ Tập dữ liệu nhỏ, lướt mắt là thấy.
- ✗ Chỉ một hoặc hai bộ lọc: dùng dropdown hoặc chip ngay trên trang.
- ✗ Tác vụ tạo mới hoặc chỉnh sửa.

## Best practices

### Content

- ✓ Sắp bộ lọc theo mức độ hay dùng.
- ✓ Hiện số kết quả cạnh mỗi lựa chọn.
- ✓ Hiện bộ lọc đang bật thành chip có thể xoá, kèm Clear all.
- ✗ Hiện bộ lọc trả về 0 kết quả mà không đánh dấu.
- ✗ Đặt tên bộ lọc khó hiểu.
- ✗ Reset bộ lọc khi người dùng chuyển trang hoặc sắp xếp.

### Accessibility

- ✓ Gom các lựa chọn trong `fieldset` có `legend`.
- ✓ Thông báo số kết quả sau khi thay đổi.
- ✓ Hỗ trợ đầy đủ bàn phím.
- ✗ Chuyển focus khi kết quả cập nhật.
- ✗ Chỉ dùng màu để thể hiện bộ lọc đã chọn.

### Visual design

- ✓ Nhóm có thể thu gọn, tiêu đề rõ ràng.
- ✓ Trạng thái loading khi kết quả đang cập nhật.
- ✗ Mặc định mở hết mọi bộ lọc.
- ✗ Nhồi panel bằng các bộ lọc ít dùng.

### Behavior

- ✓ Trên desktop, áp dụng bộ lọc ngay.
- ✓ Trên mobile, dùng nút Apply trong filter sheet.
- ✓ Lưu bộ lọc trên URL để chia sẻ được.
- ✗ Trộn kiểu áp dụng ngay và kiểu bấm Apply trong cùng một panel.
- ✗ Mất bộ lọc khi người dùng quay lại.

### Layout & positioning

- ✓ Desktop đặt panel bên trái.
- ✓ Mobile mở bộ lọc trong bottom sheet hoặc toàn màn hình.
- ✗ Để panel đẩy kết quả xuống dưới màn hình đầu. Ẩn bộ lọc đang bật trên mobile.

## Pattern liên quan

- [Data table](oxu-data-data-table.md)
- [oxu-forms-search-field](oxu-forms-search-field.md)
- [oxu-forms-multi-select-input](oxu-forms-multi-select-input.md)
