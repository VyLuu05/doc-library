---
title: Timeline
category: Data Display
description: Timeline giúp nhóm theo dõi sự kiện, xem lịch sử hoạt động và kiểm tra tiến độ quy trình theo đúng thứ tự.
updatedAt: 2026-12-23
tags: [OXU, Data Display, User flow]
status: published
order: 54
series: Data Display
---

## Tổng quan

Timeline giúp nhóm **theo dõi sự kiện, xem lịch sử hoạt động** và kiểm tra tiến độ quy trình theo đúng thứ tự. Dùng để giảm ma sát mà vẫn giữ rõ trạng thái, quy tắc và lối thoát.

## Khi nào dùng

### Nên dùng khi

- ✓ Lịch sử hoạt động và audit.
- ✓ Mốc dự án.
- ✓ Diễn tiến release và sự cố.

### Không nên dùng khi

- ✗ Dữ liệu không có thứ tự thời gian.
- ✗ So sánh giá trị: dùng bảng hoặc biểu đồ.
- ✗ Log thời gian thực khối lượng lớn: dùng log viewer.

## Best practices

### Content

- ✓ Mỗi sự kiện cho biết **ai làm gì, khi nào**.
- ✓ Dùng thời gian tương đối (2h ago), hover thì thấy ngày chính xác.
- ✓ Nhóm sự kiện theo ngày.
- ✗ Hiện timestamp thô hoặc mã hệ thống.
- ✗ Trộn múi giờ mà không nói rõ đang dùng múi giờ nào.

### Accessibility

- ✓ Dùng danh sách có thứ tự với thẻ `time`.
- ✓ Icon trạng thái có nhãn chữ.
- ✗ Chỉ dựa vào màu hoặc icon để thể hiện trạng thái.
- ✗ Tự cuộn khi có sự kiện mới.

### Visual design

- ✓ Đường dọc rõ ràng với các điểm đánh dấu sự kiện.
- ✓ Làm nổi sự kiện quan trọng (lỗi, phê duyệt).
- ✗ Để mọi sự kiện trông quan trọng như nhau.
- ✗ Dùng quá nhiều kiểu điểm đánh dấu.

### Behavior

- ✓ Sự kiện mới nhất lên đầu, trừ khi thứ tự quan trọng.
- ✓ Tải sự kiện cũ hơn bằng Load more.
- ✓ Có bộ lọc theo loại sự kiện.
- ✗ Tải toàn bộ lịch sử một lần.
- ✗ Làm người dùng mất vị trí khi có sự kiện mới.

### Layout & positioning

- ✓ Timestamp căn thẳng trong một cột.
- ✓ Mobile dùng layout một cột.
- ✗ Xếp sự kiện xen kẽ trái/phải trên màn hình hẹp.

## Pattern liên quan

- [Data table](oxu-data-data-table.md)
- [oxu-nav-load-more](oxu-nav-load-more.md)
- [Dashboard layout](oxu-data-dashboard-layout.md)
