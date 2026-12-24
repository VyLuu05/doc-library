---
title: Data table
category: Data Display
description: Data table giúp nhóm lướt, so sánh và thao tác trên tập dữ liệu lớn một cách rõ ràng.
updatedAt: 2026-12-24
tags: [OXU, Data Display, User flow]
status: published
order: 53
series: Data Display
---

## Tổng quan

Data table giúp nhóm **lướt, so sánh và thao tác** trên tập dữ liệu lớn một cách rõ ràng.

## Khi nào dùng

### Nên dùng khi

- ✓ Hiện dữ liệu có cấu trúc với các thuộc tính chính.
- ✓ Giúp nhóm so sánh nhiều mục.
- ✓ Hỗ trợ sắp xếp, lọc và tìm kiếm.
- ✓ Trình bày dữ liệu tài chính, kho, người dùng hoặc phân tích.
- ✓ Làm rõ quan hệ dữ liệu trong dạng lưới.
- ✓ Cho phép bulk action trên nhiều mục.
- ✓ Chuẩn bị dữ liệu để export.

### Không nên dùng khi

- ✗ Mục đơn giản, ít thuộc tính: dùng List view.
- ✗ Cấu trúc phân cấp phức tạp: dùng Tree view.
- ✗ Mục nhiều nội dung: dùng Card grid.
- ✗ Trên mobile mà không có phương án responsive.
- ✗ Cập nhật thời gian thực quan trọng: dùng luồng dữ liệu trực tiếp.
- ✗ Nội dung không có cấu trúc hoặc dạng văn kể.

## Best practices

### Content & header

- ✓ Tiêu đề cột rõ ràng, ngắn gọn. ![Nên: Tiêu đề cột rõ ràng, ngắn gọn.](images/data-table/do-tieu-de-cot-ro-rang-ngan.png)
- ✓ Định dạng ngày nhất quán. ![Nên: Định dạng ngày nhất quán.](images/data-table/do-dinh-dang-ngay-nhat-quan.png)
- ✓ Định dạng số nhất quán. ![Nên: Định dạng số nhất quán.](images/data-table/do-dinh-dang-so-nhat-quan.png)
- ✓ Thêm đơn vị khi cần. ![Nên: Thêm đơn vị khi cần.](images/data-table/do-them-don-vi-khi-can.png)
- ✓ Empty state hướng dẫn rõ ràng. ![Nên: Empty state hướng dẫn rõ ràng.](images/data-table/do-empty-state-huong-dan-ro-rang.png)
- ✗ Dùng tên trường kỹ thuật. ![Không nên: Dùng tên trường kỹ thuật.](images/data-table/dont-dung-ten-truong-ky-thuat.png)
- ✗ Trộn nhiều định dạng ngày. ![Không nên: Trộn nhiều định dạng ngày.](images/data-table/dont-tron-nhieu-dinh-dang-ngay.png)
- ✗ Hiện timestamp thô. ![Không nên: Hiện timestamp thô.](images/data-table/dont-hien-timestamp-tho.png)
- ✗ Để ô trống không rõ nghĩa. ![Không nên: Để ô trống không rõ nghĩa.](images/data-table/dont-de-o-trong-khong-ro-nghia.png)
- ✗ Dùng từ viết tắt không giải thích. ![Không nên: Dùng từ viết tắt không giải thích.](images/data-table/dont-dung-tu-viet-tat-khong-giai.png)

### Interaction & behavior

- ✓ Tiêu đề sắp xếp được, trạng thái sắp xếp rõ ràng. ![Nên: Tiêu đề sắp xếp được, trạng thái sắp xếp rõ ràng.](images/data-table/do-tieu-de-sap-xep-duoc-trang.png)
- ✓ Hiện chiều sắp xếp. ![Nên: Hiện chiều sắp xếp.](images/data-table/do-hien-chieu-sap-xep.png)
- ✓ Hỗ trợ điều hướng bằng bàn phím. ![Nên: Hỗ trợ điều hướng bằng bàn phím.](images/data-table/do-ho-tro-dieu-huong-bang-ban.png)
- ✓ Chọn nhiều hiệu quả. ![Nên: Chọn nhiều hiệu quả.](images/data-table/do-chon-nhieu-hieu-qua.png)
- ✓ Lưu tuỳ chọn của người dùng. ![Nên: Lưu tuỳ chọn của người dùng.](images/data-table/do-luu-tuy-chon-cua-nguoi-dung.png)
- ✓ Phản hồi tức thì. ![Nên: Phản hồi tức thì.](images/data-table/do-phan-hoi-tuc-thi.png)
- ✓ Có Undo cho bulk action phá huỷ. ![Nên: Có Undo cho bulk action phá huỷ.](images/data-table/do-co-undo-cho-bulk-action-pha.png)
- ✓ Xác nhận hoàn tất bằng thông báo. ![Nên: Xác nhận hoàn tất bằng thông báo.](images/data-table/do-xac-nhan-hoan-tat-bang-thong.png)
- ✗ Sắp xếp mà không hiện trạng thái. ![Không nên: Sắp xếp mà không hiện trạng thái.](images/data-table/dont-sap-xep-ma-khong-hien-trang.png)
- ✗ Bỏ bước xác nhận cho hành động phá huỷ. ![Không nên: Bỏ bước xác nhận cho hành động phá huỷ.](images/data-table/dont-bo-buoc-xac-nhan-cho-hanh.png)
- ✗ Reset bộ lọc hoặc sắp xếp khi chuyển trang. ![Không nên: Reset bộ lọc hoặc sắp xếp khi chuyển trang.](images/data-table/dont-reset-bo-loc-hoac-sap-xep.png)
- ✗ Tắt điều hướng bằng bàn phím. ![Không nên: Tắt điều hướng bằng bàn phím.](images/data-table/dont-tat-dieu-huong-bang-ban-phim.png)
- ✗ Tự làm mới dữ liệu mà không báo trước. ![Không nên: Tự làm mới dữ liệu mà không báo trước.](images/data-table/dont-tu-lam-moi-du-lieu-ma.png)

