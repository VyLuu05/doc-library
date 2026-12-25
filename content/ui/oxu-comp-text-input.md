---
title: Text input
category: Form controls
description: Text input cho phép nhập chữ trong form, với nhãn, icon tuỳ chọn, helper text và các trạng thái validation.
updatedAt: 2026-12-25
tags: [OXU, UI Components, Form controls]
status: published
order: 115
series: Form controls
---

## Tổng quan

Text input cho phép người dùng nhập chữ, thường dùng trong form. Một text input gồm nhãn, chữ nhập, icon tuỳ chọn và helper text tuỳ chọn. Dùng các trạng thái success, error và warning để hiện kết quả validation.

Các kiểu nhập được hỗ trợ: Text, Email address, Number, Telephone, Password.

## Biến thể

| Biến thể | Cách dùng |
| --- | --- |
| Without icon | Text input mặc định. |
| With leading icon | Một icon bên trái. |
| With trailing icon | Một icon bên phải. Không bao giờ dùng cùng lúc icon trái và icon phải. |

## Trạng thái

| Trạng thái | Mô tả |
| --- | --- |
| Default | Trường trống, sẵn sàng nhập. |
| Hover | Con trỏ đang ở trên trường. |
| Focused | Trường đang hoạt động và có focus ring nhìn thấy được. |
| Filled | Trường đã có giá trị. |
| Error | Giá trị không hợp lệ. Thông báo lỗi giải thích cách sửa. |
| Disabled | Trường không khả dụng, không sửa được. |
| Success / Warning | Validation đạt, hoặc giá trị có thể cần chú ý. |

## Best practices

### Kích thước và bố cục

- ✓ Đặt độ rộng trường theo độ dài dự kiến của nội dung. Dùng text area cho chữ nhiều dòng. ![Nên: Đặt độ rộng trường theo độ dài dự kiến của nội dung. Dùng text area cho chữ nhiều dòng.](images/text-input/do-dat-do-rong-truong-theo-do.png)
- ✓ Giữ khoảng cách dọc 32 px giữa các text input để có chỗ cho helper text và thông báo lỗi. ![Nên: Giữ khoảng cách dọc 32 px giữa các text input để có chỗ cho helper text và thông báo lỗi.](images/text-input/do-giu-khoang-cach-doc-32-px.png)
- ✓ Chỉ dùng một icon, bên trái hoặc bên phải. ![Nên: Chỉ dùng một icon, bên trái hoặc bên phải.](images/text-input/do-chi-dung-mot-icon-ben-trai.png)

### Nội dung

- ✓ Dùng nhãn và helper text để hướng dẫn: hướng dẫn thiết yếu trong nhãn, chi tiết bổ sung trong helper text. ![Nên: Dùng nhãn và helper text để hướng dẫn: hướng dẫn thiết yếu trong nhãn, chi tiết bổ sung trong helper text.](images/text-input/do-dung-nhan-va-helper-text-de.png)
- ✗ Hỏi thông tin không cần thiết. ![Không nên: Hỏi thông tin không cần thiết.](images/text-input/dont-hoi-thong-tin-khong-can-thiet.png)
- ✗ Cắt nhãn, helper text hoặc thông báo lỗi. ![Không nên: Cắt nhãn, helper text hoặc thông báo lỗi.](images/text-input/dont-cat-nhan-helper-text-hoac-thong.png)
- ✗ Dùng nhãn hoặc helper text nhiều dòng. ![Không nên: Dùng nhãn hoặc helper text nhiều dòng.](images/text-input/dont-dung-nhan-hoac-helper-text-nhieu.png)

### Nhập số

- ✓ Với nội dung là số, hiện bàn phím số trên mobile. Dùng number input khi phù hợp. ![Nên: Với nội dung là số, hiện bàn phím số trên mobile. Dùng number input khi phù hợp.](images/text-input/do-voi-noi-dung-la-so-hien.png)

### Accessibility

- ✓ Mỗi trường cần nhãn nhìn thấy được; không dùng placeholder làm nhãn. ![Nên: Mỗi trường cần nhãn nhìn thấy được; không dùng placeholder làm nhãn.](images/text-input/do-moi-truong-can-nhan-nhin-thay.png)
- ✓ Liên kết helper text và thông báo lỗi với trường. ![Nên: Liên kết helper text và thông báo lỗi với trường.](images/text-input/do-lien-ket-helper-text-va-thong.png)
- ✓ Dùng đúng `type` và thuộc tính `autocomplete`. ![Nên: Dùng đúng type và thuộc tính autocomplete.](images/text-input/do-dung-dung-type-va-thuoc-tinh.png)

## Pattern liên quan

- [Text Area](oxu-comp-text-area.md)
- [Number input](oxu-comp-number-input.md)
- [Form](oxu-comp-form.md)
