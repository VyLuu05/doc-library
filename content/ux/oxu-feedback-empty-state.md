---
title: Empty state
category: User Feedback
description: Empty state biến một màn hình trống hoặc không có kết quả thành một bước tiếp theo rõ ràng.
updatedAt: 2026-12-23
tags: [OXU, User Feedback, User flow]
status: published
order: 81
series: User Feedback
---

## Tổng quan

Empty state biến một màn hình **trống hoặc không có kết quả** thành **một bước tiếp theo rõ ràng** cho người dùng B2B. Dùng để giảm ma sát mà vẫn giữ rõ trạng thái, quy tắc và lối thoát.

## Khi nào dùng

### Nên dùng khi

- ✓ Dashboard và hộp thư lần đầu dùng.
- ✓ Tìm kiếm hoặc bộ lọc không có kết quả.
- ✓ Hàng đợi đã xử lý xong hoặc danh sách đã được dọn sạch.

### Không nên dùng khi

- ✗ Nội dung đang tải: dùng skeleton loader.
- ✗ Lỗi: dùng thông báo lỗi có cách khắc phục.
- ✗ Vùng rất nhỏ, nơi một dòng chữ là đủ.

## Best practices

### Content

- ✓ Giải thích vì sao trống trong một dòng ngắn.
- ✓ Đưa ra một hành động tiếp theo rõ ràng (Create, Import, Clear filters).
- ✓ Dùng câu chữ khác nhau cho lần đầu dùng, không có kết quả và đã xong hết.
- ✗ Hiện vùng trống không có giải thích.
- ✗ Đổ lỗi cho người dùng vì chưa có dữ liệu.
- ✗ Đưa ra nhiều hành động tranh giành nhau.

### Accessibility

- ✓ Tiêu đề empty state là heading thật.
- ✓ Hành động là nút hoặc link thật.
- ✗ Đặt chữ quan trọng bên trong hình minh hoạ.
- ✗ Chỉ dựa vào hình minh hoạ để giải thích trạng thái.

### Visual design

- ✓ Hình minh hoạ hoặc icon đơn giản, hợp ngữ cảnh.
- ✓ Căn giữa empty state trong vùng nội dung.
- ✗ Ảnh trang trí lớn đẩy hành động xuống dưới màn hình đầu.
- ✗ Dùng màu lỗi cho trạng thái trống bình thường.

### Layout & positioning

- ✓ Hiện empty state bên trong cùng container với dữ liệu.
- ✓ Giữ header trang và bộ lọc luôn hiện.
- ✗ Thay cả trang bằng empty state.
- ✗ Ẩn bộ lọc khi không có kết quả.

## Pattern liên quan

- [Data table](oxu-data-data-table.md)
- [Filter panel](oxu-data-filter-panel.md)
- [Error pages](oxu-feedback-error-pages.md)