### Visual design

- ✓ Hàng xen màu để dễ lướt. ![Nên: Hàng xen màu để dễ lướt.](images/data-table/do-hang-xen-mau-de-de-luot.png)
- ✓ **Chữ căn trái, số căn phải.** ![Nên: Chữ căn trái, số căn phải.](images/data-table/do-chu-can-trai-so-can-phai.png)
- ✓ Làm nổi hàng khi hover. ![Nên: Làm nổi hàng khi hover.](images/data-table/do-lam-noi-hang-khi-hover.png)
- ✓ Padding dễ đọc. ![Nên: Padding dễ đọc.](images/data-table/do-padding-de-doc.png)
- ✓ Độ rộng cột theo nội dung. ![Nên: Độ rộng cột theo nội dung.](images/data-table/do-do-rong-cot-theo-noi-dung.png)
- ✓ Hiện 5–7 cột ưu tiên. ![Nên: Hiện 5–7 cột ưu tiên.](images/data-table/do-hien-5-7-cot-uu-tien.png)
- ✓ Vị trí icon nhất quán. ![Nên: Vị trí icon nhất quán.](images/data-table/do-vi-tri-icon-nhat-quan.png)
- ✓ Tooltip cho nội dung bị cắt. ![Nên: Tooltip cho nội dung bị cắt.](images/data-table/do-tooltip-cho-noi-dung-bi-cat.png)
- ✗ Hơn 10 cột mà không có control ẩn/hiện. ![Không nên: Hơn 10 cột mà không có control ẩn/hiện.](images/data-table/dont-hon-10-cot-ma-khong-co.png)
- ✗ Ép mọi cột rộng bằng nhau. ![Không nên: Ép mọi cột rộng bằng nhau.](images/data-table/dont-ep-moi-cot-rong-bang-nhau.png)
- ✗ Màu tương phản thấp. ![Không nên: Màu tương phản thấp.](images/data-table/dont-mau-tuong-phan-thap.png)
- ✗ Căn giữa ô dữ liệu. ![Không nên: Căn giữa ô dữ liệu.](images/data-table/dont-can-giua-o-du-lieu.png)
- ✗ Bỏ hết mọi đường viền. ![Không nên: Bỏ hết mọi đường viền.](images/data-table/dont-bo-het-moi-duong-vien.png)

### Mobile & responsive

- ✓ Có màn hình mobile cho dữ liệu chính. ![Nên: Có màn hình mobile cho dữ liệu chính.](images/data-table/do-co-man-hinh-mobile-cho-du.png)
- ✓ Chỉ cuộn ngang khi cần. ![Nên: Chỉ cuộn ngang khi cần.](images/data-table/do-chi-cuon-ngang-khi-can.png)
- ✓ Chuyển bảng dày đặc thành card. ![Nên: Chuyển bảng dày đặc thành card.](images/data-table/do-chuyen-bang-day-dac-thanh-card.png)
- ✓ Ưu tiên các cột thiết yếu. ![Nên: Ưu tiên các cột thiết yếu.](images/data-table/do-uu-tien-cac-cot-thiet-yeu.png)
- ✓ Vùng chạm đủ lớn. ![Nên: Vùng chạm đủ lớn.](images/data-table/do-vung-cham-du-lon.png)
- ✓ Dùng accordion cho chi tiết hàng. ![Nên: Dùng accordion cho chi tiết hàng.](images/data-table/do-dung-accordion-cho-chi-tiet-hang.png)
- ✗ Ép bảng desktop lên mobile. ![Không nên: Ép bảng desktop lên mobile.](images/data-table/dont-ep-bang-desktop-len-mobile.png)
- ✗ Dựa vào chữ siêu nhỏ. Ẩn hành động chính. ![Không nên: Dựa vào chữ siêu nhỏ. Ẩn hành động chính.](images/data-table/dont-dua-vao-chu-sieu-nho-an.png)
- ✗ Bắt cuộn mới thấy dữ liệu quan trọng. ![Không nên: Bắt cuộn mới thấy dữ liệu quan trọng.](images/data-table/dont-bat-cuon-moi-thay-du-lieu.png)
- ✗ Tương tác chỉ có khi hover. ![Không nên: Tương tác chỉ có khi hover.](images/data-table/dont-tuong-tac-chi-co-khi-hover.png)

