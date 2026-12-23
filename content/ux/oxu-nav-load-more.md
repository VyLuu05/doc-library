---
title: Load more
category: Navigation
description: Load more cho phép người dùng yêu cầu thêm nội dung thay vì tải tất cả ngay từ đầu.
updatedAt: 2026-12-23
tags: [OXU, Navigation, User flow]
status: published
order: 42
series: Navigation
---

## Tổng quan

Load more cho phép người dùng **yêu cầu thêm nội dung** thay vì tải tất cả ngay từ đầu. Cách này giúp trang tải lần đầu nhanh hơn và cho người dùng thêm nội dung khi họ cần.

> Lưu ý: trang gốc viết nhãn nút Load more theo kiểu Title Case ("Load More", "Show More"). Theo quy tắc sentence case ở bài UX Writing (2), trên giao diện OXU nên viết "Load more", "Show more". Trang này dùng sentence case.

## Khi nào dùng

Dùng Load more khi người dùng cần truy cập thêm nội dung từng bước, có kiểm soát, mà không làm trang quá tải. Khi đã tải hết, **bỏ nút Load more** hoặc hiện "No more results".

### Nên dùng khi

- ✓ Tập nội dung lớn cần tải theo đợt.
- ✓ Hiệu năng tốt hơn khi tải ít mục trước.
- ✓ Người dùng nên được kiểm soát, thay vì infinite scroll.

### Không nên dùng khi

- ✗ Danh sách nhỏ, tải hết từ đầu được.
- ✗ Cần so sánh các mục: dùng phân trang.
- ✗ Nội dung thời gian thực cần cập nhật liên tục.

## Best practices

### Content

- ✓ Báo hiệu rõ là còn nội dung.
- ✓ Dùng nhãn trực tiếp: Load more, Show more hoặc See more results.
- ✓ Chuyển cảnh khi tải mượt mà.
- ✗ Dùng nhãn mơ hồ như Click here.
- ✗ Tải quá nhiều mục trong một đợt.
- ✗ Để layout bị xáo trộn khi nội dung được tải.

### Accessibility

- ✓ Hỗ trợ bàn phím với Tab và Enter.
- ✓ Thông báo cập nhật bằng `aria-live`.
- ✓ Phản hồi loading rõ ràng.
- ✓ Chuyển focus tới nội dung vừa tải.
- ✗ Giữ chặt focus ở nút.
- ✗ Dùng infinite scroll mà không có Load more dự phòng.
- ✗ Chỉ dựa vào màu.

### Visual design

- ✓ Đặt Load more dưới nội dung.
- ✓ Phản hồi loading rõ ràng.
- ✓ Khoảng cách và căn chỉnh nhất quán.
- ✗ Nút khó bấm trên mobile.
- ✗ Layout bị nhảy đột ngột.

### Layout & positioning

- ✓ Đặt Load more ở các điểm ngắt hợp lý.
- ✓ Thêm mục mới **sau** nội dung hiện có.
- ✓ Giữ nguyên vị trí đang xem trong danh sách.
- ✗ Chèn nội dung **phía trên** vùng đang xem.
- ✗ Tải nội dung ngoài màn hình mà không có xác nhận bằng hình ảnh.

## Pattern liên quan

- [Back to top](oxu-nav-back-to-top.md)
- [oxu-forms-search-field](oxu-forms-search-field.md)
- [Sidebar](oxu-nav-sidebar.md)
