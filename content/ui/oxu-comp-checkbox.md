---
title: Checkbox
category: Form controls
description: Checkbox cho phép chọn một hoặc nhiều lựa chọn trong danh sách, hoặc xác nhận rõ ràng như đồng ý điều khoản.
updatedAt: 2026-12-25
tags: [OXU, UI Components, Form controls]
status: published
order: 110
series: Form controls
---

## Tổng quan

Checkbox là control nhập liệu cho phép người dùng chọn một hoặc nhiều lựa chọn trong một danh sách. Checkbox chủ yếu dùng trong form; người dùng có thể chọn bao nhiêu tuỳ ý, từ không mục nào tới tất cả.

Dùng checkbox khi:

- Người dùng cần chọn một hoặc nhiều lựa chọn trong danh sách các mục liên quan.
- Cần người dùng xác nhận rõ ràng, ví dụ đồng ý điều khoản hoặc áp dụng cài đặt.

## Biến thể

| Biến thể | Cách dùng |
| --- | --- |
| Single checkbox | Checkbox đứng riêng, ví dụ để đồng ý điều khoản. |
| Checkbox group | Danh sách các lựa chọn liên quan, có thể kèm checkbox cha để chọn hoặc bỏ chọn tất cả. |

## Trạng thái

| Trạng thái | Mô tả |
| --- | --- |
| Unchecked | Lựa chọn chưa được chọn. |
| Checked | Lựa chọn đã được chọn. |
| Indeterminate | Checkbox cha khi chỉ một số mục con được chọn. |
| Hover / Focused | Style hover và focus ring nhìn thấy được. |
| Error | Checkbox bắt buộc nhưng chưa được chọn. |
| Disabled | Lựa chọn không khả dụng. |

## Best practices

### Danh sách lựa chọn

- ✓ Cho phép chọn một hoặc nhiều lựa chọn; dùng checkbox cha để dễ chọn hoặc bỏ chọn tất cả. ![Nên: Cho phép chọn một hoặc nhiều lựa chọn; dùng checkbox cha để dễ chọn hoặc bỏ chọn tất cả.](images/checkbox/do-cho-phep-chon-mot-hoac-nhieu.png)
- ✗ Dùng toggle (switch) cho danh sách nhiều lựa chọn liên quan. Hãy dùng checkbox: checkbox cho thấy các mục có liên quan và tốn ít chỗ hơn. ![Không nên: Dùng toggle (switch) cho danh sách nhiều lựa chọn liên quan. Hãy dùng checkbox: checkbox cho thấy các mục có liên quan và tốn ít chỗ hơn.](images/checkbox/dont-dung-toggle-switch-cho-danh-sach.png)

### Accessibility

- ✓ Mỗi checkbox cần nhãn nhìn thấy được và click được. ![Nên: Mỗi checkbox cần nhãn nhìn thấy được và click được.](images/checkbox/do-moi-checkbox-can-nhan-nhin-thay.png)
- ✓ Nhóm các checkbox liên quan trong `fieldset` có `legend`. ![Nên: Nhóm các checkbox liên quan trong fieldset có legend.](images/checkbox/do-nhom-cac-checkbox-lien-quan-trong.png)
- ✓ Dùng `aria-checked="mixed"` cho trạng thái indeterminate. ![Nên: Dùng aria-checked="mixed" cho trạng thái indeterminate.](images/checkbox/do-dung-aria-checked-mixed-cho-trang.png)
- ✓ Dùng được hoàn toàn bằng bàn phím (Tab để tới, Enter hoặc Space để kích hoạt) với focus ring nhìn thấy được. ![Nên: Dùng được hoàn toàn bằng bàn phím (Tab để tới, Enter hoặc Space để kích hoạt) với focus ring nhìn thấy được.](images/checkbox/do-dung-duoc-hoan-toan-bang-ban.png)

## Pattern liên quan

- [Radio Button](oxu-comp-radio-button.md)
- [Toggle](oxu-comp-toggle.md)
- [Form](oxu-comp-form.md)