### Performance

- ✓ Virtual scrolling cho bảng lớn. ![Nên: Virtual scrolling cho bảng lớn.](images/data-table/do-virtual-scrolling-cho-bang-lon.png)
- ✓ Phân trang hoặc lazy loading. ![Nên: Phân trang hoặc lazy loading.](images/data-table/do-phan-trang-hoac-lazy-loading.png)
- ✓ Debounce tìm kiếm và bộ lọc. ![Nên: Debounce tìm kiếm và bộ lọc.](images/data-table/do-debounce-tim-kiem-va-bo-loc.png)
- ✓ Memoize các phép tính nặng. ![Nên: Memoize các phép tính nặng.](images/data-table/do-memoize-cac-phep-tinh-nang.png)
- ✓ Skeleton khi đang tải. ![Nên: Skeleton khi đang tải.](images/data-table/do-skeleton-khi-dang-tai.png)
- ✓ Cache kết quả đã sắp xếp và đã lọc. ![Nên: Cache kết quả đã sắp xếp và đã lọc.](images/data-table/do-cache-ket-qua-da-sap-xep.png)
- ✗ Render quá nhiều DOM node. ![Không nên: Render quá nhiều DOM node.](images/data-table/dont-render-qua-nhieu-dom-node.png)
- ✗ Sắp xếp lại sau mỗi lần gõ phím. ![Không nên: Sắp xếp lại sau mỗi lần gõ phím.](images/data-table/dont-sap-xep-lai-sau-moi-lan.png)
- ✗ Tải hết dữ liệu từ đầu. ![Không nên: Tải hết dữ liệu từ đầu.](images/data-table/dont-tai-het-du-lieu-tu-dau.png)
- ✗ Chặn giao diện. ![Không nên: Chặn giao diện.](images/data-table/dont-chan-giao-dien.png)
- ✗ Render lại toàn bộ bảng. ![Không nên: Render lại toàn bộ bảng.](images/data-table/dont-render-lai-toan-bo-bang.png)

### Accessibility

- ✓ Dùng thẻ bảng semantic. ![Nên: Dùng thẻ bảng semantic.](images/data-table/do-dung-the-bang-semantic.png)
- ✓ Có caption hoặc `aria-label` rõ ràng. ![Nên: Có caption hoặc aria-label rõ ràng.](images/data-table/do-co-caption-hoac-aria-label-ro.png)
- ✓ Đặt `scope` cho tiêu đề. ![Nên: Đặt scope cho tiêu đề.](images/data-table/do-dat-scope-cho-tieu-de.png)
- ✓ Có `aria-sort` cho cột sắp xếp được. ![Nên: Có aria-sort cho cột sắp xếp được.](images/data-table/do-co-aria-sort-cho-cot-sap.png)
- ✓ Thông báo thay đổi cho trình đọc màn hình. ![Nên: Thông báo thay đổi cho trình đọc màn hình.](images/data-table/do-thong-bao-thay-doi-cho-trinh.png)
- ✓ Hỗ trợ đầy đủ bàn phím. ![Nên: Hỗ trợ đầy đủ bàn phím.](images/data-table/do-ho-tro-day-du-ban-phim.png)
- ✓ Giữ focus sau khi thao tác. ![Nên: Giữ focus sau khi thao tác.](images/data-table/do-giu-focus-sau-khi-thao-tac.png)
- ✗ Dựng bảng bằng div. ![Không nên: Dựng bảng bằng div.](images/data-table/dont-dung-bang-bang-div.png)
- ✗ Bỏ liên kết giữa ô và tiêu đề. ![Không nên: Bỏ liên kết giữa ô và tiêu đề.](images/data-table/dont-bo-lien-ket-giua-o-va.png)
- ✗ Chỉ dựa vào màu. ![Không nên: Chỉ dựa vào màu.](images/data-table/dont-chi-dua-vao-mau.png)
- ✗ Giữ chặt focus bàn phím. Ẩn thông tin chính với trình đọc màn hình. ![Không nên: Giữ chặt focus bàn phím. Ẩn thông tin chính với trình đọc màn hình.](images/data-table/dont-giu-chat-focus-ban-phim-an.png)

## Pattern liên quan

- [Filter panel](oxu-data-filter-panel.md)
- [Comparison table](oxu-data-comparison-table.md)
- [oxu-nav-load-more](oxu-nav-load-more.md)
