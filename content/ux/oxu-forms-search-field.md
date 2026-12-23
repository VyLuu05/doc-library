---
title: Search field
category: Forms
description: Search field giúp người dùng tìm nhanh nội dung hoặc lệnh, với ô nhập rõ ràng và lối thoát khi không tìm thấy.
updatedAt: 2026-12-23
tags: [OXU, Forms, User flow]
status: published
order: 34
series: Forms
---

## Tổng quan

Search field giúp người dùng **tìm nhanh nội dung hoặc lệnh**, với ô nhập rõ ràng và lối thoát khi không tìm thấy. Dùng cho tìm kiếm toàn trang, nơi tốc độ, sự rõ ràng và khả năng kiểm soát quan trọng.

## Khi nào dùng

### Nên dùng khi

- ✓ Tìm nội dung trên toàn trang.
- ✓ Lọc trong phạm vi một bảng hoặc danh sách.
- ✓ Tra nhanh một lệnh hoặc đối tượng.

### Không nên dùng khi

- ✗ Danh sách ngắn (dưới khoảng 10 mục) mà người dùng lướt mắt là thấy.
- ✗ Lọc theo danh mục cố định: dùng Filter panel.
- ✗ Chọn một giá trị trong form: dùng dropdown hoặc combobox.

## Best practices

### Content

- ✓ Placeholder có ví dụ rõ ràng, như "Search orders, customers…".
- ✓ Hiện tìm kiếm gần đây và gợi ý khi ô trống.
- ✓ Thông báo không có kết quả kèm bước tiếp theo.
- ✗ Dùng placeholder làm nhãn duy nhất.
- ✗ Hiện màn hình trống khi không có kết quả.
- ✗ Xoá từ khoá sau khi kết quả tải xong.

### Accessibility

- ✓ Dùng `role="search"` và input có nhãn.
- ✓ Hỗ trợ phím mũi tên trong danh sách gợi ý và Esc để đóng.
- ✓ Thông báo số lượng kết quả.
- ✗ Bỏ trạng thái focus.
- ✗ Chuyển focus đi chỗ khác khi người dùng đang gõ.
- ✗ Nút tìm chỉ có icon mà không có tên truy cập được.

### Visual design

- ✓ Có icon tìm kiếm và nút xoá (×).
- ✓ Làm nổi phần chữ khớp trong gợi ý.
- ✓ Trạng thái loading khi kết quả chậm.
- ✗ Ô quá hẹp so với từ khoá thường gặp.
- ✗ Nhồi quá nhiều icon hoặc badge vào ô.

### Behavior

- ✓ Debounce tìm kiếm trực tiếp (khoảng 300ms).
- ✓ Enter để tìm.
- ✓ Giữ bộ lọc và từ khoá khi người dùng quay lại.
- ✗ Tìm sau mỗi lần gõ phím mà không debounce.
- ✗ Reset bộ lọc khi từ khoá thay đổi.

### Layout & positioning

- ✓ Tìm kiếm toàn cục đặt ở header.
- ✓ Tìm trong phạm vi đặt ngay trên danh sách được lọc.
- ✓ Mở màn hình tìm kiếm toàn màn hình trên mobile.
- ✗ Giấu tìm kiếm toàn cục sau nhiều lần bấm.
- ✗ Đổi vị trí ô tìm giữa các breakpoint mà không có lý do.

## Pattern liên quan

- [Multi-select input](oxu-forms-multi-select-input.md)
- [Tag input](oxu-forms-tag-input.md)
- [oxu-ux-patterns](oxu-ux-patterns.md)
