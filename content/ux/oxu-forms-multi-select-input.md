---
title: Multi-select input
category: Forms
description: Multi-select input cho phép chọn nhiều giá trị có sẵn từ một danh sách được kiểm soát.
updatedAt: 2026-12-23
tags: [OXU, Forms, User flow]
status: published
order: 33
series: Forms
---

## Tổng quan

Multi-select input cho phép chọn **nhiều giá trị có sẵn** từ một danh sách được kiểm soát. Các mục đã chọn thường hiện thành tag hoặc chip có thể xoá, các lựa chọn còn lại nằm trong dropdown.

## Khi nào dùng

### Nên dùng khi

- ✓ **Gán category và tag:** gắn tag, nhãn hoặc danh mục cho nội dung.
- ✓ **Quản lý quyền và vai trò:** chọn nhiều vai trò cho một người dùng.
- ✓ **Bảng lọc:** áp dụng nhiều bộ lọc cùng lúc.
- ✓ **Chọn người nhận:** chọn nhiều người nhận email từ danh bạ.
- ✓ **Chọn tính năng:** cấu hình module nào được bật.

### Không nên dùng khi

- ✗ **Chữ tự do có gợi ý:** dùng Autocomplete.
- ✗ **Chọn một giá trị trong danh sách nhỏ:** dùng Select/Dropdown hoặc Radio group.
- ✗ **Lựa chọn có/không:** dùng Checkbox.
- ✗ **Danh sách rất lớn (hơn 1000 mục):** dùng danh sách ảo hoá hoặc cách tìm kiếm trước.

## Best practices

### Content & usability

- ✓ Hiện mục đã chọn thành tag có thể xoá.
- ✓ Thêm ô tìm khi có hơn 10 lựa chọn.
- ✓ Có Select all khi người dùng hay chọn hàng loạt.
- ✓ Hiện số lượng đã chọn với danh sách dài.
- ✓ Xoá tag ngay khi bấm ×.
- ✓ Backspace xoá tag cuối khi ô tìm đang trống.
- ✓ Làm nổi lựa chọn đang focus trong dropdown.
- ✓ Đóng dropdown khi bấm ra ngoài hoặc nhấn Escape.
- ✗ Dùng `<select multiple>` (Ctrl+click rất khó dùng).
- ✗ Bỏ ô tìm với danh sách hơn 10 mục.
- ✗ Chặn bỏ chọn mà không hướng dẫn rõ.
- ✗ Đóng dropdown sau mỗi lần chọn.
- ✗ Hiện hơn năm tag (dùng badge "+N" cho phần dư).

### Accessibility

- ✓ Input là combobox với đúng các ARIA state.
- ✓ Dropdown là listbox cho phép chọn nhiều.
- ✓ Mỗi lựa chọn có `aria-selected`.
- ✓ Theo dõi focus bằng `aria-activedescendant`.
- ✓ Thông báo thay đổi lựa chọn bằng `aria-live`.
- ✗ Ẩn tag đã chọn với trình đọc màn hình.
- ✗ Bỏ `aria-selected` trên các lựa chọn.
- ✗ Chỉ thể hiện trạng thái chọn bằng hình ảnh.

### Visual design

- ✓ Tag rõ ràng, tương phản cao.
- ✓ Lựa chọn đã chọn có dấu tick nhẹ.
- ✓ Trạng thái đã chọn khác biệt rõ.
- ✓ Màu của tag và dropdown thống nhất.
- ✗ Thu nhỏ nút xoá dưới kích thước chạm.
- ✗ Chỉ dùng màu để thể hiện đã chọn.
- ✗ Tag quá nặng nề về thị giác.

### Layout & positioning

- ✓ Tag tự xuống dòng khi chọn thêm.
- ✓ Dropdown căn dưới input.
- ✓ Lật dropdown lên trên để không tràn màn hình.
- ✓ Dùng bottom sheet trên mobile.
- ✗ Để vùng tag cao mãi không có giới hạn.
- ✗ Hiện dropdown thành danh sách ngang.

## Pattern liên quan

- [Tag input](oxu-forms-tag-input.md)
- [Search field](oxu-forms-search-field.md)
- [Date input](oxu-forms-date-input.md)
