---
title: Search field
category: Forms
description: Search field giúp người dùng tìm nhanh nội dung hoặc lệnh, với ô nhập rõ ràng và lối thoát khi không tìm thấy.
updatedAt: 2026-12-24
tags: [OXU, Forms, User flow]
status: published
order: 34
series: Forms
---

## Tổng quan

Search field giúp người dùng **tìm nhanh nội dung hoặc lệnh**, với ô nhập rõ ràng và lối thoát khi không tìm thấy. Dùng cho tìm kiếm toàn trang, nơi tốc độ, sự rõ ràng và khả năng kiểm soát quan trọng.

## Khi nào dùng

### Nên dùng khi

- ✓ Tìm nội dung trên toàn trang.
- ✓ Lọc trong phạm vi một bảng hoặc danh sách.
- ✓ Tra nhanh một lệnh hoặc đối tượng.

### Không nên dùng khi

- ✗ Danh sách ngắn (dưới khoảng 10 mục) mà người dùng lướt mắt là thấy.
- ✗ Lọc theo danh mục cố định: dùng Filter panel.
- ✗ Chọn một giá trị trong form: dùng dropdown hoặc combobox.

## Best practices

### Content

- ✓ Placeholder có ví dụ rõ ràng, như "Search orders, customers…". ![Nên: Placeholder có ví dụ rõ ràng, như "Search orders, customers…".](images/search-field/do-placeholder-co-vi-du-ro-rang.png)
- ✓ Hiện tìm kiếm gần đây và gợi ý khi ô trống. ![Nên: Hiện tìm kiếm gần đây và gợi ý khi ô trống.](images/search-field/do-hien-tim-kiem-gan-day-va.png)
- ✓ Thông báo không có kết quả kèm bước tiếp theo. ![Nên: Thông báo không có kết quả kèm bước tiếp theo.](images/search-field/do-thong-bao-khong-co-ket-qua.png)
- ✗ Dùng placeholder làm nhãn duy nhất. ![Không nên: Dùng placeholder làm nhãn duy nhất.](images/search-field/dont-dung-placeholder-lam-nhan-duy-nhat.png)
- ✗ Hiện màn hình trống khi không có kết quả. ![Không nên: Hiện màn hình trống khi không có kết quả.](images/search-field/dont-hien-man-hinh-trong-khi-khong.png)
- ✗ Xoá từ khoá sau khi kết quả tải xong. ![Không nên: Xoá từ khoá sau khi kết quả tải xong.](images/search-field/dont-xoa-tu-khoa-sau-khi-ket.png)

### Accessibility

- ✓ Dùng `role="search"` và input có nhãn. ![Nên: Dùng role="search" và input có nhãn.](images/search-field/do-dung-role-search-va-input-co.png)
- ✓ Hỗ trợ phím mũi tên trong danh sách gợi ý và Esc để đóng. ![Nên: Hỗ trợ phím mũi tên trong danh sách gợi ý và Esc để đóng.](images/search-field/do-ho-tro-phim-mui-ten-trong.png)
- ✓ Thông báo số lượng kết quả. ![Nên: Thông báo số lượng kết quả.](images/search-field/do-thong-bao-so-luong-ket-qua.png)
- ✗ Bỏ trạng thái focus. ![Không nên: Bỏ trạng thái focus.](images/search-field/dont-bo-trang-thai-focus.png)
- ✗ Chuyển focus đi chỗ khác khi người dùng đang gõ. ![Không nên: Chuyển focus đi chỗ khác khi người dùng đang gõ.](images/search-field/dont-chuyen-focus-di-cho-khac-khi.png)
- ✗ Nút tìm chỉ có icon mà không có tên truy cập được. ![Không nên: Nút tìm chỉ có icon mà không có tên truy cập được.](images/search-field/dont-nut-tim-chi-co-icon-ma.png)

### Visual design

- ✓ Có icon tìm kiếm và nút xoá (×). ![Nên: Có icon tìm kiếm và nút xoá (×).](images/search-field/do-co-icon-tim-kiem-va-nut.png)
- ✓ Làm nổi phần chữ khớp trong gợi ý. ![Nên: Làm nổi phần chữ khớp trong gợi ý.](images/search-field/do-lam-noi-phan-chu-khop-trong.png)
- ✓ Trạng thái loading khi kết quả chậm. ![Nên: Trạng thái loading khi kết quả chậm.](images/search-field/do-trang-thai-loading-khi-ket-qua.png)
- ✗ Ô quá hẹp so với từ khoá thường gặp. ![Không nên: Ô quá hẹp so với từ khoá thường gặp.](images/search-field/dont-o-qua-hep-so-voi-tu.png)
- ✗ Nhồi quá nhiều icon hoặc badge vào ô. ![Không nên: Nhồi quá nhiều icon hoặc badge vào ô.](images/search-field/dont-nhoi-qua-nhieu-icon-hoac-badge.png)

### Behavior

- ✓ Debounce tìm kiếm trực tiếp (khoảng 300ms). ![Nên: Debounce tìm kiếm trực tiếp (khoảng 300ms).](images/search-field/do-debounce-tim-kiem-truc-tiep-khoang.png)
- ✓ Enter để tìm. ![Nên: Enter để tìm.](images/search-field/do-enter-de-tim.png)
- ✓ Giữ bộ lọc và từ khoá khi người dùng quay lại. ![Nên: Giữ bộ lọc và từ khoá khi người dùng quay lại.](images/search-field/do-giu-bo-loc-va-tu-khoa.png)
- ✗ Tìm sau mỗi lần gõ phím mà không debounce. ![Không nên: Tìm sau mỗi lần gõ phím mà không debounce.](images/search-field/dont-tim-sau-moi-lan-go-phim.png)
- ✗ Reset bộ lọc khi từ khoá thay đổi. ![Không nên: Reset bộ lọc khi từ khoá thay đổi.](images/search-field/dont-reset-bo-loc-khi-tu-khoa.png)

### Layout & positioning

- ✓ Tìm kiếm toàn cục đặt ở header. ![Nên: Tìm kiếm toàn cục đặt ở header.](images/search-field/do-tim-kiem-toan-cuc-dat-o.png)
- ✓ Tìm trong phạm vi đặt ngay trên danh sách được lọc. ![Nên: Tìm trong phạm vi đặt ngay trên danh sách được lọc.](images/search-field/do-tim-trong-pham-vi-dat-ngay.png)
- ✓ Mở màn hình tìm kiếm toàn màn hình trên mobile. ![Nên: Mở màn hình tìm kiếm toàn màn hình trên mobile.](images/search-field/do-mo-man-hinh-tim-kiem-toan.png)
- ✗ Giấu tìm kiếm toàn cục sau nhiều lần bấm. ![Không nên: Giấu tìm kiếm toàn cục sau nhiều lần bấm.](images/search-field/dont-giau-tim-kiem-toan-cuc-sau.png)
- ✗ Đổi vị trí ô tìm giữa các breakpoint mà không có lý do. ![Không nên: Đổi vị trí ô tìm giữa các breakpoint mà không có lý do.](images/search-field/dont-doi-vi-tri-o-tim-giua.png)

## Pattern liên quan

- [Multi-select input](oxu-forms-multi-select-input.md)
- [Tag input](oxu-forms-tag-input.md)
- [oxu-ux-patterns](oxu-ux-patterns.md)
