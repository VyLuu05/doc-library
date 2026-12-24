---
title: Filter panel
category: Data Display
description: Filter panel giúp người dùng B2B thu hẹp tập dữ liệu lớn, luôn thấy các bộ lọc đang bật, và tinh chỉnh kết quả một cách tự tin.
updatedAt: 2026-12-24
tags: [OXU, Data Display, User flow]
status: published
order: 52
series: Data Display
---

## Tổng quan

Filter panel giúp người dùng B2B **thu hẹp tập dữ liệu lớn**, luôn thấy các bộ lọc đang bật, và tinh chỉnh kết quả một cách tự tin. Dùng khi nhóm cần tìm nhanh, lọc danh mục rõ ràng và lối thoát dễ đoán.

## Khi nào dùng

### Nên dùng khi

- ✓ Tìm kiếm và lọc danh mục.
- ✓ Giới hạn phạm vi phân tích.
- ✓ Thu hẹp bảng và danh sách.

### Không nên dùng khi

- ✗ Tập dữ liệu nhỏ, lướt mắt là thấy.
- ✗ Chỉ một hoặc hai bộ lọc: dùng dropdown hoặc chip ngay trên trang.
- ✗ Tác vụ tạo mới hoặc chỉnh sửa.

## Best practices

### Content

- ✓ Sắp bộ lọc theo mức độ hay dùng. ![Nên: Sắp bộ lọc theo mức độ hay dùng.](images/filter-panel/do-sap-bo-loc-theo-muc-do.png)
- ✓ Hiện số kết quả cạnh mỗi lựa chọn. ![Nên: Hiện số kết quả cạnh mỗi lựa chọn.](images/filter-panel/do-hien-so-ket-qua-canh-moi.png)
- ✓ Hiện bộ lọc đang bật thành chip có thể xoá, kèm Clear all. ![Nên: Hiện bộ lọc đang bật thành chip có thể xoá, kèm Clear all.](images/filter-panel/do-hien-bo-loc-dang-bat-thanh.png)
- ✗ Hiện bộ lọc trả về 0 kết quả mà không đánh dấu. ![Không nên: Hiện bộ lọc trả về 0 kết quả mà không đánh dấu.](images/filter-panel/dont-hien-bo-loc-tra-ve-0.png)
- ✗ Đặt tên bộ lọc khó hiểu. ![Không nên: Đặt tên bộ lọc khó hiểu.](images/filter-panel/dont-dat-ten-bo-loc-kho-hieu.png)
- ✗ Reset bộ lọc khi người dùng chuyển trang hoặc sắp xếp. ![Không nên: Reset bộ lọc khi người dùng chuyển trang hoặc sắp xếp.](images/filter-panel/dont-reset-bo-loc-khi-nguoi-dung.png)

### Accessibility

- ✓ Gom các lựa chọn trong `fieldset` có `legend`. ![Nên: Gom các lựa chọn trong fieldset có legend.](images/filter-panel/do-gom-cac-lua-chon-trong-fieldset.png)
- ✓ Thông báo số kết quả sau khi thay đổi. ![Nên: Thông báo số kết quả sau khi thay đổi.](images/filter-panel/do-thong-bao-so-ket-qua-sau.png)
- ✓ Hỗ trợ đầy đủ bàn phím. ![Nên: Hỗ trợ đầy đủ bàn phím.](images/filter-panel/do-ho-tro-day-du-ban-phim.png)
- ✗ Chuyển focus khi kết quả cập nhật. ![Không nên: Chuyển focus khi kết quả cập nhật.](images/filter-panel/dont-chuyen-focus-khi-ket-qua-cap.png)
- ✗ Chỉ dùng màu để thể hiện bộ lọc đã chọn. ![Không nên: Chỉ dùng màu để thể hiện bộ lọc đã chọn.](images/filter-panel/dont-chi-dung-mau-de-the-hien.png)

### Visual design

- ✓ Nhóm có thể thu gọn, tiêu đề rõ ràng. ![Nên: Nhóm có thể thu gọn, tiêu đề rõ ràng.](images/filter-panel/do-nhom-co-the-thu-gon-tieu.png)
- ✓ Trạng thái loading khi kết quả đang cập nhật. ![Nên: Trạng thái loading khi kết quả đang cập nhật.](images/filter-panel/do-trang-thai-loading-khi-ket-qua.png)
- ✗ Mặc định mở hết mọi bộ lọc. ![Không nên: Mặc định mở hết mọi bộ lọc.](images/filter-panel/dont-mac-dinh-mo-het-moi-bo.png)
- ✗ Nhồi panel bằng các bộ lọc ít dùng. ![Không nên: Nhồi panel bằng các bộ lọc ít dùng.](images/filter-panel/dont-nhoi-panel-bang-cac-bo-loc.png)

### Behavior

- ✓ Trên desktop, áp dụng bộ lọc ngay. ![Nên: Trên desktop, áp dụng bộ lọc ngay.](images/filter-panel/do-tren-desktop-ap-dung-bo-loc.png)
- ✓ Trên mobile, dùng nút Apply trong filter sheet. ![Nên: Trên mobile, dùng nút Apply trong filter sheet.](images/filter-panel/do-tren-mobile-dung-nut-apply-trong.png)
- ✓ Lưu bộ lọc trên URL để chia sẻ được. ![Nên: Lưu bộ lọc trên URL để chia sẻ được.](images/filter-panel/do-luu-bo-loc-tren-url-de.png)
- ✗ Trộn kiểu áp dụng ngay và kiểu bấm Apply trong cùng một panel. ![Không nên: Trộn kiểu áp dụng ngay và kiểu bấm Apply trong cùng một panel.](images/filter-panel/dont-tron-kieu-ap-dung-ngay-va.png)
- ✗ Mất bộ lọc khi người dùng quay lại. ![Không nên: Mất bộ lọc khi người dùng quay lại.](images/filter-panel/dont-mat-bo-loc-khi-nguoi-dung.png)

### Layout & positioning

- ✓ Desktop đặt panel bên trái. ![Nên: Desktop đặt panel bên trái.](images/filter-panel/do-desktop-dat-panel-ben-trai.png)
- ✓ Mobile mở bộ lọc trong bottom sheet hoặc toàn màn hình. ![Nên: Mobile mở bộ lọc trong bottom sheet hoặc toàn màn hình.](images/filter-panel/do-mobile-mo-bo-loc-trong-bottom.png)
- ✗ Để panel đẩy kết quả xuống dưới màn hình đầu. Ẩn bộ lọc đang bật trên mobile. ![Không nên: Để panel đẩy kết quả xuống dưới màn hình đầu. Ẩn bộ lọc đang bật trên mobile.](images/filter-panel/dont-de-panel-day-ket-qua-xuong.png)

## Pattern liên quan

- [Data table](oxu-data-data-table.md)
- [oxu-forms-search-field](oxu-forms-search-field.md)
- [oxu-forms-multi-select-input](oxu-forms-multi-select-input.md)
