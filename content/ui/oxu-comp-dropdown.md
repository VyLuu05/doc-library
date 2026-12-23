---
title: Dropdown
category: Form controls
description: Dropdown là danh sách để chọn một hoặc nhiều lựa chọn, dùng cho form và lọc nội dung.
updatedAt: 2026-12-23
tags: [OXU, UI Components, Form controls]
status: published
order: 114
series: Form controls
---

## Tổng quan

Dropdown là danh sách để người dùng chọn một hoặc nhiều lựa chọn. Dropdown dùng để nhận dữ liệu trong form và để lọc nội dung.

## Biến thể

| Biến thể | Cách dùng |
| --- | --- |
| Single selection | Người dùng chọn một lựa chọn trong danh sách. |
| Multiple selection | Người dùng chọn một hoặc nhiều lựa chọn. Các lựa chọn đã chọn hiện thành tag trong trường và bỏ được bằng icon xoá. |

## Trạng thái

| Trạng thái | Mô tả |
| --- | --- |
| Default | Đang đóng, hiện nhãn hoặc placeholder. |
| Hover | Con trỏ đang ở trên trường. |
| Focused | Focus ring nhìn thấy được. |
| Open | Danh sách lựa chọn đang hiện. |
| Selected | Hiện giá trị đã chọn, hoặc các tag với multi-select. |
| Error | Lựa chọn không hợp lệ hoặc còn thiếu. |
| Disabled | Dropdown không khả dụng. |

## Cách dùng

Với danh sách dài, bắt đầu cuộn sau lựa chọn thứ sáu. Có thể điều chỉnh theo trường hợp, nhưng luôn hiện khoảng 50% lựa chọn cuối cùng để báo hiệu còn nội dung bên dưới.

## Best practices

### Khi nào dùng

- ✓ Dùng dropdown cho danh sách lựa chọn dài hoặc khi thiếu chỗ.
- ✗ Dùng dropdown cho chỉ hai lựa chọn; hãy dùng radio button.
- ✗ Trộn dropdown single-select và multi-select trong cùng một nhóm.

### Bố cục

- ✓ Canh khung trường theo grid.
- ✓ Giữ 32 px giữa các dropdown để có chỗ cho helper text và thông báo lỗi.
- ✗ Để trường hoặc chữ trong trường phá vỡ canh lề grid.

### Nội dung

- ✓ Dùng nhãn rõ ràng mô tả các lựa chọn có sẵn.
- ✓ Dùng helper text cho hướng dẫn không quan trọng.
- ✓ Giữ nhãn lựa chọn ngắn để tránh xuống dòng.
- ✗ Dùng nhãn, helper text hoặc thông báo lỗi dài hoặc bị cắt.
- ✗ Cắt chữ của lựa chọn; làm dropdown đủ rộng để hiện đầy đủ.

### Accessibility

- ✓ Liên kết nhãn với trường.
- ✓ Hỗ trợ phím mũi tên để di chuyển qua các lựa chọn, Enter để chọn và Esc để đóng.
- ✓ Thông báo giá trị đã chọn và số mục đã chọn với multi-select.
- ✓ Liên kết helper text và thông báo lỗi với trường.

## Pattern liên quan

- [Multi-select input](oxu-forms-multi-select-input.md)
- [Radio Button](oxu-comp-radio-button.md)
- [Text input](oxu-comp-text-input.md)
