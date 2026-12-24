---
title: Date input
category: Forms
description: Date input cho phép nhập nhanh một ngày đã biết, bằng trường ngày native hoặc định dạng có cấu trúc như MM/DD/YYYY.
updatedAt: 2026-12-24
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

- ✓ Hiện định dạng mong đợi gần trường nhập. ![Nên: Hiện định dạng mong đợi gần trường nhập.](images/date-input/do-hien-dinh-dang-mong-doi-gan.png)
- ✓ Dùng `<input type="date">` khi phù hợp với quy trình. ![Nên: Dùng <input type="date"> khi phù hợp với quy trình.](images/date-input/do-dung-input-type-date-khi-phu.png)
- ✓ Đặt giới hạn min và max rõ ràng. ![Nên: Đặt giới hạn min và max rõ ràng.](images/date-input/do-dat-gioi-han-min-va-max.png)
- ✓ Với ô nhập tách phần, tự nhảy ô và kiểm tra cả ngày. ![Nên: Với ô nhập tách phần, tự nhảy ô và kiểm tra cả ngày.](images/date-input/do-voi-o-nhap-tach-phan-tu.png)
- ✗ Bắt người dùng đoán định dạng. ![Không nên: Bắt người dùng đoán định dạng.](images/date-input/dont-bat-nguoi-dung-doan-dinh-dang.png)
- ✗ Bắt nhập YYYY-MM-DD trong form thông thường. ![Không nên: Bắt nhập YYYY-MM-DD trong form thông thường.](images/date-input/dont-bat-nhap-yyyy-mm-dd-trong.png)
- ✗ Chặn gõ ngày trực tiếp. ![Không nên: Chặn gõ ngày trực tiếp.](images/date-input/dont-chan-go-ngay-truc-tiep.png)
- ✗ Dùng lịch cho ngày đã biết như ngày sinh. ![Không nên: Dùng lịch cho ngày đã biết như ngày sinh.](images/date-input/dont-dung-lich-cho-ngay-da-biet.png)

### Accessibility

- ✓ Gắn nhãn bằng thuộc tính `for`. ![Nên: Gắn nhãn bằng thuộc tính for.](images/date-input/do-gan-nhan-bang-thuoc-tinh-for.png)
- ✓ Gom các phần bằng `<fieldset>` và `<legend>`. ![Nên: Gom các phần bằng <fieldset> và <legend>.](images/date-input/do-gom-cac-phan-bang-fieldset-va.png)
- ✓ Thêm `aria-label` cho từng phần. ![Nên: Thêm aria-label cho từng phần.](images/date-input/do-them-aria-label-cho-tung-phan.png)
- ✓ Thông báo lỗi bằng `aria-live="polite"`. ![Nên: Thông báo lỗi bằng aria-live="polite".](images/date-input/do-thong-bao-loi-bang-aria-live.png)
- ✓ Hỗ trợ di chuyển bằng phím mũi tên. ![Nên: Hỗ trợ di chuyển bằng phím mũi tên.](images/date-input/do-ho-tro-di-chuyen-bang-phim.png)
- ✗ Chỉ để định dạng trong placeholder. Ẩn ký tự ngăn cách với công nghệ hỗ trợ. ![Không nên: Chỉ để định dạng trong placeholder. Ẩn ký tự ngăn cách với công nghệ hỗ trợ.](images/date-input/dont-chi-de-dinh-dang-trong-placeholder.png)
- ✗ Tự nhảy ô mà focus không đoán được. ![Không nên: Tự nhảy ô mà focus không đoán được.](images/date-input/dont-tu-nhay-o-ma-focus-khong.png)

### Visual design

- ✓ Giống style text field của hệ thống. ![Nên: Giống style text field của hệ thống.](images/date-input/do-giong-style-text-field-cua-he.png)
- ✓ Dấu gạch chéo hoặc chấm rõ nhưng nhẹ. ![Nên: Dấu gạch chéo hoặc chấm rõ nhưng nhẹ.](images/date-input/do-dau-gach-cheo-hoac-cham-ro.png)
- ✓ Làm nổi phần đang được nhập. ![Nên: Làm nổi phần đang được nhập.](images/date-input/do-lam-noi-phan-dang-duoc-nhap.png)
- ✓ Lỗi dùng màu kèm icon hoặc chữ. ![Nên: Lỗi dùng màu kèm icon hoặc chữ.](images/date-input/do-loi-dung-mau-kem-icon-hoac.png)
- ✗ Ẩn nút xoá native. ![Không nên: Ẩn nút xoá native.](images/date-input/dont-an-nut-xoa-native.png)
- ✗ Cỡ chữ dưới 16px trên mobile. ![Không nên: Cỡ chữ dưới 16px trên mobile.](images/date-input/dont-co-chu-duoi-16px-tren-mobile.png)

### Layout & positioning

- ✓ Gợi ý định dạng đặt dưới trường. ![Nên: Gợi ý định dạng đặt dưới trường.](images/date-input/do-goi-y-dinh-dang-dat-duoi.png)
- ✓ Các phần ngày nằm trên một dòng. ![Nên: Các phần ngày nằm trên một dòng.](images/date-input/do-cac-phan-ngay-nam-tren-mot.png)
- ✓ Lỗi hiện dưới ô nhập. ![Nên: Lỗi hiện dưới ô nhập.](images/date-input/do-loi-hien-duoi-o-nhap.png)
- ✗ Để ô năm rộng bằng ô ngày và tháng. ![Không nên: Để ô năm rộng bằng ô ngày và tháng.](images/date-input/dont-de-o-nam-rong-bang-o.png)
- ✗ Gắn nhãn riêng cho từng phần (dùng một legend cho cả nhóm). ![Không nên: Gắn nhãn riêng cho từng phần (dùng một legend cho cả nhóm).](images/date-input/dont-gan-nhan-rieng-cho-tung-phan.png)

## Pattern liên quan

- [Code confirmation](oxu-forms-code-confirmation.md)
- [Multi-select input](oxu-forms-multi-select-input.md)
- [File input](oxu-forms-file-input.md)
