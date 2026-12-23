---
title: Tag input
category: Forms
description: Tag input cho phép gõ từ khoá tự do rồi biến chúng thành tag có thể xoá.
updatedAt: 2026-12-23
tags: [OXU, Forms, User flow]
status: published
order: 35
series: Forms
---

## Tổng quan

Tag input cho phép gõ **từ khoá tự do** rồi biến chúng thành tag có thể xoá. Dùng cho nhãn, kỹ năng, người nhận hoặc từ khoá, khi giá trị không đến từ một danh sách cố định.

## Khi nào dùng

### Nên dùng khi

- ✓ Từ khoá tự do do người dùng tạo, như nhãn hoặc kỹ năng.
- ✓ Người nhận email hoặc các danh sách giá trị ngắn khác.
- ✓ Từ khoá tìm kiếm kết hợp nhiều từ.

### Không nên dùng khi

- ✗ Chọn từ danh sách cố định: dùng Multi-select input.
- ✗ Chỉ một giá trị: dùng text input.
- ✗ Chữ dài hoặc cả câu: dùng text area.

## Best practices

### Content & usability

- ✓ Tạo tag khi nhấn Enter hoặc dấu phẩy.
- ✓ Gợi ý tag đã có khi người dùng gõ.
- ✓ Hiện giới hạn từ đầu, như số tag hoặc số ký tự tối đa.
- ✗ Tạo tag trùng lặp.
- ✗ Tự ý thay đổi những gì người dùng đã gõ.
- ✗ Cho phép tag rỗng.

### Accessibility

- ✓ Gắn nhãn cho input và thông báo tag được thêm hoặc xoá bằng live region.
- ✓ Mỗi nút xoá có nhãn như "Remove tag: Design".
- ✓ Backspace xoá tag cuối khi ô nhập đang trống.
- ✗ Chỉ cho thao tác với tag bằng chuột. Ẩn tag với trình đọc màn hình.

### Visual design

- ✓ Chip đồng nhất, có icon xoá (×) rõ ràng.
- ✓ Tag không hợp lệ có style lỗi và thông báo.
- ✗ Chỉ dùng màu để báo tag không hợp lệ.
- ✗ Thu nhỏ nút xoá dưới kích thước chạm.

### Layout & positioning

- ✓ Tag xuống dòng bên trong trường nhập.
- ✓ Gợi ý hiện dưới input.
- ✓ Đặt chiều cao tối đa và cho cuộn khi có nhiều tag.
- ✗ Để trường nhập cao mãi không giới hạn.
- ✗ Đặt tag bên ngoài trường mà không có liên kết rõ ràng.

## Pattern liên quan

- [Multi-select input](oxu-forms-multi-select-input.md)
- [Search field](oxu-forms-search-field.md)
- [File input](oxu-forms-file-input.md)
