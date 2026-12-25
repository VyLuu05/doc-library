---
title: Number input
category: Form controls
description: Number input cho phép nhập giá trị số, bằng stepper hoặc gõ trực tiếp, khi có giá trị mặc định hợp lý.
updatedAt: 2026-12-25
tags: [OXU, UI Components, Form controls]
status: published
order: 117
series: Form controls
---

## Tổng quan

Number input cho phép người dùng nhập giá trị số. Người dùng có thể chỉnh một giá trị mặc định bằng **stepper** hoặc gõ số trực tiếp.

## Biến thể

Component này chỉ có một biến thể mặc định.

## Trạng thái

| Trạng thái | Mô tả |
| --- | --- |
| Default | Trường trống, sẵn sàng nhập. |
| Hover | Con trỏ đang ở trên trường. |
| Focused | Trường đang hoạt động và có focus ring nhìn thấy được. |
| Filled | Trường đã có giá trị. |
| Error | Giá trị không hợp lệ. Thông báo lỗi giải thích cách sửa. |
| Disabled | Trường không khả dụng, không sửa được. |
| Min / max reached | Nút stepper tương ứng bị vô hiệu. |

## Best practices

### Nên dùng khi

- ✓ Có giá trị mặc định hợp lý mà phần lớn người dùng không cần đổi. ![Nên: Có giá trị mặc định hợp lý mà phần lớn người dùng không cần đổi.](images/number-input/do-co-gia-tri-mac-dinh-hop.png)
- ✓ Người dùng cũng có thể gõ giá trị trực tiếp, không chỉ dùng stepper. ![Nên: Người dùng cũng có thể gõ giá trị trực tiếp, không chỉ dùng stepper.](images/number-input/do-nguoi-dung-cung-co-the-go.png)
- ✓ Thay đổi dự kiến nhỏ và theo bước nguyên. ![Nên: Thay đổi dự kiến nhỏ và theo bước nguyên.](images/number-input/do-thay-doi-du-kien-nho-va.png)

### Không nên dùng khi

- ✗ Giá trị biến động lớn và không có mặc định phù hợp (ví dụ tuổi). Hãy dùng text input. ![Không nên: Giá trị biến động lớn và không có mặc định phù hợp (ví dụ tuổi). Hãy dùng text input.](images/number-input/dont-gia-tri-bien-dong-lon-va.png)
- ✗ Giá trị không phải số lượng, như số hộ chiếu, mã bưu chính hoặc số tài khoản ngân hàng. Hãy dùng text input. ![Không nên: Giá trị không phải số lượng, như số hộ chiếu, mã bưu chính hoặc số tài khoản ngân hàng. Hãy dùng text input.](images/number-input/dont-gia-tri-khong-phai-so-luong.png)
- ✗ Dùng placeholder trong number input. ![Không nên: Dùng placeholder trong number input.](images/number-input/dont-dung-placeholder-trong-number-input.png)

### Accessibility

- ✓ Liên kết nhãn với trường. ![Nên: Liên kết nhãn với trường.](images/number-input/do-lien-ket-nhan-voi-truong.png)
- ✓ Nút stepper cần tên truy cập được, như “Increase quantity”. ![Nên: Nút stepper cần tên truy cập được, như “Increase quantity”.](images/number-input/do-nut-stepper-can-ten-truy-cap.png)
- ✓ Hỗ trợ phím mũi tên để đổi giá trị. ![Nên: Hỗ trợ phím mũi tên để đổi giá trị.](images/number-input/do-ho-tro-phim-mui-ten-de.png)

## Pattern liên quan

- [Text input](oxu-comp-text-input.md)
- [Slider](oxu-comp-slider.md)
- [Form](oxu-comp-form.md)
