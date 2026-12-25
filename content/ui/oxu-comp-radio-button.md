---
title: Radio Button
category: Form controls
description: Radio Button cho phép chọn đúng một lựa chọn trong một nhóm các lựa chọn loại trừ nhau.
updatedAt: 2026-12-25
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

- ✓ Dùng khi chỉ được chọn một lựa chọn trong danh sách, ví dụ một lựa chọn bắt buộc. ![Nên: Dùng khi chỉ được chọn một lựa chọn trong danh sách, ví dụ một lựa chọn bắt buộc.](images/radio-button/do-dung-khi-chi-duoc-chon-mot.png)
- ✓ Dùng radio button cho 5 lựa chọn trở xuống; danh sách dài hơn thì dùng dropdown. ![Nên: Dùng radio button cho 5 lựa chọn trở xuống; danh sách dài hơn thì dùng dropdown.](images/radio-button/do-dung-radio-button-cho-5-lua.png)
- ✗ Dùng radio button khi người dùng được chọn nhiều lựa chọn. ![Không nên: Dùng radio button khi người dùng được chọn nhiều lựa chọn.](images/radio-button/dont-dung-radio-button-khi-nguoi-dung.png)
- ✗ Cho phép chọn nhiều mục trong một nhóm radio. ![Không nên: Cho phép chọn nhiều mục trong một nhóm radio.](images/radio-button/dont-cho-phep-chon-nhieu-muc-trong.png)
- ✗ Lồng radio button vào nhau. ![Không nên: Lồng radio button vào nhau.](images/radio-button/dont-long-radio-button-vao-nhau.png)

### Nhãn

- ✓ Viết nhãn ngắn, mang nghĩa khẳng định. ![Nên: Viết nhãn ngắn, mang nghĩa khẳng định.](images/radio-button/do-viet-nhan-ngan-mang-nghia-khang.png)
- ✓ Thêm “None” hoặc “Other” khi người dùng cần một lựa chọn dự phòng. ![Nên: Thêm “None” hoặc “Other” khi người dùng cần một lựa chọn dự phòng.](images/radio-button/do-them-none-hoac-other-khi-nguoi.png)
- ✗ Dùng nhãn dài, dạng câu hỏi hoặc phủ định. ![Không nên: Dùng nhãn dài, dạng câu hỏi hoặc phủ định.](images/radio-button/dont-dung-nhan-dai-dang-cau-hoi.png)
- ✗ Bỏ nhãn lựa chọn, kể cả khi lựa chọn có vẻ tự giải thích được. ![Không nên: Bỏ nhãn lựa chọn, kể cả khi lựa chọn có vẻ tự giải thích được.](images/radio-button/dont-bo-nhan-lua-chon-ke-ca.png)

### Khoảng cách

- ✓ Giữ khoảng cách 32 px với các component xung quanh. ![Nên: Giữ khoảng cách 32 px với các component xung quanh.](images/radio-button/do-giu-khoang-cach-32-px-voi.png)

### Accessibility

- ✓ Nhóm các lựa chọn trong `fieldset` có `legend`. ![Nên: Nhóm các lựa chọn trong fieldset có legend.](images/radio-button/do-nhom-cac-lua-chon-trong-fieldset.png)
- ✓ Mỗi lựa chọn cần nhãn nhìn thấy được và click được. ![Nên: Mỗi lựa chọn cần nhãn nhìn thấy được và click được.](images/radio-button/do-moi-lua-chon-can-nhan-nhin.png)
- ✓ Phím mũi tên di chuyển giữa các lựa chọn trong nhóm. ![Nên: Phím mũi tên di chuyển giữa các lựa chọn trong nhóm.](images/radio-button/do-phim-mui-ten-di-chuyen-giua.png)

## Pattern liên quan

- [Checkbox](oxu-comp-checkbox.md)
- [Select group](oxu-comp-select-group.md)
- [Dropdown](oxu-comp-dropdown.md)
