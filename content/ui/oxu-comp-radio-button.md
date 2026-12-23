---
title: Radio Button
category: Form controls
description: Radio Button cho phép chọn đúng một lựa chọn trong một nhóm các lựa chọn loại trừ nhau.
updatedAt: 2026-12-23
tags: [OXU, UI Components, Form controls]
status: published
order: 111
series: Form controls
---

## Tổng quan

Radio button cho phép người dùng chọn **một** lựa chọn trong một nhóm các lựa chọn loại trừ nhau. Giữ nhãn rõ ràng, dễ lướt, và làm lựa chọn đã chọn nổi bật hơn các lựa chọn còn lại.

## Biến thể

Component này chỉ có một biến thể mặc định.

## Trạng thái

| Trạng thái | Mô tả |
| --- | --- |
| Unselected | Lựa chọn chưa được chọn. |
| Selected | Lựa chọn đã được chọn. |
| Hover / Focused | Style hover và focus ring nhìn thấy được. |
| Error | Lựa chọn bắt buộc chưa được chọn. |
| Disabled | Lựa chọn không khả dụng. |

## Best practices

### Khi nào dùng

- ✓ Dùng khi chỉ được chọn một lựa chọn trong danh sách, ví dụ một lựa chọn bắt buộc.
- ✓ Dùng radio button cho 5 lựa chọn trở xuống; danh sách dài hơn thì dùng dropdown.
- ✗ Dùng radio button khi người dùng được chọn nhiều lựa chọn.
- ✗ Cho phép chọn nhiều mục trong một nhóm radio.
- ✗ Lồng radio button vào nhau.

### Nhãn

- ✓ Viết nhãn ngắn, mang nghĩa khẳng định.
- ✓ Thêm “None” hoặc “Other” khi người dùng cần một lựa chọn dự phòng.
- ✗ Dùng nhãn dài, dạng câu hỏi hoặc phủ định.
- ✗ Bỏ nhãn lựa chọn, kể cả khi lựa chọn có vẻ tự giải thích được.

### Khoảng cách

- ✓ Giữ khoảng cách 32 px với các component xung quanh.

### Accessibility

- ✓ Nhóm các lựa chọn trong `fieldset` có `legend`.
- ✓ Mỗi lựa chọn cần nhãn nhìn thấy được và click được.
- ✓ Phím mũi tên di chuyển giữa các lựa chọn trong nhóm.

## Pattern liên quan

- [Checkbox](oxu-comp-checkbox.md)
- [Select group](oxu-comp-select-group.md)
- [Dropdown](oxu-comp-dropdown.md)
