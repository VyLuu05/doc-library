---
title: Bottom sheet
category: Content Management
description: Bottom sheet là bề mặt ưu tiên mobile, trượt lên từ cạnh dưới để hiện hành động hoặc nội dung theo ngữ cảnh.
updatedAt: 2026-12-23
tags: [OXU, Content Management, User flow]
status: published
order: 62
series: Content Management
---

## Tổng quan

Bottom sheet là bề mặt **ưu tiên mobile**, trượt lên từ cạnh dưới màn hình để hiện hành động theo ngữ cảnh hoặc nội dung bổ sung, mà không đưa người dùng ra khỏi luồng hiện tại.

## Khi nào dùng

### Nên dùng khi

- ✓ **Menu theo ngữ cảnh trên mobile:** action sheet hoặc lựa chọn cho một mục cụ thể (ví dụ Share, Edit, Delete).
- ✓ **Lọc và sắp xếp:** cách nhanh để áp dụng bộ lọc hoặc sắp xếp danh sách trên mobile.
- ✓ **Nội dung bổ sung:** hiện thêm thông tin (ví dụ chi tiết địa điểm trên bản đồ, thông số sản phẩm) trong khi màn hình chính vẫn hiện phía sau.

### Không nên dùng khi

- ✗ **Giao diện ưu tiên desktop:** dùng modal, popover hoặc side panel, vì bottom sheet không hợp với màn hình rộng.
- ✗ **Điều hướng chính:** không dùng bottom sheet làm cấu trúc điều hướng chính của app.
- ✗ **Việc nhiều tầng, phức tạp:** không lồng flow nhiều màn hình vào bottom sheet. Chuyển sang màn hình toàn phần.

## Best practices

### Content

- ✓ Nhãn ngắn kèm icon rõ ràng để lướt nhanh.
- ✓ Tiêu đề rõ, khớp với hành động của người dùng, ví dụ "Share via" hoặc "Filter results".
- ✗ Form phức tạp hoặc nội dung đọc nhiều trong bottom sheet.
- ✗ Nhãn hành động dài, bị xuống dòng trên mobile.

### Accessibility

- ✓ Đặt `aria-expanded` và thuộc tính modal cho trình đọc màn hình.
- ✓ Có nút đóng rõ ràng cho người dùng không vuốt.
- ✗ Chỉ cho đóng bằng thao tác kéo.
- ✗ Mục hành động thấp hơn 44–48px.

### Visual design

- ✓ Thanh kéo (drag handle) nhẹ ở giữa cạnh trên.
- ✓ Bo tròn hai góc trên, ví dụ bán kính 12–16px.
- ✗ Góc vuông khiến sheet trông như màn hình toàn phần.
- ✗ Hành động tương phản thấp trên nền sheet.

### Layout & positioning

- ✓ Gắn sheet vào cạnh dưới màn hình.
- ✓ Chiều cao modal tối đa 80–90% viewport.
- ✗ Để cuộn nội dung xung đột với vuốt để đóng.
- ✗ Đặt hành động quan trọng dưới home indicator hoặc thanh điều hướng dưới.

## Pattern liên quan

- [Popup (modal dialog)](oxu-content-popup.md)
- [Popover](oxu-content-popover.md)
- [Filter panel](oxu-data-filter-panel.md)
