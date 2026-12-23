---
title: Select group
category: Form controls
description: Select group hiển thị các lựa chọn liên quan dưới dạng tile để người dùng so sánh và chọn một.
updatedAt: 2026-12-23
tags: [OXU, UI Components, Form controls]
status: published
order: 113
series: Form controls
---

## Tổng quan

Select group hiển thị các lựa chọn liên quan dưới dạng **tile có thể chọn**, để người dùng so sánh và chọn một. Các lựa chọn loại trừ nhau; dùng select group để làm nổi một lựa chọn duy nhất và giúp so sánh nhanh.

## Biến thể

| Biến thể | Cách dùng |
| --- | --- |
| Vertical selection group | Khuyến nghị cho form control vì dễ lướt và dễ đọc hơn. |
| Horizontal selection group | Chỉ dùng cho ít lựa chọn, thường dưới 4. Nhiều hơn thì dùng bố cục dọc. |

## Trạng thái

| Trạng thái | Mô tả |
| --- | --- |
| Default | Lựa chọn chưa được chọn. |
| Hover / Focused | Style hover và focus ring nhìn thấy được. |
| Selected | Lựa chọn đã chọn được làm nổi rõ ràng. |
| Disabled | Lựa chọn không khả dụng. |

## Best practices

### Khi nào dùng

- ✓ Dùng khi việc so sánh và chuyển giữa các lựa chọn mang lại giá trị.
- ✗ Dùng cho chỉ một lựa chọn.
- ✗ Dùng cho danh sách dài hoặc khi việc chuyển đổi ít giá trị.

### Lựa chọn

- ✓ Chỉ cho phép chọn một.
- ✗ Cho phép chọn nhiều; hãy dùng checkbox.

### Bố cục

- ✓ Luôn hiện tất cả lựa chọn, xuống dòng khi cần.
- ✓ Giữ khoảng cách dọc 32 px với các component khác.
- ✗ Giấu lựa chọn trong thanh cuộn ngang trên viewport nhỏ.

### Accessibility

- ✓ Dùng ngữ nghĩa radio (`role="radiogroup"`) để trình đọc màn hình thông báo đây là lựa chọn duy nhất.
- ✓ Mỗi lựa chọn cần nhãn nhìn thấy được.
- ✓ Dùng được hoàn toàn bằng bàn phím (Tab để tới, Enter hoặc Space để kích hoạt) với focus ring nhìn thấy được.

## Pattern liên quan

- [Radio Button](oxu-comp-radio-button.md)
- [Checkbox](oxu-comp-checkbox.md)
- [Multi-step wizard](oxu-workflow-multi-step-wizard.md)
