---
title: Data table
category: Data Display
description: Data table giúp nhóm lướt, so sánh và thao tác trên tập dữ liệu lớn một cách rõ ràng.
updatedAt: 2026-12-23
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

- ✓ Tiêu đề cột rõ ràng, ngắn gọn.
- ✓ Định dạng ngày nhất quán.
- ✓ Định dạng số nhất quán.
- ✓ Thêm đơn vị khi cần.
- ✓ Empty state hướng dẫn rõ ràng.
- ✗ Dùng tên trường kỹ thuật.
- ✗ Trộn nhiều định dạng ngày.
- ✗ Hiện timestamp thô.
- ✗ Để ô trống không rõ nghĩa.
- ✗ Dùng từ viết tắt không giải thích.

### Interaction & behavior

- ✓ Tiêu đề sắp xếp được, trạng thái sắp xếp rõ ràng.
- ✓ Hiện chiều sắp xếp.
- ✓ Hỗ trợ điều hướng bằng bàn phím.
- ✓ Chọn nhiều hiệu quả.
- ✓ Lưu tuỳ chọn của người dùng.
- ✓ Phản hồi tức thì.
- ✓ Có Undo cho bulk action phá huỷ.
- ✓ Xác nhận hoàn tất bằng thông báo.
- ✗ Sắp xếp mà không hiện trạng thái.
- ✗ Bỏ bước xác nhận cho hành động phá huỷ.
- ✗ Reset bộ lọc hoặc sắp xếp khi chuyển trang.
- ✗ Tắt điều hướng bằng bàn phím.
- ✗ Tự làm mới dữ liệu mà không báo trước.

### Visual design

- ✓ Hàng xen màu để dễ lướt.
- ✓ **Chữ căn trái, số căn phải.**
- ✓ Làm nổi hàng khi hover.
- ✓ Padding dễ đọc.
- ✓ Độ rộng cột theo nội dung.
- ✓ Hiện 5–7 cột ưu tiên.
- ✓ Vị trí icon nhất quán.
- ✓ Tooltip cho nội dung bị cắt.
- ✗ Hơn 10 cột mà không có control ẩn/hiện.
- ✗ Ép mọi cột rộng bằng nhau.
- ✗ Màu tương phản thấp.
- ✗ Căn giữa ô dữ liệu.
- ✗ Bỏ hết mọi đường viền.

### Mobile & responsive

- ✓ Có màn hình mobile cho dữ liệu chính.
- ✓ Chỉ cuộn ngang khi cần.
- ✓ Chuyển bảng dày đặc thành card.
- ✓ Ưu tiên các cột thiết yếu.
- ✓ Vùng chạm đủ lớn.
- ✓ Dùng accordion cho chi tiết hàng.
- ✗ Ép bảng desktop lên mobile.
- ✗ Dựa vào chữ siêu nhỏ. Ẩn hành động chính.
- ✗ Bắt cuộn mới thấy dữ liệu quan trọng.
- ✗ Tương tác chỉ có khi hover.

### Performance

- ✓ Virtual scrolling cho bảng lớn.
- ✓ Phân trang hoặc lazy loading.
- ✓ Debounce tìm kiếm và bộ lọc.
- ✓ Memoize các phép tính nặng.
- ✓ Skeleton khi đang tải.
- ✓ Cache kết quả đã sắp xếp và đã lọc.
- ✗ Render quá nhiều DOM node.
- ✗ Sắp xếp lại sau mỗi lần gõ phím.
- ✗ Tải hết dữ liệu từ đầu.
- ✗ Chặn giao diện.
- ✗ Render lại toàn bộ bảng.

### Accessibility

- ✓ Dùng thẻ bảng semantic.
- ✓ Có caption hoặc `aria-label` rõ ràng.
- ✓ Đặt `scope` cho tiêu đề.
- ✓ Có `aria-sort` cho cột sắp xếp được.
- ✓ Thông báo thay đổi cho trình đọc màn hình.
- ✓ Hỗ trợ đầy đủ bàn phím.
- ✓ Giữ focus sau khi thao tác.
- ✗ Dựng bảng bằng div.
- ✗ Bỏ liên kết giữa ô và tiêu đề.
- ✗ Chỉ dựa vào màu.
- ✗ Giữ chặt focus bàn phím. Ẩn thông tin chính với trình đọc màn hình.

## Pattern liên quan

- [Filter panel](oxu-data-filter-panel.md)
- [Comparison table](oxu-data-comparison-table.md)
- [oxu-nav-load-more](oxu-nav-load-more.md)
