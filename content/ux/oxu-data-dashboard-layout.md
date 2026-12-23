---
title: Dashboard layout
category: Data Display
description: Dashboard layout gom chỉ số chính, trạng thái và hành động vào một màn hình sẵn sàng cho cấp quản lý.
updatedAt: 2026-12-23
tags: [OXU, Data Display, User flow]
status: published
order: 51
series: Data Display
---

## Tổng quan

Dashboard layout gom **chỉ số chính, trạng thái và hành động** vào một màn hình sẵn sàng cho cấp quản lý. Dùng để hỗ trợ ra quyết định nhanh mà không giấu quy tắc, trạng thái hay lối thoát.

## Khi nào dùng

### Nên dùng khi

- ✓ Tổng quan cho lãnh đạo.
- ✓ Giám sát vận hành.
- ✓ Tóm tắt workspace cá nhân.

### Không nên dùng khi

- ✗ Một chỉ số hoặc báo cáo một lần: dùng một trang đơn giản.
- ✗ Quy trình tạo mới hoặc chỉnh sửa.
- ✗ Bản ghi chi tiết: dùng Data table.

## Best practices

### Content

- ✓ Bắt đầu từ **quyết định** người dùng cần đưa ra.
- ✓ Hiện 3–5 chỉ số chính ở trên cùng, kèm kỳ và so sánh.
- ✓ Giải thích mỗi chỉ số bằng tooltip hoặc định nghĩa.
- ✗ Hiện chỉ số không có ngữ cảnh (kỳ, mục tiêu, xu hướng).
- ✗ Thêm biểu đồ chỉ để lấp chỗ trống.
- ✗ Dùng từ viết tắt không giải thích.

### Accessibility

- ✓ Biểu đồ có tóm tắt bằng chữ hoặc bảng dữ liệu.
- ✓ Thứ tự focus hợp lý giữa các widget.
- ✓ Thông báo làm mới dữ liệu một cách nhẹ nhàng.
- ✗ Chỉ dựa vào màu trong biểu đồ.
- ✗ Tự làm mới theo cách làm focus bị dịch chuyển.

### Visual design

- ✓ Thứ bậc rõ ràng: KPI, rồi xu hướng, rồi chi tiết.
- ✓ Chừa chỗ cho trạng thái loading và trống.
- ✓ Màu biểu đồ nhất quán giữa các widget.
- ✗ Để mọi widget có độ nổi bật như nhau.
- ✗ Dùng trang trí cạnh tranh với dữ liệu.

### Interaction

- ✓ Có khoảng ngày và bộ lọc chung áp dụng cho mọi widget.
- ✓ Cho đi sâu từ một chỉ số xuống chi tiết.
- ✓ Hiện thời điểm cập nhật gần nhất.
- ✗ Để các widget dùng khoảng ngày khác nhau mà không nói rõ.
- ✗ Giấu hành động chính sau hover.

### Layout & positioning

- ✓ Lưới 12 cột, kích thước card nhất quán.
- ✓ Trên mobile, xếp widget theo thứ tự ưu tiên.
- ✗ Để widget nhảy vị trí giữa các breakpoint.
- ✗ Bắt cuộn ngang mới thấy chỉ số chính.

## Pattern liên quan

- [Data table](oxu-data-data-table.md)
- [Filter panel](oxu-data-filter-panel.md)
- [Timeline](oxu-data-timeline.md)
