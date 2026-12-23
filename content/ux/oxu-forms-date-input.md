---
title: Date input
category: Forms
description: Date input cho phép nhập nhanh một ngày đã biết, bằng trường ngày native hoặc định dạng có cấu trúc như MM/DD/YYYY.
updatedAt: 2026-12-23
tags: [OXU, Forms, User flow]
status: published
order: 31
series: Forms
---

## Tổng quan

Date input cho phép nhập nhanh **một ngày đã biết**, bằng trường ngày native hoặc định dạng có cấu trúc như MM/DD/YYYY. Dùng khi gõ bằng bàn phím nhanh hơn chọn trên lịch, ví dụ ngày sinh hoặc ngày hết hạn.

> Lưu ý: trang gốc lấy MM/DD/YYYY làm ví dụ. Bài UX Writing (2) quy định OXU viết tháng bằng chữ, và chỉ dùng dd/mm/yyyy trong bảng dữ liệu và file export. Khi thiết kế ô nhập ngày cho OXU, nên thống nhất định dạng với nhóm UX Writing trước.

## Khi nào dùng

### Nên dùng khi

- ✓ **Ngày đã biết chính xác:** ngày sinh, ngày hết hạn hộ chiếu, ngày hết hạn thẻ.
- ✓ **Ngày trong quá khứ xa:** sự kiện hoặc hồ sơ cũ, nơi lật lịch rất mất công.
- ✓ **Nhập tuổi hoặc khoảng thời gian:** khi người dùng biết chính xác ngày, không cần xem lịch.
- ✓ **Nhập liệu nhiều lần:** form có nhiều ngày cần nhập nhanh.
- ✓ **Ngày sinh:** người dùng luôn biết, không cần lịch.

### Không nên dùng khi

- ✗ **Lên lịch và đặt hẹn:** dùng Date picker để thấy lịch trống và ngữ cảnh.
- ✗ **Chọn ngày tương đối** ("Next Monday", "In 3 weeks"): dùng ngôn ngữ tự nhiên hoặc date picker.
- ✗ **Khoảng ngày:** dùng component Date range.
- ✗ **Cần nhìn thấy các ngày xung quanh:** dạng lịch hữu ích hơn.

## Best practices

### Content & usability

- ✓ Hiện định dạng mong đợi gần trường nhập.
- ✓ Dùng `<input type="date">` khi phù hợp với quy trình.
- ✓ Đặt giới hạn min và max rõ ràng.
- ✓ Với ô nhập tách phần, tự nhảy ô và kiểm tra cả ngày.
- ✗ Bắt người dùng đoán định dạng.
- ✗ Bắt nhập YYYY-MM-DD trong form thông thường.
- ✗ Chặn gõ ngày trực tiếp.
- ✗ Dùng lịch cho ngày đã biết như ngày sinh.

### Accessibility

- ✓ Gắn nhãn bằng thuộc tính `for`.
- ✓ Gom các phần bằng `<fieldset>` và `<legend>`.
- ✓ Thêm `aria-label` cho từng phần.
- ✓ Thông báo lỗi bằng `aria-live="polite"`.
- ✓ Hỗ trợ di chuyển bằng phím mũi tên.
- ✗ Chỉ để định dạng trong placeholder. Ẩn ký tự ngăn cách với công nghệ hỗ trợ.
- ✗ Tự nhảy ô mà focus không đoán được.

### Visual design

- ✓ Giống style text field của hệ thống.
- ✓ Dấu gạch chéo hoặc chấm rõ nhưng nhẹ.
- ✓ Làm nổi phần đang được nhập.
- ✓ Lỗi dùng màu kèm icon hoặc chữ.
- ✗ Ẩn nút xoá native.
- ✗ Cỡ chữ dưới 16px trên mobile.

### Layout & positioning

- ✓ Gợi ý định dạng đặt dưới trường.
- ✓ Các phần ngày nằm trên một dòng.
- ✓ Lỗi hiện dưới ô nhập.
- ✗ Để ô năm rộng bằng ô ngày và tháng.
- ✗ Gắn nhãn riêng cho từng phần (dùng một legend cho cả nhóm).

## Pattern liên quan

- [Code confirmation](oxu-forms-code-confirmation.md)
- [Multi-select input](oxu-forms-multi-select-input.md)
- [File input](oxu-forms-file-input.md)
