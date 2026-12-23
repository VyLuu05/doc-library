---
title: Form
category: Form controls
description: Form là nhóm control nhập liệu để nhập và sửa dữ liệu: năm thành phần cốt lõi, trạng thái và cách xử lý lỗi.
updatedAt: 2026-12-23
tags: [OXU, UI Components, Form controls]
status: published
order: 121
series: Form controls
---

## Tổng quan

Form là một nhóm control nhập liệu người dùng dùng để nhập và sửa dữ liệu. Form được dựng từ các component nhập liệu (text input, dropdown, checkbox, radio button và các component khác).

## Biến thể

Form không có biến thể riêng.

## Trạng thái

| Trạng thái | Mô tả |
| --- | --- |
| Default | Sẵn sàng nhập liệu. |
| Error | Các trường lỗi hiện thông báo; khi submit, focus chuyển tới lỗi đầu tiên. |
| Submitting | Nút submit hiện trạng thái loading. |
| Success | Xác nhận form đã được gửi. |

## Cách dùng

Giữ form ngắn và tập trung. Chỉ hỏi thông tin có giá trị kinh doanh rõ ràng, và đảm bảo mọi trường bắt buộc đều có lý do.

Form B2B hiệu quả dựa trên năm thành phần cốt lõi:

| Thành phần | Vai trò |
| --- | --- |
| Label | Giải thích rõ từng trường và người dùng cần nhập gì. |
| Input field | Nhận thông tin đúng định dạng, như text input, checkbox hoặc radio button. |
| Helper và error text | Hướng dẫn khi người dùng điền form và giải thích vấn đề khi xảy ra. |
| Action | Cho phép gửi form, kèm hành động phụ tuỳ chọn như Cancel hoặc Clear. |
| Validation | Kiểm tra dữ liệu đã nhập có đúng quy tắc yêu cầu. |

## Best practices

### Nút gửi

- ✓ Giữ CTA bật khi có lỗi. Ví dụ: chọn “Send” sẽ chuyển focus tới trường lỗi đầu tiên, là trường email.
- ✗ Vô hiệu hoá CTA.

### Accessibility

- ✓ Mỗi trường cần nhãn nhìn thấy được; không dùng placeholder làm nhãn.
- ✓ Đánh dấu trường bắt buộc bằng chữ, không chỉ bằng màu hay dấu sao.
- ✓ Khi submit, chuyển focus tới lỗi đầu tiên và liên kết mỗi thông báo lỗi với trường của nó.
- ✓ Giữ thứ tự Tab hợp lý.

## Pattern liên quan

- [Text input](oxu-comp-text-input.md)
- [Checkbox](oxu-comp-checkbox.md)
- [Multi-step wizard](oxu-workflow-multi-step-wizard.md)
